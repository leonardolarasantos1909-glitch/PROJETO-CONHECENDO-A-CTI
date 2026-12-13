export const vascularLevels = {
  basico: "Básico",
  intermediario: "Intermediário",
  avancado: "Avançado",
} as const;

export type VascularLevel = keyof typeof vascularLevels;

export type VascularQuestion = {
  id: string;
  title: string;
  situation: string;
  options: [string, string, string];
  answer: 0 | 1 | 2;
  explanation: string;
  ref: string;
  device?: string;
};

export const vascularQuestionBank: Record<VascularLevel, VascularQuestion[]> = {
  basico: [
    {
      id: "avp",
      title: "Ponta na veia periférica",
      situation:
        "O registro descreve um cateter curto e flexível em uma veia do antebraço para terapia intravenosa periférica. Qual é o acesso?",
      options: ["AVP", "PICC", "Linha arterial"],
      answer: 0,
      explanation:
        "O acesso venoso periférico (AVP) permanece na circulação venosa periférica. Confirme o dispositivo pelo registro e pela identificação junto ao sítio.",
      ref: "anvisa",
      device: "avp",
    },
    {
      id: "jelco",
      title: "Cateter sobre agulha",
      situation:
        "A ficha de estoque descreve um dispositivo periférico do tipo cateter sobre agulha. Que estrutura permanece na veia após a inserção documentada?",
      options: [
        "A agulha metálica do introdutor",
        "A agulha e o cateter juntos",
        "O cateter flexível",
      ],
      answer: 2,
      explanation:
        "Em modelos do tipo Jelco ou Insyte, a agulha é introdutora. O cateter flexível fica na veia. Consulte a embalagem para confirmar modelo, calibre e indicação.",
      ref: "anvisa",
      device: "jelco-insyte",
    },
    {
      id: "scalp",
      title: "Asas e agulha de aço",
      situation:
        "A embalagem de um conjunto alado descreve uma agulha metálica ligada a uma extensão. Qual denominação corresponde à descrição?",
      options: [
        "Cateter periférico longo",
        "Scalp de agulha metálica",
        "Midline",
      ],
      answer: 1,
      explanation:
        "No scalp descrito, o componente que acessa a veia é a agulha de aço. Existem cateteres flexíveis também equipados com asas. A embalagem esclarece qual tipo foi adquirido.",
      ref: "cdc",
      device: "scalp",
    },
    {
      id: "periferico-longo",
      title: "Comprimento e classificação",
      situation:
        "O registro de inserção identifica um cateter periférico longo com ponta em veia periférica. Como classificar seu acesso?",
      options: [
        "Venoso central pela extensão do cateter",
        "Arterial pelo comprimento",
        "Venoso periférico",
      ],
      answer: 2,
      explanation:
        "O comprimento do dispositivo, isoladamente, não determina a classe. A ponta do cateter descrito está em território venoso periférico.",
      ref: "anvisa",
      device: "periferico-longo",
    },
    {
      id: "midline",
      title: "Midline e a ponta periférica",
      situation:
        "Um midline entrou por uma veia do braço. O registro confirma que sua ponta permanece em território periférico. Que informação deve constar na identificação?",
      options: [
        "Acesso venoso periférico",
        "Acesso central pela via do braço",
        "Acesso arterial de monitorização",
      ],
      answer: 0,
      explanation:
        "Midline é periférico. A localização da ponta é relevante na avaliação da compatibilidade da terapia. Confirme o fármaco e as condições de administração com o protocolo e a farmácia.",
      ref: "anvisa",
      device: "midline",
    },
    {
      id: "picc",
      title: "Entrada periférica e ponta central",
      situation:
        "Uma ficha fictícia registra inserção pela veia basílica e ponta situada no território venoso central. Que tipo de cateter reúne essas características?",
      options: ["PICC", "AVP curto", "Midline"],
      answer: 0,
      explanation:
        "PICC significa cateter central de inserção periférica. A ponta central documentada é a informação que o distingue, neste caso, dos acessos periféricos.",
      ref: "anvisa",
      device: "picc",
    },
    {
      id: "mono",
      title: "Um trajeto interno",
      situation:
        "O registro identifica um CVC com um único canal interno. Qual descrição corresponde ao dispositivo?",
      options: ["CVC duplo lúmen", "CVC mono lúmen", "CVC triplo lúmen"],
      answer: 1,
      explanation:
        "Mono lúmen significa um único canal interno. Adicionar um conector com mais de uma saída ao mesmo hub não cria trajetos independentes no cateter.",
      ref: "anvisa",
      device: "cvc-mono",
    },
    {
      id: "duplo",
      title: "Dois lúmens documentados",
      situation:
        "A etiqueta de um CVC indica dois lúmens independentes. Qual informação pode ser inferida com segurança?",
      options: [
        "É um cateter dialítico",
        "O modelo tem dois canais internos",
        "O conector azul é sempre exclusivo para determinado medicamento",
      ],
      answer: 1,
      explanation:
        "A etiqueta confirma o número de canais. Indicação e uso de cada lúmen dependem do modelo e do registro. CVC e cateter de diálise podem ambos ter dois lúmens.",
      ref: "anvisa",
      device: "cvc-duplo",
    },
    {
      id: "triplo",
      title: "Três canais e compatibilidade",
      situation:
        "O CVC tem três lúmens confirmados. A equipe avalia duas infusões incompatíveis em um mesmo trajeto. Qual raciocínio é adequado?",
      options: [
        "A presença de três extensões resolve qualquer incompatibilidade",
        "A cor do clamp define a compatibilidade",
        "É preciso identificar o trajeto de cada infusão e verificar compatibilidade e protocolo",
      ],
      answer: 2,
      explanation:
        "Número de lúmens e cor não substituem a análise do trajeto, dos conectores e da compatibilidade. Confirme com a prescrição, a farmácia e o fluxo institucional.",
      ref: "anvisa",
      device: "cvc-triplo",
    },
    {
      id: "quadruplo",
      title: "Quatro lúmens sem código por cor",
      situation:
        "O prontuário registra CVC quádruplo lúmen e o profissional precisa localizar o lúmen indicado no plano de cuidados. Onde deve confirmar?",
      options: [
        "Tabela universal de cores de conectores",
        "Identificação do modelo e de cada extensão, registro e prescrição",
        "Posição dos clamps na foto de um cateter semelhante",
      ],
      answer: 1,
      explanation:
        "Identifique o dispositivo e os lúmens na documentação e confira o plano de cuidados. Cores e disposição externa variam entre os fabricantes.",
      ref: "anvisa",
      device: "cvc-quadruplo",
    },
    {
      id: "hickman",
      title: "Trajeto subcutâneo e segmento externo",
      situation:
        "O registro indica Hickman para terapia de longa duração. Qual característica ajuda a diferenciá-lo de um reservatório totalmente implantado?",
      options: [
        "Cateter tunelizado com segmento externo e cuff",
        "Presença obrigatória de ponta arterial",
        "Ponta sempre periférica",
      ],
      answer: 0,
      explanation:
        "O Hickman é um cateter venoso central tunelizado, geralmente com cuff no túnel e conectores externos. A presença de túnel não comprova o modelo nem a indicação dialítica.",
      ref: "cdc",
      device: "hickman",
    },
    {
      id: "broviac",
      title: "Broviac no registro",
      situation:
        "A equipe observa um cateter tunelizado de pequeno perfil. O prontuário e a etiqueta identificam Broviac. Qual descrição corresponde à classe?",
      options: [
        "Port com reservatório totalmente implantado",
        "Cateter venoso periférico de curta duração",
        "CVC tunelizado com segmento externo",
      ],
      answer: 2,
      explanation:
        "O Broviac é um cateter venoso central tunelizado e exteriorizado. O registro do modelo é necessário para distingui-lo de outros cateteres tunelizados.",
      ref: "cdc",
      device: "broviac",
    },
    {
      id: "port",
      title: "Reservatório sob a pele",
      situation:
        "O registro descreve reservatório com septo implantado no subcutâneo e ligado a um cateter venoso central. Qual dispositivo corresponde?",
      options: ["Hickman", "Midline", "Port-a-Cath"],
      answer: 2,
      explanation:
        "O Port-a-Cath é um sistema totalmente implantado. O reservatório com septo o diferencia de um cateter com conexões externas em repouso.",
      ref: "cdc",
      device: "port-a-cath",
    },
    {
      id: "introdutor",
      title: "Bainha central e válvula",
      situation:
        "A identificação de um conjunto confirma uma bainha venosa central com válvula hemostática usada para a passagem de outro dispositivo. Qual é a classificação?",
      options: [
        "Cateter periférico longo",
        "Introdutor venoso central",
        "Port totalmente implantado",
      ],
      answer: 1,
      explanation:
        "O introdutor mantém uma via de acesso para um dispositivo compatível. A identificação de válvula e porta lateral ajuda no reconhecimento, que se confirma no registro do modelo.",
      ref: "cap-pulmonar",
      device: "introdutor",
    },
    {
      id: "shilley",
      title: "Acesso dialítico sem túnel",
      situation:
        "A equipe de nefrologia registra cateter venoso de hemodiálise sem túnel subcutâneo. Qual nome é usado pelo módulo para esse acesso?",
      options: ["Cateter Shilley", "Permcath", "Midline"],
      answer: 0,
      explanation:
        "Cateter Shilley é a nomenclatura usada neste módulo para o cateter de hemodiálise não tunelizado. A aplicação da denominação à prática local deve ser confirmada com a instituição.",
      ref: "kdoqi",
      device: "shilley",
    },
    {
      id: "gauge",
      title: "Leitura do Gauge",
      situation:
        "No catálogo de uma mesma família de cateteres periféricos aparecem 18G e 22G. Qual tem diâmetro externo nominal maior?",
      options: [
        "22G",
        "Os dois têm o mesmo diâmetro porque G indica comprimento",
        "18G",
      ],
      answer: 2,
      explanation:
        "Nessa escala, um número Gauge menor indica diâmetro maior. Consulte a ficha técnica para saber diâmetro em milímetros, comprimento e vazão declarada.",
      ref: "anvisa",
      device: "jelco-insyte",
    },
    {
      id: "french",
      title: "French e diâmetro",
      situation:
        "Uma etiqueta apresenta calibre em French (Fr). Que grandeza esse número descreve?",
      options: [
        "Diâmetro externo nominal",
        "Quantidade de lúmens",
        "Comprimento do segmento implantado",
      ],
      answer: 0,
      explanation:
        "French expressa diâmetro externo nominal. Na escala French, 3 Fr correspondem a 1 mm. O número de lúmens e o comprimento são características declaradas separadamente.",
      ref: "bd",
      device: "picc",
    },
    {
      id: "marcacoes",
      title: "Marcas ao longo do cateter",
      situation:
        "As marcações visíveis no corpo do cateter foram registradas na avaliação inicial. Para que serve comparar esse dado em avaliações posteriores?",
      options: [
        "Determinar com certeza a posição anatômica da ponta",
        "Reconhecer mudança do segmento externo e comunicar possível deslocamento",
        "Descobrir o volume de flushing",
      ],
      answer: 1,
      explanation:
        "A comparação do segmento externo ajuda a perceber migração ou exteriorização. Uma marca externa não substitui a confirmação da posição da ponta quando indicada.",
      ref: "anvisa",
      device: "cvc-duplo",
    },
  ],
  intermediario: [
    {
      id: "permcath",
      title: "Cateter dialítico tunelizado",
      situation:
        "O registro de inserção descreve túnel subcutâneo, cuff e finalidade de hemodiálise. Qual dispositivo é mais coerente com a identificação?",
      options: ["Cateter Shilley", "Port-a-Cath", "Permcath"],
      answer: 2,
      explanation:
        "O Permcath é um cateter venoso de hemodiálise tunelizado com cuff. O tipo, a finalidade e o modelo devem estar documentados. Cateteres tunelizados de infusão também podem ter cuff.",
      ref: "kdoqi",
      device: "permcath",
    },
    {
      id: "fav",
      title: "Acesso construído com vasos próprios",
      situation:
        "O prontuário descreve uma conexão cirúrgica entre artéria e veia, sem material de enxerto. Que tipo de acesso é esse?",
      options: [
        "Enxerto arteriovenoso",
        "Fístula arteriovenosa",
        "Cateter não tunelizado para diálise",
      ],
      answer: 1,
      explanation:
        "A FAV é a conexão arteriovenosa construída com os vasos do próprio paciente. O registro cirúrgico confirma o trajeto e o tipo de acesso.",
      ref: "kdoqi",
      device: "fav",
    },
    {
      id: "eav",
      title: "Enxerto de diálise",
      situation:
        "O registro cirúrgico descreve um conduto de enxerto unindo artéria e veia para hemodiálise. Qual termo corresponde?",
      options: ["EAV", "FAV com vasos próprios", "PICC"],
      answer: 0,
      explanation:
        "O EAV utiliza um conduto interposto entre artéria e veia. O trajeto e o material são confirmados pela documentação cirúrgica e pela equipe de diálise.",
      ref: "kdoqi",
      device: "eav",
    },
    {
      id: "radial",
      title: "Monitorização invasiva no punho",
      situation:
        "A transdução de pressão vem de um cateter documentado na artéria radial. Qual é a identificação apropriada?",
      options: ["PAI radial", "AVP de punho", "PICC radial"],
      answer: 0,
      explanation:
        "PAI radial é a monitorização de pressão por linha inserida na artéria radial. A documentação e a identificação do circuito arterial orientam o reconhecimento.",
      ref: "cofen",
      device: "pai-radial",
    },
    {
      id: "femoral",
      title: "Dois acessos na região inguinal",
      situation:
        "Um cenário registra CVC femoral e PAI femoral. Qual informação distingue as duas linhas?",
      options: [
        "Qual lado do corpo está ocupado",
        "Proximidade em relação ao quadril",
        "O vaso documentado e a finalidade de cada circuito",
      ],
      answer: 2,
      explanation:
        "Um acesso femoral pode ser venoso ou arterial. Confira o vaso, o registro de inserção e a sinalização do circuito antes de qualquer manejo.",
      ref: "cofen",
      device: "pai-femoral",
    },
    {
      id: "braquial",
      title: "Artéria braquial e perfusão distal",
      situation:
        "O registro identifica PAI braquial. Que observação complementa a leitura da curva de pressão?",
      options: [
        "Apenas a cor do conector",
        "Cor, temperatura, sensibilidade e perfusão distal do membro",
        "Somente a pressão registrada na última hora",
      ],
      answer: 1,
      explanation:
        "A avaliação local e da perfusão distal ajuda a reconhecer comprometimento vascular. Uma curva no monitor não dispensa a observação clínica do membro.",
      ref: "cofen",
      device: "pai-braquial",
    },
    {
      id: "pediosa",
      title: "Linha arterial no dorso do pé",
      situation:
        "A equipe confirma um cateter na artéria dorsal do pé, ligado a transdutor de pressão. Qual é a denominação?",
      options: ["PAI pediosa", "AVP podal", "Acesso intraósseo tibial"],
      answer: 0,
      explanation:
        "A PAI pediosa usa a artéria dorsal do pé para monitorização. Avalie o sítio, o circuito e a perfusão distal e comunique alterações conforme o protocolo.",
      ref: "cofen",
      device: "pai-pediosa",
    },
    {
      id: "swan",
      title: "Via de entrada e ponta pulmonar",
      situation:
        "O registro descreve entrada venosa central, passagem pelas câmaras cardíacas direitas e ponta na artéria pulmonar. Qual é o dispositivo?",
      options: ["Shilley", "Cateter de artéria pulmonar Swan-Ganz", "PICC"],
      answer: 1,
      explanation:
        "O Swan-Ganz é um dispositivo especializado de monitorização hemodinâmica. Seu vaso de entrada e sua posição distal são diferentes. A equipe confirma a posição com os métodos adequados ao caso.",
      ref: "cap-pulmonar",
      device: "swan-ganz",
    },
    {
      id: "io",
      title: "Via de resgate na emergência",
      situation:
        "Na simulação de emergência, a ficha identifica um acesso na cavidade medular da tíbia. Qual via foi documentada?",
      options: ["PAI pediosa", "Cateter venoso femoral", "Acesso intraósseo"],
      answer: 2,
      explanation:
        "O acesso intraósseo utiliza o espaço medular e é uma via temporária de resgate. Seleção do sítio, uso e transição para outro acesso seguem a equipe habilitada e o protocolo de emergência.",
      ref: "io",
      device: "intraosseo",
    },
    {
      id: "ecmo-vv",
      title: "Drenagem e retorno venosos",
      situation:
        "Um circuito especializado retira sangue da circulação venosa e o devolve à circulação venosa para suporte de trocas gasosas. Qual é a modalidade?",
      options: [
        "ECMO venoarterial",
        "Linha arterial de pressão",
        "ECMO venovenosa",
      ],
      answer: 2,
      explanation:
        "Na ECMO VV, a drenagem e o retorno são venosos. O arranjo específico e o posicionamento das cânulas devem ser confirmados pela equipe de ECMO.",
      ref: "elso",
      device: "ecmo-vv",
    },
    {
      id: "ecmo-va",
      title: "Retorno arterial de circuito especializado",
      situation:
        "Em um circuito de ECMO, o esquema documentado mostra drenagem venosa e retorno arterial. Que tipo de suporte foi registrado?",
      options: [
        "ECMO venoarterial",
        "ECMO venovenosa",
        "Acesso venoso central convencional",
      ],
      answer: 0,
      explanation:
        "Na ECMO VA, o retorno arterial permite suporte circulatório além da troca gasosa extracorpórea. As cânulas têm finalidade própria e devem ser manejadas pela equipe responsável.",
      ref: "elso",
      device: "ecmo-va",
    },
    {
      id: "power-cor",
      title: "Conector roxo e contraste",
      situation:
        "Uma conexão roxa é observada em um PICC cuja etiqueta não está legível. Alguém sugere que a cor confirma uso de contraste sob pressão. O que permite uma conclusão segura?",
      options: [
        "A cor roxa, por si só",
        "Identificar o modelo e o lúmen, conferir o registro e consultar a instrução de uso",
        "A presença de duas extensões",
      ],
      answer: 1,
      explanation:
        "Cor é apenas pista visual. A compatibilidade com injeção sob pressão deve estar documentada para o modelo e o lúmen específicos, com verificação do protocolo local.",
      ref: "bd",
      device: "powerpicc",
    },
    {
      id: "entrada-ponta",
      title: "Veia de entrada e território central",
      situation:
        "No mapa, uma veia do braço é o ponto de entrada de um PICC. Qual estrutura representa o território de posicionamento central da ponta nesse acesso de membro superior?",
      options: [
        "Veia cava superior e região cavoatrial, conforme documentação",
        "Artéria radial",
        "Veia cefálica na região de entrada",
      ],
      answer: 0,
      explanation:
        "O ponto de inserção no membro superior e o território da ponta são diferentes. A confirmação de posicionamento segue o tipo de dispositivo e o protocolo da instituição.",
      ref: "anvisa",
      device: "picc",
    },
    {
      id: "lumen-axial",
      title: "Proximal, medial e distal",
      situation:
        "O manual do CVC mostra orifícios de saída em posições diferentes ao longo do cateter. O que esses termos indicam?",
      options: [
        "Uma sequência universal de medicamentos",
        "Uma padronização internacional de cores de clamps",
        "A posição relativa das saídas do cateter",
      ],
      answer: 2,
      explanation:
        "A saída distal fica na região da ponta. Saídas medial e proximal situam-se antes dela conforme a geometria do modelo. Confirme a ligação de cada extensão ao lúmen na identificação do fabricante.",
      ref: "anvisa",
      device: "cvc-triplo",
    },
    {
      id: "armacao-incerta",
      title: "Identificação do acesso na transferência",
      situation:
        "Na transferência fictícia, há duas extensões externas semelhantes às de um CVC, sem etiqueta legível. Que fonte deve orientar sua identificação?",
      options: [
        "Somente a aparência das extensões",
        "Registro de inserção, prontuário e identificação do produto",
        "A primeira foto parecida encontrada",
      ],
      answer: 1,
      explanation:
        "Aparência e número de lúmens se sobrepõem entre produtos distintos. Quando a documentação estiver incompleta, comunique o responsável e esclareça a identificação antes de usar.",
      ref: "anvisa",
      device: "cvc-duplo",
    },
    {
      id: "arterial-seguranca",
      title: "Rota arterial e rota venosa",
      situation:
        "Durante uma simulação, uma medicação intravenosa está programada e a única via imediatamente visível é uma linha de PAI. Qual conduta demonstra segurança?",
      options: [
        "Usar a PAI se a curva estiver presente",
        "Não administrar pela linha arterial e confirmar uma via venosa apropriada",
        "Usar o conector arterial se tiver a mesma rosca da via venosa",
      ],
      answer: 1,
      explanation:
        "Uma linha arterial de pressão tem finalidade de monitorização e, conforme o protocolo, coleta de sangue. Ela não é via para administrar medicamentos intravenosos.",
      ref: "cofen",
      device: "pai-radial",
    },
    {
      id: "conector",
      title: "Conector tocado antes do uso",
      situation:
        "Um conector sem agulha foi manipulado antes de receber um equipo. O que sustenta a prevenção de contaminação no cenário?",
      options: [
        "Retomar conexão sem cuidado se a tampa estiver seca",
        "Confiar no conector fechado para dispensar higiene das mãos",
        "Higienizar as mãos e seguir a desinfecção e secagem previstas para o conector",
      ],
      answer: 2,
      explanation:
        "A higiene das mãos e o preparo adequado das superfícies de conexão reduzem a contaminação. Produto, contato e secagem dependem do conector e das orientações validadas no serviço.",
      ref: "anvisa",
      device: "cvc-mono",
    },
    {
      id: "curativo",
      title: "Curativo com umidade",
      situation:
        "Em um CVC fictício, o curativo ficou úmido e perdeu aderência. O restante da avaliação está em curso. Qual ação é coerente com a prevenção de infecção?",
      options: [
        "Avaliar o sítio e providenciar a troca conforme técnica e protocolo da instituição",
        "Aguardar a próxima troca programada sem comunicar",
        "Cobrir com outro material e dispensar avaliação",
      ],
      answer: 0,
      explanation:
        "Um curativo úmido, solto ou sujo não oferece a barreira esperada. Registre a condição, avalie o sítio e siga a rotina asséptica de troca por profissional habilitado.",
      ref: "cdc",
      device: "cvc-mono",
    },
  ],
  avancado: [
    {
      id: "power-modelo",
      title: "Modelos PowerPICC e limites próprios",
      situation:
        "O serviço utiliza PowerPICC, PowerPICC SOLO 2, PowerPICC Provena e PowerPICC SV. Para preparar uma injeção de contraste sob pressão, qual informação deve ser confirmada?",
      options: [
        "Somente o nome da família do cateter",
        "Modelo, calibre, lúmen autorizado e limites da instrução de uso correspondente",
        "Os limites de qualquer outro PowerPICC disponível no setor",
      ],
      answer: 1,
      explanation:
        "Fluxo e pressão dependem da configuração identificada. Confira a documentação da BD da versão exata, o registro de inserção e o protocolo institucional antes de avaliar o uso para contraste.",
      ref: "bd",
      device: "powerpicc",
    },
    {
      id: "power-pvc",
      title: "Monitorização da pressão venosa central",
      situation:
        "Em um cenário com PowerPICC, a equipe avalia se o cateter pode ser usado para monitorização da pressão venosa central (PVC). Qual é a condição necessária?",
      options: [
        "A configuração e o lúmen devem permitir a finalidade na documentação do fabricante e no protocolo",
        "A conexão deve ser roxa",
        "A palavra Power deve constar na embalagem, independentemente do lúmen",
      ],
      answer: 0,
      explanation:
        "Compatibilidade com injeção sob pressão e indicação para PVC são características distintas. Confirme a autorização da configuração e do lúmen, a posição da ponta e as condições de monitorização aplicáveis.",
      ref: "bd",
      device: "powerpicc",
    },
    {
      id: "power-resistencia",
      title: "Resistência e preparo para contraste",
      situation:
        "Durante a conferência, há dúvida sobre a permeabilidade do PowerPICC e a marcação do lúmen está apagada. Qual é a ação segura?",
      options: [
        "Testar o lúmen duvidoso sob pressão menor",
        "Prosseguir se o cateter for roxo e não houver desconforto",
        "Interromper o preparo, comunicar a equipe e resolver as dúvidas antes da injeção",
      ],
      answer: 2,
      explanation:
        "A ausência de identificação ou permeabilidade confirmada impede a confirmação de uso seguro. A equipe verifica o dispositivo e a documentação, investiga a causa e decide outra via se indicada.",
      ref: "bd",
      device: "powerpicc",
    },
    {
      id: "flebite",
      title: "Dor e inflamação ao longo da veia",
      situation:
        "Durante uma avaliação fictícia de AVP, há sensibilidade, rubor e calor ao longo da veia. Qual interpretação é mais apropriada?",
      options: [
        "Suspeita de flebite a avaliar, com causas mecânicas, químicas ou infecciosas",
        "Infecção da corrente sanguínea comprovada",
        "Compatibilidade confirmada da infusão",
      ],
      answer: 0,
      explanation:
        "Dor, rubor e calor ao longo da veia sugerem flebite. O padrão local não determina a causa sozinho. Descreva os achados, comunique a equipe e siga o protocolo de avaliação.",
      ref: "anvisa",
      device: "avp",
    },
    {
      id: "infiltracao",
      title: "Solução não vesicante no tecido",
      situation:
        "Após uma infusão periférica fictícia, surge edema ao redor do sítio. A equipe confirma que solução não vesicante alcançou o tecido. Qual termo descreve o evento?",
      options: ["Hematoma", "Flebite infecciosa", "Infiltração"],
      answer: 2,
      explanation:
        "Infiltração descreve a passagem de solução não vesicante para fora do vaso. Interrompa a infusão suspeita e acione o fluxo local de avaliação e registro.",
      ref: "anvisa",
      device: "avp",
    },
    {
      id: "extravasamento",
      title: "Lesão tecidual suspeita",
      situation:
        "Em um caso fictício, uma terapia com potencial de lesão tecidual causa dor e edema perto da via. Qual resposta é mais segura?",
      options: [
        "Forçar o flushing para diluir a substância no tecido",
        "Interromper a infusão e acionar prontamente o protocolo de extravasamento",
        "Manter a infusão até surgir bolha",
      ],
      answer: 1,
      explanation:
        "Extravasamento de substâncias com potencial de lesão exige reconhecimento precoce. Não force lavagem da via. A equipe verifica o agente, o local e as medidas específicas do protocolo.",
      ref: "anvisa",
      device: "midline",
    },
    {
      id: "obstrucao",
      title: "Resistência em lúmen de infusão",
      situation:
        "Ao avaliar a permeabilidade de um lúmen, a profissional percebe resistência inesperada. Qual ação reduz o risco de dano?",
      options: [
        "Aumentar a força até liberar o fluxo",
        "Aplicar a mesma solução de bloqueio em todos os cateteres",
        "Interromper a tentativa, verificar causas externas e solicitar avaliação conforme protocolo",
      ],
      answer: 2,
      explanation:
        "Resistência pode refletir dobra, clamp, posição, precipitado ou oclusão. Não force a lavagem. Avaliação, solução e volumes são específicos do dispositivo e do protocolo validado.",
      ref: "anvisa",
      device: "cvc-duplo",
    },
    {
      id: "vasoativo",
      title: "Via para terapia vasoativa",
      situation:
        "Uma terapia vasoativa está prevista em um caso fictício. O único dado disponível é que a pessoa tem um midline. Isso é suficiente para liberar o uso?",
      options: [
        "A equipe precisa avaliar o fármaco, a apresentação, a via prescrita, o sítio e o protocolo",
        "Sim, todo midline tem ponta central",
        "Sim, qualquer cateter de braço é equivalente",
      ],
      answer: 0,
      explanation:
        "A classificação do acesso e sua adequação à terapia precisam ser confirmadas. Vasoativos exigem checagem da via, observação do sítio e fluxo de resposta a extravasamento conforme o protocolo local.",
      ref: "anvisa",
      device: "midline",
    },
    {
      id: "trombose",
      title: "Edema unilateral com PICC",
      situation:
        "No caso fictício, o membro com PICC desenvolve edema novo e assimétrico e dor. Qual é a resposta educacional mais adequada?",
      options: [
        "Comunicar prontamente a alteração para avaliação de complicação vascular, incluindo trombose",
        "Usar o aspecto externo para excluir trombose",
        "Considerar o edema uma consequência obrigatória do PICC",
      ],
      answer: 0,
      explanation:
        "Edema unilateral e dor merecem avaliação. São achados compatíveis com várias causas, incluindo trombose. Registre o início, a extensão e os demais sinais, sem concluir o diagnóstico apenas pela aparência.",
      ref: "anvisa",
      device: "picc",
    },
    {
      id: "infec-corrente",
      title: "Sinais sistêmicos e sítio discreto",
      situation:
        "Uma pessoa fictícia com CVC apresenta calafrios e alteração da pressão, sem secreção aparente no curativo. Que leitura é mais segura?",
      options: [
        "O curativo seco exclui infecção da corrente sanguínea",
        "É preciso comunicar prontamente e avaliar causas sistêmicas, inclusive infecção",
        "Apenas a cor do conector determina se há infecção",
      ],
      answer: 1,
      explanation:
        "Uma infecção da corrente sanguínea pode ocorrer sem sinais evidentes no sítio. O diagnóstico depende da avaliação clínica e laboratorial com os critérios aplicáveis. A equipe deve conhecer o início e o contexto dos sinais.",
      ref: "anvisa",
      device: "cvc-mono",
    },
    {
      id: "biofilme",
      title: "Biofilme sem evidência visual",
      situation:
        "Em uma discussão de prevenção, alguém afirma que um conector aparentemente limpo dispensa desinfecção, pois não há biofilme visível. Qual é a correção?",
      options: [
        "A aparência limpa confirma esterilidade",
        "Microrganismos podem aderir ao material e formar biofilme sem aspecto detectável a olho nu",
        "Biofilme é sempre visível antes de qualquer infecção",
      ],
      answer: 1,
      explanation:
        "Biofilme é uma comunidade de microrganismos associada à superfície, sem identificação confiável a olho nu. Mantenha as medidas de higiene, desinfecção e manutenção validadas pelo serviço.",
      ref: "cdc",
      device: "cvc-mono",
    },
    {
      id: "embolia",
      title: "Conexão aberta e sintomas súbitos",
      situation:
        "Em uma simulação, surgem dispneia e alteração súbita do estado clínico após uma desconexão de CVC. O que deve ser priorizado?",
      options: [
        "Esperar confirmação visual de bolhas para avisar",
        "Reconectar e retomar o uso de rotina antes de avaliar",
        "Acionar resposta de urgência e comunicar a desconexão como dado relevante",
      ],
      answer: 2,
      explanation:
        "A desconexão pode estar associada a entrada de ar e outras complicações. Sintomas súbitos exigem resposta imediata e avaliação conforme o protocolo institucional.",
      ref: "anvisa",
      device: "cvc-duplo",
    },
    {
      id: "isquemia",
      title: "Perfusão distal alterada",
      situation:
        "Em um cenário de PAI radial, a mão fica mais fria, pálida e com sensibilidade diferente da avaliação anterior. O monitor ainda exibe uma curva. Qual resposta é mais segura?",
      options: [
        "Aguardar a curva desaparecer para comunicar",
        "Comunicar imediatamente a possível alteração de perfusão",
        "Iniciar uma infusão pela linha arterial",
      ],
      answer: 1,
      explanation:
        "Alterações de cor, temperatura e sensibilidade podem sinalizar comprometimento vascular, mesmo com pressão registrada. Compare os achados e acione a avaliação imediata prevista no serviço.",
      ref: "cofen",
      device: "pai-radial",
    },
    {
      id: "exteriorizacao",
      title: "Comprimento externo mudou",
      situation:
        "O comprimento externo de um cateter tunelizado aumentou desde o último registro e há material do túnel visível. Qual resposta é adequada?",
      options: [
        "Empurrar o cateter de volta até a marca antiga",
        "Continuar a terapia usando apenas um lúmen",
        "Suspender o uso e sinalizar possível deslocamento para avaliação",
      ],
      answer: 2,
      explanation:
        "A mudança sugere exteriorização ou migração. Não reintroduza o segmento exposto. Proteja o dispositivo, comunique a equipe e confirme sua posição e integridade antes de qualquer reutilização.",
      ref: "anvisa",
      device: "hickman",
    },
    {
      id: "drc",
      title: "Preservação da rede venosa",
      situation:
        "Uma pessoa fictícia com DRC avançada pode precisar de hemodiálise futuramente. A equipe avalia um acesso de longa duração no braço. Qual ponto deve entrar na decisão?",
      options: [
        "Alinhar a proposta à estratégia de preservação venosa com nefrologia e equipe de acesso vascular",
        "Desconsiderar a possibilidade de futura FAV porque ela ainda não existe",
        "Escolher a veia de maior calibre apenas pela aparência",
      ],
      answer: 0,
      explanation:
        "A escolha do acesso pode afetar as opções de diálise no futuro. A equipe deve equilibrar necessidade atual, risco de lesão venosa e planejamento renal individualizado.",
      ref: "kdoqi",
      device: "picc",
    },
    {
      id: "dialise-dedicado",
      title: "Pedido de uso do cateter dialítico",
      situation:
        "Na simulação, alguém propõe usar o Shilley para uma medicação rotineira, fora da sessão de hemodiálise. Qual orientação é coerente?",
      options: [
        "Usar qualquer lúmen se a conexão encaixar",
        "Autorizar o uso pela cor da extensão",
        "Preservar a finalidade dialítica e esclarecer o acesso apropriado com a equipe",
      ],
      answer: 2,
      explanation:
        "Cateteres de diálise têm finalidade, manejo e soluções identificados. Não são de uso rotineiro para medicações de outras terapias. Exceções dependem da avaliação, autorização e protocolo da instituição.",
      ref: "kdoqi",
      device: "shilley",
    },
    {
      id: "fav-disfuncao",
      title: "Frêmito da FAV mudou",
      situation:
        "Em um caso fictício, o frêmito antes documentado na FAV deixa de ser percebido. Qual ação é mais adequada?",
      options: [
        "Prosseguir com o uso de rotina sem avisar",
        "Evitar uso até avaliação e comunicar prontamente a equipe de diálise",
        "Usar a pressão arterial do braço como único critério",
      ],
      answer: 1,
      explanation:
        "Mudança ou ausência do frêmito pode sinalizar disfunção do acesso. Ela deve ser comunicada, com registro do último achado conhecido e dos sinais locais, para avaliação conforme o protocolo.",
      ref: "kdoqi",
      device: "fav",
    },
    {
      id: "nutricao-parenteral",
      title: "Nutrição parenteral e identificação do lúmen",
      situation:
        "Em uma simulação, o CVC tem vários lúmens e uma nutrição parenteral prescrita. Como confirmar o uso adequado?",
      options: [
        "Verificar formulação, via prescrita e identificação do lúmen que o serviço destina à terapia",
        "Escolher o conector de uma cor adotada por outro fabricante",
        "Compartilhar a extensão com qualquer infusão simultânea",
      ],
      answer: 0,
      explanation:
        "Formulação, adequação da ponta, compatibilidade e uso dedicado de lúmen devem ser avaliados conforme a prescrição e o protocolo, em conjunto com a farmácia e a equipe responsável.",
      ref: "anvisa",
      device: "cvc-triplo",
    },
  ],
};
