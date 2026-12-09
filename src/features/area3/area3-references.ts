const anvisaSearch = "https://www.gov.br/anvisa/pt-br/@@search?SearchableText=";

export const area3References = [
  {
    id: "anvisa-precaucoes",
    title: "Anvisa · Protocolo de Precauções e Isolamento em Serviços de Saúde",
    edition: "Janeiro de 2026",
    description:
      "Busque o protocolo no portal da agência e confira a versão do documento com o serviço de controle de infecções.",
    href:
      anvisaSearch +
      encodeURIComponent(
        "Protocolo de Precauções e Isolamento em Serviços de Saúde",
      ),
    linkLabel: "Localizar protocolo na Anvisa",
  },
  {
    id: "anvisa-multirresistencia",
    title:
      "Anvisa · Prevenção de infecções por microrganismos multirresistentes",
    edition: "2021",
    description:
      "Materiais oficiais sobre prevenção e controle de resistência microbiana em serviços de saúde.",
    href: "https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/prevencao-e-controle-de-infeccao-e-resistencia-microbiana",
    linkLabel: "Consultar materiais da Anvisa",
  },
  {
    id: "cdc-isolamento",
    title: "CDC · Guideline for Isolation Precautions, Appendix A",
    edition: "Diretriz de 2007, com atualizações na página",
    description:
      "Tipos e duração de precauções por condição ou agente. Confira as atualizações e o fluxo da instituição.",
    href: "https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html",
    linkLabel: "Consultar Appendix A",
  },
  {
    id: "cdc-dialise",
    title: "CDC · Dialysis Safety",
    edition: "Portal temático, com datas por página",
    description:
      "Recursos de prevenção de infecções na hemodiálise, incluindo intervenções sobre acessos, vigilância e capacitação.",
    href: "https://www.cdc.gov/dialysis-safety/",
    linkLabel: "Consultar Dialysis Safety",
  },
  {
    id: "kdigo-aki",
    title: "KDIGO · Acute Kidney Injury",
    edition: "Diretriz de 2012 para os critérios exibidos",
    description:
      "Definição, estadiamento e princípios de avaliação da lesão renal aguda e da terapia renal substitutiva.",
    href: "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf",
    linkLabel: "Consultar diretriz de LRA",
  },
  {
    id: "kdigo-drc",
    title: "KDIGO · Evaluation and Management of Chronic Kidney Disease",
    edition: "Diretriz de 2024",
    description:
      "Definição, classificação por causa, filtração e albuminúria, avaliação e acompanhamento da doença renal crônica.",
    href: "https://kdigo.org/guidelines/ckd-evaluation-and-management/",
    linkLabel: "Consultar diretriz de DRC",
  },
  {
    id: "sbn",
    title: "Sociedade Brasileira de Nefrologia",
    edition: "Portal institucional, com datas por publicação",
    description:
      "Documentos e materiais de nefrologia, doença renal crônica e modalidades dialíticas no Brasil.",
    href: "https://sbn.org.br/",
    linkLabel: "Consultar portal da SBN",
  },
  {
    id: "cofen",
    title: "Cofen · Parecer nº 105/2022",
    edition: "2022",
    description:
      "Localize o parecer pelo número no portal do Cofen. Confirme a vigência, o contexto e as atribuições previstas no protocolo local.",
    href:
      "https://www.cofen.gov.br/?s=" + encodeURIComponent("Parecer 105/2022"),
    linkLabel: "Localizar parecer no Cofen",
  },
  {
    id: "vantive",
    title: "Vantive · Documentação oficial PrisMax e Prismaflex",
    edition: "Data e revisão variam por modelo e versão do manual",
    description:
      "Consulte o suporte do fabricante para obter as instruções correspondentes ao equipamento, software, circuito e país da unidade.",
    href: "https://www.vantive.com/",
    linkLabel: "Consultar portal do fabricante",
  },
  {
    id: "oms-maos",
    title: "OMS · Hand hygiene in health care",
    edition: "Diretriz de higiene das mãos de 2009",
    description:
      "Cinco momentos, higiene das mãos com água e sabonete e uso de preparação alcoólica.",
    href: "https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene",
    linkLabel: "Consultar materiais da OMS",
  },
  {
    id: "ms-pep",
    title: "Ministério da Saúde · Profilaxia pós-exposição ao HIV",
    edition: "Portal do Ministério da Saúde, atualização indicada na página",
    description:
      "Avaliação de exposições, encaminhamento oportuno e orientações sobre PEP.",
    href: "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/pep-profilaxia-pos-exposicao-ao-hiv",
    linkLabel: "Consultar PEP",
  },
  {
    id: "anvisa-residuos",
    title:
      "Anvisa · RDC nº 222, gerenciamento de resíduos de serviços de saúde",
    edition: "28 de março de 2018",
    description:
      "Regras de gerenciamento e segregação de resíduos, incluindo perfurocortantes.",
    href: "https://bvsms.saude.gov.br/bvs/saudelegis/anvisa/2018/rdc0222_28_03_2018.pdf",
    linkLabel: "Consultar RDC nº 222",
  },
];
