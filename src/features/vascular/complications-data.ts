import type { ComplicationId } from "./complications-index";

export type Complication = {
  group: "sítio" | "permeabilidade" | "infecção" | "integridade" | "perfusão";
  definition: string;
  causes: string;
  signs: string;
  prevention: string;
  recognition: string;
  communication: string;
  care: string;
  artLabel: string;
  refs: readonly string[];
};

export const vascularComplications = {
  "flebite-mecanica": {
    group: "sítio",
    definition:
      "Inflamação da parede venosa relacionada ao contato ou ao movimento do dispositivo.",
    causes:
      "Movimentação repetida junto a articulações, tração da extensão, fixação inadequada ou ocupação excessiva do vaso pelo cateter.",
    signs:
      "Sensibilidade, rubor, calor ou dor ao longo da veia. O desconforto pode aumentar com o movimento.",
    prevention:
      "Selecione acesso, região e calibre adequados ao plano terapêutico. Controle a tração, estabilize a extensão e proteja o sítio durante transferências.",
    recognition:
      "Compare o trajeto venoso e o sítio com a avaliação anterior. Dor localizada pode ocorrer com outras complicações, inclusive infiltração ou infecção.",
    communication:
      "Informe início e extensão da dor, condição do curativo, mobilização recente e terapia em uso.",
    care: "Solicite avaliação do enfermeiro. A suspensão do uso, retirada e necessidade de novo acesso seguem a avaliação clínica e o protocolo.",
    artLabel:
      "O contato da ponta ou da haste com a parede pode irritar a veia.",
    refs: ["anvisa", "cdc"],
  },
  "flebite-quimica": {
    group: "sítio",
    definition:
      "Inflamação venosa provocada pelo contato com uma solução irritante.",
    causes:
      "Propriedades do infusato, como pH, osmolaridade e concentração, além da duração da exposição e do tipo de acesso.",
    signs:
      "Ardor durante a administração, rubor, calor ou dor no trajeto venoso. A intensidade varia entre pacientes.",
    prevention:
      "Confira indicação da via, diluição, concentração e tempo de administração em fonte farmacêutica validada. Reveja o acesso quando a terapia muda.",
    recognition:
      "Relacione a queixa à infusão e inspecione sítio, trajeto e tecidos adjacentes. Distinga dor venosa de sinais sugestivos de extravasamento.",
    communication:
      "Informe o medicamento, a concentração prescrita, o acesso usado e o início dos sintomas.",
    care: "Interrompa a exposição suspeita conforme o fluxo e comunique a equipe. A avaliação da lesão e a eventual substituição do acesso orientam a continuidade da terapia.",
    artLabel:
      "O infusato em contato com a parede da veia pode causar irritação.",
    refs: ["anvisa", "cdc"],
  },
  "flebite-infecciosa": {
    group: "infecção",
    definition:
      "Inflamação venosa em que há suspeita ou confirmação de participação de microrganismos.",
    causes:
      "Contaminação durante inserção ou manipulação e perda da barreira do curativo. Mecanismos infecciosos e irritativos podem coexistir.",
    signs:
      "Dor, calor e rubor que progridem, endurecimento do trajeto, secreção ou febre. A ausência de febre não exclui complicação local.",
    prevention:
      "Use higiene das mãos, técnica asséptica e estabilização adequada. Avalie diariamente a necessidade do dispositivo segundo o serviço.",
    recognition:
      "Investigue mudanças no aspecto do sítio e no estado geral. O diagnóstico exige avaliação e pode depender de exames.",
    communication:
      "Informe progressão do rubor, secreção, temperatura, sinais vitais, tipo de acesso e contexto de inserção ou troca.",
    care: "Acione avaliação de enfermagem e clínica. Retirada, coleta e condutas antimicrobianas seguem o protocolo e a equipe responsável.",
    artLabel:
      "Inflamação do trajeto venoso e secreção no sítio exigem avaliação.",
    refs: ["anvisa", "cdc"],
  },
  infiltracao: {
    group: "sítio",
    definition:
      "Passagem de uma solução não vesicante da via venosa para o tecido ao redor.",
    causes:
      "Deslocamento ou desconexão da ponta da veia, lesão vascular ou perda da fixação. A bomba pode continuar infundindo.",
    signs:
      "Edema, pele fria ou pálida, tensão local, dor ou alteração do fluxo. O aspecto depende da solução, do volume e do tecido.",
    prevention:
      "Proteja a fixação e mantenha visibilidade do sítio. Avalie o acesso antes e durante o uso, inclusive quando o paciente tem percepção sensorial reduzida.",
    recognition:
      "Compare o membro com a avaliação anterior. Confira qual substância está sendo administrada antes de classificar o evento.",
    communication:
      "Informe indícios locais, horário, substância, volume conhecido ou estimado e condição distal do membro.",
    care: "Suspenda a infusão suspeita, sem lavar o acesso, e comunique a equipe. Monitore evolução e perfusão segundo o protocolo.",
    artLabel: "A solução sai da veia e se acumula no tecido adjacente.",
    refs: ["anvisa"],
  },
  extravasamento: {
    group: "sítio",
    definition:
      "Saída de uma substância capaz de causar lesão tecidual para fora do vaso. Pode ocorrer com acesso periférico ou central.",
    causes:
      "Deslocamento da ponta, perfuração vascular, falha em conexão ou agulha de reservatório e incompatibilidade entre pressão, dispositivo e terapia.",
    signs:
      "Dor ou ardor, edema, mudança de cor, endurecimento, bolhas ou alteração distal de perfusão. A lesão pode evoluir após a interrupção.",
    prevention:
      "Verifique o dispositivo e sua aptidão para a terapia. Inspecione o sítio e áreas próximas e oriente a comunicação de dor ou edema.",
    recognition:
      "Trate o quadro como suspeita diante de sinais novos e exposição relevante, mesmo sem alarme de pressão.",
    communication:
      "Avise imediatamente a equipe responsável. Informe substância, concentração, volume aproximado, hora e localização.",
    care: "Interrompa a infusão e evite flushing. Preserve o dispositivo até orientação do protocolo específico. Aspiração, retirada, compressas e antídotos dependem da substância e da equipe habilitada.",
    artLabel:
      "A saída de um agente lesivo para o tecido pode causar danos progressivos.",
    refs: ["anvisa", "bd"],
  },
  obstrucao: {
    group: "permeabilidade",
    definition:
      "Perda parcial ou completa da capacidade de aspirar ou infundir pelo lúmen.",
    causes:
      "Dobras, pinças fechadas, ponta mal posicionada, material precipitado ou componentes sanguíneos. Pressão alta do equipamento tem várias causas.",
    signs:
      "Resistência, falha de retorno, redução de vazão, alarmes ou impossibilidade de infundir.",
    prevention:
      "Mantenha o trajeto sem dobras, verifique compatibilidade dos infusatos e siga os cuidados de permeabilidade do modelo e do protocolo.",
    recognition:
      "Observe quais lúmens foram afetados, a posição do paciente, a integridade externa e a associação com troca de solução ou mobilização.",
    communication:
      "Informe a mudança de permeabilidade, alarmes, último uso, substâncias administradas e as observações externas.",
    care: "Evite pressurizar ou forçar flushing. Condutas sobre desobstrução, redistribuição de infusão e confirmação da ponta exigem avaliação e protocolo.",
    artLabel: "Um impedimento pode restringir o fluxo dentro do lúmen.",
    refs: ["anvisa", "cdc"],
  },
  trombose: {
    group: "permeabilidade",
    definition:
      "Formação de coágulo no vaso, eventualmente associada à presença do cateter.",
    causes:
      "Lesão do endotélio, menor fluxo ao redor do dispositivo e susceptibilidade trombótica. Fatores individuais e terapias podem aumentar o risco.",
    signs:
      "Edema unilateral, dor, sensação de peso, circulação colateral visível ou alteração do funcionamento. Alguns casos são assintomáticos.",
    prevention:
      "Reavalie indicação, escolha do vaso e relação entre cateter e vaso. Proteja a rede venosa e reavalie a necessidade em conjunto com a equipe.",
    recognition:
      "Observe assimetria nova de braço, pescoço ou perna e a associação com dificuldade de uso. A confirmação diagnóstica exige avaliação clínica.",
    communication:
      "Informe lado, início, evolução, dispositivo e sinais sistêmicos. Dispneia ou instabilidade exigem avaliação urgente.",
    care: "Garanta avaliação pela equipe responsável. Permanência do cateter, imagem e eventual anticoagulação são decisões clínicas individualizadas.",
    artLabel:
      "O trombo se forma no vaso ao redor do dispositivo e pode comprometer o fluxo.",
    refs: ["anvisa", "cdc", "kdoqi"],
  },
  "infeccao-local": {
    group: "infecção",
    definition:
      "Infecção suspeita ou confirmada no ponto de saída, no túnel de um dispositivo ou na loja de um reservatório.",
    causes:
      "Quebra da técnica asséptica, curativo comprometido, manipulação desnecessária e condições que dificultam a cicatrização.",
    signs:
      "Dor, rubor, calor ou secreção. Em acessos tunelizados, pode haver sensibilidade no trajeto. A loja pode apresentar edema ou alteração da pele.",
    prevention:
      "Preserve a barreira do curativo, o cuidado asséptico dos conectores e a inspeção do sítio. Avalie trajetos e reservatórios conforme o dispositivo.",
    recognition:
      "Documente a extensão e a evolução dos sinais. Identifique febre e outros sinais sistêmicos, mesmo com alteração local discreta.",
    communication:
      "Informe sítio, trajeto, lateralidade, sinais locais, febre e alterações de pressão ou perfusão.",
    care: "Acione a avaliação clínica. Coleta, uso do acesso, retirada e tratamento dependem da situação e da equipe competente.",
    artLabel:
      "O foco pode ficar no sítio, no túnel ou na loja de um reservatório.",
    refs: ["anvisa", "cdc"],
  },
  "infeccao-corrente-sanguinea": {
    group: "infecção",
    definition:
      "Infecção sistêmica em que se investiga a corrente sanguínea. A relação com um dispositivo precisa seguir a avaliação clínica e critérios microbiológicos ou de vigilância.",
    causes:
      "Diversas fontes podem estar envolvidas. Um cateter pode ser implicado após contaminação do conector, do sítio ou por outro foco.",
    signs:
      "Febre, calafrios, hipotensão, alteração do estado mental ou outros sinais de deterioração. O sítio pode ter aspecto preservado.",
    prevention:
      "O bundle inclui inserção e manutenção assépticas, proteção do sítio, desinfecção de conexões e reavaliação diária da necessidade.",
    recognition:
      "Identifique deterioração e siga o fluxo de alerta de sepse do serviço. A equipe distingue suspeita clínica de casos definidos para vigilância.",
    communication:
      "Informe sinais vitais, hora dos calafrios ou febre, alterações durante infusão, dispositivo e contexto clínico.",
    care: "Priorize avaliação e acionamento de resposta assistencial. Coletas, investigação da fonte, antimicrobianos e retirada dependem da equipe habilitada.",
    artLabel:
      "Sinais sistêmicos podem aparecer mesmo com o sítio de inserção sem alteração.",
    refs: ["anvisa", "cdc"],
  },
  biofilme: {
    group: "infecção",
    definition:
      "Comunidade de microrganismos aderidos a uma superfície e envolvidos por uma matriz.",
    causes:
      "Aderência ao material interno ou externo do dispositivo após contaminação, favorecida em alguns cenários pela exposição prolongada.",
    signs:
      "Não há sinal visual confiável no exame externo do acesso. A equipe pode suspeitar na investigação de infecção persistente ou recorrente.",
    prevention:
      "Mantenha técnica asséptica, conexões protegidas e uso criterioso do dispositivo. Reavalie sua indicação durante a internação.",
    recognition:
      "Considere episódios repetidos de infecção e resultados laboratoriais no contexto clínico. A identificação não se faz pela cor do cateter.",
    communication:
      "Relate infecções anteriores, resultados disponíveis, datas, evolução e exposições recentes.",
    care: "Siga o plano da equipe. Remoção ou outras estratégias de tratamento dependem do agente, do acesso, da gravidade e das diretrizes aplicáveis.",
    artLabel: "A matriz aderida à superfície do dispositivo é microscópica.",
    refs: ["anvisa", "cdc"],
  },
  hematoma: {
    group: "sítio",
    definition: "Coleção localizada de sangue no tecido ao redor do acesso.",
    causes:
      "Lesão vascular, tentativas de inserção, movimentação, retirada, alteração da coagulação ou anticoagulação.",
    signs:
      "Aumento de volume, equimose, dor ou tensão. Crescimento rápido ou alterações distais merecem avaliação urgente.",
    prevention:
      "Avalie risco hemorrágico e proteja a fixação. Siga o fluxo de hemostasia e observação indicado para o dispositivo.",
    recognition:
      "Compare tamanho, dor, consistência e perfusão com a avaliação anterior. Diferencie coleção no tecido de perda externa ativa.",
    communication:
      "Informe velocidade de crescimento, aspecto, perfusão distal e uso conhecido de anticoagulantes.",
    care: "Observe a evolução conforme o protocolo. Expansão, dor desproporcional, instabilidade ou alteração neurovascular exigem resposta urgente.",
    artLabel: "O sangue forma uma coleção localizada no tecido.",
    refs: ["anvisa", "cofen"],
  },
  sangramento: {
    group: "integridade",
    definition:
      "Saída de sangue pelo sítio, pelo dispositivo ou por uma conexão.",
    causes:
      "Dano ou perda da fixação, desconexão, hemostasia insuficiente ou condição hemorrágica. Acesso arterial e cânulas podem agravar a perda.",
    signs:
      "Sangue no curativo ou visível externamente, aumento da perda, queda de pressão, palidez, alteração do nível de consciência ou perfusão.",
    prevention:
      "Verifique conexões fechadas e fixação. Planeje mobilização com a equipe e vigie o sítio após intervenções.",
    recognition:
      "Observe origem provável, velocidade da perda e estabilidade hemodinâmica. Busque ajuda sem atrasar cuidados imediatos previstos pelo serviço.",
    communication:
      "Em sangramento ativo, sobretudo arterial ou de ECMO, acione imediatamente a equipe responsável e o fluxo de emergência.",
    care: "Proteja o sítio e execute ações de hemostasia compatíveis com o treinamento e o protocolo do acesso. Priorize vigilância e suporte assistencial.",
    artLabel:
      "Uma falha no sítio ou na conexão pode gerar perda externa de sangue.",
    refs: ["anvisa", "cofen"],
  },
  "embolia-gasosa": {
    group: "integridade",
    definition:
      "Entrada de gás na circulação, com possibilidade de comprometer perfusão ou troca gasosa.",
    causes:
      "Comunicação inadvertida com o ambiente por conexão aberta, ruptura, inserção ou retirada de acesso. O risco depende do dispositivo e do contexto.",
    signs:
      "Dispneia súbita, tosse, dessaturação, tontura, hipotensão ou alteração neurológica de início abrupto.",
    prevention:
      "Confira integridade e fechamento do sistema, conexões seguras e preparo conforme as instruções do fabricante e do serviço.",
    recognition:
      "Suspeite diante de deterioração súbita próxima a desconexão ou ruptura, sem esperar confirmação para pedir ajuda.",
    communication:
      "Acione a resposta de emergência. Informe o evento, o tipo de acesso, o momento da mudança e os sinais vitais.",
    care: "Controle a fonte conforme o dispositivo e o protocolo da equipe treinada. Siga o suporte institucional e a avaliação urgente.",
    artLabel:
      "A entrada inadvertida de ar por uma comunicação com o sistema é uma emergência.",
    refs: ["anvisa", "cdc"],
  },
  migracao: {
    group: "integridade",
    definition:
      "Mudança da posição interna da ponta em relação à localização documentada.",
    causes:
      "Mudanças de posição, movimento do membro, tração, variações anatômicas ou perda de estabilização.",
    signs:
      "Alteração do comprimento externo, resistência, ausência de retorno, arritmia em certos contextos ou falha de terapia.",
    prevention:
      "Compare marcação e registro inicial, proteja o acesso nas transferências e siga o plano de estabilização.",
    recognition:
      "Uma marcação externa estável não exclui migração interna. Mudanças de funcionamento podem exigir confirmação da ponta.",
    communication:
      "Informe comprimento externo registrado e observado, sinais, mobilização recente e terapias dependentes do acesso.",
    care: "Suspenda o uso suspeito conforme a avaliação e o protocolo. A confirmação da posição e a decisão de reposicionamento competem à equipe habilitada.",
    artLabel: "A ponta atual pode ficar em posição diferente da documentada.",
    refs: ["anvisa", "cofen"],
  },
  ruptura: {
    group: "integridade",
    definition:
      "Rachadura, perfuração, fratura ou rompimento do cateter ou dos componentes.",
    causes:
      "Tração, danos mecânicos, fadiga do material, incompatibilidade de conexões ou aplicação de pressão acima da autorização do fabricante.",
    signs:
      "Vazamento, marca de dano, perda de fluxo, sangramento, alteração no comprimento ou deterioração após rompimento.",
    prevention:
      "Inspecione extensões e conectores, proteja contra tração e confirme os limites do modelo antes de aplicar pressão.",
    recognition:
      "Vazamento e alteração de pressão exigem avaliação imediata do sistema. Suspeite de fragmento retido quando houver parte ausente.",
    communication:
      "Informe o ponto de dano, o segmento observado, o infusato e o estado do paciente. Deterioração ou sangramento intenso exigem resposta urgente.",
    care: "Suspenda o uso e impeça manipulação inadequada do dispositivo. Isolamento do segmento, reparo ou remoção seguem protocolo e equipe competente.",
    artLabel:
      "Uma descontinuidade no dispositivo pode produzir vazamento ou separar um segmento.",
    refs: ["anvisa", "bd"],
  },
  exteriorizacao: {
    group: "integridade",
    definition:
      "Deslocamento do cateter para fora em relação à marcação externa de referência. Pode haver perda parcial ou completa do acesso.",
    causes:
      "Tração durante higiene e transporte, falha da fixação, desconforto, agitação ou força aplicada às extensões.",
    signs:
      "Maior comprimento visível, alteração da marca externa, curativo deslocado, perda de permeabilidade ou sangramento.",
    prevention:
      "Registre a marcação conforme modelo, proteja as extensões e coordene mobilização e transferências.",
    recognition:
      "Compare a marca observada com o registro de inserção ou manutenção. Observe sinais de uso fora de posição.",
    communication:
      "Informe aumento do comprimento externo, sangramento, tratamentos em curso e condição do paciente.",
    care: "Interrompa o uso suspeito e solicite avaliação. Proteja o sítio e evite reintrodução do segmento exteriorizado.",
    artLabel:
      "O comprimento externo aumenta e pode coexistir com mudança da ponta.",
    refs: ["anvisa", "cofen"],
  },
  "isquemia-arterial": {
    group: "perfusão",
    definition:
      "Redução do suprimento sanguíneo distal em relação à artéria cateterizada.",
    causes:
      "Trombose, espasmo, compressão externa ou comprometimento prévio do fluxo. A condição hemodinâmica pode contribuir.",
    signs:
      "Dor, palidez ou cianose, esfriamento, enchimento capilar prolongado, alteração de sensibilidade, força ou pulso.",
    prevention:
      "Registre a avaliação neurovascular basal, inspecione fixação e posição do membro e mantenha vigilância conforme o protocolo.",
    recognition:
      "Compare lados e tendências. Alteração distal nova exige avaliação mesmo se a pressão arterial continuar exibida no monitor.",
    communication:
      "Acione prontamente a equipe e relate lado, sinais, início, pulso ou perfusão, pressão exibida e outras alterações.",
    care: "Evite uso e manipulação indevidos da linha, preserve vigilância e siga avaliação e conduta da equipe responsável. Linha arterial é destinada ao uso arterial previsto pelo serviço.",
    artLabel:
      "Fluxo reduzido após o dispositivo pode comprometer a perfusão do território distal.",
    refs: ["cofen", "cdc"],
  },
  "disfuncao-fav": {
    group: "perfusão",
    definition:
      "Alteração do fluxo ou da função de uma fístula arteriovenosa que compromete seu desempenho para hemodiálise.",
    causes:
      "Estenose, trombose, alterações na drenagem venosa, lesão ou compressão. Problemas de maturação podem anteceder a primeira utilização.",
    signs:
      "Frêmito alterado ou ausente, edema, dificuldade de uso pela equipe de diálise, sangramento prolongado ou perda de desempenho.",
    prevention:
      "Preserve o membro da FAV, acompanhe inspeção e palpação conforme treinamento e evite pressão ou punções não indicadas.",
    recognition:
      "Compare frêmito e aspecto com o habitual. Dor, frieza na mão e ausência súbita do frêmito requerem atenção rápida.",
    communication:
      "Comunique imediatamente mudança súbita, sangramento importante ou sinais de hipoperfusão. Informe o último momento em que o acesso funcionava.",
    care: "A equipe dialítica e vascular avalia segurança do uso e investigação. Em sangramento ou deterioração siga o fluxo de emergência.",
    artLabel:
      "Um estreitamento ou trombo pode alterar o fluxo na fístula e o frêmito.",
    refs: ["kdoqi", "sbn"],
  },
} satisfies Record<ComplicationId, Complication>;
