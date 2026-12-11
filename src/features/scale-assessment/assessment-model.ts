export type Answers = Record<string, string>;

export type Choice = { value: string; label: string; points?: number };

export type Field = {
  id: string;
  label: string;
  options?: readonly Choice[];
  kind?: "radio" | "select" | "eva" | "text";
  hint?: string;
  optional?: boolean;
  visibleWhen?: (answers: Answers) => boolean;
};

export type Result = { score?: string; interpretation: string };

export type Assessment = {
  id: string;
  label: string;
  title: string;
  purpose: string;
  population: string;
  limitations: string;
  fields: readonly Field[];
  references: readonly { label: string; href: string }[];
  steps?: readonly { title: string; detail: string }[];
  evaluate: (answers: Answers) => Result | null;
  theoryHref?: string;
};

export type Draft = {
  answers: Answers;
  observations: string;
  annotation?: string;
};

export const emptyDraft: Draft = { answers: {}, observations: "" };

export function visibleFields(assessment: Assessment, answers: Answers) {
  return assessment.fields.filter(
    ({ visibleWhen }) => !visibleWhen || visibleWhen(answers),
  );
}

export function fieldFilled(field: Field, value: string | undefined) {
  if (!value?.trim()) return false;
  if (field.options)
    return field.options.some((option) => option.value === value);
  if (field.kind === "eva")
    return (
      /^\d+(?:\.\d+)?$/.test(value) &&
      Number(value) >= 0 &&
      Number(value) <= 100
    );
  return true;
}

export function assessmentProgress(assessment: Assessment, answers: Answers) {
  const required = visibleFields(assessment, answers).filter(
    ({ optional }) => !optional,
  );
  return {
    filled: required.filter((field) => fieldFilled(field, answers[field.id]))
      .length,
    total: required.length,
  };
}

export function assessmentResult(assessment: Assessment, answers: Answers) {
  const { filled, total } = assessmentProgress(assessment, answers);
  return filled === total ? assessment.evaluate(answers) : null;
}

export function makeAnnotation(
  assessment: Assessment,
  draft: Draft,
  result: Result,
) {
  const findings = visibleFields(assessment, draft.answers).flatMap((field) => {
    const value = draft.answers[field.id];
    if (!fieldFilled(field, value)) return [];
    const choice = field.options?.find((entry) => entry.value === value);
    const detail =
      choice?.label ??
      (field.kind === "eva"
        ? `${Number(value).toLocaleString("pt-BR")} em 100 unidades relativas`
        : value.trim());
    return [
      `${field.label} · ${detail}${choice?.points === undefined ? "" : ` (${choice.points} ${Math.abs(choice.points) === 1 ? "ponto" : "pontos"})`}`,
    ];
  });
  const observations = draft.observations.trim();
  return [
    `${assessment.title}${result.score === undefined ? "" : ` · ${result.score}`}.`,
    findings.join("\n"),
    result.interpretation,
    observations && `Observações · ${observations}`,
  ]
    .filter(Boolean)
    .join("\n");
}
