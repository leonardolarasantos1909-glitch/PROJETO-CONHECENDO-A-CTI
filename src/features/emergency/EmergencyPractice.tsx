import { useId, useState, type ReactNode } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useV2Study } from "../v2/study";

type ChecklistItem = { id: string; text: string };

export function TrainingChecklist({ items }: { items: readonly ChecklistItem[] }) {
  const [checked, setChecked] = useState<ReadonlySet<string>>(() => new Set());

  function toggle(id: string, selected: boolean) {
    setChecked(previous => {
      const next = new Set(previous);
      if (selected) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return (
    <>
      <div className="cti-emergency-checklist-summary">
        <p role="status">{checked.size} de {items.length} itens conferidos no exercício</p>
        <button className="secondary" type="button" disabled={!checked.size} onClick={() => setChecked(new Set())}>
          <RotateCcw size={16} aria-hidden="true" /> Limpar checklist
        </button>
      </div>
      <ul className="cti-emergency-checklist">
        {items.map(({ id, text }) => (
          <li key={id}>
            <label>
              <input type="checkbox" checked={checked.has(id)}
                onChange={event => toggle(id, event.currentTarget.checked)} />
              <span>{text}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}

export type PracticeQuestion = {
  prompt: string;
  options: readonly string[];
  correct: number;
  explanation: string;
};

export function TrainingExercise({ questions, renderOption }: {
  questions: readonly PracticeQuestion[];
  renderOption?: (questionIndex: number, optionIndex: number) => ReactNode;
}) {
  const id = useId();
  const { ready, recordQuiz } = useV2Study();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const question = questions[step];

  function restart() {
    setStep(0);
    setSelected(null);
    setChecked(false);
    setCorrectCount(0);
  }

  if (!question) {
    return (
      <div className="cti-emergency-result" role="status">
        <h3>Resultado do exercício</h3>
        <p>{correctCount} de {questions.length} respostas corretas.</p>
        <button className="secondary" type="button" onClick={restart}>
          <RotateCcw size={16} aria-hidden="true" /> Recomeçar exercício
        </button>
      </div>
    );
  }

  function checkAnswer() {
    if (selected === null || checked) return;
    const correct = selected === question.correct;
    setChecked(true);
    if (correct) setCorrectCount(previous => previous + 1);
    recordQuiz(correct);
  }

  function next() {
    setStep(previous => previous + 1);
    setSelected(null);
    setChecked(false);
  }

  return (
    <div className="cti-emergency-exercise">
      <p className="cti-emergency-progress">Pergunta {step + 1} de {questions.length}</p>
      <fieldset className={renderOption ? "cti-emergency-tray" : undefined}>
        <legend>{question.prompt}</legend>
        {question.options.map((option, optionIndex) => (
          <label className="cti-emergency-option" key={option}>
            <input type="radio" name={id} aria-label={option} checked={selected === optionIndex}
              disabled={checked} onChange={() => setSelected(optionIndex)} />
            <span>
              {renderOption?.(step, optionIndex)}
              {option}
            </span>
          </label>
        ))}
      </fieldset>
      {checked ? (
        <div className="cti-emergency-feedback">
          <div role="status">
            <strong>{selected === question.correct ? "Resposta correta" : "Resposta para revisão"}</strong>
            <p>{question.explanation}</p>
          </div>
          <button className="button" type="button" onClick={next}>
            {step + 1 === questions.length ? "Ver resultado" : "Próxima pergunta"}
          </button>
        </div>
      ) : (
        <button className="button" type="button" onClick={checkAnswer} disabled={selected === null || !ready}>
          <Check size={16} aria-hidden="true" /> Conferir resposta
        </button>
      )}
    </div>
  );
}
