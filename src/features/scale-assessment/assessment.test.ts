import { describe, expect, it } from "vitest";
import { cardioAssessments } from "./cardio-assessments";
import { coreAssessments } from "./core-assessments";
import { neuroAssessments } from "./neuro-assessments";
import {
  assessmentProgress,
  assessmentResult,
  makeAnnotation,
  type Answers,
} from "./assessment-model";

const instruments = [
  ...coreAssessments,
  ...neuroAssessments,
  ...cardioAssessments,
];

function findInstrument(id: string) {
  const instrument = instruments.find((item) => item.id === id);
  if (!instrument) throw new Error(`Escala fora do catálogo: ${id}`);
  return instrument;
}

function evaluate(id: string, answers: Answers) {
  return findInstrument(id).evaluate(answers);
}

function bps(face: string, arms: string, ventilator: string): Answers {
  return {
    ventilacao: "sim",
    "expressao-facial": face,
    "membros-superiores": arms,
    "adaptacao-ventilacao": ventilator,
  };
}

function painad(values: string[]): Answers {
  const ids = [
    "respiracao",
    "vocalizacao",
    "expressao-facial",
    "linguagem-corporal",
    "consolabilidade",
  ];
  return Object.fromEntries(ids.map((id, index) => [id, values[index]]));
}

const nihssMaximum: Answers = {
  consciencia: "3",
  perguntas: "2",
  comandos: "2",
  olhar: "2",
  "campos-visuais": "3",
  face: "3",
  "braco-esq": "4",
  "braco-dir": "4",
  "perna-esq": "4",
  "perna-dir": "4",
  ataxia: "2",
  sensibilidade: "2",
  linguagem: "3",
  disartria: "2",
  desatencao: "2",
};
const nihssMinimum = Object.fromEntries(
  Object.keys(nihssMaximum).map((id) => [id, "0"]),
);

describe("Avaliação de escalas clínicas", () => {
  it("mantém identificadores únicos e nenhuma escala preenchida inicialmente", () => {
    expect(new Set(instruments.map(({ id }) => id)).size).toBe(
      instruments.length,
    );
    for (const { id, fields } of instruments) {
      expect(new Set(fields.map((field) => field.id)).size).toBe(fields.length);
      expect(evaluate(id, {}), id).toBeNull();
    }
  });

  it.each<[string, Answers, string]>([
    ["glasgow", { ocular: "1", verbal: "1", motor: "1" }, "3/15"],
    ["glasgow", { ocular: "3", verbal: "4", motor: "5" }, "12/15"],
    ["glasgow", { ocular: "4", verbal: "5", motor: "6" }, "15/15"],
    ["rass", { nivel: "-5" }, "−5"],
    ["rass", { nivel: "-2", meta: "0" }, "−2"],
    ["rass", { nivel: "0", meta: "-1" }, "0"],
    ["rass", { nivel: "4" }, "+4"],
    ["eva", { marca: "0" }, "0/100"],
    ["eva", { marca: "63" }, "63/100"],
    ["eva", { marca: "100" }, "100/100"],
    ["evn", { intensidade: "0" }, "0/10"],
    ["evn", { intensidade: "4" }, "4/10"],
    ["evn", { intensidade: "10" }, "10/10"],
    ["bps", bps("1", "1", "1"), "3/12"],
    ["bps", bps("2", "3", "4"), "9/12"],
    ["bps", bps("4", "4", "4"), "12/12"],
    ["painad", painad(["0", "0", "0", "0", "0"]), "0/10"],
    ["painad", painad(["2", "1", "0", "1", "2"]), "6/10"],
    ["painad", painad(["2", "2", "2", "2", "2"]), "10/10"],
    [
      "glasgow-pupilar",
      {
        ocular: "1",
        verbal: "1",
        motor: "1",
        "pupila-direita": "nao-reagente",
        "pupila-esquerda": "nao-reagente",
      },
      "1/15",
    ],
    [
      "glasgow-pupilar",
      {
        ocular: "4",
        verbal: "5",
        motor: "6",
        "pupila-direita": "reagente",
        "pupila-esquerda": "nao-reagente",
      },
      "14/15",
    ],
    [
      "glasgow-pupilar",
      {
        ocular: "4",
        verbal: "5",
        motor: "6",
        "pupila-direita": "reagente",
        "pupila-esquerda": "reagente",
      },
      "15/15",
    ],
    ["nihss", nihssMinimum, "0/42"],
    ["nihss", { ...nihssMinimum, "braco-esq": "2", "perna-dir": "1" }, "3/42"],
    ["nihss", nihssMaximum, "42/42"],
    [
      "four",
      { ocular: "0", motora: "0", tronco: "0", respiracao: "0" },
      "0/16",
    ],
    [
      "four",
      { ocular: "2", motora: "3", tronco: "3", respiracao: "2" },
      "10/16",
    ],
    [
      "four",
      { ocular: "4", motora: "4", tronco: "4", respiracao: "4" },
      "16/16",
    ],
    ["killip", { classe: "I" }, "I"],
    ["killip", { classe: "II" }, "II"],
    ["killip", { classe: "IV" }, "IV"],
    ["nyha", { classe: "I" }, "I"],
    ["nyha", { classe: "III" }, "III"],
    ["nyha", { classe: "IV" }, "IV"],
    ["scai", { estagio: "A" }, "A"],
    ["scai", { estagio: "C" }, "C"],
    ["scai", { estagio: "E" }, "E"],
    [
      "cpot",
      {
        contexto: "ventilacao",
        face: "0",
        movimento: "0",
        tensao: "0",
        ventilacao: "0",
      },
      "0/8",
    ],
    [
      "cpot",
      {
        contexto: "vocalizacao",
        face: "1",
        movimento: "1",
        tensao: "1",
        vocalizacao: "2",
        ventilacao: "0",
      },
      "5/8",
    ],
    [
      "cpot",
      {
        contexto: "ventilacao",
        face: "2",
        movimento: "2",
        tensao: "2",
        ventilacao: "2",
      },
      "8/8",
    ],
  ])("calcula %s com os achados %j", (id, answers, score) => {
    expect(evaluate(id, answers)).toMatchObject({ score });
  });

  it.each<[string, Answers]>([
    ["glasgow", { ocular: "4", verbal: "5" }],
    ["glasgow", { ocular: "5", verbal: "5", motor: "6" }],
    ["rass", { meta: "0" }],
    ["rass", { nivel: "-6" }],
    ["eva", { marca: "-1" }],
    ["eva", { marca: "100.1" }],
    ["evn", { intensidade: "4.5" }],
    ["evn", { intensidade: "11" }],
    [
      "bps",
      { ventilacao: "sim", "expressao-facial": "1", "membros-superiores": "1" },
    ],
    ["bps", { ...bps("1", "1", "1"), ventilacao: "nao" }],
    ["bps", bps("0", "1", "1")],
    [
      "painad",
      {
        respiracao: "0",
        vocalizacao: "0",
        "expressao-facial": "0",
        "linguagem-corporal": "0",
      },
    ],
    ["painad", painad(["0", "0", "3", "0", "0"])],
    [
      "glasgow-pupilar",
      { ocular: "4", verbal: "5", motor: "6", "pupila-direita": "reagente" },
    ],
    ["nihss", { ...nihssMinimum, face: "4" }],
    ["four", { ocular: "0", motora: "0", tronco: "0", respiracao: "5" }],
    ["cam-icu", { rass: "0", flutuacao: "sim" }],
    [
      "cam-icu",
      { rass: "-6", flutuacao: "sim", desatencao: "sim", pensamento: "sim" },
    ],
    ["killip", { classe: "V" }],
    ["nyha", { classe: "0" }],
    ["scai", { estagio: "F" }],
    [
      "cpot",
      {
        contexto: "vocalizacao",
        face: "1",
        movimento: "1",
        tensao: "1",
        ventilacao: "2",
      },
    ],
    [
      "cpot",
      {
        contexto: "ventilacao",
        face: "3",
        movimento: "1",
        tensao: "1",
        ventilacao: "2",
      },
    ],
  ])(
    "mantém %s sem resultado com dados ausentes ou inválidos %j",
    (id, answers) => {
      expect(evaluate(id, answers)).toBeNull();
    },
  );

  it.each<[string, Answers]>([
    ["glasgow", { ocular: "4", verbal: "nt", motor: "6" }],
    [
      "glasgow-pupilar",
      {
        ocular: "4",
        verbal: "5",
        motor: "6",
        "pupila-direita": "nt",
        "pupila-esquerda": "reagente",
      },
    ],
    ["nihss", { ...nihssMinimum, "braco-esq": "nt" }],
    ["four", { ocular: "4", motora: "4", tronco: "nt", respiracao: "4" }],
  ])(
    "registra um componente não testável de %s sem atribuir pontos",
    (id, answers) => {
      const result = evaluate(id, answers);
      expect(result).not.toBeNull();
      expect(result?.score).toBeUndefined();
      expect(result?.interpretation).toMatch(
        /não testável|sem total|não calculad/i,
      );
    },
  );

  it.each<[Answers, RegExp]>([
    [{ rass: "-5" }, /não avaliável/i],
    [{ rass: "-4" }, /não avaliável/i],
    [{ rass: "0", flutuacao: "nao" }, /negativo/i],
    [{ rass: "-1", flutuacao: "sim", desatencao: "nao" }, /negativo/i],
    [{ rass: "-1", flutuacao: "sim", desatencao: "sim" }, /positivo/i],
    [
      { rass: "0", flutuacao: "sim", desatencao: "sim", pensamento: "sim" },
      /positivo/i,
    ],
    [
      { rass: "0", flutuacao: "sim", desatencao: "sim", pensamento: "nao" },
      /negativo/i,
    ],
  ])("classifica CAM-ICU sem soma numérica %j", (answers, interpretation) => {
    const result = evaluate("cam-icu", answers);
    expect(result?.score).toBeUndefined();
    expect(result?.interpretation).toMatch(interpretation);
  });

  it("recalcula os achados alterados e mantém a meta prescrita fora do escore RASS", () => {
    const first = evaluate("rass", { nivel: "-2", meta: "0" });
    const reassessment = evaluate("rass", { nivel: "2", meta: "0" });
    expect(first?.score).toBe("−2");
    expect(reassessment?.score).toBe("+2");
    expect(first?.interpretation).not.toBe(reassessment?.interpretation);
  });

  it("mantém os dez níveis RASS com uma classificação por nível", () => {
    const levels = findInstrument("rass").fields.find(
      ({ id }) => id === "nivel",
    )?.options;
    expect(levels?.map(({ points }) => points)).toEqual([
      4, 3, 2, 1, 0, -1, -2, -3, -4, -5,
    ]);
    const classifications = levels?.map(
      ({ value }) => evaluate("rass", { nivel: value })?.interpretation,
    );
    expect(new Set(classifications).size).toBe(10);
    expect(classifications).not.toContain(undefined);
  });
});

describe("Andamento e anotação da avaliação", () => {
  it("conta respostas válidas incluindo zero e ignora campos opcionais", () => {
    const evn = findInstrument("evn");
    expect(assessmentProgress(evn, {})).toEqual({ filled: 0, total: 1 });
    expect(assessmentProgress(evn, { intensidade: "0" })).toEqual({
      filled: 1,
      total: 1,
    });
    expect(assessmentProgress(evn, { intensidade: "11" })).toEqual({
      filled: 0,
      total: 1,
    });
    expect(assessmentResult(evn, { intensidade: "0" })?.score).toBe("0/10");
  });

  it("acrescenta somente os critérios obrigatórios da etapa alcançada no CAM-ICU", () => {
    const cam = findInstrument("cam-icu");
    expect(assessmentProgress(cam, { rass: "-4" })).toEqual({
      filled: 1,
      total: 1,
    });
    expect(
      assessmentProgress(cam, {
        rass: "0",
        flutuacao: "sim",
        desatencao: "sim",
      }),
    ).toEqual({ filled: 3, total: 4 });
    expect(
      assessmentResult(cam, { rass: "0", flutuacao: "sim", desatencao: "sim" }),
    ).toBeNull();
  });

  it("gera a anotação com componentes e observações informadas, sem criar intervenções", () => {
    const glasgow = findInstrument("glasgow");
    const answers = { ocular: "4", verbal: "5", motor: "6" };
    const result = assessmentResult(glasgow, answers)!;
    const note = makeAnnotation(
      glasgow,
      { answers, observations: "Resposta obtida à beira do leito." },
      result,
    );
    expect(note).toContain(glasgow.title);
    expect(note).toContain("15/15");
    expect(note).toMatch(/abertura ocular.+4 pontos/i);
    expect(note).toMatch(/resposta verbal.+5 pontos/i);
    expect(note).toMatch(/resposta motora.+6 pontos/i);
    expect(note).toContain("Resposta obtida à beira do leito.");
    expect(note).not.toMatch(
      /enfermeiro comunicado|mantida monitorização|medicação administrada/i,
    );
  });

  it("exclui da anotação CPOT o achado de um ramo que deixou de se aplicar", () => {
    const cpot = findInstrument("cpot");
    const answers = {
      contexto: "vocalizacao",
      face: "1",
      movimento: "1",
      tensao: "1",
      vocalizacao: "2",
      ventilacao: "0",
    };
    const result = assessmentResult(cpot, answers)!;
    const note = makeAnnotation(cpot, { answers, observations: "" }, result);
    expect(note).toContain("5/8");
    expect(note).toMatch(/vocalização.+2 pontos/i);
    expect(note).not.toContain("Adaptação à ventilação mecânica");
    expect(note).not.toContain("Observações");
  });
});
