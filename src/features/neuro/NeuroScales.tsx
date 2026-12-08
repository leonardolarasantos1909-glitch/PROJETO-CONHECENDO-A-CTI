import { useState, type ReactNode } from "react";
import { scales } from "../../scales";
import { numberInput } from "../calculator/calculations";
import "./neuro-scales.css";

const rassLevels =
  scales.find((scale) => scale.id === "rass")?.levelGuide ?? [];
const rassScore = (score: string) => Number(score.replace("−", "-"));

const glasgow = [
  {
    code: "O",
    label: "Abertura ocular",
    options: ["Ausente", "À pressão", "Ao som", "Espontânea"],
  },
  {
    code: "V",
    label: "Resposta verbal",
    options: ["Ausente", "Sons", "Palavras", "Confusa", "Orientada"],
  },
  {
    code: "M",
    label: "Resposta motora",
    options: [
      "Ausente",
      "Extensão",
      "Flexão anormal",
      "Flexão normal/retirada",
      "Localiza estímulo",
      "Obedece comandos",
    ],
  },
];

const nihssItems = [
  ["1a. Nível de consciência", 3],
  ["1b. Perguntas", 2],
  ["1c. Comandos", 2],
  ["2. Melhor olhar", 2],
  ["3. Campos visuais", 3],
  ["4. Paralisia facial", 3],
  ["5a. Motor do braço esquerdo", 4],
  ["5b. Motor do braço direito", 4],
  ["6a. Motor da perna esquerda", 4],
  ["6b. Motor da perna direita", 4],
  ["7. Ataxia dos membros", 2],
  ["8. Sensibilidade", 2],
  ["9. Melhor linguagem", 3],
  ["10. Disartria", 2],
  ["11. Extinção ou desatenção", 2],
] as const;

const fourItems = [
  ["Resposta ocular", 4],
  ["Resposta motora", 4],
  ["Reflexos de tronco", 4],
  ["Respiração", 4],
] as const;

const camFeatures = [
  "Mudança aguda ou flutuação",
  "Desatenção",
  "Alteração do nível de consciência",
  "Pensamento desorganizado",
] as const;
const pupilSides = ["direita", "esquerda"] as const;

function ScaleExercise({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details className="neuro-disclosure neuro-scale">
      <summary>{title}</summary>
      {children}
    </details>
  );
}

function Glasgow() {
  const [entries, setEntries] = useState<Record<string, string>>({});
  const scores = glasgow.map(({ code }) => entries[code] ?? "");
  const complete = scores.every(Boolean);
  const notTestable = scores.includes("nt");
  const components = scores
    .map(
      (score, index) =>
        `${glasgow[index].code}${score === "nt" ? "NT" : score || "—"}`,
    )
    .join(" ");

  return (
    <div className="tool-form neuro-scale-form">
      <p>
        Selecione os componentes do caso fictício. Em paciente com tubo
        orotraqueal, a resposta verbal é não testável.
      </p>
      <div className="neuro-scale-fields">
        {glasgow.map(({ code, label, options }) => (
          <label key={code}>
            {label}
            <select
              value={entries[code] ?? ""}
              onChange={(event) =>
                setEntries({ ...entries, [code]: event.target.value })
              }
            >
              <option value="">Selecione</option>
              {options.map((option, index) => (
                <option key={option} value={index + 1}>
                  {index + 1} · {option}
                </option>
              ))}
              <option value="nt">NT · Não testável</option>
            </select>
          </label>
        ))}
      </div>
      <output aria-live="polite">
        {components} ·{" "}
        {notTestable
          ? "Sem total por componente não testável."
          : complete
            ? `Total de ${scores.reduce((total, score) => total + Number(score), 0)}/15 pontos.`
            : "Preencha os três componentes para somar."}
      </output>
      <a href="https://www.glasgowcomascale.org/faq/">
        Consultar instruções da Glasgow
      </a>
    </div>
  );
}

function RassOptions() {
  return (
    <>
      <option value="">Selecione</option>
      {rassLevels.map(({ score, label }) => (
        <option key={score} value={rassScore(score)}>
          {score} · {label}
        </option>
      ))}
    </>
  );
}

function Rass() {
  const [value, setValue] = useState("");
  const level =
    value === ""
      ? undefined
      : rassLevels.find(({ score }) => rassScore(score) === Number(value));
  return (
    <div className="tool-form neuro-scale-form">
      <label>
        Nível de RASS
        <select
          value={value}
          onChange={(event) => setValue(event.target.value)}
        >
          <RassOptions />
        </select>
      </label>
      <output aria-live="polite">
        {level
          ? `RASS ${level.score} · ${level.label}. ${level.description}`
          : "Selecione um nível para consultar o critério."}
      </output>
      <a href="#escalas/rass">Consultar a RASS em Escalas clínicas</a>
    </div>
  );
}

function ScoreTally({
  title,
  items,
  reference,
}: {
  title: string;
  items: readonly (readonly [string, number])[];
  reference: string;
}) {
  const [entries, setEntries] = useState<Record<string, string>>({});
  const scores = items.flatMap(([label]) =>
    entries[label] ? [Number(entries[label])] : [],
  );
  const maximum = items.reduce((sum, [, points]) => sum + points, 0);

  return (
    <div className="tool-form neuro-scale-form">
      <p>
        Some as pontuações já atribuídas aos itens do caso fictício conforme o
        instrumento. Deixe em branco os itens sem pontuação numérica.
      </p>
      <div className="neuro-scale-fields">
        {items.map(([label, max]) => (
          <label key={label}>
            {label}
            <select
              value={entries[label] ?? ""}
              onChange={(event) =>
                setEntries({ ...entries, [label]: event.target.value })
              }
            >
              <option value="">Selecione</option>
              {Array.from({ length: max + 1 }, (_, score) => (
                <option key={score} value={score}>
                  {score}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <output aria-live="polite">
        {scores.length === items.length
          ? `${title} de ${scores.reduce((sum, score) => sum + score, 0)}/${maximum} pontos.`
          : `${scores.length} de ${items.length} itens preenchidos. O total exige todos os itens.`}
      </output>
      <a href={reference}>Consultar referência de {title}</a>
    </div>
  );
}

function CamIcu() {
  const [rass, setRass] = useState("");
  const [features, setFeatures] = useState<Record<string, string>>({});
  const notEvaluable = rass === "-4" || rass === "-5";
  const complete = camFeatures.every((feature) => features[feature]);
  const [acute, inattention, altered, disorganized] = camFeatures.map(
    (feature) => features[feature] === "yes",
  );
  const positive = acute && inattention && (altered || disorganized);

  return (
    <div className="tool-form neuro-scale-form">
      <label>
        Nível de RASS do caso
        <select
          value={rass}
          onChange={(event) => {
            setRass(event.target.value);
            setFeatures({});
          }}
        >
          <RassOptions />
        </select>
      </label>
      {rass && !notEvaluable && (
        <div className="neuro-scale-fields">
          {camFeatures.map((feature) => (
            <label key={feature}>
              {feature}
              <select
                value={features[feature] ?? ""}
                onChange={(event) =>
                  setFeatures({ ...features, [feature]: event.target.value })
                }
              >
                <option value="">Selecione</option>
                <option value="yes">Presente</option>
                <option value="no">Ausente</option>
              </select>
            </label>
          ))}
        </div>
      )}
      <output aria-live="polite">
        {notEvaluable
          ? "Não avaliável no caso simulado com RASS −4 ou −5."
          : rass && complete
            ? `Rastreio simulado ${positive ? "positivo" : "negativo"} para delirium.`
            : "Selecione o nível de RASS e os achados do caso fictício."}
      </output>
      <a href="https://recursos.opas.org.br/en/tools/delirium-assessment">
        Consultar instrumento CAM-ICU na OPAS
      </a>
    </div>
  );
}

function pupilSize(value: string) {
  try {
    const parsed = numberInput(value);
    return parsed > 0
      ? parsed.toLocaleString("pt-BR", { maximumSignificantDigits: 15 })
      : null;
  } catch {
    return null;
  }
}

function Pupils() {
  const [readings, setReadings] = useState({
    direita: { size: "", response: "" },
    esquerda: { size: "", response: "" },
  });
  const [symmetry, setSymmetry] = useState("");
  const rightSize = pupilSize(readings.direita.size);
  const leftSize = pupilSize(readings.esquerda.size);
  const rightResponse = readings.direita.response;
  const leftResponse = readings.esquerda.response;
  const complete =
    rightSize && leftSize && rightResponse && leftResponse && symmetry;

  return (
    <div className="tool-form neuro-scale-form">
      <p>
        Pratique o registro de diâmetro e fotorreação. Compare a simetria com o
        exame basal no contexto do caso.
      </p>
      <div className="neuro-scale-fields">
        {pupilSides.map((side) => (
          <fieldset key={side}>
            <legend>Pupila {side}</legend>
            <label>
              Diâmetro da pupila {side} (mm)
              <input
                inputMode="decimal"
                value={readings[side].size}
                onChange={(event) =>
                  setReadings({
                    ...readings,
                    [side]: { ...readings[side], size: event.target.value },
                  })
                }
              />
            </label>
            <label>
              Fotorreação da pupila {side}
              <select
                value={readings[side].response}
                onChange={(event) =>
                  setReadings({
                    ...readings,
                    [side]: { ...readings[side], response: event.target.value },
                  })
                }
              >
                <option value="">Selecione</option>
                <option value="presente">Presente</option>
                <option value="lenta">Lenta</option>
                <option value="ausente">Ausente</option>
                <option value="não avaliada">Não avaliada</option>
              </select>
            </label>
          </fieldset>
        ))}
      </div>
      <label>
        Simetria observada
        <select
          value={symmetry}
          onChange={(event) => setSymmetry(event.target.value)}
        >
          <option value="">Selecione</option>
          <option value="isocoria">Isocoria · diâmetros semelhantes</option>
          <option value="anisocoria">Anisocoria · diâmetros diferentes</option>
          <option value="não avaliada">Não avaliada</option>
        </select>
      </label>
      <output aria-live="polite">
        {complete
          ? `Pupila direita de ${rightSize} mm com fotorreação ${rightResponse}. Pupila esquerda de ${leftSize} mm com fotorreação ${leftResponse}. Simetria descrita como ${symmetry}.`
          : "Informe diâmetros positivos, fotorreação e simetria observada."}
      </output>
      <a href="#neuro/avaliacao">Consultar avaliação neurológica</a>
    </div>
  );
}

export function NeuroScales() {
  return (
    <div className="neuro-scale-tools">
      <h3>Exercícios de escalas e avaliação pupilar</h3>
      <p>
        Use apenas casos fictícios para praticar. Confira a aplicação dos
        instrumentos com a equipe responsável.
      </p>
      <ScaleExercise title="Glasgow (GCS)">
        <Glasgow />
      </ScaleExercise>
      <ScaleExercise title="RASS">
        <Rass />
      </ScaleExercise>
      <ScaleExercise title="NIHSS">
        <ScoreTally
          title="NIHSS"
          items={nihssItems}
          reference="https://www.ninds.nih.gov/health-information/stroke/assess-and-treat/nih-stroke-scale"
        />
      </ScaleExercise>
      <ScaleExercise title="FOUR Score">
        <ScoreTally
          title="FOUR"
          items={fourItems}
          reference="https://pubmed.ncbi.nlm.nih.gov/16178024/"
        />
      </ScaleExercise>
      <ScaleExercise title="CAM-ICU">
        <CamIcu />
      </ScaleExercise>
      <ScaleExercise title="Avaliação pupilar">
        <Pupils />
      </ScaleExercise>
    </div>
  );
}
