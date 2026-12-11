import { useId, useRef, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { pdfReaderLink } from "../../pdf-catalog";
import {
  assessmentProgress,
  assessmentResult,
  makeAnnotation,
  visibleFields,
  type Assessment,
  type Choice,
  type Draft,
  type Field,
} from "./assessment-model";
import { scaleConsultationHref } from "./assessment-route";

export const reviewDate = "11 de dezembro de 2026";

function choiceText(choice: Choice) {
  return choice.points === undefined || choice.label === String(choice.points)
    ? choice.label
    : `${choice.points} · ${choice.label}`;
}

function ScaleField({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const details = field.hint ? `${id}-hint` : undefined;
  const signed = field.options?.some(
    ({ points }) => points !== undefined && points < 0,
  );
  return (
    <fieldset className="assessment-field" aria-describedby={details}>
      <legend>
        {field.label}
        {field.optional && <small>Opcional</small>}
      </legend>
      {field.hint && (
        <p id={details} className="assessment-muted">
          {field.hint}
        </p>
      )}
      {field.kind === "eva" ? (
        <div className="assessment-eva">
          <input
            aria-label={field.label}
            aria-valuetext={
              value === ""
                ? "Sem marca"
                : `${Number(value).toLocaleString("pt-BR")} de 100 unidades relativas`
            }
            className={value === "" ? "assessment-eva-unmarked" : undefined}
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={value || "50"}
            onChange={(event) => onChange(event.currentTarget.value)}
            onClick={(event) => {
              if (!value) onChange(event.currentTarget.value);
            }}
          />
          <div>
            <span>Sem dor</span>
            <span>Pior dor imaginável</span>
          </div>
          {!value && <p className="assessment-muted">Linha sem marca</p>}
        </div>
      ) : field.kind === "text" ? (
        <input
          aria-label={field.label}
          value={value}
          maxLength={250}
          autoComplete="off"
          onChange={(event) => onChange(event.currentTarget.value)}
        />
      ) : field.kind === "select" ? (
        <select
          aria-label={field.label}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
        >
          <option value="">Selecione</option>
          {field.options?.map((choice) => (
            <option value={choice.value} key={choice.value}>
              {choiceText(choice)}
            </option>
          ))}
        </select>
      ) : (
        <div
          className={`assessment-alternatives${field.options?.length === 11 ? " assessment-numeric" : ""}`}
        >
          {field.options?.map((choice) => (
            <label key={choice.value}>
              <input
                type="radio"
                name={id}
                value={choice.value}
                checked={value === choice.value}
                onChange={() => onChange(choice.value)}
              />
              {choice.points !== undefined && (
                <b>
                  {signed && choice.points > 0 ? "+" : ""}
                  {choice.points}
                </b>
              )}
              {choice.label !== String(choice.points) && (
                <span>{choice.label}</span>
              )}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}

export function AssessmentReferences({
  assessment,
}: {
  assessment: Assessment;
}) {
  return (
    <details className="assessment-panel assessment-references">
      <summary>Referências e revisão</summary>
      <p>
        Revisão editorial em {reviewDate}. A adoção clínica depende da versão
        autorizada e do protocolo institucional.
      </p>
      <ul>
        {assessment.references.map(({ label, href }) => (
          <li key={`${label}-${href}`}>
            <a {...pdfReaderLink(href)}>{label}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Annotation({
  title,
  caption,
  text,
  onChange,
}: {
  title: string;
  caption: string;
  text: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const input = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Avaliação copiada.");
    } catch {
      input.current?.focus();
      input.current?.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {}
      setStatus(
        copied
          ? "Avaliação copiada."
          : "Texto selecionado. Use o comando de copiar do dispositivo.",
      );
    }
  }

  return (
    <div className="assessment-annotation">
      <label htmlFor={id}>{title}</label>
      <textarea
        id={id}
        ref={input}
        rows={Math.min(12, Math.max(5, text.split("\n").length + 1))}
        value={text}
        spellCheck={false}
        onChange={(event) => {
          onChange(event.currentTarget.value);
          setStatus("");
        }}
      />
      <div className="assessment-actions">
        <button
          className="button"
          type="button"
          disabled={!text.trim()}
          onClick={() => void copy()}
        >
          <Copy size={17} aria-hidden="true" /> {caption}
        </button>
        <p role="status">{status}</p>
      </div>
    </div>
  );
}

export function AssessmentEditor({
  assessment,
  draft,
  onChange,
  onReset,
}: {
  assessment: Assessment;
  draft: Draft;
  onChange: (draft: Draft) => void;
  onReset: () => void;
}) {
  const id = useId();
  const fields = visibleFields(assessment, draft.answers);
  const { filled, total } = assessmentProgress(assessment, draft.answers);
  const result = assessmentResult(assessment, draft.answers);
  const changed =
    Object.values(draft.answers).some(Boolean) ||
    Boolean(draft.observations) ||
    draft.annotation !== undefined;
  const progressText = `${filled} de ${total} critérios obrigatórios preenchidos`;

  function setAnswer(field: Field, value: string) {
    const answers = { ...draft.answers, [field.id]: value };
    for (const other of assessment.fields) {
      if (other.visibleWhen && !other.visibleWhen(answers))
        delete answers[other.id];
    }
    onChange({ answers, observations: draft.observations });
  }

  return (
    <section
      className="assessment-panel assessment-editor"
      aria-labelledby={id}
    >
      <header className="assessment-heading">
        <div>
          <h2 id={id}>{assessment.title}</h2>
          <p>{assessment.purpose}</p>
        </div>
        <a className="secondary" href={scaleConsultationHref(assessment.id)}>
          Consultar escala
        </a>
      </header>
      <dl className="assessment-application">
        <div>
          <dt>Indicações</dt>
          <dd>{assessment.population}</dd>
        </div>
        <div>
          <dt>Limitações</dt>
          <dd>{assessment.limitations}</dd>
        </div>
      </dl>
      {assessment.steps?.length ? (
        <ol className="assessment-steps">
          {assessment.steps.map(({ title, detail }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      ) : null}
      <div className="assessment-progress">
        <progress
          aria-label="Progresso da avaliação"
          value={filled}
          max={total || 1}
        />
        <span role="status">{progressText}</span>
      </div>
      <div className="assessment-fields">
        {fields.map((field) => (
          <ScaleField
            key={field.id}
            field={field}
            value={draft.answers[field.id] ?? ""}
            onChange={(value) => setAnswer(field, value)}
          />
        ))}
      </div>
      <label className="assessment-observations">
        Observações opcionais
        <textarea
          rows={3}
          maxLength={900}
          value={draft.observations}
          onChange={(event) =>
            onChange({
              answers: draft.answers,
              observations: event.currentTarget.value,
            })
          }
        />
      </label>
      <div className="assessment-result" aria-live="polite">
        <h3>Resultado</h3>
        {result ? (
          <>
            {result.score !== undefined && (
              <strong className="assessment-score">{result.score}</strong>
            )}
            <p>{result.interpretation}</p>
          </>
        ) : (
          <p>
            {filled === total
              ? "Sem resultado aplicável aos critérios selecionados."
              : "Preencha os critérios obrigatórios para exibir o resultado."}
          </p>
        )}
      </div>
      {result && (
        <Annotation
          key={makeAnnotation(assessment, draft, result)}
          title="Anotação de enfermagem"
          caption="Copiar avaliação"
          text={draft.annotation ?? makeAnnotation(assessment, draft, result)}
          onChange={(annotation) => onChange({ ...draft, annotation })}
        />
      )}
      <button
        type="button"
        className="secondary assessment-reset"
        disabled={!changed}
        onClick={onReset}
      >
        <RotateCcw size={16} aria-hidden="true" /> Nova avaliação
      </button>
      <AssessmentReferences assessment={assessment} />
    </section>
  );
}
