export type PrecautionId =
  | "padrao"
  | "contato"
  | "goticulas"
  | "aerossois"
  | "enterico"
  | "ambiente-protetor"
  | "combinadas"
  | "procedimentos-aerossol";

type PrecautionReference = "anvisa-precaucoes" | "cdc-isolamento";

export interface Precaution {
  id: PrecautionId;
  title: string;
  cue: string;
  color: string;
  concept: string;
  goal: string;
  transmission: string;
  indication: string;
  agents: string;
  ppe: string[];
  before: string;
  during: string;
  after: string;
  hands: string;
  transport: string;
  cleaning: string;
  visitors: string;
  duration: string;
  errors: string;
  poster: [string, string, string];
  refs: PrecautionReference[];
}

const coreReferences: PrecautionReference[] = [
  "anvisa-precaucoes",
  "cdc-isolamento",
];

export const precautionReferenceNames: Record<PrecautionReference, string> = {
  "anvisa-precaucoes": "Anvisa · Protocolo de Precauções e Isolamento",
  "cdc-isolamento": "CDC · Tipos e duração das precauções",
};

export const area3Precautions: Precaution[] = [
  {
    id: "padrao",
    title: "Precaução padrão",
    cue: "Em todos os atendimentos",
    color: "rose",
    concept: "Conjunto de medidas básicas aplicado ao cuidado de todas as pessoas, em qualquer área assistencial.",
    goal: "Reduzir a exposição ocupacional e a transmissão cruzada em todas as interações de cuidado.",
    transmission: "O risco de exposição depende da tarefa e inclui contato com sangue, secreções, excreções, mucosas, pele não íntegra e materiais contaminados.",
    indication: "Todos os atendimentos. Avalie o contato esperado, a presença de respingos, a higiene respiratória e a segurança com perfurocortantes.",
    agents: "A abordagem vale mesmo sem diagnóstico conhecido. Exemplos de agentes relevantes em exposição a sangue são os vírus das hepatites B e C e o HIV.",
    ppe: [
      "Luvas para contato previsto com sangue, fluidos, mucosas, pele não íntegra ou material contaminado.",
      "Avental quando houver risco de contaminar pele ou roupa.",
      "Máscara cirúrgica e proteção ocular ou facial quando houver risco de respingos nas mucosas.",
    ],
    before: "Planeje a tarefa, higienize as mãos, reúna o material limpo e selecione o EPI pelo risco de exposição.",
    during: "Aplique técnica asséptica quando indicada, use equipamento seguro e descarte perfurocortantes no coletor próprio após o uso.",
    after: "Retire o EPI usado de forma segura, higienize as mãos e encaminhe o material reutilizável para limpeza e processamento.",
    hands: "Siga os cinco momentos. Use preparação alcoólica quando apropriada e água e sabonete quando houver sujidade visível ou indicação específica.",
    transport: "Contenha secreções e exsudatos, aplique higiene respiratória e higienize os equipamentos de transporte.",
    cleaning: "Siga a rotina de limpeza concorrente e terminal. Descontamine a superfície ou equipamento compartilhado após o uso, conforme protocolo.",
    visitors: "Oriente sobre higiene das mãos, etiqueta respiratória e cuidados relacionados à tarefa autorizada.",
    duration: "Medidas permanentes, aplicadas em toda assistência. Some as precauções específicas indicadas pela avaliação de risco.",
    errors: "Usar luvas em lugar da higiene das mãos, compartilhar equipamento sem desinfetar e reencapar agulha usada.",
    poster: [
      "Higienize as mãos nos cinco momentos.",
      "Selecione o EPI com base no risco da tarefa.",
      "Processe equipamentos e descarte perfurocortantes em coletor próprio.",
    ],
    refs: coreReferences,
  },
  {
    id: "contato",
    title: "Precaução de contato",
    cue: "Contato direto ou indireto",
    color: "blue",
    concept: "Medidas adicionais às precauções padrão para reduzir a disseminação por toque ou objetos contaminados.",
    goal: "Reduzir a transferência de microrganismos pelas mãos, roupas, materiais e superfícies.",
    transmission: "Contato direto durante o cuidado ou indireto por equipamento, mãos e superfícies contaminados.",
    indication: "Feridas com drenagem difícil de conter e agentes para os quais o controle de infecção indicar isolamento de contato, inclusive certas colonizações.",
    agents: "Exemplos incluem MRSA, enterococo resistente à vancomicina (VRE) e enterobactérias resistentes aos carbapenêmicos, conforme avaliação do serviço.",
    ppe: [
      "Luvas e avental conforme as orientações de entrada e assistência da precaução de contato da instituição.",
      "Proteção de olhos, face e vias respiratórias avaliada pela tarefa ou por outra precaução associada.",
    ],
    before: "Confira a sinalização, os EPIs e o plano de acomodação. Separe material de uso dedicado sempre que possível.",
    during: "Evite transferir itens entre o quarto e a área limpa. Troque as luvas quando mudar de tarefa contaminada para limpa.",
    after: "Retire o EPI no local definido, descarte-o ou encaminhe-o para processamento e higienize as mãos.",
    hands: "Higienize antes do cuidado, depois do contato com a pessoa ou o ambiente e após retirar as luvas.",
    transport: "Restrinja ao necessário. Contenha secreções, cubra lesões quando apropriado e informe o destino antes da transferência.",
    cleaning: "Priorize as superfícies muito tocadas e desinfete os equipamentos reutilizados antes de outro paciente.",
    visitors: "Oriente higiene das mãos e o EPI conforme contato planejado e regra local. Evite circulação entre pacientes.",
    duration: "A manutenção e a suspensão dependem do agente, das condições clínicas e dos critérios de colonização e vigilância do serviço.",
    errors: "Levar prontuários ou telefone à área de cuidado, circular com EPI usado e reutilizar equipamento sem desinfecção.",
    poster: [
      "Prepare luvas, avental e material dedicado.",
      "Mantenha objetos de uso pessoal fora da área de cuidado.",
      "Retire o EPI conforme o fluxo local e higienize as mãos.",
    ],
    refs: coreReferences,
  },
  {
    id: "goticulas",
    title: "Precaução para gotículas",
    cue: "Exposição respiratória próxima",
    color: "violet",
    concept: "Medidas adicionais destinadas a reduzir a exposição respiratória próxima a secreções de uma pessoa infectada.",
    goal: "Proteger profissionais, acompanhantes e outras pessoas durante aproximação e atendimento.",
    transmission: "Exposição a gotículas respiratórias que atingem mucosas, sobretudo durante contato próximo. Alguns agentes também exigem medidas para contato ou aerossóis.",
    indication: "Síndrome respiratória ou infecção com agente confirmado ou suspeito, conforme avaliação do controle de infecção.",
    agents: "Influenza, coqueluche e doença meningocócica são exemplos. Adenovírus pode requerer contato associado em certos quadros.",
    ppe: [
      "Máscara cirúrgica conforme sinalização e orientação de entrada ou assistência.",
      "Proteção ocular, luvas e avental conforme exposição prevista ou precauções adicionais.",
    ],
    before: "Identifique os sintomas na chegada, aplique higiene respiratória e confirme a acomodação prevista pelo serviço.",
    during: "Use a máscara indicada conforme o fluxo local e reavalie o EPI se a assistência envolver respingos ou procedimento gerador de aerossóis.",
    after: "Retire o EPI no local definido pela unidade, evite tocar a frente da máscara e higienize as mãos.",
    hands: "Higienize antes e depois do cuidado, após contato com secreções ou superfícies e após retirar o EPI.",
    transport: "Limite o deslocamento, informe o destino e oriente máscara cirúrgica no paciente se tolerada e clinicamente apropriada.",
    cleaning: "Limpe superfícies e equipamentos conforme o protocolo, com atenção a itens tocados e a secreções respiratórias.",
    visitors: "Oriente higiene respiratória, higiene das mãos e máscara indicada pelo serviço. Pessoas sintomáticas devem comunicar a equipe.",
    duration: "O agente, o início e a evolução dos sintomas e, para alguns agentes, o tratamento efetivo orientam a avaliação institucional de suspensão.",
    errors: "Usar máscara sem cobrir nariz e boca e ignorar precauções concomitantes ou sinalização para procedimentos específicos.",
    poster: [
      "Use máscara cirúrgica de acordo com a sinalização.",
      "Higienize as mãos e oriente etiqueta respiratória.",
      "Avise o setor de destino antes do transporte.",
    ],
    refs: coreReferences,
  },
  {
    id: "aerossois",
    title: "Precaução para aerossóis",
    cue: "Exposição por inalação",
    color: "teal",
    concept: "Medidas adicionais para agentes com transmissão por partículas infecciosas que permanecem suspensas no ar.",
    goal: "Reduzir a inalação de partículas infecciosas e a exposição fora do quarto.",
    transmission: "Inalação de partículas suspensas, com risco influenciado pelo agente, ambiente e duração da exposição.",
    indication: "Suspeita ou confirmação de tuberculose pulmonar ou laríngea infecciosa, sarampo ou outras infecções com indicação de precaução aérea.",
    agents: "Mycobacterium tuberculosis, vírus do sarampo e vírus varicela-zóster em quadros que também podem exigir contato.",
    ppe: [
      "Respirador PFF2 ou N95 indicado pelo serviço, com teste de ajuste conforme programa institucional e verificação de vedação a cada colocação.",
      "Proteção ocular, luvas e avental conforme exposição prevista ou precauções adicionais.",
    ],
    before: "Comunique a equipe e verifique o quarto indicado para isolamento aéreo. Confirme as condições previstas para acesso e respirador.",
    during: "Mantenha a porta fechada conforme o fluxo local. Siga as restrições de entrada relacionadas à suscetibilidade ao agente.",
    after: "Retire o respirador no local previsto após sair do quarto. Higienize as mãos e comunique falhas de vedação ou de acomodação.",
    hands: "As precauções padrão e os cinco momentos permanecem aplicáveis, inclusive na retirada do EPI.",
    transport: "Restrinja ao essencial. Comunique o destino e use medidas de controle na fonte compatíveis com a condição clínica.",
    cleaning: "Siga o protocolo de limpeza e os critérios locais de liberação do quarto, considerando a avaliação da ventilação e da equipe técnica.",
    visitors: "Confirme autorização, proteção e restrições de acesso conforme agente, exposição e suscetibilidade.",
    duration: "Siga a avaliação institucional por agente, resposta clínica e critérios clínicos ou laboratoriais aplicáveis.",
    errors: "Entrar com máscara cirúrgica quando há indicação de respirador, falhar na vedação ou deixar a porta aberta indevidamente.",
    poster: [
      "Use respirador PFF2 ou N95 indicado pelo serviço.",
      "Verifique a vedação antes de entrar.",
      "Respeite o fluxo de porta e combine transporte com a equipe.",
    ],
    refs: coreReferences,
  },
  {
    id: "enterico",
    title: "Contato entérico e esporos",
    cue: "Superfícies, fezes e mãos",
    color: "amber",
    concept: "Precaução de contato com atenção à higiene das mãos e à desinfecção indicada para o agente entérico.",
    goal: "Reduzir a transmissão fecal-oral e a contaminação persistente do ambiente.",
    transmission: "Contato com fezes ou superfícies contaminadas seguido de exposição indireta. Em surtos por norovírus, episódios de vômito também exigem controle segundo protocolo.",
    indication: "Diarreia infecciosa suspeita ou confirmada quando houver indicação de contato, especialmente C. difficile e surtos de gastroenterite.",
    agents: "Clostridioides difficile forma esporos. Norovírus e rotavírus são vírus entéricos e têm medidas definidas conforme o agente e o cenário.",
    ppe: [
      "Luvas e avental conforme a indicação de contato do serviço.",
      "Máscara e proteção ocular ou facial se houver risco de respingos; siga as orientações específicas em episódios de vômito.",
    ],
    before: "Confirme a indicação, reserve material e banheiro ou comadre de uso dedicado conforme a estrutura local.",
    during: "Contenha fezes e secreções, proteja objetos limpos e acione a equipe de limpeza diante de derramamentos.",
    after: "Retire o EPI conforme o fluxo, higienize as mãos e sinalize a necessidade de descontaminação ou processamento dos itens usados.",
    hands: "Use água e sabonete quando houver sujidade visível. Siga o protocolo específico para C. difficile, norovírus e outras situações em que a lavagem for indicada.",
    transport: "Restrinja saídas ao necessário, contenha as excreções, preserve o conforto e informe o setor de destino.",
    cleaning: "Use produto regularizado e indicado para o agente e a superfície. Para esporos, siga o protocolo local de desinfetante com ação esporicida.",
    visitors: "Explique a lavagem das mãos e o fluxo de entrada e saída. Oriente o visitante a evitar contato com excreções e itens contaminados.",
    duration: "Considere o agente, a evolução da diarreia, a capacidade de conter excreções e eventual surto. Valide a suspensão com o controle de infecção.",
    errors: "Aplicar o mesmo desinfetante a todos os agentes sem verificar indicação, compartilhar banheiro ou material e retirar EPI sem higiene das mãos.",
    poster: [
      "Use luvas e avental conforme a sinalização.",
      "Siga a orientação específica de lavagem das mãos.",
      "Use material dedicado e acione a limpeza indicada para o agente.",
    ],
    refs: coreReferences,
  },
  {
    id: "ambiente-protetor",
    title: "Ambiente protetor",
    cue: "Proteção do paciente vulnerável",
    color: "green",
    concept: "Ambiente assistencial com medidas ambientais e de acesso para reduzir exposição de pacientes com indicação clínica específica.",
    goal: "Reduzir a exposição do paciente vulnerável a agentes ambientais e respiratórios.",
    transmission: "O risco avaliado inclui inalação de partículas ambientais e exposição por contato ou a visitantes com sintomas respiratórios.",
    indication: "Exemplo clássico é o transplante alogênico de células-tronco hematopoéticas. Outras indicações dependem da equipe assistencial e do controle de infecção.",
    agents: "Fungos ambientais, como Aspergillus spp., e agentes respiratórios introduzidos por visitantes ou profissionais sintomáticos.",
    ppe: [
      "EPI selecionado pela precaução padrão, pela tarefa e por qualquer precaução adicional prescrita.",
      "Máscara ou respirador apenas quando houver indicação pelo protocolo, exposição ou condição concomitante.",
    ],
    before: "Confirme a indicação, os requisitos de acomodação e as orientações de acesso. Comunique suspeita de infecção transmissível para avaliação da acomodação.",
    during: "Mantenha as medidas ambientais e a higiene das mãos e proteja materiais limpos. Siga as regras locais para visitantes e itens no quarto.",
    after: "Processe equipamentos e comunique alterações no ambiente, obras próximas ou falhas de proteção à equipe.",
    hands: "Higienize antes de entrar em contato e nos demais momentos recomendados. Inclua visitantes nas orientações.",
    transport: "Planeje deslocamentos essenciais, reduza exposição ambiental e siga a proteção indicada pela equipe para o trajeto.",
    cleaning: "Evite dispersão de poeira. Siga o protocolo de limpeza e informe intervenções prediais ou falhas ambientais.",
    visitors: "Use o fluxo de avaliação de sintomas e a orientação de higiene das mãos e etiqueta respiratória antes da visita.",
    duration: "A equipe define manutenção ou suspensão conforme o tipo de transplante, o estado clínico e o protocolo do serviço.",
    errors: "Confundir pressão positiva com a acomodação de isolamento aéreo, flexibilizar higiene das mãos e criar regras de EPI generalizadas.",
    poster: [
      "Higienize as mãos antes do contato com o paciente.",
      "Confirme a liberação do acesso e as orientações aos visitantes.",
      "Comunique falhas no ambiente ou suspeita de agente transmissível.",
    ],
    refs: coreReferences,
  },
  {
    id: "combinadas",
    title: "Precauções combinadas",
    cue: "Mais de uma via ou condição",
    color: "indigo",
    concept: "Aplicação simultânea das medidas correspondentes a mais de uma via de transmissão ou condição clínica.",
    goal: "Cobrir conjuntamente as exposições relevantes avaliadas para a assistência.",
    transmission: "Pode reunir contato, gotículas e aerossóis em combinações diferentes segundo agente, síndrome e contexto.",
    indication: "Quadro conhecido ou suspeito com mais de uma indicação de isolamento, ou necessidade de medidas simultâneas por agentes diferentes.",
    agents: "Varicela exige avaliação de aerossóis e contato. Pneumonia por adenovírus é exemplo de indicação de gotículas e contato conforme a referência.",
    ppe: [
      "Selecione o conjunto indicado para todas as precauções e para a tarefa. Exemplo educativo, aerossóis e contato com respirador, luvas e avental.",
      "Acrescente proteção ocular ou facial quando houver indicação de exposição ou conforme protocolo.",
    ],
    before: "Identifique no aviso quais medidas se combinam e confira EPI, acomodação e preparo da equipe.",
    during: "Aplique todos os componentes indicados e reavalie durante mudanças de tarefa ou de quadro.",
    after: "Siga o fluxo de retirada adequado ao conjunto de EPIs e higienize as mãos nos pontos definidos.",
    hands: "Adote os cinco momentos e a técnica específica indicada para o agente, se aplicável.",
    transport: "Combine as medidas de controle na fonte, contenção e comunicação prévia pertinentes a todas as indicações.",
    cleaning: "Atenda aos requisitos ambientais e de desinfecção de cada agente envolvido e ao fluxo de liberação indicado.",
    visitors: "Explique cada medida e confirme a capacidade de cumprir o conjunto de orientações e limitações de acesso.",
    duration: "Reavalie cada componente com o controle de infecção. A suspensão de uma medida pode exigir a manutenção das demais.",
    errors: "Usar apenas uma parte do conjunto de EPIs, escolher acomodação por uma única via ou suspender todas as medidas de uma só vez.",
    poster: [
      "Leia todas as medidas da sinalização.",
      "Combine os EPIs e os cuidados indicados para a tarefa.",
      "Consulte o controle de infecção antes de suspender medidas.",
    ],
    refs: coreReferences,
  },
  {
    id: "procedimentos-aerossol",
    title: "Procedimentos geradores de aerossóis",
    cue: "Proteção respiratória durante a tarefa",
    color: "plum",
    concept: "Medidas respiratórias específicas quando o protocolo classifica a tarefa como geradora de aerossóis e a avaliação indica risco infeccioso.",
    goal: "Reduzir a exposição ocupacional e ambiental durante o procedimento e no retorno da rotina de cuidados.",
    transmission: "Inalação ocupacional de partículas respiratórias durante tarefas associadas à geração de aerossóis. A avaliação considera também respingos e contato.",
    indication: "Tarefas definidas pelo protocolo à luz da situação clínica e do agente suspeito ou confirmado, como intubação traqueal em contexto de risco respiratório.",
    agents: "Entre as situações avaliadas estão suspeita ou confirmação de SARS-CoV-2, influenza e outros agentes respiratórios.",
    ppe: [
      "Respirador PFF2 ou N95 com verificação de vedação, conforme a indicação institucional.",
      "Proteção ocular ou facial, luvas e avental conforme o risco previsto e a orientação do serviço.",
    ],
    before: "Confirme precauções, disponibilidade de EPI, acomodação indicada e equipe essencial, com planejamento oportuno.",
    during: "Siga a orientação da equipe e o fluxo de acesso. Informe imediatamente falhas de EPI ou situações de exposição.",
    after: "Retire o EPI na área indicada, higienize as mãos e aguarde avaliação institucional antes da liberação ambiental.",
    hands: "Higienize as mãos nos cinco momentos e nos pontos definidos no protocolo de paramentação e desparamentação.",
    transport: "Combine com a equipe receptora quando o procedimento estiver previsto antes, durante ou após o transporte.",
    cleaning: "Aplique limpeza, desinfecção e liberação de sala conforme agente, avaliação da ventilação e orientação técnica.",
    visitors: "Oriente sobre a restrição temporária de acesso e o retorno autorizado pela equipe.",
    duration: "A duração depende do procedimento, do agente, do ambiente e do protocolo local. Confirme com controle de infecção e equipe responsável.",
    errors: "Adotar o mesmo EPI para toda situação respiratória, esquecer a vedação e liberar o ambiente sem seguir a orientação local.",
    poster: [
      "Confirme proteção respiratória e ocular conforme avaliação.",
      "Mantenha no ambiente a equipe essencial definida.",
      "Siga o fluxo local de saída, limpeza e liberação.",
    ],
    refs: coreReferences,
  },
];
