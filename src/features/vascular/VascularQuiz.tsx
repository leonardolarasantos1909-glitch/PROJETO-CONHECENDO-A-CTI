import { useId, useRef, useState, type FormEvent } from "react";
import { useV2Study } from "../v2/study";
import { VascularArt } from "./VascularArt";
import {
  vascularLevels,
  vascularQuestionBank,
  type VascularLevel,
  type VascularQuestion,
} from "./vascular-questions";
import "./vascular-quiz.css";

const levels = Object.keys(vascularLevels) as VascularLevel[];
const references = "#acessos-vasculares/referencias?ref=";
const questionCount = levels.reduce(
  (total, level) => total + vascularQuestionBank[level].length,
  0,
);

type Progress = {
  index: number;
  choice?: number;
  answers: Partial<Record<string, number>>;
  reviewing: boolean;
};

const initialProgress: Progress = { index: 0, answers: {}, reviewing: false };

function ReferenceLink({ question }: { question: VascularQuestion }) {
  return <a href={references + question.ref}>Consultar referência</a>;
}

export function VascularQuiz() {
  const { recordQuiz } = useV2Study();
  const promptHeading = useRef<HTMLHeadingElement>(null);
  const answerGroup = useId();
  const [level, setLevel] = useState<VascularLevel>("basico");
  const [progress, setProgress] = useState<
    Partial<Record<VascularLevel, Progress>>
  >({});
  const current = progress[level] ?? initialProgress;
  const questions = vascularQuestionBank[level];
  const question = questions[current.index];
  const answer = current.answers[question.id];
  const answered = answer !== undefined;
  const checked = Object.keys(current.answers).length;
  const mistakes = questions.filter(
    ({ id, answer: correct }) =>
      current.answers[id] !== undefined && current.answers[id] !== correct,
  );
  const score = checked - mistakes.length;
  const finished = checked === questions.length;
  const atLast = current.index === questions.length - 1;

  function update(next: Progress) {
    setProgress((previous) => ({ ...previous, [level]: next }));
  }

  function focusPrompt() {
    requestAnimationFrame(() => promptHeading.current?.focus());
  }

  function goTo(index: number) {
    update({ ...current, index, choice: undefined, reviewing: false });
    focusPrompt();
  }

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (answered || current.choice === undefined) return;
    recordQuiz(current.choice === question.answer);
    update({
      ...current,
      answers: { ...current.answers, [question.id]: current.choice },
    });
  }

  function openReview() {
    update({ ...current, reviewing: true });
    focusPrompt();
  }

  return (
    <section className="vascular-quiz" aria-labelledby={`${answerGroup}-title`}>
      <h2 id={`${answerGroup}-title`}>Que acesso é esse?</h2>
      <p>
        {questionCount} questões em cenários fictícios. Use os esquemas para
        estudar as características dos acessos e confirme a identificação de
        dispositivos reais pela documentação.
      </p>
      <div
        className="vascular-quiz-actions"
        role="group"
        aria-label="Nível de dificuldade"
      >
        {levels.map((value) => (
          <button
            key={value}
            type="button"
            className="secondary"
            aria-pressed={level === value}
            onClick={() => setLevel(value)}
          >
            {vascularLevels[value]}
          </button>
        ))}
      </div>
      <div className="vascular-quiz-progress">
        <progress
          max={questions.length}
          value={checked}
          aria-label={`Progresso no nível ${vascularLevels[level]}`}
        />
        <p role="status">
          {checked} de {questions.length} respondidas · {score} acertos
          {finished &&
            ` · ${Math.round((score / questions.length) * 100)}% de acerto`}
        </p>
      </div>
      {current.reviewing ? (
        <section className="vascular-quiz-card">
          <h3 ref={promptHeading} tabIndex={-1}>
            {finished ? "Resultado e revisão dos erros" : "Revisão dos erros"}
          </h3>
          {mistakes.length ? (
            <ol className="vascular-quiz-mistakes">
              {mistakes.map((missed) => (
                <li key={missed.id}>
                  <h4>{missed.title}</h4>
                  <p>{missed.situation}</p>
                  <p>
                    <strong>Sua resposta.</strong>{" "}
                    {missed.options[current.answers[missed.id]!]}
                  </p>
                  <p>
                    <strong>Resposta correta.</strong>{" "}
                    {missed.options[missed.answer]}
                  </p>
                  <p>{missed.explanation}</p>
                  <ReferenceLink question={missed} />
                </li>
              ))}
            </ol>
          ) : (
            <p>Você acertou todas as questões respondidas neste nível.</p>
          )}
          <div className="vascular-quiz-actions">
            <button
              type="button"
              className="secondary"
              onClick={() => goTo(current.index)}
            >
              Voltar às questões
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                update(initialProgress);
                focusPrompt();
              }}
            >
              Reiniciar nível
            </button>
          </div>
        </section>
      ) : (
        <section className="vascular-quiz-card">
          <p className="vascular-quiz-count">
            Questão {current.index + 1} de {questions.length}
          </p>
          <h3 id={`${answerGroup}-question`} ref={promptHeading} tabIndex={-1}>
            {question.title}
          </h3>
          <p>{question.situation}</p>
          {question.device && (
            <div className="vascular-quiz-art">
              <VascularArt
                id={question.device}
                title="Dispositivo esquemático do caso"
                compact
              />
            </div>
          )}
          <form className="vascular-quiz-form" onSubmit={check}>
            <fieldset
              disabled={answered}
              aria-labelledby={`${answerGroup}-choices ${answerGroup}-question`}
            >
              <legend id={`${answerGroup}-choices`}>
                Escolha uma resposta
              </legend>
              {question.options.map((option, index) => (
                <label key={option}>
                  <input
                    type="radio"
                    name={answerGroup}
                    checked={index === (answer ?? current.choice)}
                    onChange={() => update({ ...current, choice: index })}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </fieldset>
            <div className="vascular-quiz-actions">
              <button
                type="submit"
                className="button"
                disabled={answered || current.choice === undefined}
              >
                Conferir resposta
              </button>
              {current.index > 0 && (
                <button
                  type="button"
                  className="secondary"
                  onClick={() => goTo(current.index - 1)}
                >
                  Questão anterior
                </button>
              )}
              <button
                type="button"
                className="secondary"
                disabled={!answered}
                onClick={() =>
                  atLast ? openReview() : goTo(current.index + 1)
                }
              >
                {atLast ? "Ver resultado" : "Próxima questão"}
              </button>
              {checked > 0 && !atLast && (
                <button
                  type="button"
                  className="secondary"
                  onClick={openReview}
                >
                  Revisar erros
                </button>
              )}
            </div>
          </form>
          <div aria-live="polite">
            {answered && (
              <div className="vascular-quiz-feedback">
                <p>
                  <strong>
                    {answer === question.answer
                      ? "Resposta correta."
                      : "Resposta incorreta."}
                  </strong>{" "}
                  {question.options[question.answer]}
                </p>
                <p>{question.explanation}</p>
                <ReferenceLink question={question} />
              </div>
            )}
          </div>
        </section>
      )}
    </section>
  );
}
