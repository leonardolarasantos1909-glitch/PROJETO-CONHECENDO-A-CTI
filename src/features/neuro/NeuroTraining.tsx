import { useRef, useState, type FormEvent } from "react";
import Markdown from "react-markdown";

const optionKeys = ["A", "B", "C"];
const casePattern =
  /^\*\*(Caso \d+ — .+?)\.\*\* (.+?) A\) (.+?); B\) (.+?); C\) (.+?) \*\*Resposta ([ABC])\.\*\* (.+)$/;
const receiptLabels = ["Avaliação inicial", "Conferência dos dispositivos"];

function parseChecklist(markdown: string) {
  const groups = markdown.trim().split(/(?=^### )/m);
  return groups.map((group) => {
    const [heading, ...lines] = group.trim().split(/\r?\n/);
    const entries = lines.filter((line) => line.trim());
    if (
      !heading.startsWith("### ") ||
      !entries.length ||
      entries.some((line) => !line.startsWith("- "))
    ) {
      return null;
    }
    return {
      title: heading.slice(4),
      items: entries.map((line) => line.slice(2)),
    };
  });
}

export function NeuroChecklist({ markdown }: { markdown: string }) {
  const [checked, setChecked] = useState<string[]>([]);
  const parsed = parseChecklist(markdown);
  const groups = parsed.filter((group) => group !== null);
  if (groups.length !== parsed.length) {
    return (
      <div className="neuro-content">
        <Markdown>{markdown}</Markdown>
      </div>
    );
  }
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="neuro-checklist">
      <div className="neuro-progress">
        <p role="status">
          {checked.length} de {total} itens marcados
        </p>
        <progress
          value={checked.length}
          max={total}
          aria-label="Progresso do checklist"
        />
        <button
          type="button"
          className="secondary"
          disabled={!checked.length}
          onClick={() => setChecked([])}
        >
          Reiniciar checklist
        </button>
      </div>
      {groups.map((group, groupIndex) => (
        <fieldset key={group.title}>
          <legend>{group.title}</legend>
          {group.items.map((item, itemIndex) => {
            const id = `${groupIndex}-${itemIndex}`;
            const category =
              group.title === "Recebimento"
                ? receiptLabels[itemIndex]
                : undefined;
            return (
              <label key={id}>
                <input
                  type="checkbox"
                  checked={checked.includes(id)}
                  onChange={(event) => {
                    const selected = event.currentTarget.checked;
                    setChecked((previous) =>
                      selected
                        ? [...previous, id]
                        : previous.filter((value) => value !== id),
                    );
                  }}
                />
                <span>
                  {category && (
                    <>
                      <strong>{category}</strong>
                      <br />
                    </>
                  )}
                  {item}
                </span>
              </label>
            );
          })}
        </fieldset>
      ))}
    </div>
  );
}

type Attempt = { option: string; checked: boolean };

function parseCases(markdown: string) {
  return markdown
    .trim()
    .split(/\n\s*\n/)
    .map((entry) => {
      const match = entry.trim().match(casePattern);
      if (!match) return null;
      const [
        ,
        title,
        situation,
        optionA,
        optionB,
        optionC,
        answer,
        explanation,
      ] = match;
      return {
        title,
        situation,
        options: [optionA, optionB, optionC],
        answer,
        explanation,
      };
    });
}

export function NeuroCases({ markdown }: { markdown: string }) {
  const [current, setCurrent] = useState(0);
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const question = useRef<HTMLFieldSetElement>(null);
  const parsed = parseCases(markdown);
  const cases = parsed.filter((entry) => entry !== null);
  if (cases.length !== parsed.length) {
    return (
      <div className="neuro-content">
        <Markdown>{markdown}</Markdown>
      </div>
    );
  }

  const { title, situation, options, answer, explanation } = cases[current];
  const attempt = attempts[current];
  const checked = cases.filter((_, index) => attempts[index]?.checked).length;
  const correct = cases.filter(
    (item, index) =>
      attempts[index]?.checked && attempts[index]?.option === item.answer,
  ).length;

  function goTo(index: number) {
    setCurrent(index);
    requestAnimationFrame(() => question.current?.focus());
  }

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!attempt) return;
    setAttempts((previous) => ({
      ...previous,
      [current]: { ...attempt, checked: true },
    }));
  }

  return (
    <>
      <div className="neuro-progress">
        <p role="status">
          {checked === cases.length ? (
            <>
              <strong>Pontuação final</strong> · {correct} de {cases.length}{" "}
              acertos
            </>
          ) : (
            <>
              {checked} de {cases.length} casos corrigidos · {correct} acertos
            </>
          )}
        </p>
        <progress
          value={checked}
          max={cases.length}
          aria-label="Progresso dos casos"
        />
      </div>
      <form className="neuro-case" onSubmit={check}>
        <fieldset ref={question} tabIndex={-1}>
          <legend>{title}</legend>
          <p>{situation}</p>
          {options.map((option, index) => {
            const key = optionKeys[index];
            return (
              <label key={key}>
                <input
                  type="radio"
                  name="answer"
                  value={key}
                  checked={attempt?.option === key}
                  onChange={() =>
                    setAttempts((previous) => ({
                      ...previous,
                      [current]: { option: key, checked: false },
                    }))
                  }
                />
                <span>
                  {key}) {option}
                </span>
              </label>
            );
          })}
        </fieldset>
        <button
          type="submit"
          className="button"
          disabled={!attempt || attempt.checked}
        >
          Conferir resposta
        </button>
        {attempt?.checked && (
          <p role="status" className="neuro-case-result">
            <strong>
              {attempt.option === answer
                ? "Resposta correta."
                : `A resposta correta é ${answer}.`}
            </strong>{" "}
            {explanation}
          </p>
        )}
      </form>
      <div className="neuro-inline-links">
        {current > 0 && (
          <button
            type="button"
            className="secondary"
            onClick={() => goTo(current - 1)}
          >
            Caso anterior
          </button>
        )}
        {current < cases.length - 1 && (
          <button
            type="button"
            className="secondary"
            disabled={!attempt?.checked}
            onClick={() => goTo(current + 1)}
          >
            Próximo caso
          </button>
        )}
        {checked > 0 && (
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setAttempts({});
              goTo(0);
            }}
          >
            Repetir treinamento
          </button>
        )}
      </div>
    </>
  );
}
