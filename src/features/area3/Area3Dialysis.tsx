import {
  dialysisAccesses,
  dialysisAlarms,
  dialysisPressures,
  dialysisTherapies,
} from "./area3-dialysis-data";
import {
  DialysisCircuit,
  DialysisEquipment,
  DialysisMechanisms,
} from "./DialysisFigures";
import { associatedAccesses } from "./area3-index";
import "./area3-dialysis.css";

const route = "#area-3/terapias";
const referenceRoute = "#area-3/referencias";
const supportPages = [
  ["conceitos", "Mecanismos, soluções e hemofiltros"],
  ["anticoagulacao", "Anticoagulação e reposição de cálcio"],
  ["acessos", "Acessos vasculares"],
] as const;
const referenceNames = {
  vantive: "Vantive · documentação PrisMax e Prismaflex",
  "kdigo-aki": "KDIGO · lesão renal aguda",
  cofen: "Cofen · competências profissionais",
  sbn: "Sociedade Brasileira de Nefrologia",
  "cdc-dialise": "CDC · segurança em diálise",
} as const;

type Reference = keyof typeof referenceNames;
type Therapy = (typeof dialysisTherapies)[number];

function References({ ids }: { ids: readonly Reference[] }) {
  return (
    <section className="dialysis-section">
      <h4>Referências e documentação</h4>
      <ul className="dialysis-reference-list">
        {ids.map((id) => (
          <li key={id}>
            <a href={`${referenceRoute}?ref=${id}`}>{referenceNames[id]}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Table({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div
      className="dialysis-table-scroll"
      tabIndex={0}
      role="region"
      aria-label={title}
    >
      <table className="dialysis-table">
        <caption>{title}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((value, index) => (
                <td key={headers[index + 1]}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TherapyPage({ therapy }: { therapy: Therapy }) {
  const conventional = therapy.equipment === "hemodialise";
  const platform = therapy.equipment === "plataforma";
  const parameterRows = [
    [
      "Fluxo de sangue (Qb)",
      "mL/min",
      "Volume de sangue que percorre o circuito por minuto.",
    ],
    [
      "Tempo de terapia",
      "h ou min",
      "Período planejado e tempo efetivamente entregue, com atenção às pausas.",
    ],
    [
      "Remoção líquida",
      "mL/h ou L/h para taxa, mL ou L para volume",
      "Saldo de fluido removido do paciente no intervalo indicado.",
    ],
  ];
  if (therapy.usesDialysate) {
    parameterRows.push([
      "Fluxo de dialisato (Qd)",
      conventional ? "mL/min" : "mL/h",
      "Fluxo da solução que passa pelo lado do dialisato.",
    ]);
  }
  if (therapy.usesReplacement) {
    parameterRows.push([
      "Fluxo de reposição",
      "mL/h",
      "Fluxo da solução de reposição, na via prescrita da modalidade.",
    ]);
  }
  if (conventional) {
    parameterRows.push([
      "Temperatura e condutividade do dialisato",
      "°C e mS/cm",
      "Parâmetros do dialisato. Confirme a apresentação no equipamento e a prescrição.",
    ]);
  } else {
    parameterRows.push([
      "Efluente",
      "mL/h, ou mL/kg/h na estimativa de dose da TRRC",
      "Total coletado pelo lado dos fluidos. Pode incluir dialisato usado e ultrafiltrado. Não equivale à remoção líquida do paciente.",
    ]);
  }
  const specificAlarm = conventional
    ? [
        "Condutividade ou temperatura do dialisato",
        "Alterações da composição, temperatura ou abastecimento do sistema podem gerar alerta. A interpretação depende do equipamento.",
      ]
    : [
        "Balança, bolsa ou fluxo de soluções",
        "Peso instável, dobra na linha, bolsa no limite ou divergência de fluxo são possibilidades conforme o conjunto e o equipamento.",
      ];

  return (
    <>
      <nav className="dialysis-actions" aria-label="Navegação de terapias">
        <a className="secondary" href={route}>
          Todas as terapias
        </a>
        <a className="secondary" href={`${route}/acessos`}>
          Acessos vasculares
        </a>
        <a className="secondary" href={`${route}/anticoagulacao`}>
          Anticoagulação
        </a>
      </nav>
      <section className="dialysis-section">
        <h3>{therapy.title}</h3>
        <p>{therapy.summary}</p>
        <h4>Princípio de funcionamento</h4>
        <p>{therapy.principle}</p>
        <h4>Modalidade e compatibilidade</h4>
        <p>{therapy.modalities}</p>
      </section>

      <section className="dialysis-section">
        <h4>Componentes e circuito extracorpóreo</h4>
        <div className="dialysis-figures">
          <DialysisEquipment platform={platform} conventional={conventional} />
          <DialysisCircuit
            title={therapy.title}
            dialysate={therapy.usesDialysate}
            replacement={therapy.usesReplacement}
            conventional={conventional}
            platform={platform}
          />
        </div>
        <p>
          Sensores acompanham pressão, ar e possíveis perdas de integridade da
          membrana conforme o sistema. A presença de sensores, balanças, bombas
          auxiliares e pinças depende do conjunto e da modalidade.
        </p>
        <p>
          <a href={`${route}/conceitos`}>
            Explorar mecanismos, soluções e hemofiltros
          </a>
        </p>
      </section>

      <Table
        title="Parâmetros e unidades"
        headers={["Parâmetro", "Unidade", "O que representa"]}
        rows={parameterRows}
      />
      <Table
        title="Pressões do sistema"
        headers={["Pressão", "Unidade habitual", "O que observar"]}
        rows={dialysisPressures}
      />
      <Table
        title="Alarmes e possíveis causas"
        headers={["Alarme", "Possibilidades para conferência"]}
        rows={[...dialysisAlarms, specificAlarm]}
      />
      <p className="dialysis-notice">
        Os nomes, unidades e limites de alarme variam conforme a edição do
        equipamento, o conjunto, a condição clínica e a prescrição. Consulte a
        instrução de uso e o protocolo local.
      </p>

      <section className="dialysis-section">
        <h4>Principais complicações</h4>
        <p>{therapy.complications}</p>
        <h4>Cuidados de enfermagem</h4>
        <p>{therapy.care}</p>
        <p>
          Higienize as mãos, observe o acesso e a condição do paciente e
          comunique sangramento, desconexão, suspeita de ar, queda de perfusão
          ou deterioração. Registre o que foi observado e as ações da equipe.
        </p>
        <h4>Limites de atuação</h4>
        <p>
          A observação, o registro e a comunicação devem seguir a competência e
          a supervisão profissional. Configuração e manipulação de soluções, do
          acesso ou do circuito dependem da equipe habilitada, da prescrição e
          do protocolo. Alarmes de segurança exigem avaliação da equipe.
        </p>
      </section>
      <References
        ids={
          platform
            ? ["vantive", "kdigo-aki", "cofen", "cdc-dialise"]
            : ["kdigo-aki", "sbn", "cofen", "cdc-dialise"]
        }
      />
    </>
  );
}

function SupportPage({ item }: { item: string }) {
  return (
    <>
      <nav className="dialysis-actions" aria-label="Navegação de terapias">
        <a className="secondary" href={route}>
          Todas as terapias
        </a>
        {supportPages
          .filter(([id]) => id !== item)
          .map(([id, title]) => (
            <a className="secondary" key={id} href={`${route}/${id}`}>
              {title}
            </a>
          ))}
      </nav>
      {item === "acessos" ? (
        <>
          <h3>Acessos vasculares</h3>
          <nav className="dialysis-actions" aria-label="Fichas do atlas de acessos">
            <a className="secondary" href="#acessos-vasculares/atlas">Consultar atlas de acessos</a>
            {associatedAccesses.map(([title, href]) => (
              <a className="secondary" href={href} key={href}>{title}</a>
            ))}
          </nav>
          {dialysisAccesses.map(({ title, summary, care }) => (
            <details className="dialysis-disclosure" key={title}>
              <summary>{title}</summary>
              <div>
                <p>{summary}</p>
                <p>{care}</p>
              </div>
            </details>
          ))}
          <p className="dialysis-notice">
            Acesso dialítico exige higiene das mãos, técnica asséptica e
            manipulação conforme competência profissional e protocolo do
            serviço. Dor, secreção, sangramento importante ou perda de função do
            acesso devem ser avaliados pela equipe.
          </p>
          <References ids={["cdc-dialise", "sbn", "cofen"]} />
        </>
      ) : item === "anticoagulacao" ? (
        <>
          <section className="dialysis-section">
            <h3>Anticoagulação e reposição de cálcio</h3>
            <h4>Anticoagulação regional com citrato</h4>
            <p>
              O citrato liga-se ao cálcio ionizado no circuito e ajuda a reduzir
              a coagulação do sangue nessa região. Parte do citrato pode
              retornar ao paciente. A equipe acompanha cálcio ionizado sistêmico
              e do circuito quando indicado, além do estado acidobásico e dos
              eletrólitos. Valores de cálcio ionizado costumam ser expressos em
              mmol/L.
            </p>
            <p>
              Desequilíbrio acidobásico ou alterações persistentes do cálcio
              precisam ser avaliados, inclusive quanto à possibilidade de
              acúmulo de citrato. A interpretação e a frequência de coleta
              dependem do protocolo.
            </p>
            <h4>Heparina</h4>
            <p>
              A heparina reduz a coagulação e pode ter efeito sistêmico mesmo
              quando usada no contexto de um circuito. Observe sinais de
              sangramento e a tendência das plaquetas. A equipe interpreta
              exames como o TTPa (segundos ou razão) ou anti-Xa (UI/mL),
              conforme a forma de heparina e o protocolo. Suspeita de
              trombocitopenia induzida por heparina exige avaliação.
            </p>
            <h4>Reposição de cálcio</h4>
            <p>
              Em protocolos com citrato, a reposição prescrita pode compensar
              perdas de cálcio e ajudar a manter a concentração sistêmica. A
              equipe avalia os resultados e o balanço; a via e as soluções
              associadas precisam ser confirmadas na prescrição.
            </p>
          </section>
          <p className="dialysis-notice">
            A escolha do anticoagulante, o uso de cálcio e qualquer ajuste
            dependem da equipe habilitada, da prescrição e do protocolo local.
          </p>
          <References ids={["kdigo-aki", "cofen", "vantive"]} />
        </>
      ) : (
        <>
          <DialysisMechanisms />
          <section className="dialysis-section">
            <h4>Soluções dialíticas e de reposição</h4>
            <p>
              O dialisato circula do outro lado da membrana e favorece a troca
              por difusão. A solução de reposição entra no lado do sangue
              conforme a modalidade. A composição de eletrólitos e tampões
              depende do produto e da prescrição, inclusive quando há
              anticoagulação regional com citrato.
            </p>
            <p>
              Confira o rótulo, a validade, a via e a integridade do produto
              conforme competência. A equipe habilitada avalia a compatibilidade
              e qualquer mudança de solução.
            </p>
            <h4>Hemofiltros</h4>
            <p>
              A membrana semipermeável separa o sangue do compartimento dos
              fluidos. O material, a área e a permeabilidade influenciam as
              trocas. O filtro e o conjunto devem ser compatíveis com o
              equipamento, a modalidade e a prescrição.
            </p>
            <p>
              Observe as tendências de pressão, a integridade do sistema e
              sinais de perda de desempenho ou coagulação. Siga a competência
              profissional e o protocolo para registrar e comunicar suspeitas.
            </p>
          </section>
          <References ids={["kdigo-aki", "sbn", "vantive"]} />
        </>
      )}
    </>
  );
}

export function Area3Dialysis({ item }: { item?: string }) {
  const therapy = dialysisTherapies.find(({ id }) => id === item);
  const support = supportPages.find(([id]) => id === item);
  return (
    <section className="area3-dialysis" aria-labelledby="area3-dialysis-title">
      <h2 id="area3-dialysis-title">Terapias dialíticas</h2>
      {therapy ? (
        <TherapyPage therapy={therapy} />
      ) : support ? (
        <SupportPage item={support[0]} />
      ) : (
        <>
          {item && (
            <p role="status">
              Terapia ou tópico indisponível. Escolha um item abaixo.
            </p>
          )}
          <nav
            className="dialysis-card-grid"
            aria-label="Equipamentos e modalidades dialíticas"
          >
            {dialysisTherapies.map(({ id, title, summary }) => (
              <a className="dialysis-card" href={`${route}/${id}`} key={id}>
                <strong>{title}</strong>
                <span>{summary}</span>
              </a>
            ))}
          </nav>
          <nav
            className="dialysis-actions"
            aria-label="Conceitos, anticoagulação e acessos"
          >
            {supportPages.map(([id, title]) => (
              <a className="secondary" key={id} href={`${route}/${id}`}>
                {title}
              </a>
            ))}
            <a className="secondary" href="#area-3/ferramentas">
              Comparadores e simuladores
            </a>
          </nav>
        </>
      )}
    </section>
  );
}
