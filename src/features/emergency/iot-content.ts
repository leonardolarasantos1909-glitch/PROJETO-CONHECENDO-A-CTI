export const iotConcept =
  "A intubação orotraqueal (IOT) posiciona um tubo pela boca na traqueia para estabelecer uma via aérea invasiva. No CTI adulto, pode permitir ventilação mecânica e contribuir para a proteção da via aérea. A equipe habilitada avalia o risco, define o plano de via aérea e acompanha o paciente desde a preparação até a estabilização após o procedimento.";

export const iotIndications = [
  "Insuficiência respiratória com falha ou inadequação das medidas de suporte menos invasivas.",
  "Incapacidade de manter a via aérea pérvia ou de protegê-la, a exemplo de rebaixamento importante da consciência com perda de reflexos protetores.",
  "Necessidade de controlar a ventilação em situações selecionadas de deterioração clínica, conforme avaliação da equipe responsável.",
  "Via aérea ameaçada ou obstrução presente ou iminente, com planejamento de resgate apropriado.",
];

type MaterialKind = "airway" | "visualization" | "ventilation" | "monitoring" | "fixation" | "safety";

type IotMaterial = {
  id: string;
  title: string;
  purpose: string;
  care: string;
  kind: MaterialKind;
};

export const iotMaterials: IotMaterial[] = [
  {
    id: "tube",
    title: "Tubo orotraqueal com balonete",
    purpose: "Estabelece uma via de ventilação pela traqueia. As marcações externas permitem registrar e conferir a profundidade.",
    care: "Conferir a integridade, o tamanho solicitado, o conector e o balonete conforme o fabricante. Manter disponíveis as alternativas indicadas no plano de via aérea.",
    kind: "airway",
  },
  {
    id: "cuff-syringe",
    title: "Seringa para o balonete",
    purpose: "Conecta-se à válvula do balão piloto para a insuflação do balonete do tubo.",
    care: "Diferenciar a via do balonete das vias de administração. Conferir a pressão com o manômetro apropriado, conforme o protocolo e o dispositivo.",
    kind: "airway",
  },
  {
    id: "laryngoscope",
    title: "Laringoscópio direto",
    purpose: "Cabo e lâmina iluminada que permitem a visualização direta das estruturas da laringe.",
    care: "Verificar montagem, iluminação e disponibilidade das lâminas solicitadas. Encaminhar para processamento conforme a rotina institucional.",
    kind: "visualization",
  },
  {
    id: "videolaryngoscope",
    title: "Videolaringoscópio",
    purpose: "Usa uma câmera na lâmina para transmitir a imagem da via aérea à tela.",
    care: "Conferir carga, visualização, lâmina compatível e material de reserva. A escolha entre os dispositivos cabe à equipe habilitada.",
    kind: "visualization",
  },
  {
    id: "stylet",
    title: "Mandril moldável",
    purpose: "Confere forma e rigidez temporária ao tubo durante sua passagem.",
    care: "Conferir compatibilidade e integridade. Antes de entregar o conjunto, verificar que o mandril não ultrapassa a extremidade distal do tubo.",
    kind: "airway",
  },
  {
    id: "bougie",
    title: "Introdutor traqueal (bougie)",
    purpose: "Guia flexível utilizado para auxiliar a passagem do tubo em situações selecionadas.",
    care: "Distinguir do mandril interno, conferir embalagem, compatibilidade e integridade. Disponibilizar conforme o plano de via aérea.",
    kind: "airway",
  },
  {
    id: "bag-mask",
    title: "Bolsa-válvula-máscara",
    purpose: "Permite ventilação manual com máscara ou, quando apropriado, conectada à via aérea invasiva.",
    care: "Conferir bolsa, válvula, máscara, fonte de oxigênio e reservatório, conforme o equipamento. A equipe define a estratégia de oxigenação e ventilação.",
    kind: "ventilation",
  },
  {
    id: "suction",
    title: "Sistema de aspiração",
    purpose: "Auxilia na remoção de secreções ou conteúdo que dificultem a visualização e a ventilação.",
    care: "Testar funcionamento, conexões e disponibilidade das ponteiras ou sondas solicitadas. Aplicar técnica e medidas de proteção previstas pelo serviço.",
    kind: "safety",
  },
  {
    id: "capnograph",
    title: "Capnógrafo com adaptador de circuito",
    purpose: "Mostra a curva do dióxido de carbono expirado ao longo do tempo para auxiliar na confirmação traqueal e na monitorização contínua.",
    care: "Conferir conexão, funcionamento, curva e compatibilidade do adaptador. Comunicar ausência ou perda do traçado e avaliar concomitantemente o circuito e o paciente.",
    kind: "monitoring",
  },
  {
    id: "ventilator",
    title: "Ventilador mecânico e circuito",
    purpose: "Fornece suporte ventilatório após o estabelecimento da via aérea invasiva.",
    care: "Conferir montagem, conexões, fonte de gases e alarmes conforme as responsabilidades atribuídas. Os parâmetros seguem a avaliação e a orientação da equipe responsável.",
    kind: "ventilation",
  },
  {
    id: "tape",
    title: "Fixador do tubo",
    purpose: "Ajuda a manter o tubo estável e reduz deslocamentos acidentais.",
    care: "Conferir indicação e integridade. Após a fixação, registrar a referência externa e observar pele, mucosas e estabilidade, especialmente durante movimentações.",
    kind: "fixation",
  },
  {
    id: "cuff-manometer",
    title: "Manômetro do balonete",
    purpose: "Mede a pressão do balonete do tubo orotraqueal.",
    care: "Usar equipamento compatível e seguir o protocolo para avaliação e registro. A vedação adequada precisa ser equilibrada com a proteção da mucosa.",
    kind: "monitoring",
  },
  {
    id: "monitoring",
    title: "Monitor de sinais vitais",
    purpose: "Acompanha parâmetros como oximetria, eletrocardiograma e pressão arterial antes, durante e após a IOT.",
    care: "Conferir sensores, manguito, alarmes e qualidade do sinal. Comunicar alterações prontamente à equipe e registrar os parâmetros conforme orientação.",
    kind: "monitoring",
  },
  {
    id: "supraglottic",
    title: "Dispositivo supraglótico",
    purpose: "Oferece uma alternativa de oxigenação e ventilação no plano de resgate da via aérea.",
    care: "Conferir o tipo e o tamanho definidos no plano de resgate. Manter acessível e respeitar as instruções de uso específicas do modelo.",
    kind: "airway",
  },
  {
    id: "ppe",
    title: "Equipamentos de proteção individual",
    purpose: "Ajudam a reduzir a exposição a secreções e aos riscos definidos na avaliação de precauções.",
    care: "Selecionar os equipamentos segundo a precaução indicada, conferir disponibilidade antes do procedimento e aplicar a técnica institucional de retirada.",
    kind: "safety",
  },
];

type IotDrug = { name: string; purpose: string; attention: string; nursing: string };

export const iotMedicationGroups: {
  title: string;
  description: string;
  drugs: IotDrug[];
}[] = [
  {
    title: "Analgésicos",
    description: "Tratam a dor e podem integrar uma estratégia prescrita de analgesia. A escolha depende da condição clínica e da estratégia de via aérea.",
    drugs: [
      {
        name: "Fentanil",
        purpose: "Opioide empregado para analgesia em situações selecionadas no período peri-intubação e durante ventilação mecânica.",
        attention: "Depressão respiratória, bradicardia e hipotensão podem ocorrer. Rigidez muscular torácica é uma complicação reconhecida.",
        nursing: "Conferir a prescrição, a identificação e a via. Monitorar respiração, pressão arterial, frequência cardíaca e o efeito de outros depressores.",
      },
      {
        name: "Remifentanil",
        purpose: "Opioide de ação ultracurta utilizado em estratégias selecionadas de analgesia sob monitorização.",
        attention: "Pode causar depressão ventilatória, bradicardia e hipotensão. A analgesia pode cessar rapidamente após a interrupção.",
        nursing: "Conferir a programação e as conexões conforme prescrição. Acompanhar a resposta e comunicar a necessidade de transição analgésica à equipe.",
      },
    ],
  },
  {
    title: "Agentes de indução",
    description: "Produzem hipnose para a IOT quando definidos pela equipe habilitada. A seleção considera o estado hemodinâmico e as contraindicações.",
    drugs: [
      {
        name: "Etomidato",
        purpose: "Hipnótico intravenoso para indução em situações selecionadas.",
        attention: "Pode produzir mioclonia e supressão adrenal transitória. A analgesia é avaliada separadamente.",
        nursing: "Conferir o medicamento prescrito, manter monitorização durante a administração e registrar os eventos observados.",
      },
      {
        name: "Cetamina",
        purpose: "Agente dissociativo com propriedades analgésicas que pode ser selecionado para indução.",
        attention: "Alterações da frequência cardíaca e da pressão arterial são possíveis. Em pacientes criticamente enfermos, a resposta hemodinâmica pode variar.",
        nursing: "Manter monitorização hemodinâmica e ventilatória, preparar os recursos de aspiração e comunicar alterações.",
      },
      {
        name: "Propofol",
        purpose: "Hipnótico de início rápido que pode ser empregado na indução e, sob prescrição própria, na manutenção de sedação.",
        attention: "Pode causar hipotensão e depressão ventilatória. A avaliação e o tratamento da dor são separados.",
        nursing: "Conferir a apresentação e os cuidados de manipulação. Monitorar pressão, ventilação e resposta ao efeito prescrito.",
      },
    ],
  },
  {
    title: "Sedativos",
    description: "Integram o plano de sedação conforme avaliação clínica, inclusive durante o suporte ventilatório após a intubação.",
    drugs: [
      {
        name: "Midazolam",
        purpose: "Benzodiazepínico com efeito sedativo e amnésico usado em situações selecionadas.",
        attention: "Pode causar depressão ventilatória e hipotensão, especialmente em associação com opioides. A duração do efeito pode aumentar com acúmulo.",
        nursing: "Acompanhar nível de sedação, ventilação e hemodinâmica, com registro conforme protocolo e reavaliação pela equipe.",
      },
      {
        name: "Dexmedetomidina",
        purpose: "Sedativo usado em estratégias selecionadas de manutenção, inclusive no período após a IOT.",
        attention: "Bradicardia e hipotensão são efeitos adversos relevantes. A escolha para manutenção é diferente da estratégia de indução.",
        nursing: "Conferir a infusão prescrita e acompanhar nível de sedação, frequência cardíaca e pressão arterial.",
      },
    ],
  },
  {
    title: "Bloqueadores neuromusculares",
    description: "Produzem paralisia muscular. A equipe planeja hipnose, analgesia, ventilação e monitorização de forma independente.",
    drugs: [
      {
        name: "Rocurônio",
        purpose: "Bloqueador não despolarizante que pode facilitar a passagem do tubo quando indicado.",
        attention: "A paralisia pode persistir após a indução. A ausência de movimento pode coexistir com dor ou consciência.",
        nursing: "Diferenciar o bloqueador dos agentes de indução e conferir a preparação. Acompanhar o plano de ventilação, analgesia e sedação sob supervisão.",
      },
      {
        name: "Succinilcolina",
        purpose: "Bloqueador despolarizante de ação breve que pode ser selecionado após avaliação de contraindicações.",
        attention: "Hiperpotassemia e suscetibilidade à hipertermia maligna são riscos relevantes. Denervação e queimaduras são exemplos de contextos que exigem avaliação específica.",
        nursing: "Comunicar informações clínicas relevantes à equipe, conferir a identificação do medicamento e acompanhar o monitoramento ventilatório e hemodinâmico.",
      },
    ],
  },
  {
    title: "Suporte hemodinâmico",
    description: "A escolha de fluidos ou vasoativos no período peri-intubação depende da avaliação hemodinâmica e da prescrição. O manejo é individualizado.",
    drugs: [
      {
        name: "Noradrenalina",
        purpose: "Vasopressor que pode ser utilizado para suporte circulatório em contextos de instabilidade avaliados pela equipe.",
        attention: "Exige monitorização da perfusão e pressão arterial, com vigilância do acesso e de extravasamento.",
        nursing: "Conferir o acesso, a linha, a programação e a identificação conforme prescrição e protocolo. Comunicar alteração de perfusão ou suspeita de extravasamento.",
      },
      {
        name: "Vasopressina",
        purpose: "Pode servir como adjuvante vasopressor em situações específicas de choque, mediante prescrição.",
        attention: "Requer vigilância de perfusão e sinais de isquemia. Seu uso depende da indicação de suporte circulatório do paciente.",
        nursing: "Conferir a linha de infusão, acompanhar pressão e perfusão e comunicar alterações durante o procedimento e no período seguinte.",
      },
    ],
  },
];

export const iotChecklist = [
  { id: "team", text: "Identificar a equipe, as atribuições e os recursos para a via aérea de resgate." },
  { id: "epi", text: "Conferir precauções, equipamentos de proteção e materiais de higiene." },
  { id: "monitor", text: "Conferir monitorização de pressão arterial, eletrocardiograma, oximetria e alarmes." },
  { id: "access", text: "Conferir acesso vascular e separar insumos conforme o atendimento planejado." },
  { id: "oxygen", text: "Conferir fonte de oxigênio, equipamento de pré-oxigenação e bolsa-válvula-máscara." },
  { id: "suction", text: "Testar sistema de aspiração e disponibilizar ponteiras ou sondas compatíveis." },
  { id: "laryngoscope", text: "Conferir dispositivo de laringoscopia, lâminas e fonte de energia ou luz." },
  { id: "tube", text: "Conferir tubos e acessórios conforme o plano, incluindo balonete, conector e guia." },
  { id: "capnography", text: "Preparar capnógrafo com o adaptador adequado para visualizar a curva expiratória." },
  { id: "drugs", text: "Conferir prescrição, identificação e organização dos medicamentos com a equipe." },
  { id: "ventilator", text: "Conferir circuito ventilatório, fixador e manômetro do balonete." },
  { id: "aftercare", text: "Revisar plano de analgesia, sedação, monitorização e registro após o procedimento." },
];

export const iotCareStages: { title: string; technical: string[]; nurse: string[] }[] = [
  {
    title: "Antes da intubação",
    technical: [
      "Sob orientação do enfermeiro, separar e conferir materiais, disponibilizar o equipamento de aspiração e apoiar a montagem do monitor e da fonte de oxigênio.",
      "Informar à equipe alterações observadas e comunicar falhas de equipamentos. Conferir o preparo dos medicamentos prescritos conforme atribuição, capacitação e protocolo.",
    ],
    nurse: [
      "Avaliar a condição clínica, os riscos e as necessidades de cuidados. Coordenar a preparação da equipe, dos recursos de monitorização e do plano de apoio à via aérea.",
      "Supervisionar as checagens, a assistência ao paciente grave e o preparo seguro dos medicamentos prescritos.",
    ],
  },
  {
    title: "Durante a intubação",
    technical: [
      "Auxiliar a equipe com materiais e aspiração, se atribuída, e acompanhar sinais vitais e alarmes conforme orientação do enfermeiro.",
      "Comunicar prontamente queda da saturação, hipotensão, alteração do ritmo, perda de sinal ou falha de equipamento. Registrar ações executadas e ocorrências.",
    ],
    nurse: [
      "Prestar assistência direta ao paciente grave, coordenar a equipe de enfermagem e priorizar monitorização e intervenções prescritas durante as intercorrências.",
      "Acompanhar a confirmação do tubo pela equipe habilitada, verificar a disponibilidade da capnografia e organizar o registro dos eventos.",
    ],
  },
  {
    title: "Após a intubação",
    technical: [
      "Auxiliar na fixação e no posicionamento seguro do paciente. Observar a marca externa do tubo, a pele, as conexões e os alarmes e comunicar alterações.",
      "Cumprir as medidas de higiene, conforto e prevenção conforme plano de cuidados. Registrar sinais observados e cuidados realizados.",
    ],
    nurse: [
      "Reavaliar a estabilidade, a monitorização do tubo e a segurança da fixação. Planejar o cuidado com o balonete, as vias aéreas e a prevenção de complicações.",
      "Coordenar a avaliação de dor e sedação, o acompanhamento da ventilação e a passagem de informações após procedimentos, mudanças de posição ou transporte.",
    ],
  },
];

export const iotCapnography = [
  {
    title: "Curva de CO₂ expirado sustentada",
    text: "A capnografia quantitativa com forma de onda ajuda a confirmar que o tubo está na traqueia. A equipe procura uma curva expiratória reprodutível que persista durante ventilações sucessivas e interpreta o traçado junto ao contexto clínico.",
  },
  {
    title: "Curva ausente ou que desaparece",
    text: "Comunicar imediatamente e apoiar a reavaliação urgente. Entre as possibilidades estão posicionamento esofágico ou deslocamento, falha no circuito ou sensor e perfusão muito baixa. A equipe responsável deve esclarecer a posição e manter o plano de oxigenação e resgate.",
  },
  {
    title: "Profundidade e estabilidade do tubo",
    text: "A presença de CO₂ expirado apoia a confirmação traqueal. A equipe também avalia profundidade, risco de intubação seletiva, marca externa e fixação, com exames complementares quando indicados.",
  },
  {
    title: "Monitorização após a confirmação",
    text: "Manter a vigilância do traçado e das conexões durante a ventilação e após movimentações ou transporte. A perda inesperada da curva exige avaliação clínica e técnica imediata.",
  },
];

export const iotTrayCases: {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}[] = [
  {
    id: "confirm-position",
    prompt: "Qual item fornece uma curva contínua de CO₂ expirado para apoiar a confirmação do tubo?",
    options: ["monitoring", "capnograph", "cuff-manometer"],
    answer: "capnograph",
    explanation: "O capnógrafo acompanha o CO₂ expirado e mostra a forma de onda durante as ventilações.",
  },
  {
    id: "check-cuff",
    prompt: "Qual item mede a pressão do balonete depois que o tubo está fixado?",
    options: ["cuff-syringe", "tape", "cuff-manometer"],
    answer: "cuff-manometer",
    explanation: "A seringa acessa a válvula do balonete. A medida da pressão cabe ao manômetro compatível.",
  },
  {
    id: "direct-view",
    prompt: "Qual conjunto tem cabo e lâmina iluminada para visualizar diretamente a laringe?",
    options: ["laryngoscope", "capnograph", "supraglottic"],
    answer: "laryngoscope",
    explanation: "No laringoscópio direto, a luz na lâmina auxilia o profissional a ver a via aérea diretamente.",
  },
  {
    id: "video-view",
    prompt: "Qual dispositivo leva a imagem da via aérea de uma câmera na lâmina a uma tela?",
    options: ["monitoring", "laryngoscope", "videolaryngoscope"],
    answer: "videolaryngoscope",
    explanation: "O videolaringoscópio usa uma câmera na lâmina. O monitor de sinais vitais tem outra finalidade.",
  },
  {
    id: "suction",
    prompt: "Qual conjunto deve estar disponível para remover secreções que dificultem a visualização?",
    options: ["bag-mask", "suction", "capnograph"],
    answer: "suction",
    explanation: "O sistema de aspiração usa uma fonte de vácuo e acessórios compatíveis com o tipo de aspiração.",
  },
  {
    id: "manual-ventilation",
    prompt: "Qual item pertence ao conjunto de ventilação manual com máscara?",
    options: ["bag-mask", "tube", "tape"],
    answer: "bag-mask",
    explanation: "A bolsa-válvula-máscara reúne a bolsa manual, a válvula e a máscara para ventilação.",
  },
  {
    id: "tube-shape",
    prompt: "Qual acessório é colocado dentro do tubo para dar forma temporária ao conjunto?",
    options: ["bougie", "stylet", "cuff-syringe"],
    answer: "stylet",
    explanation: "O mandril interno dá forma ao tubo. O bougie é um introdutor separado usado como guia nas situações escolhidas pela equipe.",
  },
  {
    id: "rescue",
    prompt: "Qual item pode integrar o plano de resgate para manter oxigenação e ventilação?",
    options: ["cuff-manometer", "tape", "supraglottic"],
    answer: "supraglottic",
    explanation: "O dispositivo supraglótico pode integrar o plano de resgate definido pela equipe de via aérea.",
  },
];

export const iotReferences = [
  {
    label: "SCCM. Guidelines for Rapid Sequence Intubation in the Critically Ill Adult Patient (2023)",
    href: "https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-rapid-sequence-intubation",
  },
  {
    label: "Project for Universal Management of Airways. Preventing unrecognised oesophageal intubation (2022)",
    href: "https://doi.org/10.1111/anae.15817",
  },
  {
    label: "Brasil. Lei nº 7.498/1986, arts. 11, 12 e 15",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l7498.htm",
  },
  {
    label: "Brasil. Decreto nº 94.406/1987",
    href: "https://www.planalto.gov.br/ccivil_03/decreto/1980-1989/d94406.htm",
  },
  {
    label: "Anvisa. Bulário Eletrônico, para consulta das apresentações registradas",
    href: "https://consultas.anvisa.gov.br/#/bulario/",
  },
];
