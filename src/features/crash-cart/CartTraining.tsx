import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useV2Study } from "../v2/study";
import { CartDiagram } from "./CartDiagram";
import { CartMaterialArt } from "./CartMaterialArt";
import {
  applicability,
  cartActionCodes,
  cartItems,
  cartRoute,
  cartUnits,
  compartments,
  type CartItem,
} from "./cart-data";
import {
  conferenceQuestions,
  divergences,
  locationQuestions,
  restrictedLocationQuestions,
} from "./cart-training";
import "./cart-training.css";

type Difficulty = keyof typeof locationQuestions;
type LocationMode = "treino" | "desafio";

const difficulties: Record<Difficulty, { label: string; seconds: number }> = {
  inicial: { label: "Inicial", seconds: 35 },
  intermediario: { label: "Intermediário", seconds: 30 },
  avancado: { label: "Avançado", seconds: 25 },
};

type GameQuestion = { item: CartItem; situation: string };
type Game = {
  questions: GameQuestion[];
  index: number;
  answers: (string | null)[];
  deadline: number | null;
};

const itemsById = new Map(cartItems.map((item) => [item.id, item]));
const noCode = "sem-codigo";
const noCodeText = "Sem código específico no quadro de referência";

function materialQuestions(
  difficulty: Difficulty,
  unit: string,
  number: string,
) {
  const entries =
    difficulty === "avancado"
      ? [...locationQuestions[difficulty], ...restrictedLocationQuestions]
      : locationQuestions[difficulty];

  return entries.flatMap(({ itemId, situation }) => {
    const item = itemsById.get(itemId);
    if (!item || applicability(item, unit, number) !== "applies") return [];
    return [{ item, situation }];
  });
}

function percentage(count: number, total: number) {
  return total ? Math.round((count * 100) / total) : 0;
}

function FindMaterial() {
  const { recordQuiz } = useV2Study();
  const settingsId = useId();
  const questionTitle = useRef<HTMLHeadingElement>(null);
  const reportedAnswers = useRef(0);
  const [mode, setMode] = useState<LocationMode>("treino");
  const [difficulty, setDifficulty] = useState<Difficulty>("inicial");
  const [unit, setUnit] = useState("");
  const [cartNumber, setCartNumber] = useState("");
  const [game, setGame] = useState<Game | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const deadline = game?.deadline;
  const seconds = difficulties[difficulty].seconds;

  useEffect(() => {
    if (!game || reportedAnswers.current >= game.answers.length) return;
    const previousCount = reportedAnswers.current;
    reportedAnswers.current = game.answers.length;
    for (const [offset, response] of game.answers.slice(previousCount).entries()) {
      if (response === null) continue;
      const { item } = game.questions[previousCount + offset];
      recordQuiz(response === item.compartmentId);
    }
  }, [game, recordQuiz]);

  useEffect(() => {
    if (deadline == null) return;

    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        setGame((current) => {
          if (!current || current.deadline !== deadline) return current;
          return {
            ...current,
            answers: [...current.answers, null],
            deadline: null,
          };
        });
      }
    }, 200);

    return () => window.clearInterval(timer);
  }, [deadline]);

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const questions = materialQuestions(difficulty, unit, cartNumber);
    if (!questions.length) return;
    reportedAnswers.current = 0;
    setSecondsLeft(seconds);
    setGame({
      questions,
      index: 0,
      answers: [],
      deadline: mode === "desafio" ? Date.now() + seconds * 1000 : null,
    });
    requestAnimationFrame(() => questionTitle.current?.focus());
  }

  function answer(compartment: string) {
    const now = Date.now();

    setGame((current) => {
      if (!current || current.answers.length > current.index) return current;
      const answer =
        current.deadline !== null && now >= current.deadline
          ? null
          : compartment;
      return {
        ...current,
        answers: [...current.answers, answer],
        deadline: null,
      };
    });
  }

  function nextQuestion() {
    const nextDeadline =
      mode === "desafio" ? Date.now() + seconds * 1000 : null;
    setSecondsLeft(seconds);
    setGame((current) => {
      if (!current || current.answers.length <= current.index) return current;
      const index = current.index + 1;
      return {
        ...current,
        index,
        deadline: index < current.questions.length ? nextDeadline : null,
      };
    });
    requestAnimationFrame(() => questionTitle.current?.focus());
  }

  const selectedUnit = cartUnits.find(({ id }) => id === unit)?.label;
  const currentQuestion = game?.questions[game.index];
  const corrected = game && game.answers.length > game.index;
  const selection = game && game.answers[game.index];

  const score =
    game?.answers.filter(
      (response, index) =>
        response === game.questions[index].item.compartmentId,
    ).length ?? 0;

  return (
    <section className="cart-training" aria-labelledby="cart-find-heading">
      <h2 id="cart-find-heading">Encontre o material</h2>
      <p>
        Localize materiais em situações fictícias. As respostas seguem a
        planilha e a seleção de unidade se aplica aos itens com restrição.
      </p>

      {!game ? (
        <form className="cart-training-settings" onSubmit={start}>
          <fieldset>
            <legend>Modo de jogo</legend>
            <div className="cart-training-options">
              <label>
                <input
                  type="radio"
                  name={settingsId}
                  value="treino"
                  checked={mode === "treino"}
                  onChange={() => setMode("treino")}
                />
                Treinamento sem cronômetro
              </label>
              <label>
                <input
                  type="radio"
                  name={settingsId}
                  value="desafio"
                  checked={mode === "desafio"}
                  onChange={() => setMode("desafio")}
                />
                Desafio cronometrado
              </label>
            </div>
          </fieldset>
          <div className="cart-training-fields">
            <label>
              Dificuldade
              <select
                value={difficulty}
                onChange={(event) =>
                  setDifficulty(event.target.value as Difficulty)
                }
              >
                {Object.entries(difficulties).map(([id, { label }]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Unidade do cenário
              <select
                value={unit}
                onChange={(event) => {
                  setUnit(event.target.value);
                  setCartNumber("");
                }}
              >
                <option value="">Treinar com itens sem restrição</option>
                {cartUnits.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            {unit === "bl16" && (
              <label>
                Número fictício do carrinho
                <select
                  value={cartNumber}
                  onChange={(event) => setCartNumber(event.target.value)}
                >
                  <option value="">Outro número ou sem informação</option>
                  <option value="5">Carrinho nº 5</option>
                </select>
              </label>
            )}
          </div>
          {mode === "desafio" && <p>{seconds} segundos por material.</p>}
          <button className="button" type="submit">
            Iniciar jogo
          </button>
        </form>
      ) : currentQuestion ? (
        <div className="cart-training-round">
          <header className="cart-training-metrics">
            <p>
              Material {game.index + 1} de {game.questions.length}
            </p>
            <p>
              Pontuação {score} · {percentage(score, game.answers.length)}% de
              acertos
            </p>
            {game.deadline !== null && (
              <p role="timer">{secondsLeft} s restantes</p>
            )}
          </header>
          <div>
            <p className="cart-training-context">
              {difficulties[difficulty].label} ·{" "}
              {selectedUnit ?? "Itens sem restrição por unidade"}
            </p>
            <p>{currentQuestion.situation}</p>
            <h3 ref={questionTitle} tabIndex={-1}>
              {currentQuestion.item.item}
            </h3>
            {!corrected && <p>Escolha o compartimento no carrinho.</p>}
          </div>
          <CartDiagram
            selected={
              corrected ? currentQuestion.item.compartmentId : undefined
            }
            onSelect={answer}
            disabled={Boolean(corrected)}
          />
          <div aria-live="polite">
            {corrected && (
              <div className="cart-training-feedback">
                <div className="cart-training-result-text">
                  <h3>
                    {selection === currentQuestion.item.compartmentId
                      ? "Resposta correta"
                      : selection === null
                        ? "Tempo esgotado"
                        : "Resposta incorreta"}
                  </h3>
                  <p>
                    A planilha registra{" "}
                    <strong>{currentQuestion.item.item}</strong> em{" "}
                    <strong>{currentQuestion.item.compartmentName}</strong>, na
                    página {currentQuestion.item.pagina_fonte}.
                  </p>
                  <p>
                    Quantidade padronizada ·{" "}
                    {currentQuestion.item.quantidade_padrao}
                  </p>
                  <a
                    className="cart-training-material-link"
                    href={`${cartRoute}/atlas/${currentQuestion.item.id}`}
                  >
                    Consultar ficha no atlas
                  </a>
                </div>
                <CartMaterialArt item={currentQuestion.item} />
              </div>
            )}
          </div>
          <div className="cart-training-actions">
            {corrected && (
              <button type="button" className="button" onClick={nextQuestion}>
                {game.index + 1 === game.questions.length
                  ? "Ver resultado"
                  : "Próximo material"}
              </button>
            )}
            <button
              type="button"
              className="secondary"
              onClick={() => setGame(null)}
            >
              Voltar às opções
            </button>
          </div>
        </div>
      ) : (
        <div className="cart-training-round">
          <h3 ref={questionTitle} tabIndex={-1}>
            Resultado do jogo
          </h3>
          <p>
            <strong>
              {score} de {game.questions.length} acertos
            </strong>{" "}
            · {percentage(score, game.questions.length)}%
          </p>
          {score < game.questions.length && (
            <div>
              <h4>Revisão dos erros</h4>
              <ul className="cart-training-review">
                {game.questions.map(({ item }, index) => {
                  const response = game.answers[index];
                  if (response === item.compartmentId) return null;
                  const attempted = compartments.find(
                    ({ id }) => id === response,
                  )?.nome;
                  return (
                    <li key={item.id}>
                      <strong>{item.item}</strong>
                      {attempted && (
                        <p>Compartimento escolhido · {attempted}</p>
                      )}
                      <p>
                        Localização correta · {item.compartmentName} · página{" "}
                        {item.pagina_fonte}
                      </p>
                      {response === null && (
                        <p>Tempo esgotado nessa pergunta.</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="cart-training-actions">
            <button
              type="button"
              className="button"
              onClick={() => setGame(null)}
            >
              Jogar novamente
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function ConferenceSimulator() {
  const { recordQuiz } = useV2Study();
  const caseTitle = useRef<HTMLHeadingElement>(null);
  const [index, setIndex] = useState(0);
  const [divergence, setDivergence] = useState("");
  const [code, setCode] = useState("");
  const [results, setResults] = useState<boolean[]>([]);
  const current = conferenceQuestions[index];
  const corrected = results.length > index;
  const correct = results.filter(Boolean).length;

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current || corrected || !divergence || !code) return;
    const isCorrect = divergence === current.divergence && code === current.code;
    recordQuiz(isCorrect);
    setResults((previous) => [...previous, isCorrect]);
  }

  function proceed(nextIndex: number) {
    setIndex(nextIndex);
    setDivergence("");
    setCode("");
    requestAnimationFrame(() => caseTitle.current?.focus());
  }

  const answerCode =
    current && cartActionCodes.find((entry) => entry.code === current.code);

  return (
    <section
      className="cart-training"
      aria-labelledby="cart-conference-heading"
    >
      <h2 id="cart-conference-heading">Simulador de conferência</h2>
      <p>
        Exercício com casos fictícios. Identifique a divergência e selecione o
        código de ação quando o cenário corresponder ao quadro da planilha. As
        respostas são apenas para estudo.
      </p>

      {current ? (
        <div className="cart-training-round">
          <h3 ref={caseTitle} tabIndex={-1}>
            Caso {index + 1} de {conferenceQuestions.length}
          </h3>
          <p>{current.situation}</p>
          <form className="cart-training-settings" onSubmit={check}>
            <fieldset className="cart-training-fields" disabled={corrected}>
              <legend>Classificação da situação</legend>
              <label>
                Divergência identificada
                <select
                  value={divergence}
                  onChange={(event) => setDivergence(event.target.value)}
                >
                  <option value="">Selecione a divergência</option>
                  {Object.entries(divergences).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Código de ação da planilha
                <select
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                >
                  <option value="">Selecione o código</option>
                  {cartActionCodes.map((entry) => (
                    <option key={entry.code} value={entry.code}>
                      {entry.code} · {entry.label}
                    </option>
                  ))}
                  <option value={noCode}>{noCodeText}</option>
                </select>
              </label>
            </fieldset>
            {!corrected && (
              <button
                type="submit"
                className="button"
                disabled={!divergence || !code}
              >
                Conferir resposta
              </button>
            )}
          </form>

          <div aria-live="polite">
            {corrected && (
              <div className="cart-training-feedback">
                <div className="cart-training-result-text">
                  <h4>
                    {results[index]
                      ? "Resposta correta"
                      : "Revise sua resposta"}
                  </h4>
                  <p>
                    <strong>{divergences[current.divergence]}</strong>
                  </p>
                  <p>
                    {answerCode
                      ? `Código ${answerCode.code} · ${answerCode.label}`
                      : noCodeText}
                  </p>
                  <p>{current.explanation}</p>
                </div>
              </div>
            )}
          </div>

          {corrected && (
            <div className="cart-training-actions">
              <button
                type="button"
                className="button"
                onClick={() => proceed(index + 1)}
              >
                {index + 1 === conferenceQuestions.length
                  ? "Ver resultado"
                  : "Próximo caso"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="cart-training-round">
          <h3 ref={caseTitle} tabIndex={-1}>
            Resultado da conferência simulada
          </h3>
          <p>
            {correct} de {conferenceQuestions.length} casos corretos
          </p>
          <div className="cart-training-actions">
            <button
              type="button"
              className="button"
              onClick={() => {
                setResults([]);
                proceed(0);
              }}
            >
              Recomeçar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export function CartTraining({
  mode,
}: {
  mode: "localizacao" | "conferencia";
}) {
  return mode === "localizacao" ? <FindMaterial /> : <ConferenceSimulator />;
}
