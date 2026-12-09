import type { Area3MicrobeId } from "./area3-atlas-index";

export const atlasReferenceLabels = {
  "anvisa-precaucoes": "Anvisa · Precauções e isolamento",
  "anvisa-multirresistencia": "Anvisa · Microrganismos multirresistentes",
  "cdc-isolamento": "CDC · Precauções por agente e condição",
  "cdc-dialise": "CDC · Segurança em diálise",
} as const;

export const atlasPrecautionLabels = {
  padrao: "Precaução padrão",
  contato: "Contato",
  enterico: "Contato entérico",
  goticulas: "Gotículas",
  aerossois: "Aerossóis",
  combinadas: "Precauções combinadas",
  "procedimentos-aerossol": "Procedimentos geradores de aerossóis",
} as const;

export type AtlasProfile = {
  definition: string;
  classification: string;
  traits: string;
  transmission: string;
  colonization: string;
  symptoms: string;
  laboratory: string;
  hospital: string;
  isolation: string;
  prevention: string;
  nursing: string;
  precautions: readonly (keyof typeof atlasPrecautionLabels)[];
  references: readonly (keyof typeof atlasReferenceLabels)[];
};

const resistantReferences = [
  "anvisa-multirresistencia",
  "anvisa-precaucoes",
] as const;
const isolationReferences = ["anvisa-precaucoes", "cdc-isolamento"] as const;

export const area3AtlasProfiles = {
  kpc: {
    definition:
      "A KPC é uma enzima que inativa certos antibióticos beta-lactâmicos, incluindo carbapenêmicos.",
    classification:
      "Mecanismo enzimático de resistência. Carbapenemase de classe A.",
    traits:
      "Descrita inicialmente em Klebsiella pneumoniae, pode ser detectada em outras bactérias. A espécie e o perfil de sensibilidade são informações complementares.",
    transmission:
      "Bactérias produtoras podem circular por contato, inclusive por mãos, superfícies e equipamentos contaminados.",
    colonization:
      "Pode haver portadores intestinais assintomáticos. A interpretação depende do sítio e da avaliação clínica.",
    symptoms:
      "A infecção pode manifestar-se como infecção urinária, pneumonia ou infecção da corrente sanguínea, conforme a bactéria e o foco.",
    laboratory:
      "Identificação bacteriana e antibiograma, com testes fenotípicos ou moleculares para caracterizar a carbapenemase quando indicados.",
    hospital:
      "A resistência pode limitar opções terapêuticas e exigir medidas de vigilância e controle de surtos.",
    isolation:
      "Aplicar precaução padrão e avaliação para contato com o SCIH/CCIH, inclusive quando se tratar de colonização.",
    prevention:
      "Higiene das mãos, limpeza de superfícies, equipamento dedicado ou desinfetado e uso criterioso de antimicrobianos pela equipe responsável.",
    nursing:
      "Registrar a precaução sinalizada, comunicar transferências ao setor de destino e acompanhar sinais clínicos e integridade dos dispositivos.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  ndm: {
    definition:
      "A NDM é uma metalo-beta-lactamase capaz de inativar carbapenêmicos e outros beta-lactâmicos.",
    classification:
      "Mecanismo enzimático de resistência. Carbapenemase de classe B.",
    traits:
      "Pode aparecer em diferentes espécies, inclusive enterobactérias. Mecanismos adicionais podem coexistir no mesmo isolado clínico.",
    transmission:
      "A disseminação assistencial das bactérias portadoras ocorre principalmente por contato direto ou indireto.",
    colonization:
      "A colonização intestinal pode ser assintomática. A triagem é orientada pela vigilância institucional.",
    symptoms:
      "As manifestações dependem do sítio infectado e podem incluir febre, sinais de infecção urinária, pneumonia ou sepse.",
    laboratory:
      "O laboratório identifica a bactéria, caracteriza a sensibilidade e, quando indicado, utiliza teste específico para distinguir mecanismos de resistência.",
    hospital:
      "O reconhecimento do mecanismo apoia a vigilância epidemiológica e a comunicação entre unidades.",
    isolation:
      "Precaução padrão e avaliação de contato conforme orientação do SCIH/CCIH para organismos multirresistentes.",
    prevention:
      "Higiene das mãos, controle do compartilhamento de equipamentos e assistência a dispositivos com técnica asséptica, conforme protocolo.",
    nursing:
      "Comunicar a identificação ao enfermeiro e ao fluxo institucional de controle de infecções. Registrar colonização ou infecção conforme a classificação da equipe.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  blee: {
    definition:
      "As beta-lactamases de espectro estendido, BLEE ou ESBL, são enzimas que reduzem a atividade de várias penicilinas e cefalosporinas.",
    classification:
      "Mecanismo enzimático de resistência associado sobretudo a enterobactérias.",
    traits:
      "Escherichia coli e Klebsiella pneumoniae estão entre os portadores frequentes. A detecção de BLEE e a detecção de carbapenemase descrevem mecanismos diferentes.",
    transmission:
      "Bactérias portadoras podem se disseminar por contato, inclusive via mãos ou equipamentos contaminados.",
    colonization:
      "A presença assintomática no intestino é possível. A avaliação deve considerar o sítio e o motivo do exame.",
    symptoms:
      "Quando há infecção, podem ocorrer quadros urinários, intra-abdominais ou de corrente sanguínea, a depender do foco.",
    laboratory:
      "Identificação da espécie e teste de sensibilidade com investigação do mecanismo segundo a rotina validada do laboratório.",
    hospital:
      "O perfil de resistência é relevante para vigilância, avaliação de episódios relacionados e decisão terapêutica pela equipe responsável.",
    isolation:
      "Precaução padrão para todos. Indicação de contato depende do agente, da epidemiologia e do protocolo local.",
    prevention:
      "Higiene das mãos, limpeza de áreas de alto toque, uso adequado de materiais compartilhados e redução de dispositivos sem indicação.",
    nursing:
      "Verificar o registro de precauções, orientar acompanhantes e informar sinais de deterioração clínica ou alterações em dispositivos.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  mrsa: {
    definition:
      "MRSA significa Staphylococcus aureus resistente à meticilina, também conhecido como SARM.",
    classification:
      "Fenótipo de resistência em uma espécie bacteriana. Alterações no alvo de beta-lactâmicos são frequentes nesse perfil.",
    traits:
      "É a combinação entre identificação de S. aureus e resistência, determinada por testes laboratoriais, que define o perfil.",
    transmission:
      "Contato com pele, feridas ou secreções, diretamente ou pelas mãos, superfícies e objetos.",
    colonization:
      "Pode habitar nariz e pele sem sintomas. Portadores podem disseminar a bactéria.",
    symptoms:
      "Pode causar infecções de pele, de ferida operatória e pneumonia, além de bacteremia e outras infecções invasivas.",
    laboratory:
      "Identificação da espécie e teste de resistência à meticilina por métodos fenotípicos ou moleculares validados.",
    hospital:
      "É relevante em infecções de sítio cirúrgico, acessos vasculares e unidades com pacientes vulneráveis.",
    isolation:
      "Precaução padrão e contato conforme diretriz do SCIH/CCIH, considerando colonização, infecção e epidemiologia local.",
    prevention:
      "Higiene das mãos, cobertura de feridas segundo o plano assistencial, bandejas ou materiais limpos e desinfecção de equipamentos compartilhados.",
    nursing:
      "Observar integridade da pele, aspecto de feridas e cateteres e condições do curativo. Comunicar alterações seguindo o fluxo de assistência.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  vre: {
    definition:
      "VRE identifica enterococos resistentes à vancomicina. A sigla ERV é usada em português.",
    classification:
      "Fenótipo de resistência encontrado em espécies como Enterococcus faecium e Enterococcus faecalis.",
    traits:
      "Alterações em alvos da vancomicina estão entre os mecanismos desse perfil. O laudo pode detalhar espécie, sensibilidade e mecanismo.",
    transmission:
      "Contato direto ou indireto com pessoas colonizadas ou infectadas e com superfícies ou equipamentos contaminados.",
    colonization:
      "Enterococos podem persistir no trato gastrointestinal sem sintomas. A positividade de uma triagem tem finalidade epidemiológica.",
    symptoms:
      "Infecção pode manifestar-se como bacteremia, infecção urinária, de ferida ou intra-abdominal, conforme o foco.",
    laboratory:
      "Identificação de Enterococcus e determinação de suscetibilidade à vancomicina. Testes moleculares podem complementar a caracterização.",
    hospital:
      "A relevância é maior em unidades de alta complexidade, onde há pacientes expostos a dispositivos e antimicrobianos.",
    isolation:
      "Precaução padrão e avaliação de contato conforme orientação institucional para portadores de VRE.",
    prevention:
      "Higiene das mãos, desinfecção criteriosa de equipamentos e superfícies e comunicação entre unidades assistenciais.",
    nursing:
      "Monitorar sinais de infecção, manter cuidados de acessos e confirmar as precauções na admissão e no transporte.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  "klebsiella-pneumoniae": {
    definition:
      "Klebsiella pneumoniae é uma espécie bacteriana que pode causar infecções comunitárias e relacionadas à assistência.",
    classification: "Bacilo Gram-negativo da ordem Enterobacterales.",
    traits:
      "Possui cápsula e perfis diversos de sensibilidade. Alguns isolados produzem BLEE ou carbapenemases, entre elas KPC.",
    transmission:
      "Contato com secreções, excreções e mãos ou materiais contaminados. Infecções também podem se originar da microbiota do próprio paciente.",
    colonization:
      "Pode colonizar o intestino e outros sítios, inclusive em pacientes hospitalizados, sem causar sintomas.",
    symptoms:
      "Pneumonia, infecção urinária, infecção intra-abdominal ou bacteremia estão entre os possíveis quadros.",
    laboratory:
      "Identificação em amostra clínica conforme o foco e antibiograma. Testes de resistência específicos podem complementar o resultado.",
    hospital:
      "Importante em pacientes críticos, sobretudo na presença de ventilação invasiva ou cateteres e em surtos por perfis resistentes.",
    isolation:
      "Precaução padrão. Avaliar contato segundo resistência, risco de transmissão, epidemiologia e protocolo institucional.",
    prevention:
      "Higiene das mãos e boas práticas com cateteres, ventilação e equipamentos compartilhados.",
    nursing:
      "Registrar sinais respiratórios, urinários ou sistêmicos conforme o quadro, observando os dispositivos associados e comunicando alterações.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  "acinetobacter-baumannii": {
    definition:
      "Acinetobacter baumannii é uma bactéria oportunista associada a infecções relacionadas à assistência.",
    classification: "Cocobacilo Gram-negativo não fermentador.",
    traits:
      "Pode persistir em superfícies assistenciais. A resistência a carbapenêmicos é um perfil possível, chamado CRAB em inglês.",
    transmission:
      "Contato por mãos, equipamentos e superfícies contaminadas. Dispositivos invasivos aumentam a oportunidade de infecção.",
    colonization:
      "Pode colonizar pele, vias respiratórias e feridas. A interpretação de um resultado respiratório depende do quadro clínico.",
    symptoms:
      "Pode causar pneumonia associada à ventilação, infecção de ferida ou bacteremia.",
    laboratory:
      "Identificação bacteriana em amostra clínica e antibiograma. A diferenciação dentro do complexo Acinetobacter pode exigir métodos complementares.",
    hospital:
      "A persistência ambiental e a resistência de certos isolados dificultam o controle de surtos em CTI.",
    isolation:
      "Precaução padrão e avaliação de contato, sobretudo na suspeita ou identificação de multirresistência.",
    prevention:
      "Desinfetar pontos de alto toque e equipamentos conforme rotina, higienizar as mãos e observar a adesão a medidas de prevenção associadas a dispositivos.",
    nursing:
      "Comunicar suspeita de agrupamento de casos e trocar informações de precaução no traslado. Registrar o estado de curativos e dispositivos.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  "pseudomonas-aeruginosa": {
    definition:
      "Pseudomonas aeruginosa é uma bactéria oportunista relevante em pacientes críticos e imunocomprometidos.",
    classification: "Bacilo Gram-negativo não fermentador.",
    traits:
      "Persiste em ambientes úmidos e pode formar biofilme. Alguns isolados apresentam resistência a múltiplas classes de antimicrobianos.",
    transmission:
      "Contato com material contaminado em ambiente assistencial e infecção a partir de sítios previamente colonizados.",
    colonization:
      "Feridas e vias respiratórias podem estar colonizadas, em especial em presença de doença crônica ou dispositivos.",
    symptoms:
      "Pneumonia, infecção de ferida, infecção urinária e bacteremia são possíveis, a depender da porta de entrada.",
    laboratory:
      "Identificação em amostra adequada ao foco e teste de sensibilidade. Perfis incomuns podem exigir testes complementares orientados pelo laboratório.",
    hospital:
      "É relevante em CTI, unidades de queimados e investigações clínicas ou ambientais orientadas pelo controle de infecção.",
    isolation:
      "Precaução padrão. Avaliar contato em perfis multirresistentes, surtos ou situações definidas pelo SCIH/CCIH.",
    prevention:
      "Separar materiais limpos de áreas de descarte e seguir a rotina institucional de limpeza e cuidado com dispositivos.",
    nursing:
      "Observar evolução de secreções, feridas e sinais sistêmicos. Comunicar intercorrências em equipamentos conforme rotina e preservar as precauções na transferência.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  "escherichia-coli": {
    definition:
      "Escherichia coli é uma bactéria comum na microbiota intestinal e inclui linhagens capazes de causar doenças.",
    classification: "Bacilo Gram-negativo da ordem Enterobacterales.",
    traits:
      "As linhagens variam em capacidade de causar doença e resistência. Certos isolados podem produzir BLEE ou carbapenemase.",
    transmission:
      "Infecções urinárias podem surgir da microbiota do próprio paciente. Linhagens entéricas podem se transmitir por via fecal-oral, e isolados resistentes podem circular por contato.",
    colonization:
      "A presença intestinal assintomática é frequente. Um resultado de triagem de resistência tem finalidade diferente do exame de um foco infeccioso.",
    symptoms:
      "Pode causar disúria, febre, bacteremia ou diarreia, conforme a linhagem e a localização da infecção.",
    laboratory:
      "Identificação em amostra específica do quadro, com antibiograma quando indicado. Painéis de fezes podem diferenciar alguns perfis entéricos.",
    hospital:
      "Relevante em infecções urinárias associadas a cateter, infecções abdominais e vigilância de multirresistência.",
    isolation:
      "Precaução padrão. Avaliar contato para diarreia com risco de transmissão ou perfis resistentes conforme protocolo.",
    prevention:
      "Higiene das mãos, cuidado com excretas e revisão da necessidade de sonda vesical junto à equipe responsável.",
    nursing:
      "Observar diurese, características de eliminações, hidratação e sinais infecciosos. Comunicar a necessidade de reavaliar a permanência de dispositivos.",
    precautions: ["padrao", "contato"],
    references: ["anvisa-multirresistencia", ...isolationReferences],
  },
  "enterococcus-faecium": {
    definition:
      "Enterococcus faecium é uma espécie que pode integrar a microbiota intestinal e causar infecções oportunistas.",
    classification: "Coco Gram-positivo do gênero Enterococcus.",
    traits:
      "Isolados hospitalares podem ter resistência importante a antimicrobianos, inclusive vancomicina.",
    transmission:
      "Pode participar de infecções de origem endógena e se disseminar por contato com mãos, equipamentos ou superfícies contaminadas.",
    colonization:
      "A presença assintomática no intestino é possível, inclusive para isolados com perfil VRE.",
    symptoms:
      "Pode causar bacteremia, infecção urinária ou intra-abdominal conforme o sítio e o contexto assistencial.",
    laboratory:
      "Identificação até espécie e teste de sensibilidade. Laudo de vancomicina auxilia na classificação do perfil VRE.",
    hospital:
      "Ganha relevância em pacientes expostos a antimicrobianos e dispositivos, especialmente se houver resistência à vancomicina.",
    isolation:
      "Precaução padrão. Contato conforme avaliação do perfil de resistência e rotina do SCIH/CCIH.",
    prevention:
      "Higiene das mãos, limpeza ambiental e prevenção de infecções associadas a dispositivos.",
    nursing:
      "Conferir a precaução no prontuário e na transferência. Observar os sinais em acessos e registrar mudanças clínicas.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  "enterococcus-faecalis": {
    definition:
      "Enterococcus faecalis é uma espécie que pode integrar a microbiota intestinal e causar infecções invasivas.",
    classification: "Coco Gram-positivo do gênero Enterococcus.",
    traits:
      "É uma causa possível de endocardite e infecção urinária. O perfil de sensibilidade deve ser avaliado por isolado.",
    transmission:
      "A infecção pode surgir da própria microbiota. Também ocorre transmissão por contato em serviços de saúde.",
    colonization:
      "Pode colonizar o intestino sem sintomas. Cada achado deve ser interpretado de acordo com o sítio da amostra e a avaliação do paciente.",
    symptoms:
      "Febre persistente na bacteremia ou endocardite e manifestações urinárias em infecção do trato urinário são exemplos.",
    laboratory:
      "Identificação até espécie, teste de sensibilidade e correlação entre o resultado da amostra e o foco clínico.",
    hospital:
      "É relevante em infecções associadas a dispositivos urinários, abdominais ou vasculares.",
    isolation:
      "Precaução padrão. Avaliar necessidade de contato para VRE ou outras situações previstas pelo SCIH/CCIH.",
    prevention:
      "Higiene das mãos, técnica asséptica para manipular acessos e revisão periódica de dispositivos com a equipe.",
    nursing:
      "Registrar febre ou mudanças de sinais vitais e observar o foco suspeito. Confirmar as precauções indicadas para o perfil relatado.",
    precautions: ["padrao", "contato"],
    references: resistantReferences,
  },
  "candida-auris": {
    definition:
      "Candida auris, também chamada Candidozyma auris, é uma levedura que pode colonizar a pele e causar infecção invasiva.",
    classification: "Fungo leveduriforme.",
    traits:
      "Pode persistir em superfícies e apresentar resistência a antifúngicos. Alguns métodos de rotina podem confundi-la com outras leveduras.",
    transmission:
      "Contato direto e indireto, inclusive por equipamentos e superfícies compartilhados.",
    colonization:
      "O portador assintomático pode contribuir para a transmissão. A vigilância de contatos depende de orientação institucional.",
    symptoms:
      "Na infecção invasiva, pode haver febre e instabilidade relacionadas à fungemia ou a outro foco. O quadro requer correlação clínica.",
    laboratory:
      "Identificação por métodos validados com base atualizada, como espectrometria de massas ou testes moleculares, além de avaliação de suscetibilidade quando indicada.",
    hospital:
      "Sinalização precoce e comunicação entre serviços são importantes pela persistência, possibilidade de surtos e necessidade de desinfecção específica.",
    isolation:
      "Precaução padrão e contato para colonização ou infecção conforme as orientações do SCIH/CCIH.",
    prevention:
      "Desinfetar superfícies e equipamentos com produto de eficácia reconhecida para C. auris conforme a rotina local. Reforçar higiene das mãos.",
    nursing:
      "Confirmar a precaução na admissão e na transferência. Informar novas suspeitas e coordenar com a equipe responsável a limpeza de materiais compartilhados.",
    precautions: ["padrao", "contato"],
    references: [
      "anvisa-precaucoes",
      "anvisa-multirresistencia",
      "cdc-isolamento",
    ],
  },
  "clostridioides-difficile": {
    definition:
      "Clostridioides difficile pode causar diarreia e colite associadas a toxinas, muitas vezes após exposição a antimicrobianos.",
    classification: "Bacilo Gram-positivo anaeróbio formador de esporos.",
    traits:
      "Esporos persistem no ambiente e requerem medidas direcionadas de limpeza e desinfecção.",
    transmission:
      "Via fecal-oral, por contato com mãos, equipamentos ou superfícies contaminadas.",
    colonization:
      "Há portadores assintomáticos. Um teste positivo isolado não estabelece doença.",
    symptoms:
      "Diarreia, dor abdominal e febre. Formas graves podem cursar com colite intensa, íleo ou instabilidade sistêmica.",
    laboratory:
      "Em pacientes com indicação clínica, algoritmos de detecção de antígeno, toxinas ou marcadores moleculares em fezes orientam a interpretação.",
    hospital:
      "Causa importante de diarreia associada à assistência. Medidas rápidas de contenção ajudam a limitar a transmissão.",
    isolation:
      "Medidas padrão e de contato entérico conforme protocolo, incluindo orientação específica para higiene das mãos e desinfecção esporicida.",
    prevention:
      "Utilizar água e sabonete nos momentos previstos no protocolo para contato com esporos. Cumprir a rotina de desinfecção esporicida e manejo de excretas.",
    nursing:
      "Registrar número e características das evacuações, balanço hídrico, queixas abdominais e mudanças hemodinâmicas. Comunicar sinais de gravidade.",
    precautions: ["enterico"],
    references: isolationReferences,
  },
  "mycobacterium-tuberculosis": {
    definition:
      "Mycobacterium tuberculosis faz parte do complexo bacteriano causador da tuberculose.",
    classification:
      "Bacilo álcool-ácido resistente. Tuberculose é o nome da doença.",
    traits:
      "As apresentações incluem tuberculose pulmonar, laríngea e extrapulmonar. A transmissibilidade depende da forma clínica e do contexto.",
    transmission:
      "Partículas infecciosas suspensas no ar, sobretudo em tuberculose pulmonar ou laríngea transmissível.",
    colonization:
      "O termo clínico para a condição assintomática é infecção latente. A forma latente não é transmissível.",
    symptoms:
      "Tosse persistente, hemoptise, febre, sudorese noturna e perda de peso podem ocorrer. Formas extrapulmonares têm manifestações próprias.",
    laboratory:
      "Testes moleculares rápidos, baciloscopia e cultura são categorias empregadas na investigação conforme o quadro. Testes de infecção latente não definem doença ativa por si sós.",
    hospital:
      "O reconhecimento da suspeita antes da confirmação laboratorial permite organizar a proteção respiratória e reduzir exposições.",
    isolation:
      "Precaução por aerossóis para suspeita ou confirmação de forma pulmonar ou laríngea transmissível. A equipe responsável define manutenção e suspensão conforme protocolo.",
    prevention:
      "Sinalizar e organizar o ambiente de isolamento indicado. Utilizar respirador aprovado e realizar transporte apenas quando necessário, com medidas definidas pela equipe.",
    nursing:
      "Reportar suspeita e comunicar o setor de destino antes do transporte. Observar sintomas respiratórios e orientar paciente e acompanhantes sobre as medidas vigentes.",
    precautions: ["aerossois"],
    references: isolationReferences,
  },
  norovirus: {
    definition:
      "Norovírus é uma causa frequente de gastroenterite aguda e de surtos em instituições.",
    classification: "Vírus de RNA da família Caliciviridae.",
    traits:
      "Pode permanecer em superfícies e a transmissão pode ocorrer durante episódios de vômitos e diarreia.",
    transmission:
      "Via fecal-oral por contato com mãos, superfícies ou alimentos contaminados. A assistência em episódios de vômito exige proteção conforme risco de respingos.",
    colonization:
      "Pode ocorrer infecção sem sintomas e eliminação viral após melhora clínica. Isso deve ser considerado nas investigações de surto.",
    symptoms:
      "Início agudo de náusea, vômitos, diarreia e dor abdominal. Desidratação é uma complicação possível.",
    laboratory:
      "Testes moleculares em fezes podem apoiar a investigação, sobretudo em surtos, conforme orientação clínico-epidemiológica.",
    hospital:
      "Surtos podem envolver pacientes e profissionais, com impacto na continuidade do cuidado.",
    isolation:
      "Medidas padrão e de contato com atenção ao manejo de excretas. Critérios de manutenção e suspensão seguem o protocolo local e a avaliação de surtos.",
    prevention:
      "Higiene das mãos conforme orientação para gastroenterite, limpeza com produto indicado para norovírus e manejo seguro de excretas.",
    nursing:
      "Registrar perdas e sinais de desidratação, comunicar novos sintomas gastrointestinais na unidade e reforçar medidas com visitantes.",
    precautions: ["padrao", "contato"],
    references: isolationReferences,
  },
  rotavirus: {
    definition:
      "Rotavírus causa gastroenterite, com maior risco de formas graves em crianças pequenas.",
    classification: "Vírus de RNA do gênero Rotavirus.",
    traits:
      "Pode persistir no ambiente. A vacinação reduz o risco de doença grave na população elegível.",
    transmission:
      "Via fecal-oral, inclusive por mãos e superfícies contaminadas.",
    colonization:
      "A infecção pode ser assintomática, com possível eliminação do vírus nas fezes.",
    symptoms: "Diarreia aquosa, vômitos e febre, com risco de desidratação.",
    laboratory:
      "Testes de antígeno ou moleculares em fezes podem complementar a investigação quando indicados.",
    hospital:
      "Relevante em unidades pediátricas e áreas onde há troca frequente de fraldas ou assistência a pacientes incontinentes.",
    isolation:
      "Precaução padrão e contato em situações definidas pelo protocolo, com atenção a fraldas e excretas.",
    prevention:
      "Higiene das mãos, vacinação conforme calendário e desinfecção de superfícies e equipamentos após o uso.",
    nursing:
      "Acompanhar perdas e sinais de hidratação, manejar fraldas e excretas conforme rotina e orientar familiares sobre higiene.",
    precautions: ["padrao", "contato"],
    references: isolationReferences,
  },
  influenza: {
    definition:
      "Vírus influenza causa gripe sazonal e pode desencadear complicações respiratórias.",
    classification:
      "Vírus de RNA. Os tipos A e B são os principais agentes da influenza sazonal em humanos.",
    traits:
      "Variações ao longo do tempo influenciam a vigilância e a composição das vacinas sazonais.",
    transmission:
      "Principalmente por partículas respiratórias, sobretudo em contato próximo. Secreções nas mãos também podem participar da transmissão.",
    colonization:
      "Pode haver infecção sem sintomas ou antes do início dos sintomas. Trata-se de infecção viral, e o quadro clínico orienta a interpretação.",
    symptoms:
      "Febre, mialgia, tosse e sintomas respiratórios agudos. Pode evoluir com pneumonia ou descompensar doenças crônicas.",
    laboratory:
      "Testes moleculares respiratórios são utilizados na confirmação quando indicada. Testes de antígeno dependem do contexto e do desempenho do método.",
    hospital:
      "A transmissão é relevante para pacientes vulneráveis e equipes. Vacinação e etiqueta respiratória integram a prevenção.",
    isolation:
      "Precaução padrão e gotículas na influenza sazonal, com proteção adicional para procedimentos geradores de aerossóis conforme orientação vigente.",
    prevention:
      "Vacinação conforme calendário, higiene das mãos, etiqueta respiratória e triagem de sintomas.",
    nursing:
      "Monitorar desconforto respiratório e comunicar piora. Orientar medidas durante o transporte e confirmar a proteção exigida antes de procedimentos.",
    precautions: ["goticulas", "procedimentos-aerossol"],
    references: isolationReferences,
  },
  "sars-cov-2": {
    definition: "SARS-CoV-2 é o coronavírus que causa a COVID-19.",
    classification: "Vírus de RNA, do grupo dos betacoronavírus.",
    traits:
      "A apresentação e gravidade variam com a resposta individual, comorbidades, vacinação e contexto epidemiológico.",
    transmission:
      "Por partículas respiratórias, com risco aumentado em contato próximo ou ambientes fechados e pouco ventilados.",
    colonization:
      "Pode haver infecção assintomática e eliminação viral sem sintomas. Um teste molecular pode permanecer positivo após a fase transmissível.",
    symptoms:
      "Tosse, febre, odinofagia e dispneia são possíveis. Formas graves podem evoluir com hipoxemia e acometimento sistêmico.",
    laboratory:
      "Testes moleculares e de antígeno, interpretados de acordo com sintomas, tempo de evolução e critérios vigentes.",
    hospital:
      "A identificação precoce facilita proteção respiratória, coorte quando indicada e continuidade segura da assistência.",
    isolation:
      "Seguir o conjunto de precauções respiratórias e de contato indicado pela diretriz vigente e pelo SCIH/CCIH. Para procedimentos geradores de aerossóis, confirmar uso do respirador e as demais medidas previstas.",
    prevention:
      "Vacinação, ventilação e proteção respiratória conforme exposição e protocolo. Higienizar as mãos e orientar a etiqueta respiratória.",
    nursing:
      "Acompanhar saturação e esforço respiratório conforme plano, sinalizar a precaução no transporte e comunicar deterioração clínica.",
    precautions: ["combinadas", "procedimentos-aerossol"],
    references: isolationReferences,
  },
  vsr: {
    definition:
      "O vírus sincicial respiratório, VSR, causa infecções respiratórias em todas as faixas etárias.",
    classification: "Vírus de RNA da família Pneumoviridae.",
    traits:
      "Formas graves são mais frequentes em lactentes, idosos e pessoas com condições de risco.",
    transmission:
      "Contato com secreções respiratórias, mãos ou superfícies contaminadas e exposição respiratória em contato próximo.",
    colonization:
      "Infecção pode ser assintomática. A eliminação viral pode se prolongar em pacientes imunocomprometidos.",
    symptoms:
      "Coriza, tosse, sibilos e dificuldade respiratória. Em lactentes, pode manifestar-se como bronquiolite.",
    laboratory:
      "Testes moleculares respiratórios ou antígeno, conforme a população e o contexto clínico.",
    hospital:
      "Relevante em pediatria, neonatologia, geriatria e unidades com pacientes imunocomprometidos.",
    isolation:
      "Precauções padrão e contato nas situações indicadas. Avaliar máscara e medidas adicionais conforme exposição e protocolo local.",
    prevention:
      "Higiene das mãos, limpeza de equipamentos, etiqueta respiratória e imunização onde indicada pelo calendário vigente.",
    nursing:
      "Observar trabalho respiratório, alimentação e hidratação. Orientar familiares e avisar a equipe diante de apneia ou deterioração respiratória.",
    precautions: ["padrao", "contato"],
    references: isolationReferences,
  },
  adenovirus: {
    definition:
      "Adenovírus é um grupo de vírus que pode causar infecções respiratórias, oculares e gastrointestinais.",
    classification: "Vírus de DNA da família Adenoviridae.",
    traits:
      "Diferentes tipos estão associados a manifestações distintas. O vírus pode persistir em superfícies e equipamentos.",
    transmission:
      "Pode ocorrer por secreções respiratórias, contato com secreção ocular ou via fecal-oral, conforme o quadro.",
    colonization:
      "Pode existir infecção sem sintomas ou eliminação após melhora clínica, especialmente em pessoas imunocomprometidas.",
    symptoms:
      "Febre, faringite, conjuntivite, pneumonia ou diarreia, conforme o sítio da infecção.",
    laboratory:
      "Testes moleculares em amostra adequada ao quadro. O resultado deve ser interpretado junto aos sintomas e à epidemiologia.",
    hospital:
      "Pode causar surtos, inclusive de conjuntivite. Equipamentos de uso compartilhado exigem cuidado especial.",
    isolation:
      "Precauções variam conforme a apresentação. Quadros respiratórios podem requerer gotículas e contato, e quadros entéricos ou oculares requerem avaliação específica.",
    prevention:
      "Higiene das mãos e desinfecção de superfícies e equipamentos de acordo com a finalidade e o produto aprovado.",
    nursing:
      "Evitar compartilhar equipamentos sem desinfecção, registrar a apresentação clínica e comunicar suspeita de transmissão associada à assistência.",
    precautions: ["contato", "goticulas", "combinadas"],
    references: isolationReferences,
  },
  "varicela-zoster": {
    definition:
      "O vírus varicela-zóster causa varicela na infecção inicial e herpes-zóster na reativação.",
    classification: "Vírus de DNA da família Herpesviridae.",
    traits:
      "Permanece latente após a infecção inicial. Condições de imunossupressão podem aumentar a gravidade ou o risco de disseminação.",
    transmission:
      "Exposição a partículas infecciosas no ar e contato com lesões, com risco condicionado à forma clínica e à suscetibilidade.",
    colonization:
      "A persistência do vírus após a varicela é descrita como latência, que é distinta da doença ativa.",
    symptoms:
      "Varicela cursa com febre e lesões em diferentes estágios. Zóster localizado costuma produzir vesículas dolorosas em área delimitada da pele.",
    laboratory:
      "Teste molecular em material de lesão é uma opção para confirmação quando indicada. Avaliação clínica orienta a suspeita.",
    hospital:
      "Exposição de pessoas suscetíveis, sobretudo gestantes e pacientes imunocomprometidos, requer pronta avaliação.",
    isolation:
      "Aerossóis e contato para varicela, zóster disseminado e outras situações definidas pelo SCIH/CCIH. Zóster localizado tem avaliação própria conforme imunidade e cobertura das lesões.",
    prevention:
      "Verificar imunidade e vacinação pelos fluxos do serviço. Reduzir exposições e proteger lesões conforme avaliação.",
    nursing:
      "Comunicar a suspeita, observar distribuição e aspecto de lesões e reforçar as precauções antes de transporte ou contato com pessoas suscetíveis.",
    precautions: ["combinadas", "aerossois", "contato"],
    references: isolationReferences,
  },
  sarampo: {
    definition:
      "Sarampo é uma doença febril exantemática causada pelo vírus do sarampo.",
    classification:
      "Doença viral aguda. O agente é um vírus de RNA do gênero Morbillivirus.",
    traits:
      "A doença é altamente contagiosa. A vacinação é uma medida central de prevenção.",
    transmission:
      "Por partículas respiratórias suspensas no ar. A avaliação de exposição depende de tempo, local e suscetibilidade.",
    colonization:
      "Há um período de incubação antes dos sintomas e a transmissão pode ocorrer antes do exantema.",
    symptoms:
      "Febre, tosse, coriza e conjuntivite, seguidas de exantema. Pneumonia e outras complicações podem ocorrer.",
    laboratory:
      "Testes moleculares e sorologia são usados de acordo com os critérios da vigilância, incluindo o momento da coleta.",
    hospital:
      "A suspeita exige ação imediata para proteger pacientes e trabalhadores suscetíveis e acionar o fluxo de vigilância.",
    isolation:
      "Precaução por aerossóis a partir da suspeita. Seguir os critérios da vigilância e do SCIH/CCIH para investigação de contatos e suspensão.",
    prevention:
      "Vacinação conforme calendário, proteção respiratória e isolamento indicado pela equipe, com comunicação prévia em caso de traslado.",
    nursing:
      "Informar rapidamente a suspeita pelo fluxo institucional. Registrar sintomas e garantir que as medidas de proteção estejam disponíveis antes do contato assistencial.",
    precautions: ["aerossois"],
    references: isolationReferences,
  },
  "neisseria-meningitidis": {
    definition:
      "Neisseria meningitidis, ou meningococo, pode causar meningite e doença invasiva da corrente sanguínea.",
    classification: "Diplococo Gram-negativo, com diferentes sorogrupos.",
    traits:
      "O mesmo agente pode estar presente em portadores saudáveis ou causar doença invasiva com evolução rápida.",
    transmission:
      "Gotículas e contato próximo com secreções respiratórias. A avaliação da exposição depende das circunstâncias.",
    colonization: "Pode colonizar a nasofaringe sem sintomas.",
    symptoms:
      "Febre, cefaleia, rigidez de nuca e alteração do nível de consciência na meningite. Petéquias, púrpura e choque podem indicar doença invasiva.",
    laboratory:
      "Identificação bacteriana ou testes moleculares em amostras clínicas como sangue e líquor quando indicados.",
    hospital:
      "A suspeita clínica requer resposta rápida e avaliação de pessoas expostas para medidas pós-exposição.",
    isolation:
      "Precaução padrão e gotículas desde a suspeita, com duração conforme tratamento, vigilância e protocolo institucional.",
    prevention:
      "Vacinação conforme indicação e avaliação de contatos pela vigilância ou saúde ocupacional quando houver exposição de risco.",
    nursing:
      "Comunicar imediatamente alterações neurológicas ou hemodinâmicas e exposição a secreções. Registrar precauções e informar a equipe de destino no transporte.",
    precautions: ["goticulas"],
    references: isolationReferences,
  },
  "bordetella-pertussis": {
    definition:
      "Bordetella pertussis é a bactéria responsável pela coqueluche.",
    classification:
      "Cocobacilo Gram-negativo, com tropismo pelo trato respiratório.",
    traits:
      "A coqueluche costuma começar com sintomas inespecíficos e evoluir com paroxismos de tosse. Lactentes podem ter apresentações distintas.",
    transmission:
      "Gotículas respiratórias em contato próximo, especialmente nas fases transmissíveis da doença.",
    colonization:
      "Infecções leves ou pouco sintomáticas podem passar despercebidas, inclusive em adolescentes e adultos.",
    symptoms:
      "Acessos de tosse, vômitos após a tosse e guincho inspiratório podem ocorrer. Lactentes podem apresentar apneia e cianose.",
    laboratory:
      "Testes moleculares ou identificação bacteriana em amostra respiratória, conforme tempo de evolução e orientação da vigilância.",
    hospital:
      "A exposição é particularmente importante em maternidades, neonatologia e pediatria, dada a vulnerabilidade dos lactentes.",
    isolation:
      "Precaução padrão e gotículas. A manutenção e a suspensão são definidas pelo SCIH/CCIH considerando o tratamento e o protocolo vigente.",
    prevention:
      "Vacinação conforme calendário e avaliação de contatos pela vigilância. Higiene das mãos e etiqueta respiratória.",
    nursing:
      "Monitorar episódios de tosse, apneia e dessaturação conforme o quadro. Orientar acompanhantes e comunicar contatos de risco conforme o fluxo local.",
    precautions: ["goticulas"],
    references: isolationReferences,
  },
  "hepatite-b": {
    definition:
      "Hepatite B é a infecção pelo vírus HBV, com formas agudas e crônicas.",
    classification:
      "Doença viral. O HBV é um vírus de DNA da família Hepadnaviridae.",
    traits:
      "A infecção crônica pode causar cirrose e carcinoma hepatocelular. Existe vacina para prevenção da hepatite B.",
    transmission:
      "Exposição a sangue ou a determinados fluidos, incluindo via sexual, transmissão perinatal e acidentes com material biológico.",
    colonization:
      "Pode haver infecção assintomática, inclusive crônica. Os marcadores são interpretados em conjunto para distinguir imunidade e infecção.",
    symptoms:
      "Pode haver cansaço, náusea, dor abdominal e icterícia. A infecção crônica pode ser silenciosa por anos.",
    laboratory:
      "Painel sorológico com marcadores como HBsAg, anti-HBs e anti-HBc e, conforme indicação, teste molecular para HBV.",
    hospital:
      "Hemodiálise requer vigilância específica do HBV, com medidas adicionais para pacientes HBsAg positivos segundo a regulação aplicável.",
    isolation:
      "Precaução padrão na assistência geral. Confirmar medidas próprias da unidade de hemodiálise com o controle de infecções.",
    prevention:
      "Vacinação, manejo seguro de perfurocortantes e cumprimento do protocolo de exposição ocupacional. Na diálise, aplicar as medidas específicas da unidade.",
    nursing:
      "Conferir precauções do setor, comunicar exposições a sangue e seguir o fluxo de saúde ocupacional. Manter sigilo e registrar apenas dados assistenciais necessários.",
    precautions: ["padrao"],
    references: ["anvisa-precaucoes", "cdc-isolamento", "cdc-dialise"],
  },
  "hepatite-c": {
    definition:
      "Hepatite C é a infecção pelo vírus HCV e pode se tornar crônica.",
    classification:
      "Doença viral. O HCV é um vírus de RNA da família Flaviviridae.",
    traits:
      "A infecção crônica pode levar à fibrose e à cirrose. A avaliação de exposição ocupacional inclui acompanhamento laboratorial pelo serviço responsável.",
    transmission:
      "Principalmente por exposição a sangue, inclusive em acidentes com perfurocortantes ou falhas no processamento de materiais.",
    colonization:
      "Pode haver infecção ativa sem sintomas. A presença de anticorpos representa exposição e pode persistir após a resolução.",
    symptoms:
      "Frequentemente assintomática. Sintomas possíveis incluem fadiga, náusea e icterícia, ou manifestações de doença hepática avançada.",
    laboratory:
      "Teste de anticorpos para triagem e teste molecular para investigar infecção ativa, conforme algoritmo do serviço.",
    hospital:
      "Serviços de hemodiálise exigem vigilância e adesão rigorosa às medidas que interrompem a transmissão por sangue.",
    isolation:
      "Precaução padrão na assistência geral. Na hemodiálise, seguir a vigilância e os requisitos específicos do serviço.",
    prevention:
      "Higiene das mãos, separação entre materiais limpos e usados, práticas seguras de injeção, descarte seguro e desinfecção de superfícies.",
    nursing:
      "Notificar acidente ocupacional prontamente. Verificar a adesão às medidas de prevenção na estação de diálise e preservar o sigilo do paciente.",
    precautions: ["padrao"],
    references: ["anvisa-precaucoes", "cdc-isolamento", "cdc-dialise"],
  },
  hiv: {
    definition:
      "HIV é o vírus da imunodeficiência humana. A aids corresponde a uma fase clínica avançada da infecção, definida por critérios específicos.",
    classification:
      "Retrovírus do gênero Lentivirus. Os tipos principais são HIV-1 e HIV-2.",
    traits:
      "A infecção compromete progressivamente o sistema imune quando não tratada. A assistência deve garantir acesso, sigilo e respeito.",
    transmission:
      "Exposição sexual, a sangue ou a certos fluidos, além da transmissão vertical. As precauções da unidade variam com o risco real da atividade.",
    colonization:
      "A infecção pode permanecer assintomática por períodos prolongados.",
    symptoms:
      "Pode haver síndrome febril aguda. A imunossupressão avançada pode favorecer infecções oportunistas e outras condições.",
    laboratory:
      "Testes de antígeno e anticorpos e testes moleculares conforme os algoritmos diagnósticos oficiais.",
    hospital:
      "Ações centrais incluem prevenção de exposição ocupacional e identificação de infecções concomitantes que demandem precauções próprias.",
    isolation:
      "Precaução padrão para a infecção pelo HIV. Medidas adicionais podem ser necessárias por uma infecção concomitante, como tuberculose ativa.",
    prevention:
      "Manejar perfurocortantes e fluidos com proteção apropriada e acionar imediatamente o fluxo de avaliação de exposição ocupacional.",
    nursing:
      "Garantir confidencialidade, observar sinais clínicos e encaminhar acidentes com material biológico ao serviço responsável com urgência.",
    precautions: ["padrao"],
    references: isolationReferences,
  },
  "sarcoptes-scabiei": {
    definition:
      "Sarcoptes scabiei var. hominis é o ácaro que causa escabiose, também chamada sarna.",
    classification:
      "Ácaro ectoparasita. Escabiose é a infestação causada pelo parasita.",
    traits:
      "A forma crostosa pode ter alta carga de ácaros e maior risco de transmissão assistencial.",
    transmission:
      "Contato direto com a pele, geralmente prolongado. Na escabiose crostosa, roupas, roupas de cama e outros materiais podem ter maior participação.",
    colonization:
      "Pode haver infestação durante o período de incubação, antes do aparecimento dos sintomas.",
    symptoms:
      "Prurido, frequentemente pior à noite, pápulas e sulcos em locais característicos. Crostas extensas podem ocorrer na forma crostosa.",
    laboratory:
      "A avaliação clínica pode ser complementada por dermatoscopia ou identificação de ácaros, ovos ou outros elementos em amostra cutânea por equipe habilitada.",
    hospital:
      "Casos suspeitos em unidades com contato físico frequente merecem avaliação rápida, sobretudo quando há suspeita da forma crostosa.",
    isolation:
      "Precaução padrão e contato conforme protocolo. A duração pode variar com a forma clínica, tratamento e avaliação do SCIH/CCIH.",
    prevention:
      "Seguir as medidas para manipulação de roupas, roupas de cama e equipamentos. Orientar pessoas expostas de acordo com a equipe responsável.",
    nursing:
      "Documentar sinais cutâneos, surtos de prurido na unidade e possíveis exposições. Orientar pacientes e acompanhantes sobre as medidas de contato.",
    precautions: ["contato"],
    references: isolationReferences,
  },
} satisfies Record<Area3MicrobeId, AtlasProfile>;
