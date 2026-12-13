const referenceRoute = "#acessos-vasculares/referencias";

export function vascularReferenceHref(id: string) {
  return `${referenceRoute}?ref=${encodeURIComponent(id)}`;
}

const anvisaPortal =
  "https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/prevencao-e-controle-de-infeccao-e-resistencia-microbiana";
const anvisaProtocol =
  "https://www.gov.br/anvisa/pt-br/@@search?SearchableText=" +
  encodeURIComponent("Protocolo prevenção infecção primária corrente sanguínea dispositivos acesso vascular");
const cofenSearch = (term: string) =>
  `https://www.cofen.gov.br/?s=${encodeURIComponent(term)}`;

export const bdInstructions = "https://eifu.bd.com/";
export const bdPowerPiccCatalog =
  "https://www.bd.com/en-us/products-and-solutions/products/product-families/powerpicc-catheter";

export const vascularReferences = [
  {
    id: "anvisa",
    title: "Anvisa · Prevenção de infecção primária da corrente sanguínea",
    category: "Prevenção de infecções",
    description:
      "Localize o protocolo sobre infecção primária da corrente sanguínea associada a dispositivos de acesso vascular no portal da Anvisa. Confira a versão vigente e a aplicação aos dispositivos da unidade.",
    links: [
      { label: "Buscar o protocolo no portal da Anvisa", href: anvisaProtocol },
      { label: "Portal de prevenção e controle de infecções", href: anvisaPortal },
    ],
  },
  {
    id: "cdc",
    title: "CDC · Guidelines for the Prevention of Intravascular Catheter-Related Infections",
    category: "Prevenção de infecções",
    description:
      "Diretriz de 2011, com atualizações no portal. Consulte as recomendações sobre seleção, inserção, manutenção e prevenção de infecções relacionadas a cateteres.",
    links: [
      {
        label: "Resumo das recomendações do CDC",
        href: "https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html",
      },
    ],
  },
  {
    id: "cofen",
    title: "Cofen · Punção arterial e Processo de Enfermagem",
    category: "Exercício profissional",
    description:
      "Resoluções Cofen nº 703/2022 e nº 736/2024. Consulte as atribuições de enfermagem na punção arterial, as etapas do cuidado e os requisitos de registro e supervisão.",
    links: [
      {
        label: "Resolução Cofen nº 703/2022",
        href: "https://www.cofen.gov.br/resolucao-cofen-no-703-2022/",
      },
      {
        label: "Resolução Cofen nº 736/2024",
        href: "https://www.cofen.gov.br/resolucao-cofen-no-736-de-17-de-janeiro-de-2024/",
      },
    ],
  },
  {
    id: "cofen-picc",
    title: "Cofen · Cateter central de inserção periférica",
    category: "Exercício profissional",
    description:
      "Localize a Resolução Cofen nº 258/2001 e os pareceres posteriores sobre PICC. Confira a vigência, as competências e os requisitos de capacitação com o conselho regional e a instituição.",
    links: [
      {
        label: "Buscar a resolução e os pareceres no Cofen",
        href: cofenSearch("258/2001 PICC"),
      },
    ],
  },
  {
    id: "coren",
    title: "Coren-RS · Orientação profissional",
    category: "Exercício profissional",
    description:
      "Use os canais do conselho regional para confirmar pareceres de enfermagem, responsabilidades e requisitos assistenciais aplicáveis à sua jurisdição.",
    links: [{ label: "Portal do Coren-RS", href: "https://www.portalcoren-rs.gov.br/" }],
  },
  {
    id: "kdoqi",
    title: "KDOQI · Diretriz de acesso vascular para hemodiálise",
    category: "Nefrologia e hemodiálise",
    description:
      "Atualização de 2019, publicada em 2020. Aborda planejamento de acessos, preservação da rede venosa, cateteres, fístulas, enxertos e acompanhamento de complicações.",
    links: [{ label: "Diretriz clínica e DOI", href: "https://doi.org/10.1053/j.ajkd.2019.12.001" }],
  },
  {
    id: "sbn",
    title: "Sociedade Brasileira de Nefrologia · Acessos dialíticos",
    category: "Nefrologia e hemodiálise",
    description:
      "Consulte as publicações da SBN sobre terapia renal substitutiva e planejamento de acesso em doença renal crônica. A estratégia de acesso é individualizada pela equipe de nefrologia.",
    links: [{ label: "Portal da Sociedade Brasileira de Nefrologia", href: "https://sbn.org.br/" }],
  },
  {
    id: "sbacv",
    title: "SBACV · Diretrizes brasileiras de acesso vascular para hemodiálise",
    category: "Nefrologia e hemodiálise",
    description:
      "Consulte as diretrizes da Sociedade Brasileira de Angiologia e de Cirurgia Vascular publicadas no Jornal Vascular Brasileiro. A fonte aborda a avaliação de cateteres, fístulas e enxertos para hemodiálise.",
    links: [
      {
        label: "Buscar a diretriz no catálogo SciELO",
        href: `https://search.scielo.org/?lang=pt&q=${encodeURIComponent("Diretrizes acesso vascular hemodiálise Sociedade Brasileira Angiologia Cirurgia Vascular")}`,
      },
      { label: "Portal da SBACV", href: "https://sbacv.org.br/" },
    ],
  },
  {
    id: "bd",
    title: "BD · Instruções de uso dos dispositivos",
    category: "Dispositivos e suporte avançado",
    description:
      "Busque a instrução de uso pela identificação e referência de catálogo do produto. Revise apresentação, país, indicação, lúmens autorizados, compatibilidade e cuidados previstos pelo fabricante.",
    links: [{ label: "Portal oficial de instruções de uso BD", href: bdInstructions }],
  },
  {
    id: "bd-powerpicc",
    title: "BD · PowerPICC® por modelo e referência",
    category: "Dispositivos e suporte avançado",
    description:
      "Confirme o código REF e a versão da instrução de uso de PowerPICC, SOLO 2, Provena ou SV. Verifique o lúmen indicado, os limites de fluxo e pressão e a autorização para monitorização da PVC. As marcações externas devem ser conferidas com o registro de inserção e o protocolo institucional.",
    links: [
      { label: "Catálogo BD PowerPICC®", href: bdPowerPiccCatalog },
      { label: "Localizar instruções de uso pelo código REF", href: bdInstructions },
    ],
  },
  {
    id: "elso",
    title: "ELSO · Diretrizes de suporte extracorpóreo",
    category: "Dispositivos e suporte avançado",
    description:
      "O catálogo da Extracorporeal Life Support Organization reúne documentos específicos para ECMO venovenosa e venoarterial. Confirme indicação, configuração e atribuições de cada circuito com a equipe de ECMO.",
    links: [
      {
        label: "Catálogo oficial de diretrizes da ELSO",
        href: "https://www.elso.org/ecmo-resources/elso-ecmo-guidelines.aspx",
      },
    ],
  },
  {
    id: "io",
    title: "AHA e Cofen · Acesso intraósseo em urgência e emergência",
    category: "Dispositivos e suporte avançado",
    description:
      "Consulte as diretrizes de suporte avançado de vida adulto da AHA e a regulamentação de enfermagem do Cofen. A seleção da via e a execução dependem da indicação, da capacitação e do protocolo vigente.",
    links: [
      {
        label: "AHA · Suporte avançado de vida adulto, 2025",
        href: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support",
      },
      {
        label: "Buscar a Resolução Cofen nº 648/2020",
        href: cofenSearch("648/2020 punção intraóssea"),
      },
    ],
  },
  {
    id: "cap-pulmonar",
    title: "Edwards · Cateteres de artéria pulmonar Swan-Ganz",
    category: "Dispositivos e suporte avançado",
    description:
      "Confira no portal do fabricante a instrução de uso da apresentação instalada. Portas, lúmens, balão e recursos de monitorização variam conforme o modelo.",
    links: [
      {
        label: "Portal oficial de instruções de uso da Edwards",
        href: "https://eifu.edwards.com/",
      },
    ],
  },
] as const;
