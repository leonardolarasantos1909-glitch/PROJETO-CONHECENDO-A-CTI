export const vascularComplicationsIndex = [
  {
    id: "flebite-mecanica",
    title: "Flebite mecânica",
    aliases: ["flebite", "fricção", "veia inflamada"],
  },
  {
    id: "flebite-quimica",
    title: "Flebite química",
    aliases: ["flebite", "infusato irritante", "ardor na veia"],
  },
  {
    id: "flebite-infecciosa",
    title: "Flebite infecciosa",
    aliases: ["flebite", "infecção venosa", "secreção purulenta"],
  },
  {
    id: "infiltracao",
    title: "Infiltração",
    aliases: ["edema", "solução não vesicante", "fora da veia"],
  },
  {
    id: "extravasamento",
    title: "Extravasamento",
    aliases: ["vesicante", "vasoativo", "lesão tecidual"],
  },
  {
    id: "obstrucao",
    title: "Obstrução",
    aliases: ["oclusão", "resistência ao flushing", "sem retorno"],
  },
  {
    id: "trombose",
    title: "Trombose",
    aliases: ["trombo", "edema unilateral", "trombose associada a cateter"],
  },
  {
    id: "infeccao-local",
    title: "Infecção local",
    aliases: ["infecção de sítio", "túnel", "loja do port"],
  },
  {
    id: "infeccao-corrente-sanguinea",
    title: "Infecção da corrente sanguínea",
    aliases: [
      "IPCS",
      "IPCSL",
      "ICS",
      "CLABSI",
      "sepse",
      "infecção associada a cateter",
    ],
  },
  {
    id: "biofilme",
    title: "Biofilme",
    aliases: ["biofilme intraluminal", "aderência microbiana"],
  },
  {
    id: "hematoma",
    title: "Hematoma",
    aliases: ["coleção de sangue", "equimose"],
  },
  {
    id: "sangramento",
    title: "Sangramento",
    aliases: ["hemorragia", "curativo saturado"],
  },
  {
    id: "embolia-gasosa",
    title: "Embolia gasosa",
    aliases: ["embolia aérea", "ar na circulação", "entrada de ar"],
  },
  {
    id: "migracao",
    title: "Migração",
    aliases: ["ponta deslocada", "malposição"],
  },
  {
    id: "ruptura",
    title: "Ruptura",
    aliases: ["fratura do cateter", "vazamento", "dano ao cateter"],
  },
  {
    id: "exteriorizacao",
    title: "Exteriorização",
    aliases: ["deslocamento externo", "retirada acidental"],
  },
  {
    id: "isquemia-arterial",
    title: "Isquemia associada a cateter arterial",
    aliases: ["PAI", "hipoperfusão distal", "membro frio"],
  },
  {
    id: "disfuncao-fav",
    title: "Disfunção de fístula arteriovenosa",
    aliases: ["FAV", "acesso dialítico", "frêmito ausente"],
  },
] as const;

export type ComplicationId = (typeof vascularComplicationsIndex)[number]["id"];
