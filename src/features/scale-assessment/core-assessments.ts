import { scales, type StudyScale } from "../../scales";
import type {
  Answers,
  Assessment,
  Choice,
  Field,
  Result,
} from "./assessment-model";

const studyScale = (id: StudyScale["id"]) =>
  scales.find((scale) => scale.id === id)!;

function scoredChoices(labels: readonly string[], min = 0): Choice[] {
  return labels.map((label, index) => ({
    value: String(min + index),
    label,
    points: min + index,
  }));
}

function sumComponents(
  fields: readonly Field[],
  answers: Answers,
): number | null {
  let total = 0;
  for (const field of fields) {
    const points = field.options?.find(
      ({ value }) => value === answers[field.id],
    )?.points;
    if (points === undefined) return null;
    total += points;
  }
  return total;
}

const notTestable = { value: "nt", label: "NT — Não testável" };

export const glasgowComponents: readonly Field[] = [
  {
    id: "ocular",
    label: "Abertura ocular",
    options: [
      ...scoredChoices(
        ["Nenhuma", "À pressão", "Ao som", "Espontânea"],
        1,
      ).reverse(),
      notTestable,
    ],
  },
  {
    id: "verbal",
    label: "Resposta verbal",
    options: [
      ...scoredChoices(
        ["Nenhuma", "Sons", "Palavras isoladas", "Confusa", "Orientada"],
        1,
      ).reverse(),
      notTestable,
    ],
  },
  {
    id: "motor",
    label: "Resposta motora",
    options: [
      ...scoredChoices(
        [
          "Nenhuma",
          "Extensão",
          "Flexão anormal",
          "Flexão normal ou retirada",
          "Localiza o estímulo",
          "Obedece a comandos",
        ],
        1,
      ).reverse(),
      notTestable,
    ],
  },
];

export function glasgowScore(answers: Answers): Result | null {
  if (
    glasgowComponents.some(
      (field) =>
        !field.options?.some(({ value }) => value === answers[field.id]),
    )
  )
    return null;
  const limits = glasgowComponents.filter(({ id }) => answers[id] === "nt");
  if (limits.length) {
    const componentLabel =
      limits.length === 1
        ? "Componente não testável"
        : "Componentes não testáveis";
    return {
      interpretation: `Sem total. ${componentLabel} · ${limits.map(({ label }) => label.toLowerCase()).join(", ")}.`,
    };
  }
  const total = sumComponents(glasgowComponents, answers);
  if (total === null) return null;
  const traumaBand = total <= 8 ? "grave" : total <= 12 ? "moderado" : "leve";
  return {
    score: `${total}/15`,
    interpretation:
      answers["contexto-tce"] === "sim"
        ? `Faixa de TCE ${traumaBand} pela pontuação após estabilização. Interprete com os componentes e o contexto clínico.`
        : "Soma das respostas ocular, verbal e motora. Interprete os componentes e sua evolução no contexto clínico.",
  };
}

const glasgow: Assessment = {
  id: "glasgow",
  label: "Glasgow",
  title: "Escala de Coma de Glasgow",
  purpose:
    "Descrever o nível de consciência a partir das melhores respostas ocular, verbal e motora observadas.",
  population:
    "Adultos em avaliação neurológica, por exemplo após traumatismo cranioencefálico ou diante de alterações da consciência.",
  limitations:
    "Considere sedação, intubação, bloqueio neuromuscular, limitações sensoriais e lesões locais. Registre NT quando o componente estiver impedido de ser testado. Reserve a classificação de gravidade do TCE à avaliação nesse contexto após estabilização.",
  fields: [
    ...glasgowComponents,
    {
      id: "fator-limitante",
      label: "Fator limitante principal",
      kind: "select",
      optional: true,
      options: [
        { value: "intubacao", label: "Intubação" },
        { value: "sedacao", label: "Sedação" },
        { value: "intubacao-sedacao", label: "Intubação e sedação" },
        { value: "bloqueio", label: "Bloqueio neuromuscular" },
        { value: "outra", label: "Outro fator" },
      ],
    },
    {
      id: "outros-fatores",
      label: "Outros fatores limitantes",
      kind: "text",
      optional: true,
      hint: "Por exemplo, edema ocular, lesão ou barreira de comunicação.",
    },
    {
      id: "contexto-tce",
      label: "Contexto de traumatismo cranioencefálico (TCE)",
      kind: "select",
      optional: true,
      options: [
        {
          value: "sim",
          label: "Avaliação após estabilização, em contexto de TCE",
        },
      ],
    },
  ],
  references: [
    {
      label: "Glasgow Coma Scale · orientação oficial sobre componentes e NT",
      href: "https://www.glasgowcomascale.org/faq/",
    },
    {
      label: "Teasdale et al. · revisão do instrumento, Lancet Neurology, 2014",
      href: "https://doi.org/10.1016/S1474-4422(14)70120-6",
    },
  ],
  evaluate: glasgowScore,
};

const rassTheory = studyScale("rass");
const rassCriteria = [
  "Conduta francamente combativa ou violenta, com risco imediato para a equipe.",
  "Comportamento agressivo ou tentativa de puxar ou retirar tubos e cateteres.",
  "Movimentos frequentes sem finalidade ou luta contra o ventilador.",
  "Inquietação ou ansiedade, com movimentos que não são vigorosos nem agressivos.",
  "Permanece em alerta e calmo à observação.",
  "Desperta à voz, abre os olhos e sustenta contato visual. O caderno descreve duração de mais de 10 segundos.",
  "Desperta brevemente à voz com contato visual por menos de 10 segundos.",
  "À voz, movimenta-se ou abre os olhos, sem estabelecer contato visual.",
  "Sem resposta à voz, mas movimenta-se ou abre os olhos ao estímulo físico previsto.",
  "Sem movimentação nem abertura dos olhos à voz ou ao estímulo físico previsto.",
] as const;

const rassLevels = (rassTheory.levelGuide ?? []).map(
  ({ score, label }, index) => ({
    score,
    value: String(Number(score.replace("−", "-"))),
    points: Number(score.replace("−", "-")),
    label,
    criterion: rassCriteria[index],
  }),
);

const rass: Assessment = {
  id: "rass",
  label: rassTheory.label,
  title: rassTheory.name,
  purpose: rassTheory.purpose,
  population:
    "Adultos em terapia intensiva que precisam de avaliação do nível de despertar, sedação ou agitação.",
  limitations:
    "Limitações sensoriais e motoras, medicamentos e condições neurológicas podem interferir. Confira no formulário validado do serviço o critério para contato visual de exatamente 10 segundos. A meta de RASS é individualizada e esta avaliação registra a meta informada pela equipe.",
  steps: [
    {
      title: "Observação",
      detail:
        "Observe o comportamento espontâneo primeiro. Atribua o nível de 0 a +4 quando os sinais de alerta ou agitação estiverem presentes.",
    },
    {
      title: "Estímulo verbal",
      detail:
        "Quando a pessoa não estiver alerta, siga a etapa verbal prevista no instrumento. Considere movimentos, abertura ocular e a presença e duração do contato visual para distinguir −1, −2 e −3.",
    },
    {
      title: "Estímulo físico",
      detail:
        "Na ausência de resposta à voz, a etapa física distingue −4 de −5. Siga a técnica validada, o treinamento e a supervisão institucional.",
    },
  ],
  fields: [
    {
      id: "nivel",
      label: "Nível de RASS observado",
      options: rassLevels.map(({ value, points, label, criterion }) => ({
        value,
        points,
        label: `${label}. ${criterion}`,
      })),
    },
    {
      id: "meta",
      label: "Meta de RASS prescrita",
      kind: "select",
      optional: true,
      options: rassLevels.map(({ value, score, label }) => ({
        value,
        label: `${score} · ${label}`,
      })),
    },
  ],
  references: [
    ...rassTheory.references,
    {
      label: "Sessler et al. · validação original da RASS, 2002",
      href: "https://pubmed.ncbi.nlm.nih.gov/12421743/",
    },
  ],
  evaluate: (answers) => {
    const level = rassLevels.find(({ value }) => value === answers.nivel);
    return level ? { score: level.score, interpretation: level.label } : null;
  },
};

const painContext: readonly Field[] = [
  {
    id: "localizacao",
    label: "Localização da dor",
    kind: "text",
    optional: true,
  },
  {
    id: "caracteristica",
    label: "Característica da dor",
    kind: "text",
    optional: true,
  },
  {
    id: "situacao",
    label: "Contexto da dor",
    kind: "select",
    optional: true,
    options: [
      { value: "repouso", label: "Em repouso" },
      { value: "movimento", label: "Em movimento" },
      { value: "ambos", label: "Em repouso e em movimento" },
    ],
  },
];

const hawker = {
  label: "Hawker et al. · instrumentos de intensidade da dor em adultos, 2011",
  href: "https://doi.org/10.1002/acr.20543",
};
const evaTheory = studyScale("eva");

const eva: Assessment = {
  id: "eva",
  label: evaTheory.label,
  title: evaTheory.name,
  purpose:
    "Registrar a intensidade da dor indicada pela própria pessoa em uma linha contínua entre ausência de dor e pior dor imaginável.",
  population:
    "Pessoa capaz de compreender a tarefa e indicar sua experiência marcando a linha de forma confiável.",
  limitations:
    "A linha digital fornece a posição relativa em uma faixa de 0 a 100. A medida em milímetros pertence ao formulário físico calibrado de 10 cm. Para uso assistencial, confirme a equivalência e a versão aceita pela instituição.",
  fields: [
    {
      id: "marca",
      label: "Marca na linha contínua da EVA",
      kind: "eva",
      hint: "A pessoa indica diretamente a posição que representa a intensidade da própria dor.",
    },
    ...painContext,
  ],
  references: [...evaTheory.references, hawker],
  evaluate: (answers) => {
    const mark = answers.marca;
    if (!/^\d+(?:\.\d+)?$/.test(mark ?? "")) return null;
    const value = Number(mark);
    if (value < 0 || value > 100) return null;
    const formatted = value.toLocaleString("pt-BR", {
      maximumFractionDigits: 2,
    });
    return {
      score: `${formatted}/100`,
      interpretation:
        value === 0
          ? "A pessoa marcou a extremidade sem dor."
          : value === 100
            ? "A pessoa marcou a extremidade de pior dor imaginável."
            : "Posição relativa indicada pela pessoa na linha digital de intensidade da dor.",
    };
  },
};

const evnChoices = scoredChoices(
  Array.from({ length: 11 }, (_, points) =>
    points === 0
      ? "Sem dor"
      : points === 10
        ? "Pior dor imaginável"
        : String(points),
  ),
);

const evn: Assessment = {
  id: "evn",
  label: "EVN",
  title: "Escala Verbal Numérica",
  purpose:
    "Registrar a intensidade da dor referida pela pessoa ao indicar um número inteiro de 0 a 10.",
  population:
    "Pessoa capaz de compreender os extremos e expressar seu autorrelato com um número.",
  limitations:
    "Aceite o número escolhido pela própria pessoa. Intensidade, localização e impacto são aspectos distintos da dor. Reavalie conforme a indicação institucional.",
  fields: [
    { id: "intensidade", label: "Intensidade referida", options: evnChoices },
    ...painContext,
  ],
  references: [hawker],
  evaluate: (answers) => {
    const choice = evnChoices.find(
      ({ value }) => value === answers.intensidade,
    );
    if (!choice) return null;
    return {
      score: `${choice.value}/10`,
      interpretation:
        choice.value === "0" || choice.value === "10"
          ? `${choice.label}, conforme autorrelato.`
          : "Intensidade de dor autorreferida na escala numérica.",
    };
  },
};

const bpsTheory = studyScale("bps");
const bpsApplicable = (answers: Answers) => answers.ventilacao === "sim";
const bpsFields: readonly Field[] = [
  {
    id: "expressao-facial",
    label: "Expressão facial",
    visibleWhen: bpsApplicable,
    options: scoredChoices(
      [
        "Relaxada",
        "Contraída parcialmente, como ao franzir as sobrancelhas",
        "Contraída em toda a face, como ao fechar os olhos",
        "Careta com contração acentuada",
      ],
      1,
    ),
  },
  {
    id: "membros-superiores",
    label: "Movimentos dos membros superiores",
    visibleWhen: bpsApplicable,
    options: scoredChoices(
      [
        "Sem movimento",
        "Flexão parcial",
        "Flexão completa com flexão dos dedos",
        "Retração contínua",
      ],
      1,
    ),
  },
  {
    id: "adaptacao-ventilacao",
    label: "Adaptação à ventilação mecânica",
    visibleWhen: bpsApplicable,
    options: scoredChoices(
      [
        "Tolera os movimentos e a ventilação",
        "Tosse, mas tolera a ventilação na maior parte do tempo",
        "Luta contra o ventilador",
        "Padrão observado impede o controle da ventilação",
      ],
      1,
    ),
  },
];

const bps: Assessment = {
  id: "bps",
  label: bpsTheory.label,
  title: bpsTheory.name,
  purpose: bpsTheory.purpose,
  population:
    "Adultos críticos intubados em ventilação mecânica invasiva, sem autorrelato confiável e com comportamentos observáveis.",
  limitations:
    "Sedação profunda, bloqueio neuromuscular e alterações neurológicas podem limitar a observação. Tosse e dessincronia exigem atenção ao contexto respiratório. Priorize o autorrelato quando ele for possível.",
  fields: [
    {
      id: "ventilacao",
      label: "Aplicabilidade da BPS",
      hint: "Confirme o perfil de adulto intubado sob ventilação mecânica invasiva, sem autorrelato confiável e com comportamentos observáveis. Fora desse perfil, consulte o instrumento apropriado com a equipe.",
      options: [
        { value: "sim", label: "O perfil de aplicação está presente" },
        {
          value: "nao",
          label: "O perfil de aplicação está ausente ou é incerto",
        },
      ],
    },
    ...bpsFields,
  ],
  references: bpsTheory.references,
  evaluate: (answers) => {
    if (!bpsApplicable(answers)) return null;
    const total = sumComponents(bpsFields, answers);
    if (total === null) return null;
    return {
      score: `${total}/12`,
      interpretation:
        total === 3
          ? "Escore comportamental mínimo da BPS. A avaliação da dor inclui o contexto observado."
          : "Escore comportamental da BPS. Pontuações mais altas indicam maior expressão dos comportamentos avaliados, no contexto observado.",
    };
  },
};

const painadTheory = studyScale("painad");
const painadFields: readonly Field[] = [
  {
    id: "respiracao",
    label: "Respiração independente de vocalização",
    options: scoredChoices([
      "Normal",
      "Respiração difícil ocasional ou hiperventilação breve",
      "Respiração difícil e ruidosa, hiperventilação prolongada ou respiração de Cheyne-Stokes",
    ]),
  },
  {
    id: "vocalizacao",
    label: "Vocalização negativa",
    options: scoredChoices([
      "Ausente",
      "Gemidos ocasionais ou fala baixa com desagrado",
      "Chamados repetidos de aflição, gemidos altos ou choro",
    ]),
  },
  {
    id: "expressao-facial",
    label: "Expressão facial",
    options: scoredChoices([
      "Sorriso ou face sem expressão",
      "Expressão triste, assustada ou franzida",
      "Careta",
    ]),
  },
  {
    id: "linguagem-corporal",
    label: "Linguagem corporal",
    options: scoredChoices([
      "Corpo relaxado",
      "Tensão, marcha inquieta ou agitação",
      "Rigidez, punhos fechados, joelhos recolhidos, movimentos de afastar ou empurrar ou tentativa de golpear",
    ]),
  },
  {
    id: "consolabilidade",
    label: "Consolabilidade",
    options: scoredChoices([
      "Sem necessidade de consolo",
      "Acalma-se ou se distrai com voz ou toque",
      "Permanece inconsolável, sem resposta à distração ou tranquilização",
    ]),
  },
];

const painad: Assessment = {
  id: "painad",
  label: painadTheory.label,
  title: painadTheory.name,
  purpose: painadTheory.purpose,
  population:
    "Pessoas com demência avançada cuja comunicação não permite obter autorrelato confiável, mesmo após tentar recursos de comunicação acessível.",
  limitations:
    "Comportamentos observáveis podem decorrer de outras causas de sofrimento. Interprete no contexto clínico e utilize a mesma versão nas reavaliações, enquanto adequada.",
  fields: painadFields,
  references: painadTheory.references,
  evaluate: (answers) => {
    const total = sumComponents(painadFields, answers);
    if (total === null) return null;
    return {
      score: `${total}/10`,
      interpretation:
        total === 0
          ? "Escore observacional mínimo da PAINAD neste momento. Considere o contexto da pessoa ao avaliar dor."
          : "Escore observacional da PAINAD. Pontuações mais altas indicam maior expressão dos comportamentos avaliados, sem equivalência com autorrelato numérico.",
    };
  },
};

export const coreAssessments: Assessment[] = [
  glasgow,
  rass,
  eva,
  evn,
  bps,
  painad,
];
