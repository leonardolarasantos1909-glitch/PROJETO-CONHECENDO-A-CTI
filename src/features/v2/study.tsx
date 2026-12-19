import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2, Circle } from "lucide-react";
import { favoriteCatalog, normalizeFavoriteIds, readableFavoriteIds } from "../../favorites";
import { readSavedIds } from "../../learning-storage";
import { useV2Account } from "./account";
import { clearStudyScope, readStudyScope, saveStudyRow } from "./study-idb";
import { advanceStudyClock, dayOf, inStudyScope, keyOf, numberOf, reconcileStudyVersion, studyItem, studyKinds, summarizeStudy, textOf, type RemoteStudyRecord, type StudyClock, type StudyData, type StudyKind, type StudyRecord, type StudyTheme } from "./study-records";

const guest = "guest";
const favoriteKeys = new Set(favoriteCatalog.map(({ id }) => id));
const allowedKinds: ReadonlySet<string> = new Set(studyKinds);
const localStatus = "Local neste dispositivo";
const emptyRows: ReadonlyMap<string, StudyRecord> = new Map();
const freshStudyClock = (now = Date.now()): StudyClock => ({ sampledAt: now, allowedUntil: now, uncommitted: 0 });
export const pocketBookRecordPrefix = "caderno-nativo/";
type PocketBookRecordKind = Extract<StudyKind, "visit" | "completion" | "favorite" | "settings" | "note">;

export type StudyGoals = { dailyMinutes: number; weeklyMinutes: number; monthlyModules: number; weeklyQuestions: number; reviewDate: string };
export const emptyStudyGoals: StudyGoals = { dailyMinutes: 0, weeklyMinutes: 0, monthlyModules: 0, weeklyQuestions: 0, reviewDate: "" };

function parseRemote(value: unknown): RemoteStudyRecord | undefined {
  if (!value || typeof value !== "object") return;
  const row = value as Record<string, unknown>;
  if (typeof row.kind !== "string" || !allowedKinds.has(row.kind) || typeof row.key !== "string" || typeof row.version !== "number" || !Number.isSafeInteger(row.version) || row.version < 1 || typeof row.tombstone !== "boolean" || typeof row.updated_at !== "string") return;
  if (row.tombstone ? row.data !== null : !row.data || typeof row.data !== "object" || Array.isArray(row.data)) return;
  return { kind: row.kind as StudyKind, key: row.key, version: row.version, tombstone: row.tombstone, data: row.data as StudyData | null, updated_at: row.updated_at };
}

function localRow(scope: string, kind: StudyKind, key: string, data: StudyData | null, previous?: StudyRecord): StudyRecord {
  return { scope, kind, key, data, version: previous?.version ?? 0, tombstone: !data, updated_at: new Date().toISOString(), pending: scope !== guest, mutation: crypto.randomUUID(), conflict: previous?.conflict };
}

function legacyFavoriteRows() {
  return normalizeFavoriteIds(readSavedIds("cti-favorites-v1", readableFavoriteIds)).map((id) => localRow(guest, "favorite", id, { selected: true }));
}

function goalsFrom(data?: StudyData | null): StudyGoals {
  return { dailyMinutes: numberOf(data?.dailyMinutes), weeklyMinutes: numberOf(data?.weeklyMinutes), monthlyModules: numberOf(data?.monthlyModules), weeklyQuestions: numberOf(data?.weeklyQuestions), reviewDate: textOf(data?.reviewDate) };
}

type StudyContextValue = ReturnType<typeof summarizeStudy> & {
  ready: boolean;
  durable: boolean;
  syncStatus: string;
  signedIn: boolean;
  lastSync: number;
  conflicts: StudyRecord[];
  favoriteIds: string[];
  toggleFavorite(id: string): void;
  clearFavorites(): void;
  observe(href: string, title?: string): void;
  toggleComplete(href: string, title?: string): void;
  recordQuiz(correct: boolean): void;
  themePreference?: StudyTheme;
  setThemePreference(preference: StudyTheme): void;
  plantaoShortcuts: readonly string[];
  setPlantaoShortcuts(ids: string[]): void;
  goalMinutes: number;
  goals: StudyGoals;
  setGoals(value: StudyGoals): void;
  notes: { id: string; title: string; body: string; date: string }[];
  saveNote(title: string, body: string, id?: string): void;
  deleteNote(id: string): void;
  pocketBookScope: string | null;
  pocketBookRecords: StudyRecord[];
  writePocketBookRecord(kind: PocketBookRecordKind, key: string, data: StudyData | null, toggle?: boolean): boolean;
  clearLocal(): Promise<void>;
  exportLearning(): { records: Omit<RemoteStudyRecord, "version">[] };
  importGuest(): Promise<number>;
  syncNow(): Promise<void>;
  resolveConflict(record: StudyRecord, preference: "device" | "account"): void;
};

const StudyContext = createContext<StudyContextValue | null>(null);

export function useV2Study() {
  const store = useContext(StudyContext);
  if (!store) throw new Error("V2StudyProvider ausente");
  return store;
}

export function V2StudyProvider({ children }: { children: ReactNode }) {
  const { client, user, loading } = useV2Account();
  const location = useLocation();
  const route = `#${location.pathname.replace(/^\//, "")}`;
  const scope = loading ? null : user?.id ?? guest;
  const wantedScope = useRef(scope);
  wantedScope.current = scope;
  const snapshot = useRef<{ scope: string | null; ready: boolean; rows: Map<string, StudyRecord> }>({ scope: null, ready: false, rows: new Map() });
  const [, refresh] = useState(0);
  const [durable, setDurable] = useState(true);
  const [sync, setSync] = useState(localStatus);
  const [lastSync, setLastSync] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);
  const syncingScope = useRef<string | undefined>(undefined);
  const broadcast = useRef<BroadcastChannel | null>(null);
  const activeHref = useRef<string | undefined>(undefined);
  const activityClock = useRef(freshStudyClock());

  const commit = useCallback((row: StudyRecord) => {
    if (wantedScope.current !== row.scope || snapshot.current.scope !== row.scope) return;
    snapshot.current.rows.set(keyOf(row), row);
    refresh((counter) => counter + 1);
    void saveStudyRow(row).then(
      () => broadcast.current?.postMessage({ scope: row.scope }),
      () => { if (wantedScope.current === row.scope) setDurable(false); },
    );
  }, []);

  const write = useCallback((kind: StudyKind, key: string, data: StudyData | null) => {
    const current = snapshot.current;
    if (!current.ready || !current.scope || wantedScope.current !== current.scope) return;
    const previous = current.rows.get(keyOf({ kind, key }));
    commit(localRow(current.scope, kind, key, data, previous));
  }, [commit]);

  const writePocketBookRecord = useCallback((kind: PocketBookRecordKind, key: string, data: StudyData | null, toggle = false) => {
    const current = snapshot.current;
    if (!scope || current.scope !== scope || wantedScope.current !== scope || !current.ready) return false;
    const recordKey = `${pocketBookRecordPrefix}${key}`;
    const previous = current.rows.get(keyOf({ kind, key: recordKey }));
    write(kind, recordKey, toggle && previous && !previous.tombstone ? null : data);
    return true;
  }, [scope, write]);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel("cti-conecta-learning-v2");
    broadcast.current = channel;
    channel.onmessage = (event) => {
      const current = snapshot.current;
      if (!current.ready || !current.scope || event.data?.scope !== current.scope) return;
      const captured = current.rows;
      const mutations = new Map([...captured].map(([key, row]) => [key, row.mutation]));
      void readStudyScope(current.scope).then((rows) => {
        if (snapshot.current !== current || wantedScope.current !== current.scope) return;
        const incoming = new Map(rows.map((row) => [keyOf(row), row]));
        for (const [key, row] of captured) {
          if (mutations.get(key) !== row.mutation) incoming.set(key, row);
        }
        current.rows = incoming;
        refresh((counter) => counter + 1);
      }, () => setDurable(false));
    };
    return () => { channel.close(); broadcast.current = null; };
  }, []);

  useEffect(() => {
    let obsolete = false;
    snapshot.current = { scope, ready: false, rows: new Map() };
    activeHref.current = undefined;
    activityClock.current = freshStudyClock();
    setDurable(true);
    setLastSync(0);
    setSync(scope && scope !== guest ? "Alterações pendentes" : localStatus);
    refresh((counter) => counter + 1);
    if (!scope) return;
    function load(rows: StudyRecord[]) {
      if (obsolete || wantedScope.current !== scope) return;
      snapshot.current = { scope, ready: true, rows: new Map(rows.map((row) => [keyOf(row), row])) };
      if (scope === guest && !snapshot.current.rows.has(keyOf({ kind: "settings", key: "legacy-imported" }))) {
        for (const row of legacyFavoriteRows()) if (!snapshot.current.rows.has(keyOf(row))) commit(row);
        write("settings", "legacy-imported", { value: true });
      }
      refresh((counter) => counter + 1);
    }
    void readStudyScope(scope).then(load, () => {
      if (!obsolete) {
        setDurable(false);
        load([]);
      }
    });
    return () => { obsolete = true; };
  }, [scope, commit, write]);

  useEffect(() => {
    function changeConnection() { setOnline(navigator.onLine); }
    window.addEventListener("online", changeConnection);
    window.addEventListener("offline", changeConnection);
    return () => {
      window.removeEventListener("online", changeConnection);
      window.removeEventListener("offline", changeConnection);
    };
  }, []);

  const readRemote = useCallback(async (kind: StudyKind, key: string) => {
    if (!client || !user) return undefined;
    const { data, error } = await client.from("learning_records").select("kind,key,data,version,tombstone,updated_at").eq("user_id", user.id).eq("kind", kind).eq("key", key).maybeSingle();
    if (error) throw error;
    return parseRemote(data);
  }, [client, user?.id]);

  const syncNow = useCallback(async () => {
    const current = snapshot.current;
    if (!client || !user || current.scope !== user.id || !current.ready || !online || syncingScope.current === user.id) return;
    const owner = user.id;
    const isCurrent = () => wantedScope.current === owner && snapshot.current === current;
    syncingScope.current = owner;
    setSync("Sincronizando");
    try {
      const pendingWrites = [...current.rows.values()].filter(({ pending, conflict }) => pending && !conflict);
      let pocketBookAuthorization: string | undefined;
      if (pendingWrites.some(({ key }) => key.startsWith(pocketBookRecordPrefix))) {
        const { data: { session }, error } = await client.auth.getSession();
        if (!isCurrent()) return;
        if (error || session?.user.id !== owner) throw new Error("Sessão de sincronização indisponível");
        // The RPC uses the bearer token as the owner. Bind the Caderno writes
        // to this account even if the browser changes sessions mid-sync.
        pocketBookAuthorization = `Bearer ${session.access_token}`;
      }
      for (const attempt of pendingWrites) {
        if (!isCurrent()) return;
        const request = client.rpc("put_learning_record", {
          p_kind: attempt.kind, p_key: attempt.key, p_data: attempt.data,
          p_tombstone: attempt.tombstone, p_expected_version: attempt.version,
        });
        if (pocketBookAuthorization && attempt.key.startsWith(pocketBookRecordPrefix)) {
          request.setHeader("Authorization", pocketBookAuthorization);
        }
        const { data, error } = await request.maybeSingle();
        if (error) throw error;
        const accepted = parseRemote(data);
        const latest = current.rows.get(keyOf(attempt));
        if (!isCurrent() || !latest) continue;
        if (accepted) {
          if (latest.mutation === attempt.mutation) commit(inStudyScope(owner, accepted));
          else commit({ ...latest, version: accepted.version });
        } else {
          const remote = await readRemote(attempt.kind, attempt.key);
          const afterRead = current.rows.get(keyOf(attempt));
          if (!remote || !isCurrent() || !afterRead?.pending) continue;
          commit(reconcileStudyVersion(afterRead, remote));
        }
      }

      const pageSize = 200;
      for (let offset = 0; isCurrent(); offset += pageSize) {
        const { data, error } = await client.from("learning_records").select("kind,key,data,version,tombstone,updated_at").eq("user_id", owner).order("kind").order("key").range(offset, offset + pageSize - 1);
        if (error) throw error;
        if (!isCurrent()) return;
        for (const value of data ?? []) {
          const remote = parseRemote(value);
          if (!remote) continue;
          const local = current.rows.get(keyOf(remote));
          if (!local || (!local.pending && local.version < remote.version)) commit(inStudyScope(owner, remote));
          else if (local.conflict && local.conflict.version < remote.version) commit({ ...local, conflict: remote });
        }
        if (!data || data.length < pageSize) break;
      }
      if (isCurrent()) {
        setLastSync(Date.now());
        setSync("Sincronizado");
      }
    } catch {
      if (isCurrent()) setSync("Erro de sincronização");
    } finally {
      if (syncingScope.current === owner) syncingScope.current = undefined;
    }
  }, [client, user?.id, online, commit, readRemote]);

  const state = snapshot.current;
  const ready = state.scope === scope && state.ready;
  const rows = ready ? state.rows : emptyRows;
  const rowList = [...rows.values()];
  const pending = rowList.some((row) => row.pending && !row.conflict);
  const conflicts = rowList.filter((row) => row.conflict);

  useEffect(() => {
    if (!ready || !online || !user) return;
    void syncNow();
    const timer = window.setInterval(() => void syncNow(), 30_000);
    return () => window.clearInterval(timer);
  }, [ready, online, user?.id, syncNow]);

  useEffect(() => {
    if (!ready || !online || !user || !pending) return;
    const timer = window.setTimeout(() => void syncNow(), 500);
    return () => window.clearTimeout(timer);
  }, [ready, online, user?.id, pending, syncNow]);

  const sample = useCallback((activity: "tick" | "pause" = "tick", now = Date.now()) => {
    const href = activeHref.current;
    if (!href) return;
    const clock = advanceStudyClock(activityClock.current, now, activity);
    const seconds = Math.min(60, Math.floor(clock.uncommitted / 1000));
    activityClock.current = { ...clock, uncommitted: clock.uncommitted % 1000 };
    if (seconds > 0) write("session", crypto.randomUUID(), { href, seconds, day: dayOf(now), at: now });
  }, [write]);

  const observe = useCallback((href: string) => {
    const item = studyItem(href);
    const now = Date.now();
    sample("pause", now);
    activeHref.current = item?.href;
    activityClock.current = advanceStudyClock(freshStudyClock(now), now, document.visibilityState === "visible" && document.hasFocus() ? "interaction" : "pause");
    if (item) write("visit", item.href, { at: now });
  }, [sample, write]);

  useEffect(() => {
    if (ready) observe(route);
  }, [route, ready, observe]);

  useEffect(() => {
    const tracker = () => {
      if (!activeHref.current || document.visibilityState !== "visible" || !document.hasFocus()) return;
      activityClock.current = advanceStudyClock(activityClock.current, Date.now(), "interaction");
    };
    const pause = () => sample("pause");
    const tick = () => sample(document.visibilityState === "visible" && document.hasFocus() ? "tick" : "pause");
    for (const event of ["pointerdown", "keydown", "scroll"]) window.addEventListener(event, tracker, { passive: true });
    document.addEventListener("visibilitychange", pause);
    window.addEventListener("blur", pause);
    window.addEventListener("pagehide", pause);
    const timer = window.setInterval(tick, 15_000);
    return () => {
      for (const event of ["pointerdown", "keydown", "scroll"]) window.removeEventListener(event, tracker);
      document.removeEventListener("visibilitychange", pause);
      window.removeEventListener("blur", pause);
      window.removeEventListener("pagehide", pause);
      window.clearInterval(timer);
    };
  }, [sample]);

  const syncStatus = !online ? "Offline" : !user ? localStatus : sync === "Sincronizando" || sync === "Erro de sincronização" ? sync : conflicts.length ? "Conflitos para revisar" : pending || !lastSync ? "Alterações pendentes" : "Sincronizado";
  const summary = summarizeStudy(rowList);
  const theme = rows.get(keyOf({ kind: "settings", key: "theme" }))?.data?.value;
  const shortcutData = rows.get(keyOf({ kind: "settings", key: "plantao-shortcuts" }))?.data?.ids;
  const plantaoShortcuts = Array.isArray(shortcutData)
    ? shortcutData.filter((id): id is string => typeof id === "string")
    : ["anotacoes", "sbar", "escalas", "calculadora"];
  const goals = goalsFrom(rows.get(keyOf({ kind: "goal", key: "study-targets" }))?.data);
  const favoriteIds = rowList.filter(({ kind, tombstone, key }) => kind === "favorite" && !tombstone && favoriteKeys.has(key)).map(({ key }) => key);
  const notes = rowList.filter(({ kind, key, tombstone }) => kind === "note" && !tombstone && !key.startsWith(pocketBookRecordPrefix)).map(({ key, data, updated_at }) => ({ id: key, title: textOf(data?.title), body: textOf(data?.body), date: updated_at })).sort((a, b) => b.date.localeCompare(a.date));

  const store: StudyContextValue = {
    ...summary, ready, durable, syncStatus, lastSync, signedIn: Boolean(user), conflicts,
    goalMinutes: goals.dailyMinutes, goals, notes, favoriteIds, plantaoShortcuts,
    pocketBookScope: ready ? scope : null,
    pocketBookRecords: rowList.filter(({ key, tombstone }) => !tombstone && key.startsWith(pocketBookRecordPrefix)),
    writePocketBookRecord,
    observe,
    toggleComplete(href) {
      const item = studyItem(href);
      if (!item) return;
      const previous = snapshot.current.rows.get(keyOf({ kind: "completion", key: item.href }));
      write("completion", item.href, previous && !previous.tombstone ? null : { at: Date.now() });
    },
    toggleFavorite(id) {
      if (!favoriteKeys.has(id)) return;
      const previous = snapshot.current.rows.get(keyOf({ kind: "favorite", key: id }));
      write("favorite", id, previous && !previous.tombstone ? null : { selected: true });
    },
    clearFavorites() { favoriteIds.forEach((id) => write("favorite", id, null)); },
    recordQuiz(correct) {
      if (typeof correct !== "boolean") return;
      const now = Date.now();
      write("quiz", crypto.randomUUID(), { correct, day: dayOf(now), at: now });
    },
    themePreference: theme === "system" || theme === "light" || theme === "dark" ? theme : undefined,
    setPlantaoShortcuts(ids) { write("settings", "plantao-shortcuts", { ids: [...new Set(ids)].slice(0, 24) }); },
    setThemePreference(preference) { write("settings", "theme", { value: preference }); },
    setGoals(value) { write("goal", "study-targets", value); },
    saveNote(title, body, id) {
      if (id?.startsWith(pocketBookRecordPrefix)) return;
      const safeTitle = title.trim().slice(0, 120);
      const safeBody = body.trim().slice(0, 6000);
      if (safeTitle && safeBody) write("note", id ?? crypto.randomUUID(), { title: safeTitle, body: safeBody });
    },
    deleteNote(id) {
      if (notes.some((note) => note.id === id)) write("note", id, null);
    },
    exportLearning() {
      return { records: rowList.filter(({ tombstone }) => !tombstone).map(({ kind, key, data, tombstone, updated_at }) => ({ kind, key, data, tombstone, updated_at })) };
    },
    async clearLocal() {
      const current = snapshot.current;
      if (!current.scope || !current.ready || current.scope !== wantedScope.current) return;
      activeHref.current = undefined;
      activityClock.current = freshStudyClock(Date.now());
      const preserved = { scope: current.scope, ready: false, rows: new Map<string, StudyRecord>() };
      snapshot.current = preserved;
      refresh((count) => count + 1);
      try {
        await clearStudyScope(current.scope);
        broadcast.current?.postMessage({ scope: current.scope });
      } catch {
        setDurable(false);
        if (snapshot.current === preserved) {
          snapshot.current = current;
          refresh((count) => count + 1);
        }
        throw new Error("Não foi possível apagar os dados educacionais deste dispositivo.");
      } finally {
        if (snapshot.current === preserved) {
          preserved.ready = true;
          refresh((count) => count + 1);
        }
      }
    },
    async importGuest() {
      const owner = wantedScope.current;
      if (!user || owner !== user.id || !snapshot.current.ready) return 0;
      const local = await readStudyScope(guest);
      if (wantedScope.current !== owner) return 0;
      const current = snapshot.current;
      const candidates = new Map([...legacyFavoriteRows(), ...local].map((row) => [keyOf(row), row]));
      let imported = 0;
      for (const [key, row] of candidates) {
        if (row.tombstone || row.kind === "settings" || current.rows.has(key)) continue;
        write(row.kind, row.key, row.data);
        imported++;
      }
      return imported;
    },
    syncNow,
    resolveConflict(record, preference) {
      const latest = snapshot.current.rows.get(keyOf(record));
      if (!latest?.conflict || !scope) return;
      if (preference === "account") commit(inStudyScope(scope, latest.conflict));
      else commit({ ...latest, mutation: crypto.randomUUID(), version: latest.conflict.version, conflict: undefined });
    },
  };
  return <StudyContext.Provider value={store}>{children}</StudyContext.Provider>;
}

export function StudyCompletion({ href }: { href: string }) {
  const study = useV2Study();
  const item = studyItem(href);
  if (!item) return null;
  const done = study.completedIds.has(item.href);
  const Icon = done ? CheckCircle2 : Circle;
  return (
    <button type="button" className="secondary study-completion" aria-pressed={done} disabled={!study.ready} onClick={() => study.toggleComplete(item.href)}>
      <Icon size={17} aria-hidden="true" /> {done ? "Conteúdo concluído" : "Marcar como concluído"}
    </button>
  );
}
