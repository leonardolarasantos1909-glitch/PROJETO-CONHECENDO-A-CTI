import type { CartItem } from "./cart-data";

export type CartArtwork =
  | "resuscitator"
  | "stethoscope"
  | "monitor"
  | "tube"
  | "shield"
  | "sharps"
  | "clock"
  | "capnography"
  | "electrode"
  | "key"
  | "handle"
  | "curvedBlade"
  | "straightBlade"
  | "tape"
  | "ribbon"
  | "forceps"
  | "stylet"
  | "gloves"
  | "ayre"
  | "guedel"
  | "battery"
  | "syringe"
  | "video"
  | "scissors"
  | "peripheral"
  | "packet"
  | "cap"
  | "stopcock"
  | "fluid"
  | "infusion"
  | "gauze"
  | "bottle"
  | "tourniquet"
  | "clips"
  | "burette"
  | "extension"
  | "sheath"
  | "paceWire"
  | "pacemaker"
  | "scalpelBlade"
  | "doubleLumen"
  | "singleLumen"
  | "suture"
  | "needle"
  | "vial"
  | "transfer"
  | "cover"
  | "gastric"
  | "collector"
  | "hairCover"
  | "endotracheal"
  | "pads"
  | "laryngeal"
  | "suction"
  | "oxygen"
  | "board";

type MaterialProfile = {
  artwork?: CartArtwork;
  purpose: string;
  care: string;
  note?: string;
};

type MaterialGroup = MaterialProfile & { ids: readonly string[] };

const groups: MaterialGroup[] = [
  {
    ids: ["externa-01"],
    artwork: "resuscitator",
    purpose:
      "Bolsa-válvula-máscara para ventilação manual por profissional capacitado.",
    care: "Verificar integridade da bolsa, máscara e válvulas, o estado do processamento e a validade indicada no rótulo institucional.",
  },
  {
    ids: ["externa-02"],
    artwork: "stethoscope",
    purpose: "Ausculta durante a avaliação clínica.",
    care: "Manter limpo e seco. Conferir a integridade de olivas, diafragma e tubo e desinfetar conforme o fabricante e o protocolo local.",
  },
  {
    ids: ["externa-03"],
    artwork: "monitor",
    purpose:
      "Equipamento para monitorização e terapias elétricas conforme os recursos do modelo e a indicação clínica.",
    care: "Conferir o estado externo, alimentação, bateria e disponibilidade dos acessórios no fluxo institucional. Comunicar falhas à equipe responsável.",
    note: "Testes, comandos e compatibilidade dos acessórios são definidos pela engenharia clínica e pelo manual do modelo instalado.",
  },
  {
    ids: ["externa-04"],
    artwork: "tube",
    purpose: "Gel condutor para a interface de eletrodos de ECG compatíveis.",
    care: "Conferir a identificação, validade e integridade do recipiente. Manter fechado conforme o rótulo.",
    note: "O registro descreve gel para eletrodo de ECG. Confira a finalidade e a compatibilidade com o acessório específico.",
  },
  {
    ids: ["externa-05"],
    artwork: "shield",
    purpose:
      "Barreira para proteção do rosto contra respingos, usada conforme avaliação do risco.",
    care: "Verificar transparência, limpeza, integridade do visor e fixação. Seguir as orientações locais de processamento ou descarte.",
  },
  {
    ids: ["externa-06"],
    artwork: "sharps",
    purpose: "Recipiente para descarte de materiais perfurocortantes.",
    care: "Conferir integridade, identificação e posição estável. Observar o limite de enchimento impresso e o fluxo de descarte da unidade.",
  },
  {
    ids: ["externa-07"],
    artwork: "clock",
    purpose:
      "Referência de horário para registros e acompanhamento dos eventos.",
    care: "Verificar leitura, fixação, funcionamento e concordância de horário conforme a rotina do setor.",
  },
  {
    ids: ["externa-08"],
    artwork: "capnography",
    purpose:
      "Componente do sistema de capnografia para monitorização do dióxido de carbono expirado.",
    care: "Manter protegido, com a identificação e interfaces íntegras. Confirmar com a equipe a compatibilidade com o monitor.",
    note: "O tipo de sistema e o modelo da célula dependem do equipamento da unidade.",
  },
  {
    ids: ["externa-09"],
    artwork: "electrode",
    purpose:
      "Eletrodo descartável para aquisição do ECG durante monitorização cardíaca.",
    care: "Verificar selagem, adesivo quando aplicável e validade. Armazenar na embalagem original conforme o rótulo.",
  },
  {
    ids: ["externa-10"],
    artwork: "key",
    purpose:
      "Acesso operacional ao elevador nos setores identificados na nota institucional.",
    care: "Confirmar disponibilidade, identificação e acondicionamento conforme a rotina de controle de chaves da unidade.",
  },
  {
    ids: ["superior-01", "superior-05"],
    artwork: "handle",
    purpose:
      "Cabo que fornece empunhadura e alimentação ao laringoscópio. A variante identificada para a lâmina nº 5 segue a nota da unidade.",
    care: "Conferir condições da empunhadura, contatos e compatibilidade de lâmina e alimentação no fluxo autorizado. Seguir orientações de processamento do modelo.",
  },
  {
    ids: ["superior-02", "superior-03", "superior-04"],
    artwork: "curvedBlade",
    purpose:
      "Lâmina curva para visualização da via aérea em laringoscopia por profissional habilitado. O tamanho consta no nome original.",
    care: "Confirmar que a lâmina do tamanho indicado está identificada, íntegra e processada segundo a rotina do CME. Conferir compatibilidade com o cabo.",
  },
  {
    ids: ["superior-06", "superior-07"],
    artwork: "straightBlade",
    purpose:
      "Lâmina reta para laringoscopia por profissional habilitado. O tamanho consta no nome original.",
    care: "Manter protegida segundo a rotina do CME. Conferir tamanho, encaixe, superfície e registro do processamento autorizado.",
  },
  {
    ids: ["superior-08"],
    artwork: "ribbon",
    purpose:
      "Cadarço para fixação de tubo orotraqueal conforme o plano de cuidados. A planilha indica pedaços de 1 m.",
    care: "Conferir comprimento e integridade, mantendo os segmentos limpos, secos e acondicionados conforme a rotina.",
  },
  {
    ids: ["superior-09"],
    artwork: "forceps",
    purpose:
      "Pinça de Magill para manipulação de materiais ou corpos estranhos em via aérea sob avaliação de profissional habilitado.",
    care: "Verificar fechamento e integridade das pontas no fluxo do CME. Preservar o processamento e acondicionamento do instrumental.",
  },
  {
    ids: ["superior-10"],
    artwork: "stylet",
    purpose:
      "Guia descartável que dá suporte ao tubo durante a intubação por profissional habilitado.",
    care: "Conferir tamanho, identificação, integridade da embalagem e validade. Consultar a compatibilidade com a via aérea e com o tubo na rotina autorizada.",
  },
  {
    ids: ["superior-11"],
    artwork: "syringe",
    purpose:
      "Apresentação de anestésico local em geleia identificada no checklist. Uso conforme prescrição e avaliação profissional.",
    care: "Conferir apresentação, concentração, embalagem e validade com a farmácia. Armazenar conforme a rotulagem.",
    note: "Este registro identifica uma apresentação listada. A composição completa dos kits depende do documento oficial da farmácia.",
  },
  {
    ids: ["superior-12", "superior-13", "superior-14"],
    artwork: "gloves",
    purpose:
      "Luvas de procedimento não estéreis de látex. O tamanho da apresentação consta no nome original.",
    care: "Manter a caixa em local seco, com tamanho e validade legíveis. Avaliar a necessidade de alternativa em caso de alergia ao látex conforme o protocolo.",
  },
  {
    ids: ["superior-15"],
    artwork: "ayre",
    purpose:
      "Conexão em T de Ayre para circuito respiratório compatível, conforme indicação da equipe.",
    care: "Preservar conexões e embalagem ou processamento. Confirmar o circuito compatível e a apresentação padronizada com a unidade.",
  },
  {
    ids: ["superior-16"],
    artwork: "guedel",
    purpose:
      "Cânula orofaríngea para manutenção de permeabilidade da via aérea em situações avaliadas pela equipe. Tamanho nº 4.",
    care: "Manter tamanho legível, superfície íntegra e material acondicionado conforme instruções de processamento ou fabricante.",
  },
  {
    ids: ["superior-17", "superior-19", "gaveta-3-10"],
    artwork: "battery",
    purpose:
      "Fonte de alimentação para o equipamento indicado na linha do checklist.",
    care: "Conferir tipo, integridade, validade e sinais de vazamento. Manter terminais protegidos e verificar compatibilidade com o equipamento.",
    note: "A quantidade e o contexto de armazenamento vêm da linha específica da planilha.",
  },
  {
    ids: [
      "superior-18",
      "gaveta-3-kit-05",
      "gaveta-3-kit-06",
      "lateral-1-01",
      "lateral-1-02",
      "lateral-1-03",
    ],
    artwork: "syringe",
    purpose:
      "Seringa sem agulha para aspiração, medição ou administração de líquidos conforme indicação. A capacidade consta no nome original.",
    care: "Verificar capacidade, legibilidade da graduação, embalagem, validade e integridade de êmbolo e conexão no fluxo autorizado.",
  },
  {
    ids: ["superior-20"],
    artwork: "video",
    purpose:
      "Videolaringoscópio com lâmina descartável nº 4 para visualização da via aérea por profissional habilitado.",
    care: "Conferir disponibilidade conforme a unidade, estado do equipamento, alimentação e embalagem da lâmina compatível. Seguir a rotina de processamento e teste do serviço.",
  },
  {
    ids: ["gaveta-1-01"],
    purpose:
      "Kit farmacêutico identificado na primeira gaveta para a assistência de emergência conforme padronização institucional.",
    care: "Conferir a identificação, validade e integridade externa segundo o fluxo da farmácia e o controle de lacres da unidade.",
    note: "Composição pendente de complementação com documento oficial da farmácia. A conferência educacional não autoriza abrir o kit.",
  },
  {
    ids: ["gaveta-2-01"],
    purpose:
      "Kit de medicamentos sujeitos a controle especial identificado pela planilha na segunda gaveta.",
    care: "Verificar identificação e condições externas conforme a rotina institucional de controle especial, respeitando o acesso autorizado.",
    note: "Composição pendente de complementação com documento oficial da farmácia. A conferência educacional não autoriza abrir o kit.",
  },
  {
    ids: ["gaveta-2-02"],
    artwork: "scissors",
    purpose:
      "Tesoura para corte de materiais de acordo com a finalidade definida pela unidade.",
    care: "Verificar integridade, articulação e acondicionamento. Realizar a limpeza e o processamento previstos para o modelo.",
  },
  {
    ids: [
      "gaveta-2-03",
      "gaveta-2-04",
      "gaveta-2-05",
      "gaveta-2-06",
      "gaveta-2-07",
    ],
    artwork: "peripheral",
    purpose:
      "Cateter intravenoso periférico. O calibre e a presença do dispositivo de segurança constam no nome original.",
    care: "Confirmar calibre, identificação da variante, integridade da embalagem estéril e validade. Manter protegido de umidade e esmagamento.",
  },
  {
    ids: ["gaveta-2-08"],
    artwork: "packet",
    purpose:
      "Sachê de álcool 70° para a finalidade prevista na rotulagem e nas rotinas de antissepsia do setor.",
    care: "Conferir apresentação, validade, vedação dos sachês e caixa, protegendo de calor conforme o rótulo.",
  },
  {
    ids: ["gaveta-2-09"],
    artwork: "cap",
    purpose:
      "Protetor para fechamento de conexão compatível conforme a indicação do dispositivo.",
    care: "Confirmar acondicionamento, identificação e integridade. Preservar a condição de uso indicada na rotulagem e seguir a padronização do SCIH/CCIH.",
  },
  {
    ids: ["gaveta-2-10", "gaveta-2-11"],
    artwork: "tape",
    purpose:
      "Fita hipoalergênica para fixação de materiais ou curativos conforme plano assistencial. A largura consta no nome original.",
    care: "Armazenar em local limpo, seco e protegido. Conferir identificação e aderência de acordo com a rotina de controle de insumos.",
  },
  {
    ids: ["gaveta-2-12", "lateral-2-03"],
    artwork: "stopcock",
    purpose:
      "Distribuidor de três vias com torneira para organizar conexões compatíveis de infusão conforme indicação.",
    care: "Inspecionar a embalagem estéril, validade, conexões e identificação. Manter protegido e utilizar conforme a técnica asséptica institucional.",
  },
  {
    ids: [
      "gaveta-2-13",
      "gaveta-3-kit-03",
      "gaveta-4-19",
      "gaveta-4-20",
      "gaveta-4-21",
      "gaveta-4-22",
      "gaveta-4-23",
    ],
    artwork: "fluid",
    purpose:
      "Solução para infusão conforme a apresentação e o volume descritos na linha e a indicação prescrita.",
    care: "Conferir rótulo, concentração, volume, validade, lacre e integridade do recipiente. Armazenar conforme o fabricante e o fluxo da farmácia.",
    note: "A forma do recipiente depende da apresentação adquirida pela instituição.",
  },
  {
    ids: ["gaveta-2-14", "gaveta-3-03", "gaveta-3-04"],
    artwork: "infusion",
    purpose:
      "Equipo de infusão para administrar líquidos por sistema compatível. Confira a apresentação especificada no nome original.",
    care: "Verificar embalagem, validade e compatibilidade com a finalidade e o dispositivo selecionado. Preservar conexões e esterilidade.",
  },
  {
    ids: ["gaveta-2-15"],
    artwork: "gauze",
    purpose:
      "Compressa de gaze estéril para cobertura, absorção ou apoio em procedimentos conforme indicação.",
    care: "Manter em embalagem íntegra, seca e identificada. Conferir dimensões e validade antes da assistência autorizada.",
  },
  {
    ids: ["gaveta-2-16"],
    artwork: "syringe",
    purpose:
      "Apresentação de solução salina em seringa de 10 mL. A finalidade específica segue a padronização institucional e a indicação clínica.",
    care: "Conferir rótulo, volume, vedação, integridade e validade. Armazenar conforme orientação da farmácia.",
  },
  {
    ids: ["gaveta-2-17"],
    artwork: "bottle",
    purpose:
      "Solução alcoólica de clorexidina de 2% para antissepsia nos usos previstos no rótulo e no protocolo local.",
    care: "Verificar concentração, integridade, validade e condições de guarda do frasco. Manter fechado e protegido de calor conforme orientação da farmácia.",
  },
  {
    ids: ["gaveta-2-18"],
    artwork: "tourniquet",
    purpose:
      "Garrote para auxiliar a avaliação de acesso venoso periférico conforme indicação.",
    care: "Verificar elasticidade e integridade. Confirmar validade quando aplicável e seguir o fluxo de descarte ou processamento do modelo.",
  },
  {
    ids: ["gaveta-3-01"],
    artwork: "clips",
    purpose:
      "Acessório elétrico listado para o conjunto de estimulação temporária por marcapasso.",
    care: "Conferir identificação e integridade dos conectores e cabos. Confirmar compatibilidade com o equipamento e disponibilidade para a unidade aplicável.",
  },
  {
    ids: ["gaveta-3-02"],
    artwork: "burette",
    purpose:
      "Equipo com câmara graduada para controle do volume disponibilizado à infusão conforme prescrição.",
    care: "Inspecionar a embalagem, escala, conexões e validade. Manter a esterilidade e confirmar a apresentação especificada.",
  },
  {
    ids: ["gaveta-3-05"],
    artwork: "infusion",
    purpose:
      "Equipo fotoprotetor para sistema de bomba, para soluções que exigem proteção da luz segundo prescrição e farmácia.",
    care: "Conferir identificação da fotoproteção, integridade, validade e compatibilidade com a bomba. Preservar a embalagem até o uso autorizado.",
  },
  {
    ids: ["gaveta-3-06", "lateral-3-03", "lateral-3-05"],
    artwork: "extension",
    purpose:
      "Extensão da linha na finalidade descrita no nome original. As linhas de infusão, aspiração e oxigênio têm conexões e funções próprias.",
    care: "Conferir identificação de uso, comprimento, conexões, validade aplicável e ausência de dobras ou danos. Confirmar compatibilidade com o sistema.",
  },
  {
    ids: ["gaveta-3-07"],
    artwork: "sheath",
    purpose:
      "Introdutor valvulado para passagem de dispositivo compatível em acesso vascular, no contexto de assistência especializada.",
    care: "Confirmar calibre, comprimento, embalagem e validade. Validar cada componente do kit com a lista oficial do fabricante e do setor.",
  },
  {
    ids: ["gaveta-3-08"],
    artwork: "paceWire",
    purpose:
      "Fio de estimulação temporária associado ao sistema de marcapasso, para uso especializado.",
    care: "Verificar identificação do calibre, integridade, esterilidade e compatibilidade com o conjunto disponível. Preservar a embalagem até o uso autorizado.",
  },
  {
    ids: ["gaveta-3-09"],
    artwork: "pacemaker",
    purpose:
      "Gerador para estimulação cardíaca temporária por equipe habilitada.",
    care: "Conferir disponibilidade segundo a nota específica, identificação, integridade, bateria e acessórios no fluxo institucional.",
    note: "O gerador tem regra de unidade e número de carrinho própria, distinta da regra dos demais materiais de marcapasso.",
  },
  {
    ids: ["gaveta-3-kit-01"],
    artwork: "scalpelBlade",
    purpose:
      "Lâmina de bisturi nº 11, material cortante do kit de punção subclávia identificado na planilha.",
    care: "Verificar número, validade e embalagem íntegra. Seguir o manejo e descarte de perfurocortantes da instituição.",
  },
  {
    ids: ["gaveta-3-kit-02"],
    artwork: "doubleLumen",
    purpose:
      "Cateter venoso central com dois lúmens independentes para assistência conforme indicação e avaliação especializada.",
    care: "Verificar apresentação, embalagem estéril, validade e condições de armazenamento. Preservar a identificação dos lúmens e a integridade das conexões.",
  },
  {
    ids: ["gaveta-3-kit-04"],
    artwork: "suture",
    purpose:
      "Fio de seda com agulha para sutura ou fixação nos usos definidos pela equipe habilitada.",
    care: "Confirmar calibre e presença da agulha, validade e integridade da embalagem estéril. Manejar como perfurocortante conforme protocolo.",
  },
  {
    ids: ["gaveta-3-kit-07", "lateral-2-01", "lateral-2-02"],
    artwork: "needle",
    purpose:
      "Agulha para uso compatível com a apresentação e as dimensões descritas no nome original.",
    care: "Verificar calibre, comprimento, embalagem estéril e validade. Conferir a variante com dispositivo de segurança quando indicada e seguir o descarte local.",
  },
  {
    ids: ["gaveta-3-kit-08"],
    artwork: "vial",
    purpose:
      "Anestésico local injetável identificado pela concentração e apresentação originais para uso sob avaliação profissional e prescrição.",
    care: "Conferir rótulo, concentração, volume, validade e integridade. Armazenar conforme o medicamento padronizado e o fluxo da farmácia.",
    note: "A ilustração representa a classe de recipientes para injetáveis. Confira a embalagem fornecida pela farmácia.",
  },
  {
    ids: ["gaveta-3-kit-09"],
    artwork: "transfer",
    purpose:
      "Dispositivo de transferência de líquidos entre recipientes compatíveis conforme a finalidade declarada pelo fabricante.",
    care: "Verificar embalagem e validade. Confirmar a apresentação com a farmácia e proteger as conexões até o uso autorizado.",
  },
  {
    ids: ["gaveta-3-kit-10"],
    artwork: "cover",
    purpose:
      "Capa que atua como barreira estéril para transdutor em procedimento indicado.",
    care: "Conferir compatibilidade, validade, integridade da embalagem e ausência de perfuração. Preservar a barreira no armazenamento.",
  },
  {
    ids: ["gaveta-4-01"],
    artwork: "gastric",
    purpose:
      "Sonda gástrica nº 18 para acesso ao estômago em indicações estabelecidas pela equipe.",
    care: "Conferir calibre, graduação, integridade, embalagem e validade. Manter protegida de dobras e validar a finalidade segundo a apresentação.",
  },
  {
    ids: ["gaveta-4-02"],
    artwork: "collector",
    purpose:
      "Frasco coletor de sistema aberto para a finalidade identificada pela unidade.",
    care: "Verificar integridade, conexões e identificação. Manter limpo e acondicionado conforme o fabricante e o protocolo local.",
  },
  {
    ids: ["gaveta-4-03"],
    artwork: "hairCover",
    purpose:
      "Touca descartável para cobertura dos cabelos em situações indicadas pela rotina institucional.",
    care: "Armazenar seca, protegida e identificada. Conferir integridade do material e do elástico.",
  },
  {
    ids: ["gaveta-4-04"],
    purpose:
      "Máscara descartável para a finalidade de barreira definida pelo tipo adquirido e pelo protocolo aplicável.",
    care: "Verificar embalagem, integridade e identificação. Confirmar com a unidade qual tipo de máscara atende à indicação.",
    note: "A planilha não descreve a classificação da máscara. Tipo de proteção pendente de confirmação institucional.",
  },
  {
    ids: ["gaveta-4-05", "gaveta-4-06", "gaveta-4-07"],
    artwork: "gloves",
    purpose:
      "Luva cirúrgica estéril para assistência que exige barreira estéril. A numeração consta no nome original.",
    care: "Conferir tamanho, validade e integridade das barreiras da embalagem. Armazenar protegida de calor, umidade e deformação conforme rótulo.",
  },
  {
    ids: ["gaveta-4-08"],
    artwork: "singleLumen",
    purpose:
      "Cateter venoso central com um lúmen para assistência conforme avaliação e indicação clínica.",
    care: "Verificar identificação, esterilidade, validade e integridade do cateter e da conexão. Preservar o acondicionamento da apresentação.",
  },
  {
    ids: [
      "gaveta-4-09",
      "gaveta-4-10",
      "gaveta-4-11",
      "gaveta-4-12",
      "gaveta-4-13",
      "gaveta-4-14",
      "gaveta-4-15",
      "gaveta-4-16",
      "gaveta-4-17",
    ],
    artwork: "endotracheal",
    purpose:
      "Tubo ou cânula endotraqueal com balão para via aérea avançada por equipe habilitada. O diâmetro indicado consta no nome original.",
    care: "Confirmar diâmetro, identificação, embalagem e validade. Preservar o tubo, o balão, a linha piloto e suas conexões até avaliação autorizada.",
  },
  {
    ids: ["gaveta-4-18"],
    purpose:
      "Kit para acesso de emergência à via aérea por via cricotireóidea, destinado à equipe habilitada. A planilha indica cuff de 5 mm.",
    care: "Verificar apresentação, identificação, integridade externa, validade e aplicabilidade da unidade. Confirmar a configuração com o manual e o protocolo local.",
    note: "Fabricante e configuração interna do kit não são informados. Ilustração e conferência de conteúdo dependem da apresentação padronizada.",
  },
  {
    ids: ["gaveta-4-24"],
    artwork: "pads",
    purpose:
      "Par de pás adesivas para a função de estimulação externa quando compatíveis com o equipamento indicado.",
    care: "Verificar validade e selagem do envelope, integridade do conector e compatibilidade com o modelo de desfibrilador disponível.",
  },
  {
    ids: ["gaveta-4-25", "gaveta-4-26"],
    artwork: "laryngeal",
    purpose:
      "Máscara laríngea supraglótica para assistência de via aérea por equipe habilitada. A numeração consta no nome original.",
    care: "Conferir tamanho, embalagem, validade, condição de processamento quando aplicável e integridade do dispositivo e do conector.",
  },
  {
    ids: ["lateral-3-01", "lateral-3-02"],
    artwork: "suction",
    purpose:
      "Sonda para aspiração traqueal conforme a indicação e o calibre identificado na linha.",
    care: "Verificar calibre, integridade da ponta e conexão, validade e embalagem. Manter protegida e utilizar segundo técnica e indicação institucionais.",
  },
  {
    ids: ["lateral-3-04"],
    artwork: "gloves",
    purpose:
      "Luvas destinadas à assistência em aspiração, conforme a apresentação padronizada e o tipo de procedimento.",
    care: "Conferir integridade, tamanho e validade. Confirmar a exigência de esterilidade e a apresentação apropriada no protocolo do setor.",
  },
  {
    ids: ["frente-01"],
    artwork: "oxygen",
    purpose:
      "Cilindro de oxigênio para a assistência respiratória conforme avaliação clínica. A planilha registra o critério superior a 100 litros.",
    care: "Verificar identificação do gás, fixação do cilindro e condições externas conforme o serviço responsável. Comunicar divergência no volume informado pelo método institucional.",
    note: "O critério da planilha é de volume. A leitura de pressão isolada depende das características do cilindro e do método institucional de conferência.",
  },
  {
    ids: ["frente-02"],
    artwork: "board",
    purpose:
      "Tábua rígida para apoio à ressuscitação em superfície adequada conforme a orientação de suporte à vida do serviço.",
    care: "Conferir disponibilidade, integridade e limpeza. Acondicionar no suporte previsto no carrinho.",
  },
];

export const cartMaterialProfiles = new Map(
  groups.flatMap(({ ids, ...profile }) =>
    ids.map((id) => [id, profile] as const),
  ),
);

export function cartMaterialProfile(item: CartItem): MaterialProfile {
  return (
    cartMaterialProfiles.get(item.id) ?? {
      purpose: "Finalidade pendente de confirmação com a unidade.",
      care: "Conferir a apresentação e a orientação de conservação com o setor responsável.",
    }
  );
}
