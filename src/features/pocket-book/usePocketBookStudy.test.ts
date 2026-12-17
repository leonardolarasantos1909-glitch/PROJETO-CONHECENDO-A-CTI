import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readLastPage, saveLastPage } from "../../learning-storage";
import { pocketBookRecordPrefix, useV2Study } from "../v2/study";
import type { StudyRecord } from "../v2/study-records";
import { usePocketBookStudy } from "./usePocketBookStudy";

vi.mock("../../learning-storage", () => ({ readLastPage: vi.fn(), saveLastPage: vi.fn() }));
vi.mock("../v2/study", () => ({ pocketBookRecordPrefix: "caderno-nativo/", useV2Study: vi.fn() }));

const writeRecord = vi.fn(() => true);
const updatedAt = "2026-12-12T12:00:00.000Z";

function record(kind: StudyRecord["kind"], key: string, data: StudyRecord["data"]): StudyRecord {
  return { scope: "guest", kind, key: `${pocketBookRecordPrefix}${key}`, data, updated_at: updatedAt, version: 0, tombstone: false, pending: false, mutation: "test-only" };
}

function study(overrides: Partial<ReturnType<typeof useV2Study>> = {}) {
  vi.mocked(useV2Study).mockReturnValue({
    ready: true,
    signedIn: false,
    durable: true,
    syncStatus: "Local neste dispositivo",
    pocketBookScope: "guest",
    pocketBookRecords: [],
    writePocketBookRecord: writeRecord,
    ...overrides,
  } as ReturnType<typeof useV2Study>);
  let snapshot: ReturnType<typeof usePocketBookStudy> | undefined;
  function CaptureSnapshot() {
    snapshot = usePocketBookStudy(96);
    return null;
  }
  renderToString(createElement(CaptureSnapshot));
  if (!snapshot) throw new Error("O teste não obteve o estado de leitura");
  return snapshot;
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(readLastPage).mockReturnValue(42);
});

describe("dados de estudo do Caderno de Bolso", () => {
  it("retoma a página do leitor antigo apenas como visitante", () => {
    const guest = study();
    expect(guest.lastPage).toBe(42);
    guest.recordVisit(45);
    expect(saveLastPage).toHaveBeenCalledWith(45);

    vi.mocked(readLastPage).mockClear();
    vi.mocked(saveLastPage).mockClear();
    const account = study({ signedIn: true, pocketBookScope: "owner" });
    expect(account.lastPage).toBeNull();
    account.recordVisit(17);
    expect(writeRecord).toHaveBeenCalledWith("visit", "page/17", { at: expect.any(Number) });
    expect(readLastPage).not.toHaveBeenCalled();
    expect(saveLastPage).not.toHaveBeenCalled();
  });

  it("recompõe o progresso e as preferências com registros válidos da sessão", () => {
    const reader = study({ pocketBookRecords: [
      record("visit", "page/50", { at: 800 }),
      record("visit", "page/15", { at: 900 }),
      record("completion", "page/15", { at: 900 }),
      record("completion", "page/0", { at: 901 }),
      record("completion", "page/97", { at: 902 }),
      record("favorite", "bookmark/50", { selected: true }),
      record("favorite", "chapter/15", { selected: true }),
      record("settings", "font-size", { value: "large" }),
      record("note", "note/15", { title: "Estudo", body: "Revisar os conceitos" }),
    ] });

    expect(reader.lastPage).toBe(15);
    expect(reader.recentPages).toEqual([15, 50]);
    expect(reader.readPages).toEqual(new Set([15]));
    expect(reader.bookmarks).toEqual(new Set([50]));
    expect(reader.favoriteChapters).toEqual(new Set(["15"]));
    expect(reader.fontSize).toBe("large");
    expect(reader.notes.get(15)).toEqual({ title: "Estudo", body: "Revisar os conceitos", date: updatedAt });
  });

  it("exige a confirmação e bloqueia identificadores em anotações", () => {
    const reader = study();
    expect(reader.saveNote(15, "Estudo", "Resumo de estudo", false)).toBe(false);
    for (const body of ["Paciente: Nome Exemplo", "Contato: (00) 90000-0000", "nº de prontuário: 0012", "contato@exemplo.invalid", "CPF 000.000.000-00"]) {
      expect(reader.saveNote(15, "Estudo", body, true)).toBe(false);
    }
    expect(writeRecord).not.toHaveBeenCalled();

    expect(reader.saveNote(15, "  Estudo ", " Revisar os conceitos ", true)).toBe(true);
    expect(writeRecord).toHaveBeenCalledWith("note", "note/15", { title: "Estudo", body: "Revisar os conceitos" });
  });
});
