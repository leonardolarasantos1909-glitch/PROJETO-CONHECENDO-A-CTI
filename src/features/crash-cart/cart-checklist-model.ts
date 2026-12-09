import { applicability, type CartItem } from "./cart-data";

export type CheckEntry = {
  counted: string;
  expiry: string;
  action: string;
  final: string;
  replacementExpiry: string;
};

export const emptyCheckEntry: Readonly<CheckEntry> = {
  counted: "",
  expiry: "",
  action: "",
  final: "",
  replacementExpiry: "",
};

export const checkRoles = [
  { id: "technician", label: "Técnico de enfermagem" },
  { id: "reviewer", label: "Enfermeiro ou farmacêutico" },
  { id: "restocker", label: "Responsável pela reposição" },
] as const;

export type CheckRole = (typeof checkRoles)[number]["id"];

type DemoRole = { signed: boolean; date: string; time: string };

export const emptyDemoRole: DemoRole = { signed: false, date: "", time: "" };

export type CheckSession = {
  number: string;
  unit: string;
  date: string;
  time: string;
  kind: string;
  openingSeals: string[];
  closingSeals: string[];
  replacementSeal: string;
  roles: Partial<Record<CheckRole, DemoRole>>;
};

type Expiry = "missing" | "check-date" | "expired" | "soon" | "later";
export type RowStatus =
  | "checked"
  | "pending"
  | "verify"
  | "not-applicable"
  | "locked";

export const rowStatusLabels: Record<RowStatus, string> = {
  checked: "Quantidade conferida",
  pending: "Conferência pendente",
  verify: "Aplicabilidade a validar",
  "not-applicable": "Não aplicável",
  locked: "Bloqueado na planilha (#)",
};

export const expiryLabels: Record<Expiry, string> = {
  missing: "Validade não informada",
  "check-date": "Informe a data da conferência",
  expired: "Validade vencida",
  soon: "Vence em até 90 dias",
  later: "Vence após 90 dias",
};

export function quantityRule(standard: string) {
  const measure = standard.match(/^(\d+)(?: (caixa|par))?$/);
  if (measure) {
    return {
      standard: Number(measure[1]),
      unit: measure[2] || "unidade",
      minimum: false,
    };
  }
  const liters = standard.match(/^>(\d+)\s*L$/i);
  if (liters) {
    return { standard: Number(liters[1]), unit: "L", minimum: true };
  }
  return null;
}

type QuantityRule = NonNullable<ReturnType<typeof quantityRule>>;

function quantity(value: string, rule: QuantityRule | null) {
  if (!value || !rule) return null;
  const valid = rule.minimum ? /^\d+(?:[.,]\d+)?$/ : /^\d+$/;
  if (!valid.test(value)) return null;
  const parsed = Number(value.replace(",", "."));
  if (rule.minimum) return Number.isFinite(parsed) ? parsed : null;
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function differs(value: number | null, rule: QuantityRule | null) {
  if (value === null || !rule) return false;
  return rule.minimum ? value <= rule.standard : value !== rule.standard;
}

function measurement(value: number, unit: string) {
  const suffix =
    value === 1
      ? unit
      : ({ caixa: "caixas", par: "pares", unidade: "unidades" }[unit] ?? unit);
  return `${value.toLocaleString("pt-BR")} ${suffix}`;
}

function discrepancy(value: number | null, rule: QuantityRule | null) {
  if (value === null || !rule) return "Sem conferência";
  if (!differs(value, rule)) return "Sem divergência de quantidade";
  if (rule.minimum)
    return `${measurement(value, rule.unit)} · critério >${rule.standard} L não atendido`;

  const difference = value - rule.standard;
  return `${measurement(Math.abs(difference), rule.unit)} ${difference < 0 ? "a menos" : "a mais"}`;
}

export function checkExpiry(expiry: string, date: string): Expiry {
  if (!expiry) return "missing";
  if (!date) return "check-date";
  const days = (Date.parse(expiry) - Date.parse(date)) / 86_400_000;
  if (!Number.isFinite(days)) return "check-date";
  if (days < 0) return "expired";
  return days <= 90 ? "soon" : "later";
}

export function checkCartEntry(
  item: CartItem,
  entry: CheckEntry,
  unit: string,
  cartNumber: string,
  date: string,
) {
  const applies = applicability(item, unit, cartNumber);
  const sourceLocked = item.campos_marcados_com_hash;
  const status: RowStatus = sourceLocked
    ? "locked"
    : applies === "applies"
      ? "pending"
      : applies;
  const editable = status === "pending";
  const values = editable ? entry : emptyCheckEntry;
  const rule = quantityRule(item.quantidade_padrao);
  const found = quantity(values.counted, rule);
  const final = quantity(values.final, rule);
  const divergent = differs(found, rule);
  const expiry = checkExpiry(values.expiry, date);
  const replacementExpiry = checkExpiry(values.replacementExpiry, date);
  const requiresReplacementExpiry =
    expiry === "expired" || values.action === "3" || values.action === "5";
  const invalidCounted = Boolean(values.counted && found === null);
  const invalidFinal = Boolean(values.final && final === null);
  const recoveryInvalid =
    replacementExpiry === "expired" || replacementExpiry === "check-date";
  const resolved =
    final !== null &&
    !differs(final, rule) &&
    !recoveryInvalid &&
    (!requiresReplacementExpiry ||
      replacementExpiry === "later" ||
      (replacementExpiry === "soon" && values.action !== "5"));
  const awaiting = Boolean(values.action && !resolved);
  const openIssue =
    ((divergent || expiry === "expired") && !resolved) ||
    awaiting ||
    invalidFinal ||
    differs(final, rule) ||
    expiry === "check-date" ||
    recoveryInvalid;
  const audited = found !== null;
  const pending = editable ? !audited || openIssue : status === "verify";

  return {
    item,
    status: editable && !pending ? ("checked" as const) : status,
    editable,
    values,
    rule,
    audited,
    pending,
    divergent,
    difference: discrepancy(found, rule),
    expiry,
    replacementExpiry,
    invalidCounted,
    invalidFinal,
    awaiting,
    resolved,
  };
}

export type CheckRow = ReturnType<typeof checkCartEntry>;

export function checkTotals(rows: CheckRow[]) {
  return [
    {
      label: "Itens conferidos",
      count: rows.filter(({ audited }) => audited).length,
    },
    {
      label: "Itens pendentes",
      count: rows.filter(({ pending }) => pending).length,
    },
    {
      label: "Quantidades divergentes",
      count: rows.filter(({ divergent }) => divergent).length,
    },
    {
      label: "Materiais vencidos",
      count: rows.filter(({ expiry }) => expiry === "expired").length,
    },
    {
      label: "Vencem em até 90 dias",
      count: rows.filter(({ expiry }) => expiry === "soon").length,
    },
    {
      label: "Aguardam reposição ou ação",
      count: rows.filter(({ awaiting }) => awaiting).length,
    },
  ];
}

export function localCheckDateTime(now = new Date()) {
  const twoDigits = (value: number) => String(value).padStart(2, "0");
  return {
    date: `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`,
    time: `${twoDigits(now.getHours())}:${twoDigits(now.getMinutes())}`,
  };
}
