import { modules } from "../../content";
import { appPdfs } from "../../pdf-catalog";
import { searchIndex, type SearchResult } from "../../search";

export const studyKinds = ["visit", "completion", "favorite", "session", "quiz", "note", "goal", "settings"] as const;
export type StudyKind = typeof studyKinds[number];
export type StudyTheme = "system" | "light" | "dark";
export type StudyData = Record<string, unknown>;

export type RemoteStudyRecord = {
  kind: StudyKind;
  key: string;
  data: StudyData | null;
  version: number;
  tombstone: boolean;
  updated_at: string;
};

export type StudyRecord = RemoteStudyRecord & {
  scope: string;
  pending: boolean;
  mutation: string;
  conflict?: RemoteStudyRecord;
};

export type StudyVisit = {
  id: string;
  href: string;
  title: string;
  category: string;
  lastVisited: number;
  complete: boolean;
  seconds: number;
};

export const keyOf = ({ kind, key }: { kind: StudyKind; key: string }) => JSON.stringify([kind, key]);
export const inStudyScope = (scope: string, record: RemoteStudyRecord): StudyRecord => ({ ...record, scope, pending: false, mutation: "" });

function canonicalJson(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalJson);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).sort(([left], [right]) => left.localeCompare(right)).map(([key, property]) => [key, canonicalJson(property)]));
  }
  return value;
}

export function reconcileStudyVersion(local: StudyRecord, remote: RemoteStudyRecord): StudyRecord {
  if (local.tombstone === remote.tombstone && JSON.stringify(canonicalJson(local.data)) === JSON.stringify(canonicalJson(remote.data))) {
    return inStudyScope(local.scope, remote);
  }
  if (local.kind === "visit" && !local.tombstone && !remote.tombstone) {
    return numberOf(remote.data?.at) >= numberOf(local.data?.at)
      ? inStudyScope(local.scope, remote)
      : { ...local, version: remote.version };
  }
  return { ...local, conflict: remote };
}

export type StudyClock = { sampledAt: number; allowedUntil: number; uncommitted: number };
const idleLimitMs = 30_000;

export function advanceStudyClock(clock: StudyClock, now: number, activity: "tick" | "interaction" | "pause" = "tick"): StudyClock {
  const elapsed = Math.max(0, Math.min(now, clock.allowedUntil) - clock.sampledAt);
  return {
    sampledAt: now,
    allowedUntil: activity === "interaction" ? now + idleLimitMs : activity === "pause" ? now : clock.allowedUntil,
    uncommitted: clock.uncommitted + elapsed,
  };
}

const baseCategory: Record<string, string> = {
  acolhimento: "CTI Adulto",
  cardio: "CTI Cardio",
  neuro: "CTI Neuro",
  "area-3": "Nefrologia e controle de infecções",
  diluicao: "Medicamentos e diluição",
  dispositivos: "Dispositivos invasivos",
  equipamentos: "Equipamentos e monitorização",
  escalas: "Escalas clínicas",
  rotinas: "Rotinas de enfermagem",
  registros: "Anotações de enfermagem",
  quiz: "Casos clínicos e questões",
  biblioteca: "Materiais de estudo",
  glossario: "Siglário",
  clinica: "Dicionário de Patologias",
  plantao: "Ferramentas de plantão",
  simular: "Simulação clínica",
  rcp: "Urgência e emergência",
  "urgencia-emergencia": "Urgência e emergência",
  "acessos-vasculares": "Acessos vasculares",
  "isolamento-contato": "Controle de infecções",
};

export function categoryOf(href: string, fallback = "Ferramentas") {
  if (href.startsWith("#area-3/terapias") || href.startsWith("#area-3/nefrologia")) return "Hemodiálise e terapia renal";
  if (href.startsWith("#cardio/hemodinamica")) return "Monitorização hemodinâmica";
  if (href.startsWith("#cardio/medicamentos")) return "Medicamentos e diluição";
  if (/^#equipamentos\/(ventilador-mecanico|oxigenoterapia|canula-nasal-de-alto-fluxo)$/.test(href)) return "Ventilação e oxigenoterapia";
  return baseCategory[href.slice(1).split("/")[0]] ?? fallback;
}

function studyEligible(item: SearchResult) {
  return ["Módulo", "Assunto", "Escala", "PDF", "Caso simulado"].includes(item.kind) || ["#caderno", "#clinica", "#isolamento-contato", "#rcp/carrinho"].includes(item.href);
}

export const studyCatalog = [...new Map(searchIndex.filter(studyEligible).map((item) => [item.href, item])).values()];
const itemsByHref = new Map(studyCatalog.map((item) => [item.href, item]));
const moduleTitles = new Map(modules.map((module) => [module.id, module.title]));
const moduleUnits = new Map<string, string[]>();
for (const { href } of studyCatalog) {
  const base = href.slice(1).split("/")[0];
  if (!moduleTitles.has(base)) continue;
  const refs = moduleUnits.get(base) ?? [];
  refs.push(href);
  moduleUnits.set(base, refs);
}

export function studyItem(href: string): SearchResult | undefined {
  const route = href.replace(/^#\//, "#").split("?")[0].replace(/\/$/, "");
  if (route.startsWith("#escalas/avaliar") || route.startsWith("#escalas/avaliacao-completa") || route === "#rcp") return;
  const exact = itemsByHref.get(route);
  if (exact) return exact;
  if (route.startsWith("#apostilas/")) {
    return itemsByHref.get(`#biblioteca/${route.split("/")[1]}`);
  }
  if (route.startsWith("#pdf/")) {
    const pdf = appPdfs.find((item) => route === `#pdf/${item.id}`);
    return pdf && itemsByHref.get(`#biblioteca/${pdf.id}`);
  }
  if (route === "#dicionario-de-patologias" || route === "#dicionario-de-doencas") return itemsByHref.get("#clinica");
  if (route.startsWith("#plantao/")) return itemsByHref.get(route.split("/").slice(0, 2).join("/"));
  if (route.startsWith("#rcp/carrinho/")) return itemsByHref.get("#rcp/carrinho");
  const base = route.split("/")[0];
  return moduleTitles.has(base.slice(1)) ? itemsByHref.get(base) : undefined;
}

export function textOf(value: unknown) { return typeof value === "string" ? value : ""; }
export function numberOf(value: unknown) { return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0; }
export function dayOf(stamp: number | Date) {
  const date = stamp instanceof Date ? stamp : new Date(stamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function periodDays(end: Date, size: number) {
  return Array.from({ length: size }, (_, index) => {
    const day = new Date(end);
    day.setDate(day.getDate() - size + index + 1);
    return dayOf(day);
  });
}

export function summarizeStudy(rows: readonly StudyRecord[], now = new Date()) {
  const live = rows.filter(({ tombstone }) => !tombstone);
  const today = dayOf(now);
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const week = dayOf(weekStart);
  const month = today.slice(0, 7);
  const perDay = new Map<string, number>();
  const perContent = new Map<string, number>();
  const completedIds = new Set(live.filter(({ kind, key }) => kind === "completion" && itemsByHref.has(key)).map(({ key }) => key));
  const knownVisits = live.filter(({ kind, key }) => kind === "visit" && itemsByHref.has(key));
  for (const { kind, data } of live) {
    if (kind !== "session" || !data) continue;
    const day = textOf(data.day);
    const href = textOf(data.href);
    const seconds = numberOf(data.seconds);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !itemsByHref.has(href) || seconds > 60) continue;
    perDay.set(day, (perDay.get(day) ?? 0) + seconds);
    perContent.set(href, (perContent.get(href) ?? 0) + seconds);
  }
  const recent = knownVisits.flatMap(({ key, data }) => {
    const item = itemsByHref.get(key);
    if (!item || !data) return [];
    return [{ id: item.id, href: item.href, title: item.title, category: categoryOf(item.href, item.kind), lastVisited: numberOf(data.at), complete: completedIds.has(item.href), seconds: perContent.get(item.href) ?? 0 }];
  }).sort((a, b) => b.lastVisited - a.lastVisited);
  const startedModules = new Set([
    ...recent.map(({ href }) => href),
    ...completedIds,
  ].map((href) => href.slice(1).split("/")[0]).filter((id) => moduleTitles.has(id)));
  const completedModules = [...moduleUnits].filter(([, hrefs]) => hrefs.every((href) => completedIds.has(href)));
  const dateByCompletion = new Map(live.filter(({ kind }) => kind === "completion").map(({ key, data }) => [key, numberOf(data?.at)]));
  const monthlyModules = completedModules.filter(([, hrefs]) => dayOf(Math.max(...hrefs.map((href) => dateByCompletion.get(href) ?? 0))).startsWith(month)).length;
  const categoryStats = new Map<string, { label: string; total: number; completed: number; seconds: number }>();
  for (const item of studyCatalog) {
    const label = categoryOf(item.href, item.kind);
    const entry = categoryStats.get(label) ?? { label, total: 0, completed: 0, seconds: 0 };
    entry.total++;
    if (completedIds.has(item.href)) entry.completed++;
    entry.seconds += perContent.get(item.href) ?? 0;
    categoryStats.set(label, entry);
  }
  const quizzes = live.filter(({ kind, data }) => kind === "quiz" && typeof data?.correct === "boolean");
  const correct = quizzes.filter(({ data }) => data?.correct === true).length;
  const weeklyQuizzes = quizzes.filter(({ data }) => {
    const day = textOf(data?.day);
    return day >= week && day <= today;
  }).length;
  const activeDays = new Set([...perDay].filter(([, seconds]) => seconds > 0).map(([day]) => day));
  let streak = 0;
  const streakDay = new Date(now);
  if (!activeDays.has(today)) streakDay.setDate(streakDay.getDate() - 1);
  while (activeDays.has(dayOf(streakDay))) {
    streak++;
    streakDay.setDate(streakDay.getDate() - 1);
  }
  const dailySeconds = perDay.get(today) ?? 0;
  const sumPeriod = (valid: (day: string) => boolean) => [...perDay].reduce((total, [day, seconds]) => total + (valid(day) ? seconds : 0), 0);
  const total = studyCatalog.length;
  return {
    recent,
    completedIds,
    completed: completedIds.size,
    total,
    percent: total ? Math.round(completedIds.size / total * 100) : 0,
    moduleCount: startedModules.size,
    completedModules: completedModules.length,
    monthlyModules,
    dailyMinutes: Math.floor(dailySeconds / 60),
    dailySeconds,
    weeklySeconds: sumPeriod((day) => day >= week && day <= today),
    monthlySeconds: sumPeriod((day) => day.startsWith(month) && day <= today),
    totalSeconds: sumPeriod(() => true),
    weeklyActivity: periodDays(now, 7).map((day) => ({ day, seconds: perDay.get(day) ?? 0 })),
    monthlyActivity: periodDays(now, 30).map((day) => ({ day, seconds: perDay.get(day) ?? 0 })),
    categories: [...categoryStats.values()].sort((a, b) => b.seconds - a.seconds || a.label.localeCompare(b.label, "pt-BR")),
    questions: quizzes.length,
    weeklyQuizzes,
    correct,
    accuracy: quizzes.length ? Math.round(correct / quizzes.length * 100) : null,
    streak,
  };
}
