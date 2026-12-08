import { calculate, numberInput } from "../calculator/calculations";

type Field = { label: string; zero?: boolean; integer?: boolean };
type Formula = {
  title: string;
  fields: Field[];
  formula: string;
  unit: string;
  example: string[];
  minimumDecimals?: number;
  signed?: boolean;
  note?: string;
} & (
  | { existing: "pam" | "urine" | "balance" }
  | { compute: (first: number, second: number) => number }
);

const pas = { label: "PAS (mmHg)" };
const pad = { label: "PAD (mmHg)" };
const fc = { label: "Frequência cardíaca (bpm)" };
const weight = { label: "Peso (kg)" };

export const cardioFormulas = {
  pam: {
    title: "PAM estimada",
    fields: [pas, pad],
    formula: "(PAS + 2 × PAD) ÷ 3",
    unit: "mmHg",
    example: ["120", "60"],
    note: "É uma aproximação da pressão arterial média. Arritmias e extremos de frequência cardíaca podem reduzir a precisão.",
    existing: "pam",
  },
  pulsePressure: {
    title: "Pressão de pulso",
    fields: [pas, pad],
    formula: "PAS − PAD",
    unit: "mmHg",
    example: ["120", "60"],
    compute: (systolic, diastolic) => {
      if (systolic < diastolic)
        throw new Error("A PAS deve ser maior ou igual à PAD.");
      return systolic - diastolic;
    },
  },
  cardiacOutput: {
    title: "Débito cardíaco",
    fields: [fc, { label: "Volume sistólico (mL)" }],
    formula: "FC × VS ÷ 1.000",
    unit: "L/min",
    example: ["80", "70"],
    note: "Use o volume sistólico fornecido no cenário educacional ou obtido por medida validada.",
    compute: (rate, strokeVolume) => rate * (strokeVolume / 1000),
  },
  cardiacIndex: {
    title: "Índice cardíaco",
    fields: [
      { label: "Débito cardíaco (L/min)" },
      { label: "Superfície corporal (m²)" },
    ],
    formula: "Débito cardíaco ÷ superfície corporal",
    unit: "L/min/m²",
    example: ["5,6", "1,8"],
    minimumDecimals: 2,
    compute: (output, surface) => output / surface,
  },
  bodySurface: {
    title: "Superfície corporal (Mosteller)",
    fields: [{ label: "Altura (cm)" }, weight],
    formula: "√(altura × peso ÷ 3.600)",
    unit: "m²",
    example: ["180", "80"],
    minimumDecimals: 2,
    compute: (height, mass) => Math.sqrt((height / 3600) * mass),
  },
  shockIndex: {
    title: "Índice de choque",
    fields: [fc, pas],
    formula: "FC ÷ PAS",
    unit: "adimensional",
    example: ["110", "90"],
    minimumDecimals: 2,
    note: "O índice isolado não diagnostica choque.",
    compute: (rate, systolic) => rate / systolic,
  },
  urine: {
    title: "Diurese por peso/hora",
    fields: [
      { label: "Volume de urina (mL)", zero: true },
      weight,
      { label: "Duração (h)" },
    ],
    formula: "Volume de urina ÷ (peso × duração)",
    unit: "mL/kg/h",
    example: ["120", "80", "3"],
    minimumDecimals: 2,
    existing: "urine",
  },
  balance: {
    title: "Balanço hídrico",
    fields: [
      { label: "Entradas (mL)", zero: true },
      { label: "Saídas (mL)", zero: true },
    ],
    formula: "Entradas − saídas no mesmo período",
    unit: "mL",
    example: ["1500", "1100"],
    signed: true,
    existing: "balance",
  },
  regularRate: {
    title: "FC em ECG regular",
    fields: [{ label: "Quadrados grandes entre R" }],
    formula: "300 ÷ quadrados grandes entre R",
    unit: "bpm",
    example: ["4"],
    note: "Estimativa para ritmo regular em ECG registrado a 25 mm/s.",
    compute: (squares) => 300 / squares,
  },
  irregularRate: {
    title: "FC em ECG irregular",
    fields: [
      { label: "Complexos QRS contados", integer: true },
      { label: "Duração do trecho (s)" },
    ],
    formula: "Complexos QRS contados × 60 ÷ duração do trecho",
    unit: "bpm",
    example: ["12", "10"],
    note: "A contagem estima a frequência elétrica no trecho escolhido. A frequência de pulso deve ser avaliada separadamente.",
    compute: (qrs, seconds) => (qrs / seconds) * 60,
  },
} satisfies Record<string, Formula>;

export type CardioCalculation = keyof typeof cardioFormulas;

export function calculateCardio(kind: CardioCalculation, inputs: string[]) {
  const definition: Formula = cardioFormulas[kind];
  if (inputs.length !== definition.fields.length)
    throw new Error("Preencha todos os campos.");
  const values = inputs.map((input, index) => {
    const field = definition.fields[index];
    const value = numberInput(input);
    if (value < 0 || (!field.zero && value === 0))
      throw new Error(
        field.zero
          ? "Não use valores negativos."
          : `Informe um valor maior que zero em ${field.label}.`,
      );
    if (field.integer && !Number.isSafeInteger(value))
      throw new Error("Informe o número inteiro de complexos QRS.");
    return value;
  });
  const value =
    "existing" in definition
      ? calculate(definition.existing, inputs).value
      : definition.compute(values[0], values[1]);
  if (!Number.isFinite(value))
    throw new Error(
      "Resultado fora do intervalo numérico. Confira os valores.",
    );
  return { value, unit: definition.unit };
}

export function cardioResultText(
  kind: CardioCalculation,
  value: number,
  unit: string,
) {
  const definition: Formula = cardioFormulas[kind];
  const magnitude = Math.abs(value);
  const signDisplay = definition.signed ? "exceptZero" : "auto";
  const number =
    magnitude >= 1e9 || (magnitude > 0 && magnitude < 0.005)
      ? new Intl.NumberFormat("pt-BR", {
          notation: "scientific",
          maximumSignificantDigits: 6,
          signDisplay,
        }).format(value)
      : new Intl.NumberFormat("pt-BR", {
          maximumFractionDigits: 2,
          minimumFractionDigits: definition.minimumDecimals ?? 0,
          signDisplay,
        }).format(value);
  return `${number} ${unit}`;
}
