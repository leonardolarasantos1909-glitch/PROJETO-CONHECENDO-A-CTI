export type PcrTopic = { title: string; text: string };

export const pcrRecognition: readonly PcrTopic[] = [
  {
    title: "Reconhecer e acionar ajuda",
    text: "Considere PCR em um adulto que não responde e não respira normalmente. Suspiros agônicos não são respiração normal. Acione a equipe de resposta do setor e solicite o carrinho e o desfibrilador.",
  },
  {
    title: "Checar sinais clínicos e iniciar suporte",
    text: "Um profissional treinado avalia a respiração e procura pulso central simultaneamente por até 10 segundos. Se não houver pulso definitivamente palpável, inicie RCP com compressões de alta qualidade e interrupções mínimas. Siga o fluxo de atendimento e as atribuições da equipe.",
  },
  {
    title: "Monitorizar e reavaliar",
    text: "Conecte o monitor ou desfibrilador assim que estiver disponível. A equipe avalia o ritmo em pausas breves previstas no atendimento. Em um ritmo organizado, a ausência de pulso define atividade elétrica sem pulso. A reavaliação clínica orienta a interpretação do traçado.",
  },
  {
    title: "Coordenar compressões, ventilação e registros",
    text: "Distribua funções e alterne a pessoa nas compressões para reduzir fadiga. Evite ventilação excessiva e interrupções para acesso, medicamentos ou montagem de equipamentos. Registre horários, ritmos, choques, intervenções e o retorno de circulação espontânea quando confirmado.",
  },
];

export const pcrEquipment: readonly PcrTopic[] = [
  {
    title: "Monitorização e desfibrilação",
    text: "O monitor ou desfibrilador, os eletrodos e as pás adesivas permitem monitorização e terapia elétrica. Confira alimentação, cabos, pás adequadas para adulto e disponibilidade para uso. Para identificação e localização de materiais, consulte o atlas do carrinho existente.",
  },
  {
    title: "Ventilação e via aérea",
    text: "Separe o material de ventilação com bolsa-válvula-máscara, fonte de oxigênio, sistema de aspiração e recursos para a estratégia de via aérea definida pela equipe. Quando houver via aérea avançada, disponibilize capnografia com forma de onda para confirmar e acompanhar o TOT.",
  },
  {
    title: "Acesso para intervenções",
    text: "Disponibilize o material de acesso vascular, administração de medicamentos e identificação. A diretriz prioriza acesso intravenoso inicial. A equipe pode considerar acesso intraósseo quando a via intravenosa for inviável ou não for obtida rapidamente.",
  },
];

export type PcrMedicine = {
  name: string;
  category: "principais" | "especificas";
  indication: string;
  care: string;
  glossary?: string;
};

export const pcrMedicines: readonly PcrMedicine[] = [
  {
    name: "Adrenalina (epinefrina)",
    category: "principais",
    indication: "Vasopressor previsto no algoritmo adulto. Em assistolia ou AESP, a diretriz orienta uso precoce. Em FV ou TV sem pulso, a desfibrilação inicial tem prioridade e a adrenalina entra após tentativas iniciais sem sucesso.",
    care: "Conferir prescrição ou comando, identificação, apresentação, via e horário. Confirmar em voz alta a administração e registrar sem interromper as compressões.",
  },
  {
    name: "Amiodarona",
    category: "principais",
    indication: "Antiarrítmico que pode ser considerado para FV ou TV sem pulso refratária à desfibrilação, seguindo o algoritmo e a avaliação da equipe.",
    care: "Conferir a indicação e o horário. Registrar o antiarrítmico escolhido e evitar atrasar desfibrilação ou compressões para prepará-lo.",
    glossary: "FV",
  },
  {
    name: "Lidocaína",
    category: "principais",
    indication: "Alternativa à amiodarona para FV ou TV sem pulso refratária à desfibrilação. A escolha depende da equipe e do protocolo aplicável.",
    care: "Verificar apresentação, via e o que já foi administrado. Comunicar a escolha e registrar o uso.",
    glossary: "TV",
  },
  {
    name: "Sulfato de magnésio",
    category: "especificas",
    indication: "Pode ser considerado em torsades de pointes recorrente, forma de taquicardia ventricular polimórfica associada a QT longo.",
    care: "A indicação depende da identificação do contexto pela equipe. Magnésio não faz parte da administração rotineira em toda PCR.",
  },
  {
    name: "Cálcio",
    category: "especificas",
    indication: "A equipe pode avaliar o uso em circunstâncias específicas, como intoxicação por bloqueador de canal de cálcio documentada ou fortemente suspeita.",
    care: "Conferir o sal e a apresentação prescritos. O uso rotineiro na PCR é desaconselhado. Na PCR por hiperpotassemia suspeita, o benefício do cálcio permanece incerto.",
  },
  {
    name: "Bicarbonato de sódio",
    category: "especificas",
    indication: "Pode fazer parte do manejo de toxicidade grave por bloqueadores de canais de sódio, como antidepressivos tricíclicos, quando essa causa é identificada pela equipe.",
    care: "Confirmar a indicação e verificar compatibilidade de administração. O uso rotineiro na PCR é desaconselhado.",
  },
  {
    name: "Fibrinolítico",
    category: "especificas",
    indication: "Pode ser considerado pela equipe em PCR por embolia pulmonar. A decisão depende da probabilidade da causa, das opções de reperfusão e dos riscos do caso.",
    care: "Verificar prescrição e preparar o medicamento seguindo o fluxo institucional. Registrar o horário e comunicar riscos e intercorrências.",
  },
];

export type PcrRhythm = {
  id: "fv" | "tvsp" | "aesp" | "assistolia";
  name: string;
  shockable: boolean;
  trace: string;
  clues: string;
  caveat: string;
};

export const pcrRhythms: readonly PcrRhythm[] = [
  {
    id: "fv",
    name: "Fibrilação ventricular (FV)",
    shockable: true,
    trace: "Ondas irregulares, com variação de altura e intervalo, sem complexos QRS identificáveis.",
    clues: "O ritmo não tem organização ventricular capaz de produzir circulação. Nesse contexto, a desfibrilação precoce integra a resposta.",
    caveat: "Artefatos de movimento e mau contato dos eletrodos podem distorcer o registro. Correlacione a interpretação com a avaliação da equipe e com a qualidade do sinal.",
  },
  {
    id: "tvsp",
    name: "Taquicardia ventricular sem pulso (TVSP)",
    shockable: true,
    trace: "Sequência rápida de complexos largos. Neste exemplo monomórfico, a forma dos complexos se repete.",
    clues: "A classificação como TV sem pulso exige confirmar a ausência de pulso no contexto de PCR.",
    caveat: "O ECG pode ter aparência semelhante em uma TV com pulso. A presença de pulso muda o problema clínico e a conduta.",
  },
  {
    id: "aesp",
    name: "Atividade elétrica sem pulso (AESP)",
    shockable: false,
    trace: "Exemplo de ritmo organizado com complexos identificáveis. Não há pulso palpável no cenário simulado.",
    clues: "A equipe reconhece o ritmo organizado, confirma ausência de pulso e mantém RCP enquanto investiga causas reversíveis.",
    caveat: "AESP é um diagnóstico clínico associado ao monitor. Ela pode aparecer com diferentes tipos de ritmo organizado.",
  },
  {
    id: "assistolia",
    name: "Assistolia",
    shockable: false,
    trace: "Linha quase isoelétrica, sem atividade ventricular identificável.",
    clues: "Verifique rapidamente cabos, eletrodos, derivação e ajuste do sinal para excluir falha técnica, mantendo interrupções mínimas.",
    caveat: "Uma linha plana isolada pode indicar cabo desconectado ou falha de sinal. Interprete com a avaliação clínica e o equipamento conferido.",
  },
];

export const pcrReversibleCauses: readonly {
  group: "H" | "T";
  name: string;
  clue: string;
  discussion: string;
}[] = [
  {
    group: "H",
    name: "Hipovolemia",
    clue: "Sangramento, perdas de volume ou instabilidade prévia.",
    discussion: "Comunique perdas e histórico de drenagens ou sangramento. A equipe avalia a reposição e o controle da causa.",
  },
  {
    group: "H",
    name: "Hipóxia",
    clue: "Falha de oxigenação ou ventilação, obstrução ou desconexão.",
    discussion: "Revise o circuito e a via aérea com a equipe. Relate desconexão, dificuldade de ventilação ou mudança no sinal da capnografia.",
  },
  {
    group: "H",
    name: "Hidrogênio (acidose)",
    clue: "Choque prolongado ou contexto metabólico grave.",
    discussion: "Informe o contexto e os exames disponíveis. A correção depende da causa e da ventilação e perfusão efetivas.",
  },
  {
    group: "H",
    name: "Hipopotassemia ou hiperpotassemia",
    clue: "Alterações do potássio, disfunção renal ou tratamento recente.",
    discussion: "Comunique resultados, tendências e terapias em curso. A equipe decide a conduta de acordo com o contexto.",
  },
  {
    group: "H",
    name: "Hipotermia",
    clue: "Temperatura central baixa ou exposição conhecida.",
    discussion: "Informe a temperatura disponível e as condições da exposição para a equipe definir o manejo.",
  },
  {
    group: "T",
    name: "Pneumotórax hipertensivo",
    clue: "Deterioração súbita após trauma, procedimento ou ventilação sob pressão.",
    discussion: "Relate o evento e a mudança na ventilação. A avaliação confirmatória e o tratamento exigem a equipe habilitada.",
  },
  {
    group: "T",
    name: "Tamponamento cardíaco",
    clue: "Trauma, procedimento cardíaco recente ou suspeita de derrame pericárdico.",
    discussion: "Comunique os fatores de risco. A equipe investiga sem prolongar as pausas nas compressões.",
  },
  {
    group: "T",
    name: "Toxinas",
    clue: "Exposição, intoxicação ou medicações com efeitos relevantes.",
    discussion: "Identifique e informe a substância, o horário e as informações disponíveis. As medidas específicas dependem do agente.",
  },
  {
    group: "T",
    name: "Trombose pulmonar",
    clue: "Suspeita de embolia pulmonar no contexto da deterioração.",
    discussion: "Relate fatores de risco e eventos prévios. A equipe decide se há indicação de manejo específico.",
  },
  {
    group: "T",
    name: "Trombose coronariana",
    clue: "Dor torácica prévia, evidências de isquemia ou alto risco coronariano.",
    discussion: "Comunique achados e história conhecida. Após recuperação da circulação, a equipe avalia o ECG e a necessidade de abordagem coronariana.",
  },
];

export const pcrAftercare: readonly PcrTopic[] = [
  {
    title: "Confirmar o retorno da circulação",
    text: "Confirme pulso e circulação por avaliação clínica e monitorização disponível. Uma elevação abrupta do CO₂ expirado pode sugerir retorno da circulação. Correlacione esse achado com sinais de perfusão e registre a hora da confirmação.",
  },
  {
    title: "Manter oxigenação, ventilação e perfusão",
    text: "Acompanhe via aérea, saturação, capnografia quando indicada, pressão arterial e perfusão. A equipe ajusta oxigênio, ventilação e suporte hemodinâmico a partir de medidas confiáveis, condição clínica e protocolo.",
  },
  {
    title: "Investigar a causa e proteger o sistema nervoso",
    text: "Prepare a avaliação da causa da PCR e o ECG de 12 derivações conforme indicação. Observe nível de consciência, atividade convulsiva, temperatura e glicemia. Comunique alterações e acompanhe o plano de cuidados pós-PCR.",
  },
  {
    title: "Transferir informações e reavaliar",
    text: "Registre a evolução e comunique ritmos, choques, medicamentos, acesso, via aérea, hora do retorno da circulação e intervenções pendentes. Reavalie o paciente e a segurança dos equipamentos durante a permanência ou transferência.",
  },
];

export const pcrNursingRoles: readonly PcrTopic[] = [
  {
    title: "Enfermeiro",
    text: "Presta cuidados diretos de enfermagem ao paciente grave com risco de vida, planeja e coordena a assistência, distribui tarefas e supervisiona a equipe de enfermagem. Assume os cuidados de maior complexidade técnica que exigem decisão imediata e articula a resposta multiprofissional.",
  },
  {
    title: "Técnico de enfermagem",
    text: "Assiste o enfermeiro no cuidado ao paciente grave e executa ações compatíveis com sua habilitação e treinamento, sob orientação e supervisão do enfermeiro. Pode atuar nas compressões, na preparação de materiais e medicamentos e no registro das ações que executou, conforme a divisão de tarefas e o protocolo.",
  },
  {
    title: "Comunicação em circuito fechado",
    text: "Confirme a tarefa recebida em voz alta, informe sua conclusão e comunique dúvidas, indisponibilidade ou intercorrências imediatamente. Registre as intervenções no prontuário pelos fluxos institucionais.",
  },
];

export type PcrQuestion = {
  prompt: string;
  options: readonly string[];
  correct: number;
  explanation: string;
};

export const pcrCases: readonly {
  id: string;
  title: string;
  scenario: string;
  questions: readonly PcrQuestion[];
}[] = [
  {
    id: "respiracao-agonica",
    title: "Perda de resposta durante o plantão",
    scenario: "Um adulto deixa de responder e apresenta suspiros espaçados. Durante a avaliação inicial pela equipe treinada, não é possível palpar pulso central com segurança.",
    questions: [
      {
        prompt: "Qual achado sustenta a suspeita de PCR?",
        options: ["Suspiros espaçados por si só confirmam ventilação normal.", "Ausência de resposta, respiração anormal e pulso não identificado.", "A PCR só é reconhecida quando o monitor mostra assistolia."],
        correct: 1,
        explanation: "A combinação de ausência de resposta, respiração anormal e ausência de pulso identificado orienta o reconhecimento da PCR. Suspiros agônicos podem estar presentes.",
      },
    ],
  },
  {
    id: "ritmo-fv",
    title: "Traçado irregular durante a reanimação",
    scenario: "Em um adulto sem pulso, com sinal do monitor conferido, o traçado é caótico e não mostra complexos QRS identificáveis.",
    questions: [
      {
        prompt: "Qual é a classificação do traçado deste cenário?",
        options: ["Assistolia, ritmo não chocável.", "AESP, ritmo não chocável.", "Fibrilação ventricular, ritmo chocável."],
        correct: 2,
        explanation: "O traçado descrito corresponde à FV. A equipe integra desfibrilação precoce ao atendimento e mantém compressões com interrupções mínimas.",
      },
      {
        prompt: "Se a FV persistir após desfibrilação, que medicamentos podem ser discutidos no algoritmo?",
        options: ["Amiodarona ou lidocaína.", "Cálcio para toda PCR.", "Fibrinolítico para todo ritmo chocável."],
        correct: 0,
        explanation: "Amiodarona ou lidocaína pode ser considerada para FV ou TV sem pulso refratária à desfibrilação. Cálcio e fibrinolítico têm usos específicos.",
      },
    ],
  },
  {
    id: "atividade-sem-pulso",
    title: "Ritmo organizado sem circulação",
    scenario: "Em uma avaliação breve, o monitor mostra complexos regulares e a equipe confirma ausência de pulso central. Antes do evento, houve sangramento importante.",
    questions: [
      {
        prompt: "Qual interpretação reúne o traçado e o achado clínico?",
        options: ["O ritmo organizado implica circulação espontânea.", "O quadro é compatível com AESP. Hipovolemia é uma causa a investigar.", "O quadro confirma TV sem pulso e requer choque apenas pela regularidade."],
        correct: 1,
        explanation: "Ritmo organizado sem pulso define AESP. O sangramento torna a hipovolemia uma hipótese relevante entre as causas reversíveis.",
      },
    ],
  },
  {
    id: "retorno-circulacao",
    title: "Sinal de possível retorno da circulação",
    scenario: "Durante a RCP de um adulto com TOT, há elevação abrupta e sustentada do CO₂ expirado e o monitor mostra ritmo organizado.",
    questions: [
      {
        prompt: "Como interpretar a mudança na capnografia?",
        options: ["A mudança indica retorno da circulação confirmado por si só.", "A mudança exige trocar o desfibrilador.", "A mudança pode sugerir retorno da circulação e deve ser correlacionada com pulso e perfusão."],
        correct: 2,
        explanation: "A elevação do CO₂ expirado pode sugerir retorno da circulação, mas o conjunto de sinais clínicos e hemodinâmicos orienta a confirmação.",
      },
    ],
  },
  {
    id: "carrinho-pos-atendimento",
    title: "Carrinho utilizado após a emergência",
    scenario: "Após a transferência do paciente, o carrinho está aberto. Alguns materiais foram utilizados e o monitor permanece ligado.",
    questions: [
      {
        prompt: "O que permite devolver o carrinho à prontidão?",
        options: ["Conferir e repor pelo checklist vigente, verificar o equipamento e registrar a disponibilidade ou a pendência.", "Fechar o carrinho e aguardar a próxima conferência programada.", "Repor de memória e considerar o equipamento disponível sem verificação."],
        correct: 0,
        explanation: "A conferência formal identifica itens usados, integridade e funcionamento. Pendências devem ser registradas e comunicadas conforme o fluxo do setor.",
      },
    ],
  },
];

export const pcrRestockChecklist: readonly { id: string; text: string }[] = [
  { id: "identificar-consumo", text: "Identificar materiais e medicamentos consumidos, abertos ou com integridade comprometida." },
  { id: "separar-limpeza", text: "Separar os itens para descarte, limpeza ou reprocessamento conforme o fluxo institucional." },
  { id: "conferir-inventario", text: "Abrir a conferência do carrinho e verificar reposição, validade e integridade pelo inventário vigente." },
  { id: "conferir-equipamentos", text: "Conferir a prontidão do monitor ou desfibrilador, fonte de energia, cabos e recursos de ventilação e aspiração." },
  { id: "registrar-pendencias", text: "Registrar reposição e comunicar pendências, equipamento indisponível ou divergências ao responsável." },
  { id: "restabelecer-prontidao", text: "Confirmar a prontidão com o responsável e aplicar lacre conforme o fluxo do setor." },
];

export const pcrReferences: readonly { title: string; href: string; scope: string }[] = [
  {
    title: "American Heart Association — Adult Advanced Life Support, 2025",
    href: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support",
    scope: "Algoritmos adultos, desfibrilação, fármacos, acesso vascular, causas reversíveis e capnografia.",
  },
  {
    title: "American Heart Association — Adult Basic Life Support, 2025",
    href: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support",
    scope: "Reconhecimento da PCR, checagem de pulso e suporte básico de vida.",
  },
  {
    title: "American Heart Association — CPR & ECC Guidelines, 2025",
    href: "https://professional.heart.org/en/science-news/2025-aha-guidelines-for-cpr-and-ecc",
    scope: "Partes sobre circunstâncias especiais de ressuscitação e cuidados pós-PCR.",
  },
  {
    title: "Lei nº 7.498/1986 — Exercício profissional da enfermagem",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l7498.htm",
    scope: "Atribuições do enfermeiro e do técnico e supervisão, arts. 11, 12 e 15.",
  },
  {
    title: "Decreto nº 94.406/1987 — Regulamentação do exercício da enfermagem",
    href: "https://www.planalto.gov.br/ccivil_03/decreto/1980-1989/d94406.htm",
    scope: "Atividades do enfermeiro e do técnico de enfermagem, arts. 8º e 10.",
  },
];
