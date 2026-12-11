import { scales } from "../../scales";
import type {
  Answers,
  Assessment,
  Choice,
  Field,
  Result,
} from "./assessment-model";
import { glasgowComponents } from "./core-assessments";

const nihssInstrument = {
  label: "NINDS · Instrumento NIH Stroke Scale e instruções",
  href: "https://www.ninds.nih.gov/health-information/stroke/assess-and-treat/nih-stroke-scale",
};
const nihssBrazil = {
  label:
    "Cincura et al. · Validação e adaptação cultural da NIHSS no Brasil, 2009",
  href: "https://doi.org/10.1159/000177918",
};
const fourValidation = {
  label: "Wijdicks et al. · Validação da FOUR, 2005",
  href: "https://pubmed.ncbi.nlm.nih.gov/16178024/",
};
const camManual = {
  label: "Vanderbilt/CIBS · CAM-ICU em português brasileiro",
  href: "https://www.icudelirium.org/language-translations/portuguese-brazil",
};
const gcsPReference = {
  label:
    "Brennan, Murray e Teasdale · GCS-P no traumatismo cranioencefálico, 2018",
  href: "https://doi.org/10.3171/2017.12.JNS172780",
};

const notTestable: Choice = { value: "nt", label: "NT · Não testável" };

function selected(field: Field, answers: Answers) {
  return field.options?.find(({ value }) => value === answers[field.id]);
}

const nihssMotor = [
  "Mantém a posição durante o intervalo previsto para o membro.",
  "O membro desce antes do fim do intervalo, sem tocar o apoio.",
  "O membro cai até o apoio, com algum esforço contra a gravidade.",
  "O membro cai sem esforço contra a gravidade.",
  "Movimento ausente.",
];
const limbNotTestable =
  "Use NT nas situações previstas de amputação ou fusão articular.";
const nihssItems: readonly (readonly [
  string,
  string,
  readonly string[],
  string?,
])[] = [
  [
    "consciencia",
    "1a. Nível de consciência",
    [
      "Alerta e responsivo.",
      "Desperta com estímulo leve e responde.",
      "Requer estímulo repetido, ou intenso para produzir movimento não estereotipado.",
      "Apenas resposta reflexa ou ausência de resposta.",
    ],
  ],
  [
    "perguntas",
    "1b. Perguntas do nível de consciência",
    [
      "Duas respostas corretas.",
      "Uma resposta correta ou barreira de fala não afásica prevista neste nível.",
      "Nenhuma resposta correta.",
    ],
  ],
  [
    "comandos",
    "1c. Comandos do nível de consciência",
    [
      "Executa os dois comandos.",
      "Executa um comando.",
      "Nenhum comando executado.",
    ],
  ],
  [
    "olhar",
    "2. Melhor olhar",
    [
      "Movimento horizontal do olhar dentro do previsto.",
      "Paresia parcial do olhar.",
      "Desvio forçado ou paresia total segundo o instrumento.",
    ],
  ],
  [
    "campos-visuais",
    "3. Campos visuais",
    [
      "Sem perda de campo visual detectada.",
      "Hemianopsia parcial.",
      "Hemianopsia completa.",
      "Perda bilateral, inclusive cegueira cortical.",
    ],
  ],
  [
    "face",
    "4. Paralisia facial",
    [
      "Movimentos simétricos.",
      "Assimetria leve.",
      "Paralisia parcial com comprometimento marcado da face inferior.",
      "Paralisia completa da face superior e inferior em um ou ambos os lados.",
    ],
  ],
  ["braco-esq", "5a. Motor do braço esquerdo", nihssMotor, limbNotTestable],
  ["braco-dir", "5b. Motor do braço direito", nihssMotor, limbNotTestable],
  ["perna-esq", "6a. Motor da perna esquerda", nihssMotor, limbNotTestable],
  ["perna-dir", "6b. Motor da perna direita", nihssMotor, limbNotTestable],
  [
    "ataxia",
    "7. Ataxia dos membros",
    [
      "Sem ataxia pontuável.",
      "Ataxia em um membro.",
      "Ataxia em dois membros.",
    ],
    limbNotTestable,
  ],
  [
    "sensibilidade",
    "8. Sensibilidade",
    [
      "Sem perda sensitiva pontuável.",
      "Perda leve a moderada.",
      "Perda grave ou total.",
    ],
  ],
  [
    "linguagem",
    "9. Melhor linguagem",
    [
      "Sem afasia pontuável.",
      "Afasia leve a moderada.",
      "Afasia grave.",
      "Mutismo ou afasia global.",
    ],
  ],
  [
    "disartria",
    "10. Disartria",
    [
      "Articulação sem alteração pontuável.",
      "Disartria leve a moderada.",
      "Disartria grave ou anartria conforme o instrumento.",
    ],
    "Use NT na presença de intubação ou outra barreira física prevista no instrumento.",
  ],
  [
    "desatencao",
    "11. Extinção ou desatenção",
    [
      "Sem extinção ou desatenção pontuável.",
      "Extinção ou desatenção em uma modalidade.",
      "Desatenção acentuada ou extinção em mais de uma modalidade.",
    ],
  ],
];

const nihssFields: Field[] = nihssItems.map(([id, label, criteria, hint]) => ({
  id,
  label,
  kind: "select",
  hint,
  options: [
    ...criteria.map((criterion, points) => ({
      value: String(points),
      label: criterion,
      points,
    })),
    ...(hint ? [notTestable] : []),
  ],
}));

function tally(
  fields: readonly Field[],
  answers: Answers,
  maximum: number,
  interpret: (score: number) => string,
): Result | null {
  let score = 0;
  let unavailable = false;
  for (const field of fields) {
    const choice = selected(field, answers);
    if (!choice) return null;
    if (choice.points === undefined) unavailable = true;
    else score += choice.points;
  }
  return unavailable
    ? {
        interpretation:
          "Total indisponível por item não testável. Registre o motivo nos achados ou nas observações.",
      }
    : { score: `${score}/${maximum}`, interpretation: interpret(score) };
}

function fourField(
  id: string,
  label: string,
  criteria: readonly string[],
): Field {
  return {
    id,
    label,
    kind: "radio",
    options: [
      ...criteria
        .map((criterion, points) => ({
          value: String(points),
          label: criterion,
          points,
        }))
        .reverse(),
      notTestable,
    ],
  };
}

const fourFields: Field[] = [
  fourField("ocular", "Resposta ocular", [
    "Olhos permanecem fechados ao estímulo doloroso padronizado.",
    "Olhos fechados que abrem ao estímulo doloroso padronizado.",
    "Olhos fechados que abrem à voz alta.",
    "Olhos abertos, sem seguir visualmente.",
    "Olhos abertos ou abertos pelo examinador, com seguimento visual ou piscar sob comando.",
  ]),
  fourField("motora", "Resposta motora", [
    "Sem resposta ao estímulo doloroso ou estado mioclônico generalizado.",
    "Resposta em extensão ao estímulo doloroso.",
    "Resposta em flexão ao estímulo doloroso.",
    "Localiza o estímulo doloroso.",
    "Realiza um dos gestos definidos no instrumento sob comando.",
  ]),
  fourField("tronco", "Reflexos de tronco", [
    "Reflexos pupilares, corneanos e da tosse ausentes.",
    "Reflexos pupilares e corneanos ausentes.",
    "Reflexos pupilares ou reflexos corneanos ausentes.",
    "Uma pupila dilatada e fixa.",
    "Reflexos pupilares e corneanos presentes.",
  ]),
  fourField("respiracao", "Respiração", [
    "Apneia ou respiração no ritmo imposto pelo ventilador.",
    "Respira acima da frequência programada no ventilador.",
    "Respiração irregular em pessoa sem intubação.",
    "Respiração de Cheyne–Stokes em pessoa sem intubação.",
    "Respiração regular em pessoa sem intubação.",
  ]),
];

const camRassChoices = (
  scales.find(({ id }) => id === "rass")?.levelGuide ?? []
).map(({ score, label }) => {
  const points = Number(score.replace("−", "-"));
  return { value: String(points), label, points };
});
const camRassField: Field = {
  id: "rass",
  label: "RASS observado nesta avaliação",
  kind: "select",
  options: camRassChoices,
};

function camRass(answers: Answers) {
  return selected(camRassField, answers)?.points;
}
function canAssessCam(answers: Answers) {
  const rass = camRass(answers);
  return rass !== undefined && rass >= -3;
}

const camChoices: readonly Choice[] = [
  { value: "sim", label: "Presente" },
  { value: "nao", label: "Ausente" },
  notTestable,
];
const camFields: readonly Field[] = [
  camRassField,
  {
    id: "flutuacao",
    label: "1. Mudança aguda do estado mental ou curso flutuante",
    hint: "Use a informação basal e a evolução recente nos termos do manual validado.",
    options: camChoices,
    visibleWhen: canAssessCam,
  },
  {
    id: "desatencao",
    label: "2. Desatenção",
    hint: "Selecione o achado após aplicar a tarefa padronizada do instrumento.",
    options: camChoices,
    visibleWhen: (answers) =>
      canAssessCam(answers) && answers.flutuacao === "sim",
  },
  {
    id: "pensamento",
    label: "4. Pensamento desorganizado",
    hint: "Selecione o achado conforme as questões e a tarefa do manual validado.",
    options: camChoices,
    visibleWhen: (answers) =>
      camRass(answers) === 0 &&
      answers.flutuacao === "sim" &&
      answers.desatencao === "sim",
  },
];

function evaluateCam(answers: Answers): Result | null {
  const rass = camRass(answers);
  if (rass === undefined) return null;
  if (rass < -3)
    return {
      interpretation: `Rastreio não avaliável neste momento. RASS ${rass}.`,
    };

  const positive = {
    interpretation: "Rastreio CAM-ICU positivo para delirium.",
  };
  const negative = {
    interpretation: "Rastreio CAM-ICU negativo no momento avaliado.",
  };
  const unavailable = {
    interpretation:
      "Rastreio não avaliável por característica obrigatória não testável.",
  };
  for (const id of ["flutuacao", "desatencao"]) {
    if (answers[id] === "nao") return negative;
    if (answers[id] === "nt") return unavailable;
    if (answers[id] !== "sim") return null;
  }
  if (rass !== 0 || answers.pensamento === "sim") return positive;
  if (answers.pensamento === "nao") return negative;
  return answers.pensamento === "nt" ? unavailable : null;
}

const pupilOptions: readonly Choice[] = [
  { value: "reagente", label: "Reage à luz", points: 0 },
  { value: "nao-reagente", label: "Sem reação à luz", points: 1 },
  notTestable,
];
const pupilFields: readonly Field[] = [
  {
    id: "pupila-direita",
    label: "Fotorreação da pupila direita",
    options: pupilOptions,
  },
  {
    id: "pupila-esquerda",
    label: "Fotorreação da pupila esquerda",
    options: pupilOptions,
  },
];
const gcsPFields = [...glasgowComponents, ...pupilFields];

function evaluateGcsP(answers: Answers): Result | null {
  if (!gcsPFields.every((field) => selected(field, answers))) return null;
  if (
    gcsPFields.some((field) => selected(field, answers)?.points === undefined)
  ) {
    return {
      interpretation:
        "GCS-P indisponível por componente ou pupila não testável. Registre os achados e seus fatores limitantes separadamente.",
    };
  }

  const sum = (fields: readonly Field[]) =>
    fields.reduce(
      (total, field) => total + (selected(field, answers)?.points ?? 0),
      0,
    );
  const glasgow = sum(glasgowComponents);
  const pupilScore = sum(pupilFields);
  return {
    score: `${glasgow - pupilScore}/15`,
    interpretation: `Glasgow ${glasgow}/15. Penalidade pupilar ${pupilScore}/2. Resultado calculado pela diferença entre esses escores.`,
  };
}

export const neuroAssessments: Assessment[] = [
  {
    id: "nihss",
    label: "NIHSS",
    title: "NIH Stroke Scale",
    purpose:
      "Quantificar os déficits neurológicos observados na avaliação de AVC.",
    population:
      "Pessoas em avaliação por AVC, com aplicação padronizada por profissional capacitado.",
    limitations:
      "Registre os escores de cada item já atribuídos pelo instrumento oficial, inclusive as exceções formalmente previstas. Escores baixos podem ocorrer em AVCs. Interprete o resultado com o exame clínico completo.",
    fields: nihssFields,
    evaluate: (answers) =>
      tally(nihssFields, answers, 42, (score) =>
        score === 0
          ? "Nenhum déficit recebeu pontos nos itens examinados da NIHSS. O contexto clínico continua necessário."
          : "Escore de déficit neurológico observado. Valores maiores indicam maior déficit nos itens avaliados.",
      ),
    references: [nihssInstrument, nihssBrazil],
    theoryHref: "#neuro/escalas",
  },
  {
    id: "four",
    label: "FOUR",
    title: "FOUR Score · Full Outline of UnResponsiveness",
    purpose:
      "Descrever o nível de consciência pelos domínios ocular, motor, reflexos de tronco e respiração.",
    population:
      "Pessoas com alteração de consciência, inclusive sob ventilação invasiva, avaliadas por equipe capacitada.",
    limitations:
      "Avalie os efeitos de sedação, condições oculares e de via aérea e outras limitações do exame. Use NT para registrar um domínio sem classificação disponível e mantenha os domínios registrados em separado.",
    fields: fourFields,
    evaluate: (answers) =>
      tally(
        fourFields,
        answers,
        16,
        () =>
          "Escore composto de responsividade, reflexos de tronco e respiração. Interprete o valor junto ao perfil dos domínios e ao contexto clínico.",
      ),
    references: [fourValidation],
    theoryHref: "#neuro/escalas",
  },
  {
    id: "cam-icu",
    label: "CAM-ICU",
    title: "Confusion Assessment Method for the ICU",
    purpose:
      "Rastrear delirium em pessoas em terapia intensiva por meio de características clínicas padronizadas.",
    population:
      "Pessoas adultas em UTI com nível de alerta suficiente para a aplicação do instrumento, inclusive sob ventilação mecânica.",
    limitations:
      "Registre as características após a aplicação do manual validado. O resultado orienta o rastreio naquele momento e exige interpretação clínica.",
    steps: [
      {
        title: "Definir o nível de alerta",
        detail:
          "Use o resultado atual da RASS. RASS −4 ou −5 indica indisponibilidade do rastreio naquele momento.",
      },
      {
        title: "Verificar as duas primeiras características",
        detail:
          "Observe mudança aguda ou flutuação e desatenção. Ambas precisam estar presentes para o rastreio positivo.",
      },
      {
        title: "Completar a regra de positividade",
        detail:
          "A terceira característica, alteração do nível de consciência, corresponde a RASS diferente de zero. Se RASS for zero, avalie a quarta, pensamento desorganizado.",
      },
    ],
    fields: camFields,
    evaluate: evaluateCam,
    references: [
      camManual,
      {
        label: "OPAS · Recursos de avaliação de delirium",
        href: "https://recursos.opas.org.br/en/tools/delirium-assessment",
      },
    ],
    theoryHref: "#neuro/escalas",
  },
  {
    id: "glasgow-pupilar",
    label: "Glasgow Pupilar",
    title: "Escala de Coma de Glasgow com resposta pupilar (GCS-P)",
    purpose:
      "Complementar a Escala de Coma de Glasgow com fotorreação pupilar no índice de gravidade estudado em traumatismo cranioencefálico.",
    population:
      "Pessoas com traumatismo cranioencefálico com componentes da Glasgow e fotorreação bilateral testáveis.",
    limitations:
      "Considere fatores limitantes do exame. A pontuação GCS-P exige o total válido da Glasgow e o exame das duas pupilas. Preserve o registro individual dos componentes e das pupilas.",
    steps: [
      {
        title: "Registrar os componentes da Glasgow",
        detail:
          "Some os três componentes somente quando todos forem testáveis.",
      },
      {
        title: "Definir a penalidade pupilar",
        detail:
          "A penalidade é o número de pupilas sem reação à luz: zero, uma ou duas.",
      },
      {
        title: "Calcular o índice complementar",
        detail:
          "Subtraia a penalidade pupilar do total válido da Glasgow. A pontuação GCS-P varia de 1 a 15.",
      },
    ],
    fields: gcsPFields,
    evaluate: evaluateGcsP,
    references: [
      gcsPReference,
      {
        label: "Glasgow Coma Scale · Recurso oficial",
        href: "https://www.glasgowcomascale.org/",
      },
    ],
    theoryHref: "#neuro/escalas",
  },
];
