import { vascularComplicationsIndex } from "./complications-index";

export const vascularHomeHref = "#acessos-vasculares";

export const vascularSections = [
  ["atlas","Atlas de acessos","Fichas ilustradas de acessos venosos, arteriais e dialíticos.",["fichas","cateteres","dispositivos"]],
  ["mapa","Mapa anatômico","Locais de inserção e regiões em que a ponta pode ser posicionada.",["anatomia","vasos sanguíneos","veias","artérias"]],
  ["comparadores","Comparadores de acessos","Diferenças de finalidade, trajeto, identificação e cuidado.",["comparar","comparação"]],
  ["medidas","Calibres e lúmens","Medidas em gauge e French, lúmens e conectores sem agulha.",["calibre","gauge","French","válvula"]],
  ["cuidados","Cuidados de enfermagem","Manutenção segura, fixação, avaliação e prevenção de infecções.",["curativo","flushing","permeabilidade","manutenção"]],
  ["complicacoes","Atlas de complicações","Reconhecimento de alterações relacionadas aos acessos.",["eventos adversos","complicação"]],
  ["simulador","Que acesso é esse?","Questões educativas de identificação, cuidados e segurança.",["simulador de acessos","quiz de cateteres"]],
  ["referencias","Referências e segurança","Fontes científicas e condições de aplicação pela equipe.",["referências de acessos","fontes"]],
] as const;

// Keep the search catalog small so the atlas and its illustrations can load on demand.
const deviceIndex: [id: string, title: string, aliases: string[]][] = [
  ["avp","Acesso venoso periférico (AVP)",["Acesso venoso periférico","AVP","cateter venoso periférico","CVP","punção venosa periférica","veia periférica"]],
  ["jelco-insyte","Jelco / Insyte",["Cateter intravenoso periférico sobre agulha","CVP","Jelco","Insyte","BD Insyte","cateter sobre agulha","angiocateter"]],
  ["scalp","Scalp / agulha tipo borboleta",["Agulha de aço com asas","Scalp","borboleta","butterfly","agulha com asas","escalpe"]],
  ["periferico-longo","Cateter periférico longo",["Cateter venoso periférico longo","CVP longo","long peripheral catheter","cateter periférico estendido","cateter de permanência estendida"]],
  ["midline","Midline / cateter de linha média",["Cateter venoso periférico de linha média","Midline","linha média","cateter periférico de longa permanência","MLC"]],
  ["cvc-mono","CVC mono lúmen",["Cateter venoso central de lúmen único","CVC mono","CVC monolúmen","cateter central 1 lúmen","cateter central mono lúmen"]],
  ["cvc-duplo","CVC duplo lúmen",["Cateter venoso central de dois lúmens","CVC duplo","cateter central 2 lúmens","cateter central bilúmen"]],
  ["cvc-triplo","CVC triplo lúmen",["Cateter venoso central de três lúmens","CVC triplo","cateter central 3 lúmens","cateter central trilúmen"]],
  ["cvc-quadruplo","CVC quádruplo lúmen",["Cateter venoso central de quatro lúmens","CVC quádruplo","CVC quadruplo lúmen","cateter central 4 lúmens","cateter central quadrilúmen"]],
  ["picc","Cateter central de inserção periférica (PICC)",["Cateter central de inserção periférica","PICC","peripherally inserted central catheter","cateter central pelo braço","PICC convencional"]],
  ["hickman","Hickman",["Cateter venoso central tunelizado com cuff tipo Hickman","cateter Hickman","Hickman tunelizado","CVC tunelizado com cuff"]],
  ["broviac","Broviac",["Cateter venoso central tunelizado com cuff tipo Broviac","cateter Broviac","Broviac tunelizado","cateter Broviac de longo prazo"]],
  ["port-a-cath","Port-a-Cath / port implantável",["Cateter venoso central totalmente implantável","CVC-TI","Port-a-Cath","port","cateter implantado","reservatório subcutâneo","TIVAD"]],
  ["introdutor","Introdutor venoso central",["Bainha introdutora para acesso venoso central","Introdutor","bainha introdutora","central venous sheath","introducer","bainha para Swan-Ganz"]],
  ["shilley","Cateter Shilley",["Cateter venoso central dialítico temporário não tunelizado","CDL dialítico","Shilley","Shaldon","cateter temporário de hemodiálise","cateter duplo lúmen para diálise"]],
  ["permcath","Permcath",["Cateter venoso central dialítico tunelizado com cuff","CVCT dialítico","PermCath","cateter tunelizado de hemodiálise","cateter de longa permanência para diálise"]],
  ["fav","Fístula arteriovenosa (FAV)",["Fístula arteriovenosa nativa","FAV","fístula de hemodiálise","fistula arteriovenosa","AVF","fístula nativa"]],
  ["eav","Enxerto arteriovenoso (EAV)",["Enxerto arteriovenoso","EAV","prótese arteriovenosa","enxerto para hemodiálise","vascular graft","AVG"]],
  ["pai-radial","PAI radial",["Linha arterial para pressão invasiva pela artéria radial","cateter arterial radial","linha radial","pressão arterial invasiva radial"]],
  ["pai-femoral","PAI femoral",["Linha arterial para pressão invasiva pela artéria femoral","cateter arterial femoral","linha arterial inguinal","pressão invasiva femoral"]],
  ["pai-braquial","PAI braquial",["Linha arterial para pressão invasiva pela artéria braquial","cateter arterial braquial","linha arterial braquial","pressão invasiva braquial"]],
  ["pai-pediosa","PAI pediosa",["Linha arterial para pressão invasiva pela artéria dorsal do pé","PAI dorsal do pé","cateter arterial pedioso","artéria pediosa","dorsalis pedis"]],
  ["swan-ganz","Cateter de artéria pulmonar (Swan-Ganz)",["Cateter de artéria pulmonar","CAP","Swan-Ganz","Swan Ganz","cateter hemodinâmico pulmonar","PAC","pressão da artéria pulmonar"]],
  ["intraosseo","Acesso intraósseo (IO)",["Acesso vascular por via intraóssea","IO","punção intraóssea","acesso intraosseo","via intraóssea","intraosseous access"]],
  ["ecmo-vv","Cânulas de ECMO venovenosa",["Cânulas de oxigenação por membrana extracorpórea venovenosa","ECMO VV","ECMO veno-venosa","cânula venovenosa","vv ecmo"]],
  ["ecmo-va","Cânulas de ECMO venoarterial",["Cânulas de oxigenação por membrana extracorpórea venoarterial","ECMO VA","ECMO veno-arterial","cânula venoarterial","va ecmo"]],
  ["powerpicc","PowerPICC®",["Cateter central de inserção periférica compatível com injeção sob pressão","Power PICC","PowerPICC SOLO 2","PowerPICC Provena","PowerPICC SV","PICC injetável sob pressão","PICC para injeção de contraste"]],
];

const comparisonIndex: [id: string, title: string][] = [
  ["picc-midline","PICC × Midline"],
  ["picc-cvc","PICC × CVC"],
  ["cvc-shilley","CVC × Shilley"],
  ["shilley-permcath","Shilley × Permcath"],
  ["hickman-permcath","Hickman × Permcath"],
  ["hickman-port-a-cath","Hickman × Port-a-Cath"],
  ["fav-eav","FAV × EAV"],
  ["avp-pai","AVP × PAI"],
  ["venoso-arterial","Venoso × Arterial"],
  ["picc-powerpicc","PICC convencional × PowerPICC"],
  ["powerpicc-midline","PowerPICC × Midline"],
  ["powerpicc-cvc","PowerPICC × CVC"],
  ["powerpicc-shilley","PowerPICC × Shilley"],
];

export const vascularSearchEntries: {
  title: string;
  description: string;
  href: string;
  aliases: string[];
}[] = [
  ...vascularSections.map(([id, title, description, aliases]) => ({
    title, description, href: vascularHomeHref + "/" + id, aliases: [...aliases],
  })),
  ...deviceIndex.map(([id, title, aliases]) => ({
    title, description: "Ficha ilustrada do atlas de acessos vasculares.",
    href: vascularHomeHref + "/atlas/" + id, aliases,
  })),
  ...comparisonIndex.map(([id, title]) => ({
    title, description: "Comparação de trajeto, identificação e cuidados.",
    href: vascularHomeHref + "/comparadores/" + id, aliases: ["comparação de acessos"],
  })),
  ...vascularComplicationsIndex.map(({ id, title, aliases }) => ({
    title, description: "Reconhecimento e cuidados no atlas de complicações.",
    href: vascularHomeHref + "/complicacoes/" + id, aliases: [...aliases],
  })),
];
