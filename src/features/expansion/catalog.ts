export const expansionTools = [
  { id: "anotacoes", title: "Central de Anotações", detail: "Gere um registro fictício a partir dos dados informados.", terms: "anotação inteligente revisor registro procedimentos", href: "#plantao/anotacoes" },
  { id: "curativos", title: "Feridas e curativos", detail: "Treine a observação e a comunicação em um caso fictício e consulte a apostila.", terms: "feridas curativos pele lesão observação registro", href: "#plantao/curativos" },
  { id: "intercorrencias", title: "Central de Intercorrências", detail: "Reúna os achados observados e pratique a comunicação.", terms: "hipotensão dessaturação febre evento reação", href: "#plantao/intercorrencias" },
  { id: "passagem", title: "Passagem de plantão", detail: "Organize o resumo da internação, o estado atual e as pendências.", terms: "handoff transferência comunicação", href: "#plantao/passagem" },
  { id: "sbar", title: "Comunicação SBAR", detail: "Estruture situação, antecedentes, avaliação e solicitação.", terms: "SBAR ISBAR comunicação equipe", href: "#plantao/sbar" },
  { id: "admissao", title: "Central de Admissão", detail: "Confira preparação, equipamentos e recebimento em quatro perfis fictícios.", terms: "box cirurgia cardiaca neurologica geral admissão", href: "#plantao/admissao" },
  { id: "round", title: "Round multidisciplinar", detail: "Treine a revisão de metas e pendências por turno.", terms: "ronda metas discussão multiprofissional", href: "#plantao/round" },
  { id: "alta", title: "Alta e transferência", detail: "Pratique a conferência dos itens da continuidade assistencial.", terms: "transporte saída pertences pós óbito", href: "#plantao/alta" },
  { id: "padis", title: "Central PADIS", detail: "Estude dor, sedação, delirium, imobilidade e sono.", terms: "PADIS dor RASS agitação CAM-ICU", href: "#plantao/padis" },
  { id: "sedoanalgesia", title: "Central de Sedoanalgesia", detail: "Compare RASS com a meta informada e pratique conversões de infusão.", terms: "analgesia sedação propofol midazolam", href: "#plantao/sedoanalgesia" },
  { id: "dva", title: "Central de Drogas Vasoativas", detail: "Converta concentrações e taxas usando os valores fornecidos.", terms: "DVA vasopressor noradrenalina infusão", href: "#plantao/dva" },
  { id: "exames", title: "Central de Exames", detail: "Pesquise exames e compare valores fictícios com o intervalo informado.", terms: "laboratório gasometria hemograma eletrólitos glicemia", href: "#plantao/exames" },
] as const;

export const expansionIndex = [
  ...expansionTools,
  { id: "plantao", title: "CTI Conecta Plantão", detail: "Acesso a ferramentas de consulta e treinamento.", terms: "checklist passagem apoio plantão", href: "#plantao" },
  { id: "simular", title: "CTI Conecta Simulator", detail: "Casos fictícios, CTI Virtual e simuladores clínicos.", terms: "simulação treino prática exercícios", href: "#simular" },
] as const;

export const expansionRevision = {
  version: "1.0",
  editorialDate: "2026-12-18",
  status: "Educacional",
  institutionalReview: null,
} as const;
