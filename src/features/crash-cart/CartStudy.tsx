import "./cart-study.css";

type StudyLink = readonly [title: string, href: string];

const ahaGuidelines = [
  "AHA · Diretrizes de RCP e atendimento cardiovascular de emergência, 2025",
  "https://professional.heart.org/en/science-news/2025-aha-guidelines-for-cpr-and-ecc",
] as const;

const kits = [
  ["KIT MEDICAMENTOS", "#rcp/carrinho/atlas/gaveta-1-01"],
  [
    "Medicamentos sujeitos a controle especial (KIT MED)",
    "#rcp/carrinho/atlas/gaveta-2-01",
  ],
] as const;

const medications = [
  {
    title: "Adrenalina (epinefrina)",
    context: "Parada cardiorrespiratória",
    detail:
      "Vasopressor incluído nas diretrizes de suporte avançado de vida durante a PCR. A decisão de uso considera o ritmo e o protocolo do atendimento.",
    query: "epinefrina",
  },
  {
    title: "Amiodarona",
    context: "Arritmias ventriculares selecionadas",
    detail:
      "Antiarrítmico que pode ser considerado na fibrilação ventricular ou na taquicardia ventricular sem pulso que persiste apesar da desfibrilação. Pressão arterial e ritmo integram a monitorização pela equipe.",
    query: "amiodarona",
  },
  {
    title: "Lidocaína",
    context: "Arritmias ventriculares selecionadas",
    detail:
      "Antiarrítmico que pode ser considerado como alternativa à amiodarona em fibrilação ventricular ou taquicardia ventricular sem pulso persistente apesar da desfibrilação. A apresentação para uso antiarrítmico precisa de confirmação específica.",
    query: null,
  },
  {
    title: "Sulfato de magnésio",
    context: "Taquicardia ventricular polimórfica com QT longo",
    detail:
      "O magnésio pode ser considerado em situações selecionadas, como recorrência de torsades de pointes associada ao prolongamento do QT. Esse contexto é diferente do tratamento de rotina da PCR.",
    query: "sulfato de magnésio",
  },
  {
    title: "Atropina",
    context: "Bradicardia com pulso",
    detail:
      "Pode integrar o manejo da bradicardia sintomática em adultos com sinais de comprometimento circulatório. O ritmo e a perfusão ajudam a equipe a avaliar a resposta.",
    query: "atropina",
  },
  {
    title: "Adenosina",
    context: "Taquicardias supraventriculares selecionadas",
    detail:
      "Tem ação transitória na condução pelo nó atrioventricular. O estudo de seu uso em taquicardias regulares depende do ritmo, da condição clínica e de monitorização eletrocardiográfica.",
    query: "adenosina",
  },
  {
    title: "Noradrenalina (norepinefrina)",
    context: "Suporte circulatório",
    detail:
      "Vasopressor estudado no manejo da hipotensão em situações de choque. Após retorno da circulação, a necessidade de suporte, a escolha do agente e as metas dependem da avaliação individual.",
    query: "norepinefrina",
  },
];

const reviewTopics: { title: string; detail: string; links: StudyLink[] }[] = [
  {
    title: "Reconhecimento da PCR",
    detail:
      "Ausência de resposta e de respiração normal, inclusive com respiração agônica, exige acionar o fluxo de emergência. Profissionais treinados avaliam a presença de pulso conforme o protocolo.",
    links: [["Reconhecimento e alertas no CTI Cardio", "#cardio/emergencias"]],
  },
  {
    title: "Ritmos chocáveis e não chocáveis",
    detail:
      "Fibrilação ventricular e taquicardia ventricular sem pulso são ritmos chocáveis. Assistolia e atividade elétrica sem pulso (AESP) são não chocáveis. Na AESP, há atividade elétrica organizada no monitor sem pulso detectável.",
    links: [["Arritmias e monitor simulado", "#cardio/arritmias"]],
  },
  {
    title: "Ressuscitação cardiopulmonar",
    detail:
      "As compressões de alta qualidade sustentam a perfusão durante a PCR. A equipe treinada coordena as compressões, a ventilação e a avaliação do ritmo, com atenção às interrupções.",
    links: [
      ["Abrir registro manual de RCP", "#rcp"],
      ["Estudar RCP no CTI Cardio", "#cardio/emergencias"],
    ],
  },
  {
    title: "Desfibrilação",
    detail:
      "A desfibrilação é a aplicação de choque não sincronizado nos ritmos de PCR chocáveis. A operação do equipamento segue a capacitação, as competências profissionais e o protocolo da unidade.",
    links: [
      ["Revisar a indicação de desfibrilação", "#cardio/emergencias"],
      ["Localizar o cardioversor no atlas", "#rcp/carrinho/atlas/externa-03"],
    ],
  },
  {
    title: "Cardioversão",
    detail:
      "A cardioversão sincronizada pode ser indicada pela equipe habilitada em determinadas taquiarritmias com pulso e instabilidade. A sincronização faz parte da decisão clínica e do manejo do equipamento.",
    links: [["Revisar cardioversão no CTI Cardio", "#cardio/emergencias"]],
  },
  {
    title: "Medicamentos de emergência",
    detail:
      "Estude a finalidade e o contexto clínico dos fármacos e consulte a apresentação cadastrada no catálogo. A composição integral de cada kit precisa ser confirmada com a farmácia.",
    links: [
      ["Estudar medicamentos de emergência", "#rcp/carrinho/medicamentos"],
      ["Consultar a tabela de diluição", "#diluicao"],
    ],
  },
  {
    title: "Via aérea avançada",
    detail:
      "A equipe habilitada seleciona o dispositivo de via aérea e avalia a ventilação conforme o contexto. A capnografia com forma de onda auxilia na confirmação e na monitorização do tubo endotraqueal durante a RCP.",
    links: [
      ["Revisar o tubo orotraqueal", "#dispositivos/tubo-orotraqueal"],
      [
        "Ver ficha de tubo endotraqueal no atlas",
        "#rcp/carrinho/atlas/gaveta-4-12",
      ],
    ],
  },
  {
    title: "Divisão de funções da equipe",
    detail:
      "A liderança do atendimento distribui as funções de compressão, ventilação, monitorização, medicação e registro conforme a equipe e as atribuições locais. Na comunicação em circuito fechado, o profissional confirma a orientação e informa quando conclui a tarefa.",
    links: [
      [
        "Estudar o trabalho multiprofissional",
        "#acolhimento/equipe-multiprofissional",
      ],
    ],
  },
  {
    title: "Cuidados pós-PCR",
    detail:
      "Após o retorno da circulação espontânea, a equipe avalia a causa provável e acompanha a oxigenação, a ventilação, a perfusão, o estado neurológico e a temperatura. As metas e o seguimento dependem da situação clínica.",
    links: [["Consultar pós-PCR no CTI Cardio", "#cardio/patologias"]],
  },
  {
    title: "Registro da assistência",
    detail:
      "Os registros oficiais documentam os horários, os ritmos observados, os eventos, as intervenções efetivamente realizadas e a resposta clínica. A identificação dos responsáveis segue o prontuário autorizado.",
    links: [
      ["Estudar anotações de enfermagem", "#cardio/registros"],
      ["Abrir registro manual de RCP", "#rcp"],
    ],
  },
  {
    title: "Conferência do carrinho após utilização",
    detail:
      "Após utilização, a equipe responsável identifica itens consumidos, irregularidades de lacre e necessidades de reposição e aplica o fluxo institucional de conferência e liberação. O checklist do app permite praticar esse registro com dados fictícios.",
    links: [["Abrir checklist educacional", "#rcp/carrinho/checklist"]],
  },
];

function StudyLinks({ links }: { links: readonly StudyLink[] }) {
  return (
    <ul className="cart-study-links">
      {links.map(([title, href]) => (
        <li key={href}>
          <a href={href}>{title}</a>
        </li>
      ))}
    </ul>
  );
}

export function CartStudy({
  section,
}: {
  section: "medicamentos" | "revisao";
}) {
  if (section === "medicamentos") {
    return (
      <div className="cart-study">
        <section className="cart-study-card cart-study-notice">
          <h2>Kits no inventário institucional</h2>
          <p>
            A composição completa dos kits está pendente de complementação
            mediante documento oficial da farmácia.
          </p>
          <StudyLinks links={kits} />
        </section>
        <section className="cart-study">
          <h2>Estudo de medicamentos de emergência</h2>
          <p>
            Os exemplos abaixo foram selecionados para estudo de PCR e
            emergências cardiovasculares. A tabela de diluição é uma consulta
            independente. Confira a apresentação, a prescrição e o protocolo
            institucional com a farmácia clínica e a equipe responsável.
          </p>
          <div className="cart-study-grid">
            {medications.map(({ title, context, detail, query }) => (
              <article className="cart-study-card" key={title}>
                <h3>{title}</h3>
                <p className="cart-study-context">{context}</p>
                <p>{detail}</p>
                {query && (
                  <StudyLinks
                    links={[
                      [
                        `Consultar ${query} em Diluição`,
                        "#diluicao?q=" + encodeURIComponent(query),
                      ],
                    ]}
                  />
                )}
              </article>
            ))}
          </div>
          <StudyLinks
            links={[
              ["Abrir catálogo de Diluição", "#diluicao"],
              [
                "Estudar medicamentos cardiovasculares no CTI Cardio",
                "#cardio/medicamentos",
              ],
              ahaGuidelines,
            ]}
          />
        </section>
      </div>
    );
  }

  return (
    <div className="cart-study">
      <p>
        Relacione os materiais do carrinho às etapas do atendimento. As
        atribuições profissionais, o uso dos equipamentos e o fluxo de
        conferência precisam de validação institucional.
      </p>
      <div className="cart-study-grid">
        {reviewTopics.map(({ title, detail, links }) => (
          <article className="cart-study-card" key={title}>
            <h2>{title}</h2>
            <p>{detail}</p>
            <StudyLinks links={links} />
          </article>
        ))}
      </div>
      <section className="cart-study-card">
        <h2>Referências</h2>
        <StudyLinks
          links={[
            ahaGuidelines,
            [
              "Cofen · Resolução nº 704/2022, atuação da enfermagem no uso de desfibriladores",
              "https://www.cofen.gov.br/resolucao-cofen-no-704-2022/",
            ],
            [
              "Cofen · Resolução nº 736/2024, Processo de Enfermagem",
              "https://www.cofen.gov.br/resolucao-cofen-no-736-de-17-de-janeiro-de-2024/",
            ],
          ]}
        />
      </section>
    </div>
  );
}
