import { useRef, useState, type FormEvent } from "react";
import { useV2Study } from "../v2/study";

export type ChecklistGroup = {
  title: string;
  items: { text: string; label?: string }[];
};

export type TrainingCase = {
  title: string;
  situation: string;
  options: string[];
  answer: string;
  explanation: string;
};

const optionKeys = ["A", "B", "C", "D"];

export function SpecialtyChecklist({ groups }: { groups: ChecklistGroup[] }) {
  const [checked, setChecked] = useState<string[]>([]);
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
          {group.items.map(({ text, label }, itemIndex) => {
            const id = `${groupIndex}-${itemIndex}`;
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
                  {label && (
                    <>
                      <strong>{label}</strong>
                      <br />
                    </>
                  )}
                  {text}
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

export function SpecialtyCases({ cases }: { cases: TrainingCase[] }) {
  const { recordQuiz } = useV2Study();
  const [current, setCurrent] = useState(0);
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const question = useRef<HTMLFieldSetElement>(null);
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
    if (!attempt || attempt.checked) return;
    recordQuiz(attempt.option === answer);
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
