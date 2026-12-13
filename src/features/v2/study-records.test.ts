import { describe, expect, it } from "vitest";
import { advanceStudyClock, dayOf, reconcileStudyVersion, studyCatalog, studyItem, summarizeStudy, type RemoteStudyRecord, type StudyRecord } from "./study-records";

function record(fields: Pick<StudyRecord, "kind" | "key" | "data"> & Partial<StudyRecord>): StudyRecord {
  return { scope: "guest", version: 0, pending: false, mutation: "test-mutation", tombstone: false, updated_at: "2026-12-01T12:00:00.000Z", ...fields };
}

describe("indicadores de estudo", () => {
  it("retoma a seção visitada e ignora ferramentas de avaliação ou emergência", () => {
    expect(studyItem("#neuro/avaliacao?ref=estudos")?.title).toBe("Avaliação neurológica");
    expect(studyItem("#cardio/hemodinamica")?.title).toBe("Monitorização hemodinâmica");
    expect(studyItem("#dicionario-de-patologias")?.href).toBe("#clinica");
    expect(studyItem("#rcp")).toBeUndefined();
    expect(studyItem("#escalas/avaliar/glasgow")).toBeUndefined();
    expect(studyItem("#escalas/avaliacao-completa")).toBeUndefined();
  });

  it("deriva tempo, acertos e conteúdos concluídos dos registros válidos", () => {
    const now = new Date(2026, 11, 12, 14);
    const stamp = now.getTime();
    const day = dayOf(now);
    const href = "#neuro/avaliacao";
    const empty = summarizeStudy([], now);
    expect(empty).toMatchObject({ percent: 0, completed: 0, totalSeconds: 0, questions: 0, accuracy: null, streak: 0 });

    const result = summarizeStudy([
      record({ kind: "visit", key: href, data: { at: stamp } }),
      record({ kind: "completion", key: href, data: { at: stamp } }),
      record({ kind: "completion", key: "#cardio/hemodinamica", data: { at: stamp } }),
      record({ kind: "completion", key: "#neuro/escalas", data: null, tombstone: true }),
      record({ kind: "completion", key: "#unknown-route", data: { at: stamp } }),
      record({ kind: "session", key: "one", data: { day, href, seconds: 30 } }),
      record({ kind: "session", key: "two", data: { day, href, seconds: 35 } }),
      record({ kind: "session", key: "bad-duration", data: { day, href, seconds: 3600 } }),
      record({ kind: "session", key: "unknown-content", data: { day, href: "#rcp", seconds: 15 } }),
      record({ kind: "quiz", key: "correct", data: { day, correct: true } }),
      record({ kind: "quiz", key: "wrong", data: { day, correct: false } }),
      record({ kind: "quiz", key: "invalid", data: { day, correct: "true" } }),
    ], now);

    expect(result).toMatchObject({ total: studyCatalog.length, completed: 2, percent: Math.round(200 / studyCatalog.length), moduleCount: 2, dailyMinutes: 1, dailySeconds: 65, weeklySeconds: 65, monthlySeconds: 65, totalSeconds: 65, questions: 2, weeklyQuizzes: 2, correct: 1, accuracy: 50, streak: 1 });
    expect(result.recent).toMatchObject([{ href, title: "Avaliação neurológica", complete: true, seconds: 65 }]);
  });

  it("desconta inatividade, pausa em segundo plano e retoma com nova interação", () => {
    let clock = advanceStudyClock({ sampledAt: 0, allowedUntil: 0, uncommitted: 0 }, 0, "interaction");
    clock = advanceStudyClock(clock, 12_000);
    clock = advanceStudyClock(clock, 90_000, "interaction");
    expect(clock.uncommitted).toBe(30_000);
    clock = advanceStudyClock(clock, 95_000, "pause");
    clock = advanceStudyClock(clock, 220_000);
    expect(clock.uncommitted).toBe(35_000);
    clock = advanceStudyClock(clock, 250_000, "interaction");
    expect(advanceStudyClock(clock, 255_000).uncommitted).toBe(40_000);
  });
});

describe("reconciliação da sincronização", () => {
  it("reconhece dados idênticos normalizados pelo PostgreSQL", () => {
    const local = record({ kind: "note", key: "study", data: { title: "Hemodinâmica", body: "Revisar" }, pending: true });
    const remote: RemoteStudyRecord = { kind: "note", key: "study", version: 1, data: { body: "Revisar", title: "Hemodinâmica" }, tombstone: false, updated_at: local.updated_at };
    expect(reconcileStudyVersion(local, remote)).toMatchObject({ scope: local.scope, pending: false, version: 1, data: remote.data });
  });

  it("conserva versões divergentes e seleciona a visita mais recente", () => {
    const local = record({ kind: "note", key: "study", data: { title: "Hemodinâmica", body: "Editar" }, version: 1, pending: true });
    const remote: RemoteStudyRecord = { kind: "note", key: "study", version: 2, data: null, tombstone: true, updated_at: local.updated_at };
    expect(reconcileStudyVersion(local, remote)).toMatchObject({ pending: true, data: local.data, conflict: remote });

    const latestVisit = record({ kind: "visit", key: "#neuro", data: { at: 200 }, version: 1, pending: true });
    const olderVisit: RemoteStudyRecord = { kind: "visit", key: "#neuro", version: 2, data: { at: 100 }, tombstone: false, updated_at: local.updated_at };
    expect(reconcileStudyVersion(latestVisit, olderVisit)).toMatchObject({ pending: true, version: 2, data: { at: 200 } });
    expect(reconcileStudyVersion(latestVisit, { ...olderVisit, data: { at: 300 } })).toMatchObject({ pending: false, version: 2, data: { at: 300 } });
  });
});
