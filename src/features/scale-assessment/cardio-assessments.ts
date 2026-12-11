import type { Assessment, Choice, Field } from "./assessment-model";

const cardioTheory = "#cardio/escalas";

const killipClasses = [
  { value: "I", label: "I · Sem sinais clínicos de insuficiência cardíaca." },
  {
    value: "II",
    label:
      "II · Sinais de insuficiência cardíaca, como estertores basais, terceira bulha ou congestão venosa, sem edema pulmonar franco.",
  },
  { value: "III", label: "III · Edema pulmonar agudo." },
  {
    value: "IV",
    label: "IV · Choque cardiogênico com sinais de hipoperfusão.",
  },
] as const;

const nyhaClasses = [
  {
    value: "I",
    label:
      "I · Sem limitação de atividade física. As atividades habituais não provocam sintomas.",
  },
  {
    value: "II",
    label:
      "II · Limitação leve. Conforto em repouso, com sintomas nas atividades habituais.",
  },
  {
    value: "III",
    label:
      "III · Limitação importante. Conforto em repouso, com sintomas em atividades menores que as habituais.",
  },
  {
    value: "IV",
    label:
      "IV · Incapacidade de realizar atividade física sem desconforto. Sintomas podem ocorrer em repouso e aumentar com esforço.",
  },
] as const;

const scaiStages = [
  {
    value: "A",
    label:
      "A · Em risco. Existe condição predisponente, sem sinais ou sintomas de choque.",
  },
  {
    value: "B",
    label:
      "B · Inicial. Alterações hemodinâmicas, como hipotensão relativa ou taquicardia, sem hipoperfusão.",
  },
  {
    value: "C",
    label:
      "C · Clássico. Hipoperfusão com necessidade de suporte além da reposição volêmica. A pressão arterial pode estar preservada.",
  },
  {
    value: "D",
    label:
      "D · Deterioração. A hipoperfusão persiste ou piora apesar das intervenções iniciais.",
  },
  {
    value: "E",
    label: "E · Extremo. Colapso circulatório estabelecido ou iminente.",
  },
] as const;

function classify(
  field: string,
  options: readonly Choice[],
): Assessment["evaluate"] {
  return (answers) => {
    const selection = options.find(({ value }) => value === answers[field]);
    return selection
      ? { score: selection.value, interpretation: selection.label }
      : null;
  };
}

function behavior(
  id: string,
  label: string,
  descriptions: readonly [string, string, string],
): Field {
  return {
    id,
    label,
    options: descriptions.map((description, points) => ({
      value: String(points),
      label: description,
      points,
    })),
  };
}

const cpotFields: readonly Field[] = [
  {
    id: "contexto",
    label: "Condição de avaliação",
    options: [
      { value: "ventilacao", label: "Intubado em ventilação mecânica" },
      {
        value: "vocalizacao",
        label: "Não intubado, com vocalização avaliável",
      },
    ],
  },
  behavior("face", "Expressão facial", [
    "Relaxada ou neutra, sem tensão facial observável.",
    "Tensa, com franzimento da testa, sobrancelhas contraídas ou tensão ao redor dos olhos.",
    "Careta, com contração facial acentuada e pálpebras fortemente fechadas.",
  ]),
  behavior("movimento", "Movimentos corporais", [
    "Sem movimentos ou em posição habitual.",
    "Movimentos de proteção, como tocar a região sensível ou movê-la com cautela.",
    "Inquietação ou agitação, como tentar sentar, puxar dispositivos ou se debater.",
  ]),
  behavior("tensao", "Tensão muscular", [
    "Relaxamento, sem resistência à mobilização passiva avaliada.",
    "Tensão ou rigidez, com resistência à mobilização passiva avaliada.",
    "Rigidez acentuada, com resistência forte ou impossibilidade de completar a mobilização avaliada.",
  ]),
  {
    ...behavior("ventilacao", "Adaptação à ventilação mecânica", [
      "Boa adaptação ao ventilador, sem alarmes relacionados ao comportamento observado.",
      "Tosse, com tolerância à ventilação.",
      "Luta contra o ventilador, com assincronia e alarmes frequentes.",
    ]),
    visibleWhen: (answers) => answers.contexto === "ventilacao",
  },
  {
    ...behavior("vocalizacao", "Vocalização", [
      "Fala habitual ou ausência de vocalização negativa.",
      "Suspiros ou gemidos.",
      "Gritos ou soluços de choro.",
    ]),
    visibleWhen: (answers) => answers.contexto === "vocalizacao",
  },
];

export const cardioAssessments: Assessment[] = [
  {
    id: "cpot",
    label: "CPOT",
    title: "Critical-Care Pain Observation Tool",
    purpose: "Registrar comportamentos associados à dor em adultos críticos.",
    population:
      "Adultos críticos sem autorrelato confiável e com respostas comportamentais observáveis.",
    limitations:
      "Priorize o autorrelato confiável quando possível. Sedação profunda, bloqueio neuromuscular e déficits neurológicos podem impedir a observação. Um escore mínimo não exclui dor. Confira a versão adotada pelo serviço.",
    fields: cpotFields,
    steps: [
      {
        title: "Selecionar a condição",
        detail:
          "Em pessoa intubada sob ventilação mecânica, registre adaptação ao ventilador. Em pessoa não intubada, registre vocalização. Apenas um desses itens entra no total.",
      },
      {
        title: "Registrar no contexto observado",
        detail:
          "Observe os quatro domínios conforme a técnica adotada pela instituição. Registre o contexto da avaliação para comparação posterior.",
      },
    ],
    evaluate: (answers) => {
      if (
        answers.contexto !== "ventilacao" &&
        answers.contexto !== "vocalizacao"
      )
        return null;
      const items = cpotFields.filter(
        (field) =>
          field.id !== "contexto" && (field.visibleWhen?.(answers) ?? true),
      );
      const scores = items.map(
        (field) =>
          field.options?.find(({ value }) => value === answers[field.id])
            ?.points,
      );
      if (!scores.every((score) => score !== undefined)) return null;
      const total = scores.reduce((sum, score) => sum + score, 0);
      return {
        score: `${total}/8`,
        interpretation:
          total === 0
            ? "Escore comportamental mínimo nos domínios avaliados. O resultado não exclui dor."
            : "Registro de comportamentos associados à dor. Interprete os achados no contexto da avaliação, sem convertê-los em intensidade de dor autorrelatada.",
      };
    },
    references: [
      {
        label: "Gélinas et al., validação do CPOT em adultos críticos (2006)",
        href: "https://pubmed.ncbi.nlm.nih.gov/16823021/",
      },
      {
        label:
          "Ministério da Saúde da Malásia, Pain Management Handbook, 3ª ed. (2023)",
        href: "https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/perkhidmatan-pembedahan/8_May_2024_-_FINAL_ARTWORK_-_PAIN_MANAGEMENT_HANDBOOK_Third_Edition_MOH_PDF_compressed.pdf",
      },
    ],
    theoryHref: "#pdf/caderno-digital?page=15",
  },
  {
    id: "killip",
    label: "Killip",
    title: "Classificação de Killip e Kimball",
    purpose:
      "Registrar a classe clínica de insuficiência cardíaca no contexto do infarto agudo do miocárdio.",
    population: "Adultos em avaliação por infarto agudo do miocárdio.",
    limitations:
      "Escolha a classe com base na avaliação clínica da equipe. A classificação não confirma infarto nem permite inferir choque por uma medida isolada.",
    fields: [
      { id: "classe", label: "Classe de Killip", options: killipClasses },
    ],
    evaluate: classify("classe", killipClasses),
    references: [
      {
        label: "Killip e Kimball, classificação original (1967)",
        href: "https://doi.org/10.1016/0002-9149(67)90023-9",
      },
      {
        label:
          "ACC/AHA e colaboradores, diretriz de síndromes coronarianas agudas (2025)",
        href: "https://doi.org/10.1161/CIR.0000000000001309",
      },
    ],
    theoryHref: cardioTheory,
  },
  {
    id: "nyha",
    label: "NYHA",
    title: "Classificação funcional da NYHA",
    purpose:
      "Registrar a limitação para atividades físicas associada aos sintomas de insuficiência cardíaca.",
    population: "Adultos com insuficiência cardíaca em avaliação funcional.",
    limitations:
      "Use os sintomas relatados e o perfil funcional. A classificação não determina a gravidade de deterioração aguda. Considere limitações de outra causa.",
    fields: [
      { id: "classe", label: "Classe funcional da NYHA", options: nyhaClasses },
    ],
    evaluate: classify("classe", nyhaClasses),
    references: [
      {
        label: "American Heart Association, classes de insuficiência cardíaca",
        href: "https://www.heart.org/en/health-topics/heart-failure/what-is-heart-failure/classes-of-heart-failure",
      },
      {
        label: "AHA/ACC/HFSA, diretriz de insuficiência cardíaca (2022)",
        href: "https://doi.org/10.1161/CIR.0000000000001063",
      },
    ],
    theoryHref: cardioTheory,
  },
  {
    id: "scai",
    label: "SCAI",
    title: "Estágios de choque cardiogênico da SCAI",
    purpose:
      "Registrar o estágio de choque cardiogênico identificado pela equipe e acompanhar sua evolução.",
    population:
      "Adultos em risco de choque cardiogênico ou com suspeita ou diagnóstico em avaliação pela equipe responsável.",
    limitations:
      "O estágio depende da perfusão, da trajetória e da resposta ao suporte. A seleção registra a avaliação clínica da equipe e não estabelece o estágio a partir de um único marcador.",
    fields: [{ id: "estagio", label: "Estágio da SCAI", options: scaiStages }],
    evaluate: classify("estagio", scaiStages),
    references: [
      {
        label: "Naidu et al., atualização do consenso SCAI SHOCK (2022)",
        href: "https://doi.org/10.1016/j.jacc.2022.01.018",
      },
      {
        label:
          "ACC, orientação clínica de avaliação e manejo do choque cardiogênico (2025)",
        href: "https://www.acc.org/latest-in-cardiology/journal-scans/2025/03/17/18/39/accs-first-concise-clinical-guidance-focuses-on-evaluation-and-management-of-cardiogenic-shock",
      },
    ],
    theoryHref: cardioTheory,
  },
];
