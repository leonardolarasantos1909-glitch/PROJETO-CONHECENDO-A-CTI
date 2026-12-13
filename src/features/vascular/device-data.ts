export type DeviceCategory =
  | "periferico"
  | "central"
  | "dialitico"
  | "arterial"
  | "avancado";

export type Device = {
  id: string;
  name: string;
  acronym: string;
  institutionalName: string;
  aliases: string[];
  category: DeviceCategory;
  art: string;
  physical: string;
  identification: string;
  insertion: string;
  tip: string;
  lumens: string;
  caliber: string;
  construction: string;
  indications: string;
  contraindications: string;
  purpose: string;
  dwell: string;
  therapies: string;
  care: string;
  dressing: string;
  monitoring: string;
  complications: string;
  alerts: string;
  scope: string;
  refs: string[];
};

const infectionRefs = ["anvisa", "cdc"];
const dialysisRefs = ["anvisa", "cdc", "kdoqi", "sbn"];
const arterialRefs = ["anvisa", "cdc", "cofen"];

const peripheralScope =
  "A escolha do dispositivo e a execução de punções exigem capacitação e autorização do serviço. O técnico executa os cuidados delegados conforme sua competência e sob supervisão do enfermeiro.";
const centralScope =
  "Indicação, inserção e confirmação de ponta cabem à equipe habilitada. O enfermeiro avalia e prescreve o cuidado de enfermagem. A equipe técnica observa, registra e comunica alterações, sob supervisão e conforme protocolo.";
const dialysisScope =
  "A equipe habilitada de terapia renal define indicação e manipulação. A enfermagem acompanha integridade e sinais de complicação. Uso fora da diálise depende de avaliação específica, identificação do dispositivo e autorização institucional.";
const arterialScope =
  "Na equipe de enfermagem, a punção arterial para monitorização invasiva é privativa do enfermeiro habilitado, conforme a Resolução Cofen nº 703/2022. Monitorização delegada, registro e comunicação seguem competência, supervisão e protocolo.";
const continuousPeripheralCare =
  "Avalie diariamente a necessidade, a pele e o trajeto visível. Confira indicação, compatibilidade e resistência inesperada. Comunique suspeita de extravasamento e siga o fluxo local.";
const peripheralDressing =
  "Mantenha estabilização compatível e cobertura íntegra que permita avaliar o sítio. Umidade, sujidade ou descolamento exigem revisão conforme o protocolo.";
const centralDressing =
  "Use estabilização e cobertura estéril compatíveis. Mantenha o sítio visível quando o tipo de cobertura permitir. Revise curativo úmido, sujo ou solto e confira o comprimento externo documentado.";
const confirmCentral =
  "Confira o rótulo e o registro de inserção, incluindo a ponta confirmada e os lúmens autorizados. Diâmetro, cor e formato dos conectores variam entre conjuntos.";
const dktSiteContraindications =
  "Infecção no local, trombose, obstrução vascular e risco de sangramento exigem avaliação da via e do momento pela equipe. Preserve a rede venosa útil para o acesso dialítico futuro.";

const centralNonTunneled: Omit<
  Device,
  | "id"
  | "name"
  | "acronym"
  | "institutionalName"
  | "aliases"
  | "physical"
  | "lumens"
  | "indications"
  | "purpose"
> = {
  category: "central",
  art: "cvc",
  identification: confirmCentral,
  insertion:
    "Veia jugular interna, subclávia, axilar ou femoral, conforme planejamento, anatomia e protocolo.",
  tip: "Nos acessos superiores, posição venosa central documentada, geralmente na cava superior inferior ou junção cavoatrial. O acesso femoral tem posicionamento pela via cava inferior conforme modelo, comprimento e indicação.",
  caliber:
    "Calibre total em French e calibre de cada via informados no rótulo, conforme o produto.",
  construction:
    "Geralmente polímero flexível, como poliuretano. Material, comprimento, revestimento e marcações variam com o conjunto.",
  contraindications:
    "Infecção no sítio proposto, trombose, estenose, dificuldade anatômica e risco de sangramento exigem avaliação individual. Em DRC, a preservação venosa deve integrar a decisão.",
  dwell:
    "Uso temporário. Reavalie necessidade, sinais de complicação e estratégia de acesso diariamente.",
  therapies:
    "Terapias intravenosas centrais prescritas. Cada lúmen segue a identificação, exigências de compatibilidade e reserva definida pelo serviço. Injeção sob pressão depende de autorização específica do dispositivo.",
  care: "Conferir inserção e liberação no prontuário, manter técnica asséptica nos conectores e rotular as infusões. Evitar manipulações desnecessárias. Diante de resistência ou alteração de posição, comunique antes de reutilizar.",
  dressing: centralDressing,
  monitoring:
    "Observe sítio, comprimento externo, integridade, conexões e evolução clínica. Interprete ausências de retorno ou alterações de pressão no contexto do sistema e do protocolo.",
  complications:
    "Infecção, obstrução, trombose, migração, sangramento, embolia gasosa e lesão mecânica relacionada à inserção.",
  alerts:
    "Febre sem causa evidente, secreção, dor, edema cervical ou do membro, vazamento, mudança no trecho externo ou desconexão requerem comunicação rápida.",
  scope: centralScope,
  refs: infectionRefs,
};

const tunneledCentral: Omit<
  Device,
  | "id"
  | "name"
  | "acronym"
  | "institutionalName"
  | "aliases"
  | "physical"
  | "lumens"
  | "caliber"
  | "purpose"
  | "indications"
> = {
  category: "central",
  art: "tunneled",
  identification:
    "Trajeto subcutâneo e saída externa formam pistas. Confirme o tipo e os lúmens pelo registro, rótulo e documentação. O cuff fica no túnel e pode ficar invisível externamente.",
  insertion:
    "Acesso a uma veia central por via escolhida pela equipe, com saída cutânea separada do ponto de entrada venosa.",
  tip: "Ponta venosa central, habitualmente cava superior inferior ou região cavoatrial, conforme dispositivo e documentação do procedimento.",
  construction:
    "Cateter flexível, frequentemente de silicone, com cuff para integração tecidual. Comprimento e material variam com a versão e o porte.",
  contraindications:
    "Infecção na área de implante, trombose, obstrução venosa e risco hemorrágico exigem avaliação antes de definir tipo e local.",
  dwell:
    "Planejado para tratamento prolongado, com revisão de necessidade e integridade ao longo do acompanhamento.",
  therapies:
    "Infusões centrais compatíveis com o dispositivo e o plano terapêutico. Verifique rotulagem antes de coleta, soluções complexas ou administração sob pressão.",
  care: "Verifique a identificação do dispositivo e inspecione o local de saída e o túnel. Higienize conectores conforme produto e serviço. Proteja o segmento externo contra dobras, tração e danos.",
  dressing:
    "Avalie pele, saída, túnel e estabilização. Defina a cobertura conforme cicatrização e protocolo. Nunca use o cuff como substituto da proteção do segmento externo.",
  monitoring:
    "Acompanhe dor, secreção, extensão de hiperemia, características do túnel, integridade e comprimento externo.",
  complications:
    "Infecção de saída ou túnel, infecção de corrente sanguínea, obstrução, trombose, migração e ruptura.",
  alerts:
    "Dor ou inflamação sobre o túnel, cuff visível após alteração de posição, febre, secreção, resistência ou vazamento exigem avaliação.",
  scope: centralScope,
  refs: [...infectionRefs, "bd"],
};

const arterialLine: Omit<
  Device,
  | "id"
  | "name"
  | "acronym"
  | "institutionalName"
  | "aliases"
  | "insertion"
  | "tip"
  | "contraindications"
  | "monitoring"
  | "alerts"
> = {
  category: "arterial",
  art: "arterial",
  physical:
    "Cateter intravascular conectado a sistema fechado de pressão, com extensão apropriada, conexões e transdutor.",
  identification:
    "Rastreie a linha ao transdutor e confirme artéria, lado, finalidade e registro de inserção. Cor da etiqueta ou presença de sangue isoladamente são pistas insuficientes.",
  lumens:
    "Em cateter arterial convencional, uma via para monitorização e coleta quando prevista pelo sistema. Canais e portas do transdutor são componentes distintos.",
  caliber:
    "Calibre descrito em Gauge ou French segundo o modelo. Conferir no rótulo do cateter.",
  construction:
    "Cateter flexível com material, comprimento e tipo de conexão variáveis. Sistema de pressão e cateter precisam ser compatíveis.",
  indications:
    "Necessidade de medida contínua de pressão arterial invasiva ou coletas arteriais seriadas quando prescritas e justificadas.",
  purpose:
    "Monitorizar pressão arterial e disponibilizar coletas arteriais conforme o protocolo.",
  dwell:
    "Enquanto permanecer indicação clínica, com revisão diária de perfusão, sítio, sistema e necessidade.",
  therapies:
    "Via exclusiva de monitorização arterial e coletas previstas. Administração de medicamentos intravenosos por esta linha é inadequada.",
  care: "Identifique como linha arterial, rastreie conexões e mantenha o sistema fechado conforme protocolo. Verifique integridade, alarmes, forma de onda e concordância clínica.",
  dressing:
    "Estabilize o cateter e a extensão para reduzir tração. Use cobertura conforme protocolo e mantenha visível a região necessária para avaliar perfusão.",
  complications:
    "Isquemia distal, trombose, infecção, hematoma, sangramento, desconexão e medidas artefatuais.",
  scope: arterialScope,
  refs: arterialRefs,
};

export const devices: Device[] = [
  {
    id: "avp",
    name: "Acesso venoso periférico",
    acronym: "AVP",
    institutionalName: "Acesso venoso periférico (AVP)",
    aliases: [
      "cateter venoso periférico",
      "CVP",
      "punção venosa periférica",
      "veia periférica",
    ],
    category: "periferico",
    art: "peripheral",
    physical:
      "Acesso por cateter curto e flexível em veia superficial, com hub e extensão compatível conforme o conjunto.",
    identification:
      "Observe o sítio, o trajeto, a documentação e o rótulo do dispositivo. AVP descreve a via de acesso, que pode ser obtida com diferentes cateteres.",
    insertion:
      "Veias superficiais da mão ou do antebraço são locais frequentes em adultos. A escolha considera terapia, pele, patrimônio venoso e mobilidade.",
    tip: "A ponta permanece em uma veia periférica próxima ao sítio de inserção.",
    lumens:
      "Habitualmente um lúmen no cateter curto. Portas da extensão não correspondem a lúmens independentes.",
    caliber:
      "Expresso em Gauge, com configurações específicas por fabricante. Um Gauge menor costuma indicar maior diâmetro externo dentro da mesma família.",
    construction:
      "Cateter curto de polímero flexível. Comprimento, material e desenho do hub variam por referência.",
    indications:
      "Acesso venoso de curta duração para terapia compatível com veia periférica.",
    contraindications:
      "Evite sítios com infecção, lesão ativa, infiltração ou comprometimento vascular. Membros com acesso dialítico ou reservados para ele exigem avaliação nefrológica.",
    purpose:
      "Acesso venoso para infusões intermitentes ou contínuas compatíveis.",
    dwell:
      "Curta duração. A permanência depende de indicação, avaliação do sítio e protocolo de troca ou retirada.",
    therapies:
      "Soluções e medicamentos compatíveis com via periférica e com o dispositivo, conforme prescrição e protocolo. Produtos que exigem ponta central precisam de outro acesso.",
    care: continuousPeripheralCare,
    dressing: peripheralDressing,
    monitoring:
      "Avalie dor, edema, rubor, temperatura, vazamentos e compatibilidade do fluxo durante o uso, de acordo com a rotina local.",
    complications:
      "Flebite, infiltração, extravasamento, oclusão, deslocamento e infecção.",
    alerts:
      "Dor crescente, edema, alteração de cor ou temperatura, endurecimento, vazamento e resistência.",
    scope: peripheralScope,
    refs: infectionRefs,
  },
  {
    id: "jelco-insyte",
    name: "Cateter intravenoso periférico sobre agulha",
    acronym: "CVP",
    institutionalName: "Jelco / Insyte",
    aliases: [
      "Jelco",
      "Insyte",
      "BD Insyte",
      "cateter sobre agulha",
      "angiocateter",
    ],
    category: "periferico",
    art: "peripheral",
    physical:
      "Cateter flexível montado sobre agulha introdutora com hub, câmara para retorno e, em algumas versões, proteção para perfurocortante.",
    identification:
      "Jelco e Insyte são nomes comerciais de famílias distintas usados para cateteres periféricos. Confira embalagem, referência e registro. O conjunto instalado contém o cateter flexível.",
    insertion:
      "Veia periférica superficial selecionada após avaliação clínica e da terapia.",
    tip: "Ponta distal em veia periférica. A posição varia com sítio e comprimento do modelo.",
    lumens:
      "Em geral um lúmen no cateter. O conjunto da agulha serve à introdução e é descartado como perfurocortante.",
    caliber:
      "Gauge e comprimento constam na embalagem. Cor do hub apoia o reconhecimento visual do conjunto, com confirmação obrigatória pela rotulagem.",
    construction:
      "Cateter de polímero com introdutor metálico descartável. Comprimento, materiais e mecanismo de segurança dependem do modelo.",
    indications:
      "Terapia intravenosa periférica de curta duração quando a via tem capacidade e indicação adequadas.",
    contraindications:
      "Infecção, inflamação, trauma ou comprometimento vascular no sítio planejado exigem seleção de outro local ou avaliação da equipe.",
    purpose:
      "Disponibilizar uma cânula periférica flexível para terapias autorizadas pelo serviço.",
    dwell:
      "Curta duração, determinada por necessidade, condição do sítio e protocolo, com avaliação regular.",
    therapies:
      "Terapias autorizadas para veia periférica. Infusão rápida, contraste e outros usos com exigências de pressão dependem da instrução de uso do conjunto exato e do protocolo.",
    care: "Conferir calibre, tipo de segurança e documentação. Acompanhar a infusão e o sítio. Manipular o conector com assepsia e encaminhar introdutores ao descarte de perfurocortantes.",
    dressing: peripheralDressing,
    monitoring:
      "Acompanhe dor, edema, resistência, bolhas ou vazamentos. Confirme a identificação a partir do registro e da embalagem usada.",
    complications:
      "Infiltração, extravasamento, flebite, sangramento, falha de permeabilidade e lesão por perfurocortante no manuseio do introdutor.",
    alerts:
      "Edema, eritema, dor, umidade, fluxo alterado e pele tensa ao redor do sítio.",
    scope: peripheralScope,
    refs: [...infectionRefs, "bd"],
  },
  {
    id: "scalp",
    name: "Agulha de aço com asas",
    acronym: "Scalp",
    institutionalName: "Scalp / agulha tipo borboleta",
    aliases: ["borboleta", "butterfly", "agulha com asas", "escalpe"],
    category: "periferico",
    art: "scalp",
    physical:
      "Agulha metálica curta com asas para estabilização e extensão. Conjuntos para coleta podem se parecer com versões para infusão.",
    identification:
      "Confirme embalagem, uso autorizado e registro. A presença de asas é comum a mais de uma família de dispositivos.",
    insertion:
      "Veia periférica superficial, conforme objetivo e características do conjunto autorizado.",
    tip: "A ponta metálica fica na veia periférica durante o uso previsto.",
    lumens: "Uma via pelo interior da agulha e da extensão.",
    caliber:
      "Calibre em Gauge e comprimento na embalagem, dependentes do modelo.",
    construction:
      "Agulha de aço, asas de polímero e extensão flexível. Alguns conjuntos têm proteção integrada.",
    indications:
      "Coleta ou uso venoso pontual conforme instrução de uso. A versão para coleta pode ter conector e finalidade próprios.",
    contraindications:
      "Sítio comprometido, necessidade de terapia prolongada ou uso de soluções com alto risco tecidual exigem outro planejamento. Confira os limites da rotulagem.",
    purpose:
      "Facilitar acesso pontual a veia periférica tanto na coleta como em usos breves autorizados.",
    dwell:
      "Uso pontual e breve, conforme produto e técnica indicada pelo serviço.",
    therapies:
      "Use somente a finalidade autorizada para o conjunto e protocolo. A agulha rígida aumenta a preocupação com lesão do vaso em caso de movimento e extravasamento.",
    care: "Conferir se o conjunto foi destinado a coleta ou infusão. Evitar tração e movimentação enquanto estiver em uso. Descartar imediatamente com o sistema de segurança previsto.",
    dressing:
      "Estabilize o conjunto durante o uso breve, permitindo observação do sítio. Após retirada, realize o cuidado local previsto.",
    monitoring:
      "Observe alteração do fluxo, dor, edema e sinais de sangramento durante e após o uso.",
    complications:
      "Hematoma, infiltração, extravasamento, sangramento e lesão por perfurocortante.",
    alerts:
      "Perda de fluxo, dor, edema, escape de solução ou agulha visível fora da posição registrada.",
    scope: peripheralScope,
    refs: [...infectionRefs, "bd"],
  },
  {
    id: "periferico-longo",
    name: "Cateter venoso periférico longo",
    acronym: "CVP longo",
    institutionalName: "Cateter periférico longo",
    aliases: [
      "long peripheral catheter",
      "cateter periférico estendido",
      "cateter de permanência estendida",
    ],
    category: "periferico",
    art: "long-peripheral",
    physical:
      "Cateter flexível mais comprido que o periférico curto, com segmento intravascular planejado para o vaso escolhido.",
    identification:
      "Verifique comprimento e ponta no registro. Cateter periférico longo e Midline podem ter aparência semelhante e nomenclaturas comerciais sobrepostas.",
    insertion:
      "Veia periférica, inclusive vasos mais profundos do antebraço ou braço quando a avaliação do acesso indicar.",
    tip: "Ponta em veia periférica, dentro da extensão anatômica aprovada para o dispositivo.",
    lumens:
      "Em geral um, conforme o modelo. Consulte a embalagem se o conjunto tiver extensões.",
    caliber:
      "Gauge ou French e medidas de comprimento conforme ficha técnica do produto.",
    construction:
      "Polímero flexível, com extensão e comprimento diferentes dos conjuntos curtos. Material e possibilidade de uso sob pressão variam por versão.",
    indications:
      "Terapia periférica com necessidade de segmento intravascular mais longo ou acesso superficial difícil, conforme avaliação.",
    contraindications:
      "Terapia que requer ponta central, trombose, infecção local e inviabilidade do vaso planejado exigem alternativa.",
    purpose:
      "Fornecer acesso periférico em vasos cuja profundidade ou trajeto favoreçam cateter mais longo.",
    dwell:
      "Conforme indicação, compatibilidade, condição do sítio e avaliação periódica. O comprimento não determina permanência isoladamente.",
    therapies:
      "Compatíveis com via periférica, limitadas por rótulo e protocolo. Confirme que toda terapia prescrita é adequada à posição periférica da ponta.",
    care: continuousPeripheralCare,
    dressing:
      "Estabilize o hub e a extensão sem tração. Cubra com o material indicado e mantenha acesso visual ao sítio quando possível.",
    monitoring:
      "Observe dor, edema, eritema e vazamento. Em vasos profundos, correlacione os achados com alteração de fluxo e sintomas.",
    complications:
      "Infiltração, extravasamento, flebite, trombose, oclusão e deslocamento.",
    alerts:
      "Dor ou desconforto novo no braço, edema, umidade, resistência e suspeita de infiltração em planos profundos.",
    scope: peripheralScope,
    refs: [...infectionRefs, "bd"],
  },
  {
    id: "midline",
    name: "Cateter venoso periférico de linha média",
    acronym: "Midline",
    institutionalName: "Midline / cateter de linha média",
    aliases: ["linha média", "cateter periférico de longa permanência", "MLC"],
    category: "periferico",
    art: "midline",
    physical:
      "Cateter periférico introduzido habitualmente no braço, com trajeto intravascular mais extenso, hub e extensões conforme modelo.",
    identification:
      "Confirme no registro a posição periférica da ponta, o tipo e a extensão. Aparência semelhante à de PICC exige verificação documental.",
    insertion:
      "Veias do braço, com frequência basílica, braquiais ou cefálica, conforme avaliação especializada.",
    tip: "Permanece em circulação periférica proximal do braço ou região axilar, conforme o dispositivo e o protocolo. Essa posição caracteriza um acesso periférico.",
    lumens:
      "Pode ter uma ou mais vias conforme a referência. Cada trajeto e conector são confirmados no produto.",
    caliber:
      "Frequentemente expresso em French. Calibre externo e relação cateter–veia são avaliados pela equipe.",
    construction:
      "Cateter flexível, com comprimento e material dependentes do modelo. O trajeto planejado distingue a linha média dos dispositivos centrais.",
    indications:
      "Terapia intravenosa periférica com previsão de uso intermediário ou dificuldade de acesso, desde que a formulação e o protocolo sejam compatíveis.",
    contraindications:
      "Terapia que exige acesso venoso central, trombose ou infecção do membro e restrições para preservação venosa em DRC requerem plano alternativo.",
    purpose:
      "Sustentar acesso venoso periférico no braço para terapias adequadas.",
    dwell:
      "Pode ser usado por período intermediário, conforme indicação e reavaliação. Duração não define a classificação.",
    therapies:
      "A compatibilidade é periférica. Avalie formulação, concentração, risco de lesão, condição do vaso e validação farmacêutica. Só use pressão quando houver autorização explícita do modelo e da instituição.",
    care: "Verifique indicação, ponta documentada, sinais locais e compatibilidade de cada terapia. Em DRC, alinhe a seleção ao plano de preservação venosa.",
    dressing: peripheralDressing,
    monitoring:
      "Acompanhe identificação, integridade, extensão externa observável, sintomas no membro e comportamento da infusão.",
    complications:
      "Flebite, infiltração ou extravasamento, trombose, obstrução, migração e infecção.",
    alerts:
      "Dor, edema difuso, alteração de cor, umidade, parestesia, resistência ou mudança no comprimento externo.",
    scope: centralScope,
    refs: [...infectionRefs, "sbn", "bd"],
  },
  {
    ...centralNonTunneled,
    id: "cvc-mono",
    name: "Cateter venoso central de lúmen único",
    acronym: "CVC mono",
    institutionalName: "CVC mono lúmen",
    aliases: [
      "CVC monolúmen",
      "cateter central 1 lúmen",
      "cateter central mono lúmen",
    ],
    physical:
      "Um canal no cateter com conector externo correspondente. Abertura distal e marcações variam conforme o modelo.",
    lumens:
      "Um canal independente. Conexões em Y do circuito externo compartilham a mesma via.",
    indications:
      "Necessidade de uma via venosa central, quando a estratégia terapêutica pode ser realizada com um lúmen.",
    purpose:
      "Via central para terapia indicada, com um único canal disponível para planejar compatibilidade e acessos simultâneos.",
  },
  {
    ...centralNonTunneled,
    id: "cvc-duplo",
    name: "Cateter venoso central de dois lúmens",
    acronym: "CVC duplo",
    institutionalName: "CVC duplo lúmen",
    aliases: [
      "CVC duplo lúmen",
      "cateter central 2 lúmens",
      "cateter central bilúmen",
    ],
    physical:
      "Duas extensões conectadas a canais separados, que se abrem em locais definidos pelo modelo.",
    lumens:
      "Dois canais independentes dentro de um cateter. Verifique calibres relativos e local de cada abertura no rótulo.",
    indications:
      "Terapias centrais que exigem duas vias separadas após avaliar compatibilidade e duração.",
    purpose:
      "Disponibilizar dois canais centrais para terapias planejadas. A distinção de um cateter dialítico exige verificar finalidade e registro.",
  },
  {
    ...centralNonTunneled,
    id: "cvc-triplo",
    name: "Cateter venoso central de três lúmens",
    acronym: "CVC triplo",
    institutionalName: "CVC triplo lúmen",
    aliases: [
      "CVC triplo lúmen",
      "cateter central 3 lúmens",
      "cateter central trilúmen",
    ],
    physical:
      "Três extensões com conectores correspondentes. Os orifícios podem estar em distâncias distintas da ponta, segundo o conjunto.",
    lumens:
      "Três canais internos. Proximal, medial e distal descrevem aberturas relativas. As cores dos hubs não padronizam usos.",
    indications:
      "Necessidade avaliada de acesso central para terapias concomitantes com exigência de três vias.",
    purpose:
      "Oferecer vias separadas no mesmo cateter para organizar terapias prescritas e compatibilidade.",
  },
  {
    ...centralNonTunneled,
    id: "cvc-quadruplo",
    name: "Cateter venoso central de quatro lúmens",
    acronym: "CVC quádruplo",
    institutionalName: "CVC quádruplo lúmen",
    aliases: [
      "CVC quadruplo lúmen",
      "cateter central 4 lúmens",
      "cateter central quadrilúmen",
    ],
    physical:
      "Quatro extensões externas ligadas aos quatro canais do cateter. Comprimentos e diâmetros podem variar entre vias.",
    lumens:
      "Quatro canais internos com saídas identificadas por modelo. Compare as etiquetas e a prescrição antes de destinar cada via.",
    indications:
      "Necessidade clínica documentada de acesso central com quatro vias. Reavalie a menor quantidade de lúmens necessária ao plano.",
    purpose:
      "Organizar terapias centrais simultâneas quando a equipe indica quatro vias separadas.",
  },
  {
    id: "picc",
    name: "Cateter central de inserção periférica",
    acronym: "PICC",
    institutionalName: "Cateter central de inserção periférica (PICC)",
    aliases: [
      "peripherally inserted central catheter",
      "cateter central pelo braço",
      "PICC convencional",
    ],
    category: "central",
    art: "picc",
    physical:
      "Cateter fino e longo, com hub externo e marcações de comprimento. Há modelos valvulados e de ponta aberta.",
    identification:
      "A veia de inserção é periférica e a ponta é central. Confira registro, posição confirmada, tipo, lúmens e indicação no rótulo. A aparência pode se confundir com Midline.",
    insertion:
      "Habitualmente em veias basílica, braquiais ou cefálica no braço em adultos, conforme anatomia, equipe e protocolo.",
    tip: "Na circulação venosa central, habitualmente cava superior inferior ou região cavoatrial em adultos com acesso superior, conforme confirmação registrada.",
    lumens:
      "Uma ou mais vias, declaradas no produto. Preservar o menor número justificável conforme o plano terapêutico.",
    caliber:
      "Em French, a depender do calibre do vaso e do número de vias. Confirme também a medida individual de cada lúmen.",
    construction:
      "Poliuretano ou silicone conforme o modelo, com comprimento e marcações específicos. Alguns produtos têm válvula.",
    indications:
      "Necessidade de acesso venoso central com planejamento de terapia prolongada ou solução que exige ponta central.",
    contraindications:
      "Infecção no sítio, trombose, impossibilidade de trajetória venosa e restrição para preservar veias em DRC requerem avaliação da equipe. Discuta com nefrologia antes de comprometer território para FAV.",
    purpose:
      "Proporcionar acesso venoso central a partir de uma veia periférica.",
    dwell:
      "Tem duração condicionada ao tratamento, à integridade e à reavaliação diária. A decisão de retirada considera indicação, avaliação de complicações e plano terapêutico.",
    therapies:
      "Medicamentos e soluções centrais prescritos, conforme compatibilidade. Injeção sob pressão exige modelo e lúmen com autorização explícita e demais critérios validados.",
    care: "Confira registro de inserção e posição da ponta antes de usar, rotule vias e preserve técnica asséptica. Acompanhe comprimento externo e restrições de uso do modelo.",
    dressing: centralDressing,
    monitoring:
      "Inspecione sítio, extensão externa, conectores e sintomas no membro. Comunique mudanças no fluxo sem forçar o lúmen.",
    complications:
      "Trombose, infecção, flebite, oclusão, migração, ruptura e mau posicionamento de ponta.",
    alerts:
      "Dor ou edema do braço e pescoço, vazamento, mudança de comprimento, febre, rubor ou resistência inesperada.",
    scope:
      "A inserção por enfermeiro exige capacitação e condições previstas nas normas do Cofen, no serviço e no protocolo de confirmação da ponta. Cuidado, avaliação e monitoramento são organizados sob supervisão, conforme competência.",
    refs: [...infectionRefs, "cofen-picc", "sbn", "bd"],
  },
  {
    ...tunneledCentral,
    id: "hickman",
    name: "Cateter venoso central tunelizado com cuff tipo Hickman",
    acronym: "Hickman",
    institutionalName: "Hickman",
    aliases: [
      "cateter Hickman",
      "Hickman tunelizado",
      "CVC tunelizado com cuff",
    ],
    physical:
      "Cateter externo flexível tunelizado, com cuff subcutâneo e uma ou mais extensões.",
    lumens:
      "Há versões com diferentes números de canais. Confira a etiqueta individual e o registro.",
    caliber: "French e conexões conforme família, produto e número de canais.",
    purpose:
      "Manter uma via venosa central externa para tratamentos continuados.",
    indications:
      "Tratamentos prolongados com acesso central frequente, como determinados esquemas de oncologia, transplante ou nutrição parenteral quando indicado.",
  },
  {
    ...tunneledCentral,
    id: "broviac",
    name: "Cateter venoso central tunelizado com cuff tipo Broviac",
    acronym: "Broviac",
    institutionalName: "Broviac",
    aliases: [
      "cateter Broviac",
      "Broviac tunelizado",
      "cateter Broviac de longo prazo",
    ],
    physical:
      "Cateter flexível externo com túnel e cuff. Versões de perfil menor são comuns em cenários em que o calibre precisa ser reduzido.",
    lumens:
      "Frequentemente de via única. A confirmação depende do produto e do registro.",
    caliber:
      "French conforme o modelo e adequação ao vaso. Perfil menor é uma característica de algumas versões e não identifica a marca.",
    purpose:
      "Acesso venoso central prolongado, inclusive quando se opta por conjunto de menor perfil.",
    indications:
      "Terapia central prolongada com necessidade de acesso externo recorrente. A escolha depende do calibre do vaso, da terapia e da avaliação especializada.",
  },
  {
    id: "port-a-cath",
    name: "Cateter venoso central totalmente implantável",
    acronym: "CVC-TI",
    institutionalName: "Port-a-Cath / port implantável",
    aliases: [
      "Port-a-Cath",
      "port",
      "cateter implantado",
      "reservatório subcutâneo",
      "TIVAD",
    ],
    category: "central",
    art: "port",
    physical:
      "Reservatório subcutâneo com septo perfurável e cateter conectado. Quando puncionado, uma agulha não cortante apropriada liga o reservatório à extensão externa.",
    identification:
      "Consulte cartão do implante, registro e instrução de uso. A palpação do reservatório ou seu formato não confirma a compatibilidade com injeção de contraste.",
    insertion:
      "Reservatório implantado sob a pele, com cateter entrando em veia selecionada pela equipe. Local do reservatório e entrada vascular podem diferir.",
    tip: "Ponta do cateter em posição venosa central documentada, frequentemente cava superior inferior ou junção cavoatrial.",
    lumens:
      "Reservatórios de uma ou mais câmaras e vias, conforme versão. Confirme o acesso correspondente.",
    caliber:
      "Calibre do cateter em French e da agulha compatível em Gauge, indicados pelo fabricante.",
    construction:
      "Cateter de polímero flexível, câmara rígida ou de polímero e septo próprio. Materiais, profundidade aceitável e comprimento variam conforme implante.",
    indications:
      "Acesso venoso central intermitente e prolongado, como em tratamentos oncológicos e outras necessidades avaliadas.",
    contraindications:
      "Infecção na área, obstrução ou trombose e risco hemorrágico exigem avaliação antes do implante ou uso. Lesão, dor incomum ou perda de integridade exigem revisão antes de reutilizar.",
    purpose:
      "Fornecer acesso venoso central implantado, habitualmente sem segmento externo quando não acessado.",
    dwell:
      "Projetado para permanência prolongada, com necessidade revista pela equipe. Intervalos para manutenção dependem do modelo e protocolo.",
    therapies:
      "Infusões centrais compatíveis com o modelo. Tratamentos com pressão exigem port, agulha, conexão e via explicitamente autorizados para esse uso.",
    care: "Verifique o registro e a versão do implante. Observe a pele e a vedação do sistema. Punção e confirmação de funcionamento seguem atribuição, capacitação e técnica do serviço.",
    dressing:
      "Quando acessado, proteja e estabilize a agulha e a extensão com cobertura estéril apropriada. Avalie a pele sobre o implante e o trajeto.",
    monitoring:
      "Acompanhe dor, edema, alteração cutânea, resistência, vazamento e posição da agulha no registro.",
    complications:
      "Extravasamento, infecção da bolsa ou corrente sanguínea, oclusão, trombose, rotação e ruptura ou desconexão do cateter.",
    alerts:
      "Dor ou edema durante infusão, alteração na bolsa subcutânea, pele com perda de integridade, febre ou vazamento.",
    scope: centralScope,
    refs: [...infectionRefs, "bd"],
  },
  {
    id: "introdutor",
    name: "Bainha introdutora para acesso venoso central",
    acronym: "Introdutor",
    institutionalName: "Introdutor venoso central",
    aliases: [
      "bainha introdutora",
      "central venous sheath",
      "introducer",
      "bainha para Swan-Ganz",
    ],
    category: "central",
    art: "introducer",
    physical:
      "Bainha curta de maior diâmetro relativo, com válvula hemostática no hub e possíveis vias laterais conforme o conjunto.",
    identification:
      "Diferencie a bainha do dispositivo que passa por ela. Confirme rótulo, medida, registro e finalidade da porta lateral.",
    insertion:
      "Veia central ou de acesso à circulação central, como jugular interna ou femoral, conforme procedimento e planejamento.",
    tip: "A bainha termina no vaso de entrada a uma distância determinada pelo produto. A ponta de um dispositivo passado por ela pode alcançar região completamente distinta.",
    lumens:
      "Canal principal para a passagem do dispositivo. Alguns modelos possuem porta lateral. Confira se os caminhos se comunicam.",
    caliber:
      "French indicado pelo fabricante, com distinção entre diâmetro útil interno e perfil externo.",
    construction:
      "Bainha de polímero, válvula e hub. Comprimento, resistência e capacidade de passagem dependem do modelo.",
    indications:
      "Passagem de dispositivos específicos, como cateter de artéria pulmonar. Algumas referências preveem infusão em via lateral, conforme indicação.",
    contraindications:
      "Infecção local, doença vascular, trombose, risco de sangramento ou incompatibilidade entre bainha e dispositivo exigem avaliação habilitada.",
    purpose:
      "Criar uma via temporária de passagem para dispositivos intravasculares compatíveis.",
    dwell:
      "Uso temporário conforme procedimento e monitorização, com revisão da permanência assim que a finalidade se encerra.",
    therapies:
      "O canal principal e uma possível via lateral têm usos específicos. Infusão depende de autorização do produto e protocolo, e da disposição dos dispositivos que compartilham o conjunto.",
    care: "Identifique a bainha e o dispositivo inserido, preserve integridade, conexões e fechamento do sistema. Alterações de vedação exigem avaliação imediata.",
    dressing: centralDressing,
    monitoring:
      "Observe sangramento, vedação, posição de ambos os dispositivos, conexões e sinais de infecção.",
    complications:
      "Hemorragia, embolia gasosa, trombose, infecção, migração e lesão vascular.",
    alerts:
      "Sangramento ativo, desconexão, entrada de ar suspeita, alteração súbita de pressão ou perda da posição documentada.",
    scope: centralScope,
    refs: [...infectionRefs, "bd"],
  },
  {
    id: "shilley",
    name: "Cateter venoso central dialítico temporário não tunelizado",
    acronym: "CDL dialítico",
    institutionalName: "Cateter Shilley",
    aliases: [
      "Shilley",
      "Shaldon",
      "cateter temporário de hemodiálise",
      "cateter duplo lúmen para diálise",
    ],
    category: "dialitico",
    art: "dialysis",
    physical:
      "Cateter de grande calibre relativo, com extensões para retirada e retorno de sangue. Em geral tem saída cutânea próxima à entrada venosa, sem túnel subcutâneo nem cuff.",
    identification:
      "Confirme indicação dialítica, fabricante, tipo, lado, referência e ponta pelo prontuário e pela identificação física do produto. Duas extensões sozinhas não distinguem um cateter dialítico de um CVC convencional.",
    insertion:
      "Veia central selecionada pela equipe, como jugular interna ou femoral. A decisão considera terapia, risco e preservação da rede venosa.",
    tip: "Na via superior, posição venosa central em relação à cava superior e à junção cavoatrial. Na via femoral, o trajeto segue em direção à cava inferior. Confira no registro a posição adequada ao modelo, comprimento e finalidade dialítica.",
    lumens:
      "Em geral dois lúmens de hemodiálise para retirada e retorno. Produtos com via adicional precisam ser identificados no rótulo e no registro.",
    caliber:
      "Calibre externo geralmente em French. O comprimento e o tamanho das vias dependem da anatomia, do fluxo necessário e do conjunto.",
    construction:
      "Cateter flexível de polímero, frequentemente poliuretano, com extensões e clamps conforme modelo. Confirmar materiais e comprimento antes de selecionar.",
    indications:
      "Terapia renal substitutiva que precisa de acesso venoso rápido, temporário e de fluxo adequado quando outra via apropriada não está disponível.",
    contraindications: dktSiteContraindications,
    purpose:
      "Conectar a circulação venosa ao circuito extracorpóreo indicado para terapia renal substitutiva temporária.",
    dwell:
      "Temporário. Avalie diariamente indicação e complicações, com plano de substituição por estratégia duradoura quando pertinente.",
    therapies:
      "Modalidades de terapia renal substitutiva compatíveis com cateter e circuito. Evite utilização rotineira para infusão, coleta ou medicação fora da indicação dialítica.",
    care: "Inspecione fixação, sítio, conexões, clamps e identificação das vias. Preserve o cateter para diálise. Procedimentos de manutenção e solução de bloqueio seguem a instrução de uso e o protocolo.",
    dressing: centralDressing,
    monitoring:
      "Observe infecção, sangramento e mudanças de posição. Durante a terapia, equipe habilitada acompanha fluxo, alarmes, pressão e integridade do acesso conforme prescrição e manual.",
    complications:
      "Infecção, trombose, disfunção de fluxo, sangramento, migração, recirculação e lesão mecânica.",
    alerts:
      "Febre ou calafrios em diálise, dor, secreção, sangramento, perda de integridade ou alterações repetidas de fluxo e pressão.",
    scope: dialysisScope,
    refs: dialysisRefs,
  },
  {
    id: "permcath",
    name: "Cateter venoso central dialítico tunelizado com cuff",
    acronym: "CVCT dialítico",
    institutionalName: "Permcath",
    aliases: [
      "Permcath",
      "PermCath",
      "cateter tunelizado de hemodiálise",
      "cateter de longa permanência para diálise",
    ],
    category: "dialitico",
    art: "dialysis-tunneled",
    physical:
      "Cateter de alto fluxo que percorre um túnel subcutâneo. O cuff ajuda na estabilização após integração tecidual. A saída cutânea e a entrada venosa costumam ficar em pontos distintos.",
    identification:
      "O túnel diferencia esse tipo dos não tunelizados. Confira finalidade dialítica, modelo, posição de ponta, data e cuidados prescritos no registro. Hickman e Broviac também podem ter cuff.",
    insertion:
      "Com frequência pela jugular interna, com saída cutânea em outro ponto. Outras vias dependem do plano vascular e da avaliação da equipe.",
    tip: "Para muitos modelos torácicos adultos, a ponta é planejada na região do átrio direito para fluxo dialítico adequado. Confirme a localização registrada segundo rota, técnica e IFU do modelo implantado.",
    lumens:
      "Em geral dois canais de diálise com dimensões e configurações próprias. Consulte a referência do dispositivo.",
    caliber:
      "French externo e medidas das vias descritos no rótulo. Escolha e comprimento dependem do trajeto, porte e terapia.",
    construction:
      "Polímero flexível, como silicone ou poliuretano conforme modelo, com cuff e conectores próprios. Comprimento é individualizado.",
    indications:
      "Necessidade de diálise com acesso central mais duradouro, como ponte ou quando outro acesso planejado não está disponível ou adequado.",
    contraindications: dktSiteContraindications,
    purpose:
      "Conectar a circulação venosa ao circuito de hemodiálise quando se indica acesso tunelizado.",
    dwell:
      "Planejado para duração maior que um cateter temporário, com revisão contínua e avaliação do plano de acesso permanente.",
    therapies:
      "Terapia dialítica prescrita. Uso de vias para outras finalidades constitui exceção avaliada segundo dispositivo, equipe e protocolo.",
    care: "Avalie saída e túnel, proteja extensões e preserve o uso dialítico. Técnica asséptica, bloqueio e curativo seguem rótulo e protocolo especializado.",
    dressing:
      "Proteja o sítio e estabilize o segmento externo. Avalie cobertura, sinais de tração e integridade na rotina do serviço. Use a estabilização prescrita durante a integração do cuff.",
    monitoring:
      "Observe fluxo, sangramento e sinais de infecção. Avalie a área do túnel e alterações na extensão visível.",
    complications:
      "Infecção de saída, túnel ou corrente sanguínea, trombose, disfunção, extrusão do cuff, fratura ou migração.",
    alerts:
      "Sensibilidade ou hiperemia no túnel, secreção, febre ou calafrios, cuff exposto ou falha recorrente de fluxo.",
    scope: dialysisScope,
    refs: [...dialysisRefs, "bd"],
  },
  {
    id: "fav",
    name: "Fístula arteriovenosa nativa",
    acronym: "FAV",
    institutionalName: "Fístula arteriovenosa (FAV)",
    aliases: [
      "fístula de hemodiálise",
      "fistula arteriovenosa",
      "AVF",
      "fístula nativa",
    ],
    category: "dialitico",
    art: "fistula",
    physical:
      "Comunicação cirúrgica entre artéria e veia nativas. Com a maturação, o segmento venoso pode tornar-se mais calibroso e palpável.",
    identification:
      "Confirme o lado, tipo de fístula e plano vascular nos registros. Frêmito, sopro e trajeto sugerem fluxo. O formato externo também pode se parecer com um enxerto.",
    insertion:
      "A anastomose é cirúrgica, com frequência no membro superior. A equipe de terapia renal seleciona zonas de canulação após confirmação da aptidão para diálise.",
    tip: "Aplica-se às agulhas temporárias de diálise, localizadas no segmento de acesso definido após avaliação de maturação.",
    lumens:
      "A FAV consiste em um trajeto vascular nativo. Retirada e retorno usam as vias do circuito e da técnica autorizada.",
    caliber:
      "Dimensões e fluxo pertinentes à maturação e ao uso são avaliados clinicamente e por métodos indicados. As agulhas têm calibre próprio conforme protocolo.",
    construction:
      "Usa vasos nativos. Comprimento funcional e profundidade variam de acordo com a anatomia e o planejamento cirúrgico.",
    indications:
      "Acesso planejado para hemodiálise continuada quando a estratégia e a anatomia favorecerem fístula nativa.",
    contraindications:
      "Doença vascular grave, insuficiência de perfusão ou anatomia inadequada podem limitar opções. A equipe avalia reserva cardíaca, infecção e alternativas.",
    purpose:
      "Viabilizar acesso repetido de fluxo adequado para hemodiálise por meio de vasos próprios.",
    dwell:
      "Acesso duradouro quando maduro, funcional e indicado. O início do uso depende da avaliação de maturação pela equipe.",
    therapies:
      "Hemodiálise quando autorizada. Preserve o membro para o acesso: punções não dialíticas, compressões e medidas de pressão no membro exigem alternativa segundo o protocolo.",
    care: "Identifique o membro. Observe pele, funcionamento e sintomas; com orientação da equipe, reconheça alterações do frêmito e proteja o trajeto de trauma e compressão.",
    dressing:
      "Após canulação ou em fase cirúrgica, proteja a pele e o sítio conforme o curativo e o protocolo da equipe de diálise. Em repouso, a conduta acompanha a integridade da pele e o plano local.",
    monitoring:
      "Compare frêmito e sopro habituais, integridade da pele, sangramento, edema e perfusão distal. Registre mudanças.",
    complications:
      "Falha de maturação, estenose, trombose, infecção, aneurisma, hemorragia e isquemia distal.",
    alerts:
      "Redução ou ausência nova de frêmito, mão fria ou dolorosa, sangramento prolongado, edema progressivo ou pele muito fina sobre a fístula.",
    scope: dialysisScope,
    refs: ["kdoqi", "sbn", "sbacv", "anvisa"],
  },
  {
    id: "eav",
    name: "Enxerto arteriovenoso",
    acronym: "EAV",
    institutionalName: "Enxerto arteriovenoso (EAV)",
    aliases: [
      "prótese arteriovenosa",
      "enxerto para hemodiálise",
      "vascular graft",
      "AVG",
    ],
    category: "dialitico",
    art: "graft",
    physical:
      "Conduto implantado que une uma artéria a uma veia. Pode ter trajeto reto ou em alça, conforme o local.",
    identification:
      "A confirmação do conduto e trajeto depende do registro cirúrgico e, quando necessário, de exame. Frêmito e formato isolados não confirmam a natureza do acesso.",
    insertion:
      "Anastomose cirúrgica do enxerto entre artéria e veia, habitualmente em membro adequado ao plano de acesso. Zonas de canulação são definidas pela equipe.",
    tip: "Aplica-se às agulhas temporárias de diálise, localizadas no segmento apropriado do enxerto, conforme avaliação.",
    lumens:
      "O conduto une dois vasos. As vias correspondem às agulhas temporárias e à configuração do circuito.",
    caliber:
      "Diâmetro e extensão do enxerto constam no registro cirúrgico e na documentação do implante.",
    construction:
      "Prótese sintética ou biológica conforme o procedimento e a indicação. Material e características de uso variam por produto.",
    indications:
      "Acesso duradouro para hemodiálise quando a equipe seleciona um conduto para unir vasos, considerando anatomia e estratégia ao longo da vida.",
    contraindications:
      "Infecção no sítio, perfusão insuficiente e anatomia desfavorável exigem reavaliação da estratégia vascular.",
    purpose:
      "Disponibilizar trajeto de acesso para hemodiálise quando se indica enxerto arteriovenoso.",
    dwell:
      "Acesso duradouro se funcional. A aptidão para canulação e o seguimento dependem do enxerto implantado e do protocolo.",
    therapies:
      "Hemodiálise indicada conforme protocolo especializado. Proteja o enxerto de traumas, compressão e uso para finalidades incompatíveis.",
    care: "Verifique trajeto, pele, integridade e sinais de infecção ou isquemia. A equipe de diálise revisa os pontos de acesso e alterações de funcionamento.",
    dressing:
      "Proteja a área operada ou puncionada conforme orientação. Preserve a pele e evite compressão indevida do enxerto.",
    monitoring:
      "Observe frêmito, sopro, edema, sangramento, pele e perfusão distal, comparando com o padrão documentado.",
    complications:
      "Estenose, trombose, infecção do enxerto, pseudoaneurisma, sangramento e isquemia.",
    alerts:
      "Frêmito ausente ou modificado, febre, dor, secreção, mão fria, sangramento persistente ou mudança na pele sobre o enxerto.",
    scope: dialysisScope,
    refs: ["kdoqi", "sbn", "sbacv", "anvisa"],
  },
  {
    ...arterialLine,
    id: "pai-radial",
    name: "Linha arterial para pressão invasiva pela artéria radial",
    acronym: "PAI radial",
    institutionalName: "PAI radial",
    aliases: [
      "cateter arterial radial",
      "linha radial",
      "pressão arterial invasiva radial",
    ],
    insertion:
      "Artéria radial na região do punho ou antebraço distal selecionada pela equipe.",
    tip: "Ponta intraluminal na artéria radial, próxima ao sítio e de acordo com o comprimento escolhido.",
    contraindications:
      "Perfusão distal inadequada, doença arterial relevante, trauma, infecção local ou circulação colateral desfavorável exigem avaliação especializada.",
    monitoring:
      "Observe mão e dedos, temperatura, coloração, sensibilidade e enchimento capilar. Correlacione pressão e forma de onda com o quadro clínico.",
    alerts:
      "Mão fria ou pálida, dor, alteração de sensibilidade, sangramento, edema ou perda de onda sem explicação.",
  },
  {
    ...arterialLine,
    id: "pai-femoral",
    name: "Linha arterial para pressão invasiva pela artéria femoral",
    acronym: "PAI femoral",
    institutionalName: "PAI femoral",
    aliases: [
      "cateter arterial femoral",
      "linha arterial inguinal",
      "pressão invasiva femoral",
    ],
    insertion:
      "Artéria femoral na região inguinal, conforme escolha e registro da equipe habilitada.",
    tip: "Intravascular na trajetória arterial femoral planejada. A posição depende do comprimento e da via documentada.",
    contraindications:
      "Infecção na região, anatomia vascular difícil, circulação distal comprometida, cirurgia local ou risco hemorrágico exigem avaliação da rota.",
    monitoring:
      "Inspecione curativo e região inguinal. Avalie perfusão, temperatura e cor da perna e do pé, além de sangramento ou aumento de volume.",
    alerts:
      "Hematoma inguinal em expansão, sangramento, instabilidade, membro frio ou doloroso, alteração da perfusão ou perda de onda.",
  },
  {
    ...arterialLine,
    id: "pai-braquial",
    name: "Linha arterial para pressão invasiva pela artéria braquial",
    acronym: "PAI braquial",
    institutionalName: "PAI braquial",
    aliases: [
      "cateter arterial braquial",
      "linha arterial braquial",
      "pressão invasiva braquial",
    ],
    insertion:
      "Artéria braquial, na região do braço conforme avaliação anatômica da equipe.",
    tip: "No lúmen da artéria braquial, na extensão prevista pela posição e pelo cateter.",
    contraindications:
      "Comprometimento arterial, infecção, trauma, risco neurológico local e fluxo colateral insuficiente exigem avaliação especializada da alternativa mais apropriada.",
    monitoring:
      "Avalie perfusão distal, dor, força e sensibilidade quando possível, além da forma de onda. A região exige vigilância de repercussões vasculares e neurológicas.",
    alerts:
      "Dor nova, parestesia, déficit motor, membro frio ou pálido, expansão de hematoma ou alteração súbita da monitorização.",
  },
  {
    ...arterialLine,
    id: "pai-pediosa",
    name: "Linha arterial para pressão invasiva pela artéria dorsal do pé",
    acronym: "PAI pediosa",
    institutionalName: "PAI pediosa",
    aliases: [
      "PAI dorsal do pé",
      "cateter arterial pedioso",
      "artéria pediosa",
      "dorsalis pedis",
    ],
    insertion:
      "Artéria dorsal do pé, também chamada pediosa, conforme avaliação da circulação local e do acesso.",
    tip: "No lúmen da artéria dorsal do pé, próxima ao segmento selecionado para inserção.",
    contraindications:
      "Doença vascular periférica, infecção, trauma, lesão da pele ou perfusão distal inadequada exigem revisão da via de escolha.",
    monitoring:
      "Observe cor, temperatura, sensibilidade e perfusão dos dedos e do pé. Compare alterações de pressão e forma da onda com a repercussão clínica.",
    alerts:
      "Dedos frios, pálidos ou cianóticos, dor, sangramento, edema ou perda da forma de onda de início recente.",
  },
  {
    id: "swan-ganz",
    name: "Cateter de artéria pulmonar",
    acronym: "CAP",
    institutionalName: "Cateter de artéria pulmonar (Swan-Ganz)",
    aliases: [
      "Swan-Ganz",
      "Swan Ganz",
      "cateter hemodinâmico pulmonar",
      "PAC",
      "pressão da artéria pulmonar",
    ],
    category: "arterial",
    art: "swan",
    physical:
      "Cateter flexível de monitorização avançada. Pode trazer balão distal, portas de pressão, termistor e outros sensores conforme a referência.",
    identification:
      "Confirme rótulo, posição de ponta, tipo de monitorização e registro. Identifique também os componentes separados, como a bainha venosa usada para introdução.",
    insertion:
      "Introdução por acesso venoso central, geralmente através de uma bainha. O trajeto segue o coração direito até a circulação pulmonar.",
    tip: "Artéria pulmonar, na posição documentada pela equipe habilitada. Portas proximais ficam em outras regiões do trajeto de acordo com o produto.",
    lumens:
      "Múltiplos canais com funções de monitorização específicas. Número, posição e uso de cada via variam. Cabos elétricos e a linha do balão são componentes dedicados.",
    caliber:
      "French, comprimentos e número de portas especificados pelo fabricante do cateter e pela bainha compatível.",
    construction:
      "Polímero flexível com marcadores, balão e sensores conforme versão. Componentes e materiais de contato constam na instrução de uso.",
    indications:
      "Monitorização hemodinâmica invasiva avançada em casos selecionados, quando parâmetros do coração direito e da circulação pulmonar podem informar a avaliação.",
    contraindications:
      "Infecção no sítio, alterações anatômicas, próteses valvares, trombos, risco hemorrágico e arritmias ou distúrbios de condução exigem avaliação especializada.",
    purpose:
      "Acompanhar pressões pulmonares e outros parâmetros hemodinâmicos autorizados pelo dispositivo e pelo plano clínico.",
    dwell:
      "Enquanto os dados modificarem decisões e a relação benefício-risco justificar o uso. Reavalie necessidade e segurança regularmente.",
    therapies:
      "É um dispositivo especializado. Uso de cada porta, inclusive eventual infusão em via explicitamente autorizada, depende da instrução de uso e do protocolo. Reserve as portas do balão, sensores e monitorização para a finalidade indicada.",
    care: "Confirme identificação de cada conexão e mantenha o sistema protegido. Manipulação da posição e balão cabe à equipe habilitada, sob monitorização.",
    dressing: centralDressing,
    monitoring:
      "Observe formas de onda, dados incoerentes, conexões, marcadores de comprimento, sítio e condições clínicas. Comunique mudança abrupta ou arritmia.",
    complications:
      "Arritmias, migração, trombose, infecção, lesões pulmonares ou valvares, sangramento e medidas incorretas.",
    alerts:
      "Mudança súbita da forma de onda, arritmia, dor torácica, hemoptise, instabilidade ou exteriorização do cateter.",
    scope:
      "Inserção, posicionamento, avaliação de sinais e manobras avançadas cabem à equipe habilitada. O monitoramento de enfermagem segue protocolo, capacitação e supervisão.",
    refs: [...infectionRefs, "cap-pulmonar"],
  },
  {
    id: "intraosseo",
    name: "Acesso vascular por via intraóssea",
    acronym: "IO",
    institutionalName: "Acesso intraósseo (IO)",
    aliases: [
      "punção intraóssea",
      "acesso intraosseo",
      "via intraóssea",
      "intraosseous access",
    ],
    category: "avancado",
    art: "io",
    physical:
      "Cânula curta e rígida com hub. O conjunto pode incluir agulha e dispositivo de introdução próprios.",
    identification:
      "Confirme o tipo de acesso, osso, lado, comprimento e registro. Uma extensão externa pode se parecer com as de acessos venosos.",
    insertion:
      "Osso definido pelo modelo e equipe habilitada. Entre os sítios selecionados em adultos estão regiões da tíbia e do úmero, segundo a instrução de uso e o protocolo.",
    tip: "Ponta na cavidade medular, comunicando-se com a circulação por vasos intraósseos. O sítio e a posição são confirmados pela equipe.",
    lumens:
      "Uma via através da cânula conforme dispositivo. Extensões podem adicionar conectores sem criar lúmens independentes.",
    caliber:
      "Diâmetro, comprimento e critérios de seleção informados na documentação da cânula. Escolha depende do sítio, porte e espessura dos tecidos.",
    construction:
      "Cânula metálica com hub e acessórios próprios. Comercialização e composição variam por fabricante.",
    indications:
      "Acesso vascular de resgate quando a via venosa adequada não pode ser obtida prontamente em emergência e o protocolo indica IO.",
    contraindications:
      "Fratura no osso de interesse, infecção no sítio, material ortopédico que interfere, IO recente no mesmo osso ou impossibilidade de identificar referências exigem verificar contraindicações do conjunto e da instituição.",
    purpose:
      "Possibilitar acesso temporário à circulação em situações de emergência selecionadas.",
    dwell:
      "Excepcional e temporário. Reavalie e transicione para acesso adequado assim que indicado; observe o prazo do modelo e do protocolo.",
    therapies:
      "Fármacos e fluidos permitidos pela via IO e pelo plano de emergência. Consulte protocolo, compatibilidade, integridade e instrução de uso antes de cada tratamento.",
    care: "Preserve identificação, estabilidade e observação do membro. Comunique alteração de fluxo, aumento de volume ou dor desproporcional. Condução do acesso segue equipe habilitada.",
    dressing:
      "Estabilize com o dispositivo apropriado e proteja conexões contra tração. Mantenha inspeção do sítio e da região adjacente conforme protocolo.",
    monitoring:
      "Observe edema, perfusão distal, vazamento, dor e sinais de compartimento comprometido, particularmente durante a infusão.",
    complications:
      "Extravasamento, síndrome compartimental, infecção, fratura e deslocamento.",
    alerts:
      "Edema rápido, dor progressiva, endurecimento, vazamento, alteração de perfusão, perda de posição ou resistência inesperada.",
    scope:
      "Via de emergência reservada a profissionais com habilitação e atribuição definidas em norma e protocolo local. A equipe técnica auxilia, observa, registra e comunica sob supervisão.",
    refs: ["io", "cofen", "anvisa"],
  },
  {
    id: "ecmo-vv",
    name: "Cânulas de oxigenação por membrana extracorpórea venovenosa",
    acronym: "ECMO VV",
    institutionalName: "Cânulas de ECMO venovenosa",
    aliases: ["ECMO VV", "ECMO veno-venosa", "cânula venovenosa", "vv ecmo"],
    category: "avancado",
    art: "ecmo-vv",
    physical:
      "Cânulas de grande calibre, com portas e conectores específicos para drenagem e retorno do circuito extracorpóreo. Em configurações especiais, uma cânula reúne ambos os trajetos.",
    identification:
      "Confirme configuração, funções, pontos de inserção e marcações com a equipe de ECMO e o registro. A anatomia documentada identifica o trajeto, e os conectores do circuito devem ser reconhecidos conforme treinamento.",
    insertion:
      "Acessos venosos centrais, frequentemente em territórios jugular ou femoral, conforme a configuração da equipe especializada.",
    tip: "Drenagem e retorno ficam na circulação venosa central. Locais de orifícios e orientação do retorno variam conforme estratégia validada. A posição difere entre cânulas separadas e cânula de duplo lúmen.",
    lumens:
      "Cânulas separadas de drenagem e retorno ou versão de duplo lúmen em um único acesso. O modelo define vias, orifícios e fluxo autorizado.",
    caliber:
      "French e parâmetros do fabricante, selecionados pela equipe conforme vasos, porte e circuito.",
    construction:
      "Cânulas de polímero, algumas reforçadas, com conectores de circuito próprios. Comprimento, revestimento e desenho das portas variam conforme o produto.",
    indications:
      "Suporte de troca gasosa em condições respiratórias graves selecionadas, conforme critérios especializados e planejamento de terapia.",
    contraindications:
      "A equipe multidisciplinar avalia anatomia, sangramento, contraindicações à estratégia de anticoagulação, prognóstico e possibilidade de recuperação ou ponte.",
    purpose:
      "Drenar sangue venoso para oxigenação extracorpórea e devolvê-lo à circulação venosa.",
    dwell:
      "Vinculado à necessidade de suporte extracorpóreo e revisão especializada contínua.",
    therapies:
      "Cânulas especializadas do circuito de ECMO. Medicação e outros procedimentos utilizam os acessos apropriados e as vias autorizadas pelo programa de ECMO.",
    care: "Acompanhe fixação, sítio e marcações registradas, preserve o circuito e comunique qualquer modificação à equipe de ECMO. Alterações de posição, conexões e parâmetros são atos especializados.",
    dressing:
      "Mantenha fixação robusta e curativo segundo o programa de ECMO. Mobilização, transporte e troca de cobertura são coordenados com equipe treinada.",
    monitoring:
      "Observe sangramento, sinais de deslocamento, conexões, alarmes e evolução clínica, em coordenação com especialista de ECMO.",
    complications:
      "Hemorragia, trombose, infecção, lesão vascular, deslocamento e recirculação do fluxo.",
    alerts:
      "Sangramento, perda de fixação, mudança na posição marcada, alarme inesperado ou piora de oxigenação e perfusão.",
    scope:
      "A equipe especializada planeja, instala e modifica o suporte. A equipe de enfermagem monitora dentro das competências, escalona alterações e protege equipamentos e linhas durante os cuidados.",
    refs: ["elso", "anvisa"],
  },
  {
    id: "ecmo-va",
    name: "Cânulas de oxigenação por membrana extracorpórea venoarterial",
    acronym: "ECMO VA",
    institutionalName: "Cânulas de ECMO venoarterial",
    aliases: [
      "ECMO VA",
      "ECMO veno-arterial",
      "cânula venoarterial",
      "va ecmo",
    ],
    category: "avancado",
    art: "ecmo-va",
    physical:
      "Uma via de drenagem venosa e uma de retorno arterial em um circuito especializado. Alguns conjuntos periféricos incluem circuito complementar para perfusão distal.",
    identification:
      "Confirme a via arterial de retorno, a origem venosa, a eventual perfusão distal, o modelo e as marcações com a equipe e no registro. A cor dos componentes varia.",
    insertion:
      "Configuração periférica ou central. A equipe de ECMO define sítios venoso e arterial, como femorais em configuração periférica, ou posições cirúrgicas em configuração central.",
    tip: "Extremidade de drenagem em território venoso central ou cardíaco. Extremidade de retorno arterial na localização prevista pelo arranjo periférico ou central, conforme validação no procedimento.",
    lumens:
      "Normalmente duas cânulas com trajetos distintos de drenagem e retorno. Um dispositivo complementar de perfusão distal é independente quando indicado.",
    caliber:
      "French e dimensões definidos pelo fabricante e compatibilidade clínica, por ramo do circuito.",
    construction:
      "Cânulas reforçadas ou flexíveis de polímero, conexões e marcações variáveis. Comprimento, resistência, fluxo e inserção dependem do conjunto.",
    indications:
      "Suporte circulatório e de troca gasosa em quadros cardiocirculatórios graves selecionados por equipe especializada.",
    contraindications:
      "A equipe avalia dano irreversível, chance de recuperação ou ponte, contraindicações à estratégia, anatomia vascular, perfusão e risco hemorrágico.",
    purpose:
      "Drenar sangue venoso e devolvê-lo por via arterial após passagem pelo circuito extracorpóreo, fornecendo suporte circulatório.",
    dwell:
      "Enquanto o benefício de suporte justificar o uso, com reavaliação especializada e plano de descontinuação.",
    therapies:
      "Cânulas do circuito especializado. Reserve o retorno arterial ao circuito. Use acesso intravenoso apropriado para medicamentos prescritos.",
    care: "Preserve o circuito e comunique alterações à equipe especializada. Em configurações periféricas, acompanhe perfusão do membro e integridade de eventual via distal conforme o protocolo.",
    dressing:
      "Fixação e cobertura segundo o programa de ECMO. Movimentos e transportes exigem coordenação para evitar tração e mudanças na posição.",
    monitoring:
      "Observe perfusão distal, condição clínica, sítios, conexões, sangramento, alarmes e marcas de posição. Monitorização complementar segue a configuração.",
    complications:
      "Hemorragia, trombose, infecção, isquemia distal, lesão vascular, deslocamento e distribuição desigual da oxigenação.",
    alerts:
      "Membro frio, pálido ou doloroso, sangramento, perda de fixação, desconexão, alarme ou piora aguda de oxigenação e perfusão.",
    scope:
      "A equipe especializada autoriza ajustes, transporte e manipulações. A enfermagem atua segundo competências, vigilância do sítio, membro e circuito, e comunicação precoce.",
    refs: ["elso", "anvisa"],
  },
];
