import { area3AtlasEntries } from "./area3-atlas-index";

export const associatedAccesses = [
  ["Cateter Shilley", "#acessos-vasculares/atlas/shilley"],
  ["PowerPICC®", "#acessos-vasculares/atlas/powerpicc"],
  ["CVC de duplo lúmen", "#acessos-vasculares/atlas/cvc-duplo"],
  ["PAI radial", "#acessos-vasculares/atlas/pai-radial"],
] as const;

export const area3Sections = [
  {
    id: "nefrologia",
    title: "Nefrologia intensiva",
    summary:
      "Função renal, lesão aguda, doença crônica e avaliação à beira-leito.",
  },
  {
    id: "terapias",
    title: "Terapias dialíticas",
    summary: "Equipamentos, modalidades, circuito extracorpóreo e acessos.",
  },
  {
    id: "precaucoes",
    title: "Precauções e isolamentos",
    summary: "Medidas por via de transmissão, EPIs e cartazes A4.",
  },
  {
    id: "atlas",
    title: "Atlas de microbiologia",
    summary: "Microrganismos, doenças, resistência e prevenção de infecções.",
  },
  {
    id: "biosseguranca",
    title: "Biossegurança",
    summary: "Higiene das mãos, paramentação, ambiente e cuidados em diálise.",
  },
  {
    id: "ferramentas",
    title: "Ferramentas interativas",
    summary: "Comparadores, simuladores, checklists e cálculos educacionais.",
  },
  {
    id: "referencias",
    title: "Referências e segurança",
    summary: "Fontes, revisão editorial, escopo e validação institucional.",
  },
] as const;

type Section = (typeof area3Sections)[number]["id"];
type Item = [id: string, title: string, aliases: string];

const renal: Item[] = [
  ["anatomia", "Anatomia e fisiologia renal", "néfron filtração glomerular"],
  ["lra", "Lesão renal aguda", "LRA IRA AKI KDIGO"],
  ["drc", "Doença renal crônica", "DRC CKD KDIGO albuminúria"],
  ["sindromes", "Síndromes cardiorrenal e hepatorrenal", "coração fígado rim"],
  ["volume", "Oligúria, anúria e sobrecarga hídrica", "volume edema diurese"],
  [
    "eletrolitos",
    "Alterações eletrolíticas",
    "hipercalemia hipocalemia potássio",
  ],
  [
    "acidose-uremia",
    "Acidose metabólica e uremia",
    "ureia equilíbrio ácido base",
  ],
  [
    "trs",
    "Indicações de terapia renal substitutiva",
    "TRS indicação avaliação diálise",
  ],
];

const dialysis: Item[] = [
  ["prismax", "PrisMax", "equipamento CRRT pressão circuito alarmes"],
  ["prismaflex", "Prismaflex", "equipamento CRRT pressão circuito alarmes"],
  [
    "hemodialise",
    "Hemodiálise convencional",
    "HD intermitente difusão ultrafiltração",
  ],
  [
    "sled",
    "SLED",
    "diálise prolongada de baixa eficiência hemodiálise estendida",
  ],
  ["scuf", "SCUF", "ultrafiltração contínua lenta"],
  ["cvvh", "CVVH", "hemofiltração venovenosa contínua convecção reposição"],
  ["cvvhd", "CVVHD", "hemodiálise venovenosa contínua difusão"],
  [
    "cvvhdf",
    "CVVHDF",
    "hemodiafiltração venovenosa contínua difusão convecção",
  ],
  [
    "acessos",
    "Acessos vasculares para diálise",
    "CDL cateter duplo lúmen Shilley Shaldon Permcath fístula arteriovenosa FAV enxerto",
  ],
  [
    "anticoagulacao",
    "Anticoagulação e insumos",
    "citrato heparina cálcio soluções hemofiltros",
  ],
  [
    "conceitos",
    "Mecanismos de transporte na diálise",
    "difusão convecção ultrafiltração adsorção",
  ],
];

const precautions: Item[] = [
  ["padrao", "Precaução padrão", "higiene mãos EPI isolamento"],
  ["contato", "Precaução de contato", "isolamento contato avental luvas"],
  ["goticulas", "Precaução para gotículas", "máscara cirúrgica isolamento"],
  [
    "aerossois",
    "Precaução para aerossóis",
    "PFF2 N95 pressão negativa isolamento aérea",
  ],
  ["enterico", "Contato entérico", "isolamento limpeza esporos Clostridioides"],
  [
    "ambiente-protetor",
    "Ambiente protetor",
    "isolamento reverso pressão positiva",
  ],
  ["combinadas", "Precauções combinadas", "isolamento múltiplas vias"],
  [
    "procedimentos-aerossol",
    "Precauções em procedimentos geradores de aerossóis",
    "PGA proteção respiratória",
  ],
];

const tools: Item[] = [
  [
    "epis",
    "Seletor educacional de EPIs",
    "equipamento proteção individual paramentação",
  ],
  [
    "modalidades",
    "Comparador de modalidades dialíticas",
    "CRRT TRS HD SLED SCUF CVVH CVVHD CVVHDF",
  ],
  [
    "equipamentos",
    "Comparador PrisMax e Prismaflex",
    "máquinas fabricante Vantive",
  ],
  [
    "maquina",
    "Simulador de máquina de diálise",
    "circuito pressões equipamento",
  ],
  [
    "alarmes",
    "Simulador de alarmes de diálise",
    "pressão acesso retorno transmembrana PTM TMP ar balança efluente coagulação filtro",
  ],
  ["casos", "Casos simulados do CTI Área 3", "treinamento prática clínica"],
  ["quiz", "Quiz de microbiologia e isolamento", "teste questões"],
  [
    "checklist-dialise",
    "Checklist de assistência dialítica",
    "enfermagem paciente diálise",
  ],
  [
    "checklist-epis",
    "Checklist de paramentação e desparamentação",
    "EPIs higiene mãos",
  ],
  [
    "calculadoras",
    "Calculadoras de diálise e balanço hídrico",
    "dose CRRT efluente remoção líquida ultrafiltração",
  ],
  [
    "anotacoes",
    "Modelos de anotações de enfermagem",
    "registro dialítico isolamento",
  ],
];

function entries(section: Section, items: readonly Item[]) {
  const category = area3Sections.find(({ id }) => id === section)!;
  return items.map(([id, title, aliases]) => ({
    section,
    title,
    aliases: [aliases],
    description: `${category.title} · CTI Área 3`,
    href: `#area-3/${section}/${id}`,
  }));
}

export const area3SearchEntries = [
  ...area3Sections.map(({ id, title, summary }) => ({
    section: id,
    title,
    aliases:
      id === "biosseguranca"
        ? [
            "PFF2 N95 PEP higiene das mãos pressão positiva negativa perfurocortantes limpeza",
          ]
        : [],
    description: summary,
    href: `#area-3/${id}`,
  })),
  ...entries("nefrologia", renal),
  ...entries("terapias", dialysis),
  ...entries("precaucoes", precautions),
  ...area3AtlasEntries.map(({ id, title, aliases, kind }) => ({
    section: "atlas" as const,
    title,
    aliases: [...aliases],
    description: `${kind} · Atlas de microbiologia`,
    href: `#area-3/atlas/${id}`,
  })),
  ...entries("ferramentas", tools),
];
