import type {
  ChecklistGroup,
  TrainingCase,
} from "../specialties/SpecialtyTraining";

export const area3ToolEntries = [
  {
    id: "epis",
    title: "Seletor de EPIs",
    summary: "Compare os equipamentos de proteção indicados em cada precaução.",
  },
  {
    id: "modalidades",
    title: "Comparador de modalidades dialíticas",
    summary: "Compare os mecanismos, as soluções e a continuidade da terapia.",
  },
  {
    id: "equipamentos",
    title: "Comparador PrisMax e Prismaflex",
    summary:
      "Localize as diferenças entre documentação, circuito e monitorização.",
  },
  {
    id: "maquina",
    title: "Simulador de máquina de diálise",
    summary:
      "Leia um painel conceitual e relacione os sinais às partes do circuito.",
  },
  {
    id: "alarmes",
    title: "Simulador de alarmes",
    summary:
      "Interprete situações simuladas de pressão, ar e sangue no efluente.",
  },
  {
    id: "casos",
    title: "Simulador de casos clínicos",
    summary: "Pratique a observação e a comunicação de achados na assistência.",
  },
  {
    id: "quiz",
    title: "Quiz de microbiologia e isolamento",
    summary: "Confira o que aprendeu sobre agentes, resistência e precauções.",
  },
  {
    id: "checklist-dialise",
    title: "Checklist de assistência dialítica",
    summary: "Revise as observações antes, durante e após a terapia.",
  },
  {
    id: "checklist-epis",
    title: "Checklist de paramentação e desparamentação",
    summary: "Revise higiene das mãos, colocação e retirada segura dos EPIs.",
  },
  {
    id: "calculadoras",
    title: "Calculadoras renais",
    summary: "Treine balanço hídrico, dose de CRRT e remoção líquida estimada.",
  },
  {
    id: "anotacoes",
    title: "Modelos de anotações de enfermagem",
    summary:
      "Veja exemplos de registro do circuito, do balanço e da prevenção de infecções.",
  },
] as const;

export const clinicalCases: TrainingCase[] = [
  {
    title: "Tendência da diurese",
    situation:
      "No cenário fictício, o volume urinário diminuiu em três verificações sucessivas. O último exame mostra elevação de creatinina em relação ao valor basal e o balanço acumulado é positivo. O que comunicar?",
    options: [
      "Somente o último volume, sem indicar o intervalo observado.",
      "A tendência da diurese com horários, os valores de referência disponíveis, o balanço e as alterações clínicas observadas.",
      "Registrar que o paciente já precisa de terapia renal substitutiva.",
    ],
    answer: "B",
    explanation:
      "Diurese, creatinina, perfusão e balanço ao longo do tempo ajudam a equipe a avaliar lesão renal aguda e suas causas. O quadro completo orienta a avaliação clínica e a decisão sobre a terapia.",
  },
  {
    title: "Mudança clínica durante a sessão",
    situation:
      "Durante uma sessão fictícia, o paciente relata tontura e surge queda da pressão em relação ao início. Qual é a resposta inicial no âmbito da observação de enfermagem?",
    options: [
      "Esperar o fim da sessão para reavaliar.",
      "Alterar a meta de remoção líquida por conta própria.",
      "Avaliar prontamente o paciente, comunicar a equipe responsável e registrar início, sinais e medidas instituídas pela equipe.",
    ],
    answer: "C",
    explanation:
      "A condição do paciente tem prioridade. A equipe habilitada avalia a causa e define as condutas, incluindo qualquer ajuste da terapia, segundo a prescrição e o protocolo local.",
  },
  {
    title: "Alteração do sítio de cateter",
    situation:
      "Na avaliação fictícia, o curativo do cateter de diálise está úmido e há secreção visível no sítio. Como registrar e comunicar?",
    options: [
      "Descrever as condições do curativo e do sítio, comunicar prontamente a equipe e seguir as orientações de controle de infecção do serviço.",
      "Registrar apenas que a diálise está prevista para hoje.",
      "Anotar confirmação de infecção da corrente sanguínea.",
    ],
    answer: "A",
    explanation:
      "Achados no sítio precisam de avaliação. Registre observações objetivas e a comunicação. A definição diagnóstica exige avaliação clínica e, quando indicados, exames.",
  },
  {
    title: "Pausa em terapia contínua",
    situation:
      "Um circuito fictício ficou interrompido durante parte do turno. O acumulado de efluente e a remoção líquida do paciente são exibidos em campos diferentes. O que deve constar na passagem de plantão?",
    options: [
      "O efluente total como perda líquida do paciente.",
      "Horários e motivo da pausa, duração efetiva de terapia, remoção líquida registrada e divergências com o balanço.",
      "Apenas a duração inicialmente programada.",
    ],
    answer: "B",
    explanation:
      "A pausa muda o tempo efetivo de terapia. O efluente pode conter volumes de solução da própria modalidade. A remoção líquida do paciente e o balanço total do turno devem ser identificados separadamente.",
  },
];

export const microbiologyQuiz: TrainingCase[] = [
  {
    title: "KPC no laudo",
    situation:
      "Um laudo fictício menciona detecção de KPC. O que a sigla representa?",
    options: [
      "Uma espécie bacteriana.",
      "Uma doença respiratória.",
      "Um tipo de carbapenemase que pode ocorrer em diferentes bactérias.",
    ],
    answer: "C",
    explanation:
      "KPC identifica uma enzima relacionada à resistência a certos antibióticos. O laudo deve ser lido junto à identificação do microrganismo e ao contexto clínico.",
  },
  {
    title: "Colonização e infecção",
    situation:
      "Uma triagem fictícia detecta VRE em pessoa sem manifestações clínicas. Qual interpretação cabe na discussão?",
    options: [
      "O resultado pode indicar colonização e merece avaliação das medidas de prevenção locais.",
      "A triagem confirma infecção invasiva.",
      "VRE significa resistência a todos os antimicrobianos.",
    ],
    answer: "A",
    explanation:
      "VRE indica enterococos resistentes à vancomicina. A detecção sem manifestações pode representar colonização, ainda relevante para medidas de controle da transmissão.",
  },
  {
    title: "Contato entérico",
    situation:
      "Uma pessoa com suspeita de infecção por Clostridioides difficile está em avaliação. Que medida ajuda a interromper a transmissão?",
    options: [
      "Concentrar os cuidados na ventilação do quarto.",
      "Aplicar as medidas entéricas locais, com atenção à higiene das mãos e à desinfecção indicada para esporos.",
      "Usar somente precaução para gotículas.",
    ],
    answer: "B",
    explanation:
      "Esporos podem persistir nas superfícies e ser transferidos pelo contato. A instituição define o equipamento de proteção, a higiene das mãos e o produto de desinfecção apropriado.",
  },
  {
    title: "Tuberculose pulmonar suspeita",
    situation:
      "A equipe avalia uma hipótese de tuberculose pulmonar transmissível. Qual precaução adicional deve ser discutida com o controle de infecção?",
    options: [
      "Apenas contato.",
      "Ambiente protetor com pressão positiva.",
      "Precaução para aerossóis com respirador apropriado e ambiente indicado.",
    ],
    answer: "C",
    explanation:
      "Partículas suspensas podem transmitir tuberculose pulmonar. A equipe considera respirador com ajuste adequado e acomodação para isolamento respiratório, conforme o protocolo.",
  },
  {
    title: "Candida auris na unidade",
    situation:
      "A equipe recebe, em um cenário fictício, um resultado de triagem positivo para Candida auris. Qual medida faz sentido mesmo sem sinais de infecção?",
    options: [
      "Comunicar o controle de infecção e verificar medidas de contato, limpeza e comunicação em transferências.",
      "Esperar sinais de infecção para avisar a unidade.",
      "Aplicar somente precauções para gotículas.",
    ],
    answer: "A",
    explanation:
      "A colonização pode contribuir para a transmissão no serviço. O controle de infecção define o conjunto de medidas e os critérios de manutenção conforme o contexto.",
  },
  {
    title: "Precauções combinadas",
    situation:
      "Um caso fictício de varicela requer atendimento no hospital. Qual combinação adicional é prevista nas referências de precauções?",
    options: [
      "Somente contato entérico.",
      "Contato e aerossóis.",
      "Somente gotículas.",
    ],
    answer: "B",
    explanation:
      "Na varicela, há risco associado a partículas suspensas e ao contato com lesões. O controle de infecção orienta acomodação, EPIs e duração das medidas.",
  },
];

export const dialysisAlarmCases: TrainingCase[] = [
  {
    title: "Pressão de acesso muda em relação ao basal",
    situation:
      "O painel fictício sinaliza uma tendência mais negativa na linha de acesso. Qual hipótese cabe comunicar junto aos achados?",
    options: [
      "Ocorreu necessariamente ruptura da membrana.",
      "Pode haver dificuldade na retirada de sangue, por exemplo por resistência na linha ou condição do acesso.",
      "O alarme indica por si só embolia gasosa.",
    ],
    answer: "B",
    explanation:
      "A pressão de acesso é medida no segmento de retirada de sangue. Compare o alerta com a tendência, a condição do paciente e o acesso observável e comunique a equipe habilitada.",
  },
  {
    title: "Pressão transmembrana em elevação",
    situation:
      "Na simulação, a pressão transmembrana aumentou gradualmente. Qual interpretação preserva a segurança?",
    options: [
      "A tendência pode acompanhar maior resistência no filtro e deve ser interpretada junto às demais pressões, aos fluxos e ao contexto.",
      "A alteração confirma qual peça precisa ser trocada.",
      "A tendência é irrelevante enquanto o paciente estiver sem sintomas.",
    ],
    answer: "A",
    explanation:
      "A pressão transmembrana estima a diferença de pressão através da membrana. Coagulação, condições de fluxo e outros fatores podem alterar a leitura. A verificação é feita pela equipe habilitada com a instrução de uso.",
  },
  {
    title: "Alerta de ar na linha de retorno",
    situation:
      "O simulador indica detecção de ar no segmento de retorno. Qual é a prioridade?",
    options: [
      "Registrar apenas no fim do turno.",
      "Tratar como um aviso de volume do efluente.",
      "Avaliar o paciente, comunicar imediatamente a equipe e observar as barreiras de segurança previstas pelo serviço.",
    ],
    answer: "C",
    explanation:
      "Sinal de ar na via de retorno exige avaliação imediata. A resposta técnica cabe à equipe habilitada, conforme o equipamento, seu manual e o protocolo local.",
  },
  {
    title: "Alerta de sangue no efluente",
    situation:
      "O painel fictício sinaliza possível sangue no efluente. Como interpretar e comunicar?",
    options: [
      "Atribuir o aviso ao horário de troca de bolsa.",
      "Descrever o alerta e o estado observado do paciente, comunicar imediatamente e aguardar a avaliação técnica da causa.",
      "Concluir que o sensor está defeituoso sem avaliação.",
    ],
    answer: "B",
    explanation:
      "O alerta pode indicar comprometimento da membrana ou condição de detecção que requer investigação. A equipe avalia prontamente o paciente e o circuito, mantendo as proteções do equipamento.",
  },
  {
    title: "Queda na pressão de retorno",
    situation:
      "A pressão na linha de retorno do painel fictício caiu de forma inesperada. Que observação deve acompanhar o aviso à equipe?",
    options: [
      "Condição do paciente e achados visíveis na via de retorno, como vazamento ou perda de integridade do circuito.",
      "Apenas o volume registrado de dialisato.",
      "Uma confirmação de coagulação do filtro com base nessa leitura.",
    ],
    answer: "A",
    explanation:
      "A queda inesperada é compatível com diferentes alterações, incluindo desconexão ou mudança no fluxo. Avalie o paciente e comunique imediatamente o alerta e os achados observáveis à equipe habilitada.",
  },
  {
    title: "Aviso na pesagem de bolsas",
    situation:
      "Em uma simulação, surge um aviso do sistema de pesagem e o volume acumulado deixa de atualizar. O que registrar?",
    options: [
      "O balanço planejado como se correspondesse ao volume observado.",
      "A mensagem, a hora, a interrupção observada, o último volume confirmado e a comunicação à equipe.",
      "Apenas o valor total de entradas do turno.",
    ],
    answer: "B",
    explanation:
      "A pesagem é usada no acompanhamento dos fluxos e volumes. A equipe habilitada avalia o aviso conforme o modelo e concilia os dados antes de fechar o balanço do período.",
  },
];

export const machineScenes = [
  {
    id: "volumes",
    title: "Efluente e remoção líquida",
    indication: "Sessão fictícia em andamento",
    segment: "effluent",
    access: "Sem mudança em relação à observação anterior",
    transmembrane: "Sem mudança em relação à observação anterior",
    volumes:
      "Efluente acumulado de 2.100 mL e remoção líquida do paciente de 300 mL",
    question:
      "Qual volume representa a contribuição da terapia como saída líquida do paciente nesse cenário?",
    reasoning:
      "O campo de remoção líquida do paciente mostra 300 mL. O efluente contém líquidos provenientes das soluções da modalidade e da ultrafiltração. Ao compor o balanço, use o mesmo intervalo para entradas, saídas e valor registrado pela terapia.",
  },
  {
    id: "acesso",
    title: "Tendência no acesso",
    indication: "Alerta fictício na linha de acesso",
    segment: "access",
    access: "Mais negativa em relação à leitura anterior",
    transmembrane: "Sem mudança em relação à observação anterior",
    volumes: "O painel registrou uma interrupção no intervalo observado",
    question:
      "Em qual trecho surge a alteração e por que o horário da pausa importa?",
    reasoning:
      "O sinal é do segmento de retirada de sangue antes da bomba, em que restrição de fluxo pode repercutir na pressão. O horário e a duração da pausa ajudam a calcular o tempo efetivo de terapia. Comunique a condição observada do paciente, a tendência e o alerta à equipe.",
  },
  {
    id: "filtro",
    title: "Tendência no filtro",
    indication: "Mudança gradual fictícia da pressão transmembrana",
    segment: "filter",
    access: "Sem mudança em relação à observação anterior",
    transmembrane: "Em elevação ao longo das observações",
    volumes: "O efluente segue registrado no painel",
    question: "A tendência indica, por si só, a causa da alteração?",
    reasoning:
      "A pressão transmembrana pode subir com aumento da resistência no filtro, entre outras causas. A equipe correlaciona a tendência com o restante dos sinais e o estado do paciente, conforme a modalidade e o equipamento.",
  },
] as const;

export const dialysisChecklist: ChecklistGroup[] = [
  {
    title: "Antes da terapia",
    items: [
      {
        text: "Revisar a modalidade e a prescrição com a equipe e confirmar as atribuições do turno.",
      },
      {
        text: "Verificar a avaliação inicial, o balanço anterior e os exames relevantes disponíveis.",
      },
      {
        text: "Observar o tipo, o sítio e a condição do acesso vascular. Comunicar divergências antes da terapia.",
      },
      {
        text: "Confirmar as precauções e a disponibilidade de material com a equipe habilitada.",
      },
    ],
  },
  {
    title: "Durante a terapia",
    items: [
      {
        text: "Observar sinais vitais, perfusão, sintomas e condições do acesso conforme o plano assistencial.",
      },
      {
        text: "Acompanhar alertas, tendências de pressão, pausas e volumes registrados. Comunicar alterações à equipe responsável.",
      },
      {
        text: "Distinguir remoção líquida, efluente e balanço total no mesmo intervalo de observação.",
      },
    ],
  },
  {
    title: "Encerramento e passagem de plantão",
    items: [
      {
        text: "Registrar horários, tempo efetivo de terapia, volumes e intercorrências observadas.",
      },
      {
        text: "Comunicar a condição final do paciente e do acesso, cuidados pendentes e profissionais acionados.",
      },
    ],
  },
];

export const ppeChecklist: ChecklistGroup[] = [
  {
    title: "Paramentação",
    items: [
      {
        text: "Confirmar a precaução, os EPIs indicados, sua integridade e o local definido para colocação.",
      },
      { text: "Higienizar as mãos antes de colocar o equipamento." },
      {
        text: "Seguir a sequência definida pelo serviço. Quando houver indicação de respirador, realizar a verificação de vedação conforme a orientação de uso.",
      },
      {
        text: "Verificar a cobertura e a mobilidade do conjunto antes de iniciar a assistência.",
      },
    ],
  },
  {
    title: "Desparamentação",
    items: [
      {
        text: "Confirmar o local e a sequência de retirada correspondentes à precaução.",
      },
      {
        text: "Evitar contato com superfícies contaminadas do equipamento. Higienizar as mãos nos pontos previstos no protocolo e sempre que houver contaminação.",
      },
      {
        text: "Retirar o respirador no local indicado para isolamento respiratório, quando aplicável.",
      },
      {
        text: "Descartar ou encaminhar os itens reutilizáveis conforme a rotina e higienizar as mãos ao terminar.",
      },
    ],
  },
];

export const documentationModels = [
  {
    title: "Observações durante terapia contínua",
    structure:
      "Registre horário, modalidade em curso, sinais observados, condição do acesso e volumes com período de referência.",
    example:
      "14h — CVVHD em curso. Curativo do cateter seco e íntegro à inspeção. Entre 12h e 14h, efluente acumulado de 2.100 mL e remoção líquida do paciente de 300 mL no painel. Volumes comunicados ao enfermeiro responsável para conciliação com o balanço do turno.",
  },
  {
    title: "Interrupção e alerta do circuito",
    structure:
      "Registre o alerta observado, o horário, a condição do paciente, a comunicação e a duração da interrupção quando conhecida.",
    example:
      "10h16 — Painel exibiu sinal de pressão de acesso. Paciente acordado e sem queixa no momento da observação. Enfermeiro responsável comunicado às 10h16. Pausa registrada entre 10h16 e 10h28, com retomada pela equipe habilitada. Ocorrência informada na passagem de plantão.",
  },
  {
    title: "Alteração do sítio do cateter",
    structure:
      "Registre os achados visíveis no sítio e no curativo, as manifestações observadas e a resposta da equipe.",
    example:
      "08h20 — Curativo do cateter de diálise úmido e com borda descolada à inspeção. Paciente referiu desconforto local. Enfermeiro responsável comunicado às 08h22 e acionado para avaliação do sítio antes da terapia.",
  },
  {
    title: "Precauções e transporte intra-hospitalar",
    structure:
      "Registre as precauções vigentes, a orientação prestada, a comunicação ao setor de destino e o que foi realizado.",
    example:
      "11h05 — Setor de imagem avisado da precaução de contato vigente e do horário previsto. Paciente orientado sobre higiene das mãos e medidas de transporte conforme o protocolo da unidade. Precaução mantida no retorno, de acordo com orientação da equipe.",
  },
] as const;
