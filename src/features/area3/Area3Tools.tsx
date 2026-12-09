import { useState } from "react";
import {
  BellRing,
  Calculator,
  ClipboardCheck,
  FileText,
  GitCompareArrows,
  HeartPulse,
  ListChecks,
  Microscope,
  Monitor,
  ShieldPlus,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import {
  SpecialtyCases,
  SpecialtyChecklist,
} from "../specialties/SpecialtyTraining";
import { Area3Calculators, type Area3Calculation } from "./Area3Calculators";
import { Area3PpeSelector } from "./Area3Precautions";
import { dialysisTherapies } from "./area3-dialysis-data";
import {
  area3ToolEntries,
  clinicalCases,
  dialysisAlarmCases,
  dialysisChecklist,
  documentationModels,
  machineScenes,
  microbiologyQuiz,
  ppeChecklist,
} from "./area3-training";
import "./area3-tools.css";

const toolsRoute = "#area-3/ferramentas";

type Tool = (typeof area3ToolEntries)[number]["id"];

const icons: Record<Tool, LucideIcon> = {
  epis: ShieldPlus,
  modalidades: GitCompareArrows,
  equipamentos: Monitor,
  maquina: HeartPulse,
  alarmes: BellRing,
  casos: Stethoscope,
  quiz: Microscope,
  "checklist-dialise": ClipboardCheck,
  "checklist-epis": ListChecks,
  calculadoras: Calculator,
  anotacoes: FileText,
};

type Link = readonly [label: string, href: string];

function StudyLinks({ links }: { links: readonly Link[] }) {
  return (
    <ul className="neuro-inline-links" aria-label="Conteúdos para revisão">
      {links.map(([label, href]) => (
        <li key={href}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  );
}

const modalities = dialysisTherapies.filter(
  ({ equipment }) => equipment !== "plataforma",
);

function ModalityComparison() {
  const [first, setFirst] = useState("hemodialise");
  const [second, setSecond] = useState("cvvhdf");

  return (
    <>
      <p>
        Escolha duas modalidades para comparar os mecanismos e as soluções do
        circuito.
      </p>
      <div className="area3-tools-pair">
        {(
          [
            ["Primeira modalidade", first, setFirst],
            ["Segunda modalidade", second, setSecond],
          ] as const
        ).map(([label, selected, onSelect]) => {
          const therapy = modalities.find(({ id }) => id === selected);
          if (!therapy) return null;

          return (
            <article className="area3-tools-panel" key={label}>
              <label className="area3-tools-field">
                <span>{label}</span>
                <select
                  value={selected}
                  onChange={(event) => onSelect(event.currentTarget.value)}
                >
                  {modalities.map(({ id, title }) => (
                    <option key={id} value={id}>
                      {title}
                    </option>
                  ))}
                </select>
              </label>
              <h4>{therapy.title}</h4>
              <dl className="area3-tools-facts">
                <div>
                  <dt>Modalidade</dt>
                  <dd>{therapy.summary}</dd>
                </div>
                <div>
                  <dt>Mecanismo</dt>
                  <dd>{therapy.principle}</dd>
                </div>
                <div>
                  <dt>Dialisato no circuito da modalidade</dt>
                  <dd>{therapy.usesDialysate ? "Presente" : "Ausente"}</dd>
                </div>
                <div>
                  <dt>Solução de reposição no circuito da modalidade</dt>
                  <dd>{therapy.usesReplacement ? "Presente" : "Ausente"}</dd>
                </div>
              </dl>
              <a href={"#area-3/terapias/" + therapy.id}>
                Ver detalhes de {therapy.title}
              </a>
            </article>
          );
        })}
      </div>
      <p className="neuro-section-note">
        A escolha da modalidade e as configurações dependem da avaliação
        clínica, da prescrição e do protocolo local.
      </p>
    </>
  );
}

const deviceComparisons = [
  {
    id: "circuito",
    label: "Circuito e soluções",
    prismax:
      "Identifique o conjunto extracorpóreo indicado para a versão do PrisMax. Na modalidade habilitada, acompanhe as linhas de sangue, a pesagem das bolsas e o efluente.",
    prismaflex:
      "Identifique o conjunto dedicado ao Prismaflex e verifique sua compatibilidade com a terapia selecionada. Observe no manual as vias do circuito e as soluções previstas para esse conjunto.",
    shared:
      "Ambas as plataformas oferecem modalidades contínuas de referência. Confirme no manual do sistema e do conjunto quais estão habilitadas na unidade.",
  },
  {
    id: "monitorizacao",
    label: "Monitorização e alarmes",
    prismax:
      "No painel do PrisMax, reconheça os campos de pressão, balanço e efluente pela nomenclatura da versão instalada. Use os avisos e registros desse manual para estudar cada sinal.",
    prismaflex:
      "Compare a mensagem exibida no Prismaflex com a tabela de alarmes da sua versão. Relacione a leitura de acesso, filtro, retorno ou efluente ao segmento descrito no manual.",
    shared:
      "O segmento observado e o estado do paciente ajudam a interpretar os dados. A mensagem, a faixa e a resposta técnica devem ser verificadas separadamente em cada equipamento.",
  },
  {
    id: "documentacao",
    label: "Documentação do equipamento",
    prismax:
      "Procure a instrução de uso do sistema PrisMax e os documentos da versão de software, do conjunto e dos acessórios empregados na unidade.",
    prismaflex:
      "Procure a instrução de uso do sistema Prismaflex e os documentos da versão de software, do conjunto e dos acessórios empregados na unidade.",
    shared:
      "Identifique o nome exato do dispositivo e a revisão do documento. Treinamento e atribuições assistenciais são definidos pelo serviço para a instalação local.",
  },
] as const;

function DeviceComparison() {
  const [index, setIndex] = useState(0);
  const comparison = deviceComparisons[index];

  return (
    <>
      <label className="area3-tools-field">
        <span>Aspecto da comparação</span>
        <select
          value={index}
          onChange={(event) => setIndex(Number(event.currentTarget.value))}
        >
          {deviceComparisons.map(({ id, label }, optionIndex) => (
            <option key={id} value={optionIndex}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="area3-tools-pair">
        {(
          [
            ["PrisMax", "prismax"],
            ["Prismaflex", "prismaflex"],
          ] as const
        ).map(([title, id]) => (
          <article className="area3-tools-panel" key={id}>
            <h4>{title}</h4>
            <p>{comparison[id]}</p>
            <a href={"#area-3/terapias/" + id}>Abrir ficha de {title}</a>
          </article>
        ))}
      </div>
      <p className="neuro-alert">{comparison.shared}</p>
      <StudyLinks
        links={[
          [
            "Documentação oficial da Vantive",
            "#area-3/referencias?ref=vantive",
          ],
        ]}
      />
    </>
  );
}

function SimulatedCircuit({
  segment,
}: {
  segment: (typeof machineScenes)[number]["segment"];
}) {
  return (
    <svg
      className="area3-tools-circuit"
      viewBox="0 0 470 174"
      role="img"
      aria-label="Circuito conceitual com acesso antes da bomba, filtro, retorno e via de efluente"
    >
      <g
        className="area3-tools-circuit-lines"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          data-active={segment === "access"}
          d="M 86,66 H 139 M 127,57 L 139,66 L 127,75"
        />
        <path d="M 189,66 H 242 M 230,57 L 242,66 L 230,75" />
        <path d="M 308,66 H 374 M 362,57 L 374,66 L 362,75" />
        <path
          data-active={segment === "effluent"}
          d="M 276,101 V 139 H 318 M 306,130 L 318,139 L 306,148"
        />
      </g>
      <g className="area3-tools-circuit-nodes">
        <rect
          x="7"
          y="42"
          width="79"
          height="48"
          rx="9"
          data-active={segment === "access"}
        />
        <circle cx="164" cy="66" r="25" />
        <rect
          x="242"
          y="31"
          width="66"
          height="70"
          rx="12"
          data-active={segment === "filter"}
        />
        <rect x="374" y="42" width="89" height="48" rx="9" />
        <rect
          x="318"
          y="116"
          width="145"
          height="46"
          rx="9"
          data-active={segment === "effluent"}
        />
      </g>
      <g className="area3-tools-circuit-labels" textAnchor="middle">
        <text x="46" y="72">
          Acesso
        </text>
        <text x="164" y="113">
          Bomba
        </text>
        <text x="275" y="72">
          Filtro
        </text>
        <text x="418" y="72">
          Retorno
        </text>
        <text x="391" y="144">
          Efluente
        </text>
      </g>
    </svg>
  );
}

function MachineSimulator() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const scene = machineScenes[index];

  return (
    <>
      <p className="neuro-section-note">
        Painel conceitual com dados fictícios. As unidades e os campos do
        equipamento real seguem a instrução de uso da versão instalada.
      </p>
      <label className="area3-tools-field">
        <span>Cenário do painel</span>
        <select
          value={index}
          onChange={(event) => {
            setIndex(Number(event.currentTarget.value));
            setRevealed(false);
          }}
        >
          {machineScenes.map(({ id, title }, optionIndex) => (
            <option key={id} value={optionIndex}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <div className="area3-tools-panel">
        <h4>{scene.indication}</h4>
        <SimulatedCircuit segment={scene.segment} />
        <dl className="area3-tools-facts">
          <div>
            <dt>Pressão de acesso</dt>
            <dd>{scene.access}</dd>
          </div>
          <div>
            <dt>Pressão transmembrana</dt>
            <dd>{scene.transmembrane}</dd>
          </div>
          <div>
            <dt>Volumes e ocorrência</dt>
            <dd>{scene.volumes}</dd>
          </div>
        </dl>
      </div>
      <p>{scene.question}</p>
      <button
        type="button"
        className="secondary"
        aria-controls="area3-machine-reasoning"
        aria-expanded={revealed}
        onClick={() => setRevealed(!revealed)}
      >
        {revealed ? "Ocultar explicação" : "Ver explicação"}
      </button>
      <div
        id="area3-machine-reasoning"
        className="neuro-case-result"
        hidden={!revealed}
      >
        <p>{scene.reasoning}</p>
      </div>
      <StudyLinks
        links={[
          ["Princípios e circuito dialítico", "#area-3/terapias/conceitos"],
          ["Praticar com alarmes", toolsRoute + "/alarmes"],
        ]}
      />
    </>
  );
}

function NursingNotes() {
  return (
    <>
      <p>
        Exemplos com dados fictícios. Na assistência, registre achados
        observados, ações realizadas e comunicação à equipe no sistema
        institucional.
      </p>
      {documentationModels.map(({ title, structure, example }) => (
        <details key={title} className="neuro-disclosure">
          <summary>{title}</summary>
          <p className="neuro-content">{structure}</p>
          <blockquote className="area3-tools-example">{example}</blockquote>
        </details>
      ))}
    </>
  );
}

type OpenCalculator = (kind: Area3Calculation) => void;

function ToolContent({
  id,
  openCalculator,
}: {
  id: Tool;
  openCalculator: OpenCalculator;
}) {
  switch (id) {
    case "epis":
      return <Area3PpeSelector />;
    case "modalidades":
      return <ModalityComparison />;
    case "equipamentos":
      return <DeviceComparison />;
    case "maquina":
      return <MachineSimulator />;
    case "alarmes":
      return (
        <>
          <p>
            Situações fictícias de monitorização. As respostas técnicas cabem à
            equipe habilitada, conforme a instrução de uso e o protocolo local.
          </p>
          <SpecialtyCases cases={dialysisAlarmCases} />
          <StudyLinks
            links={[
              ["Terapias dialíticas", "#area-3/terapias"],
              [
                "Documentação oficial da Vantive",
                "#area-3/referencias?ref=vantive",
              ],
            ]}
          />
        </>
      );
    case "casos":
      return (
        <>
          <p>
            Leia cada caso fictício e escolha o que observar, registrar ou
            comunicar à equipe.
          </p>
          <SpecialtyCases cases={clinicalCases} />
          <StudyLinks
            links={[
              ["Nefrologia intensiva", "#area-3/nefrologia"],
              ["Terapias dialíticas", "#area-3/terapias"],
            ]}
          />
        </>
      );
    case "quiz":
      return (
        <>
          <SpecialtyCases cases={microbiologyQuiz} />
          <StudyLinks
            links={[
              ["Atlas de microbiologia", "#area-3/atlas"],
              ["Precauções e isolamentos", "#area-3/precaucoes"],
            ]}
          />
        </>
      );
    case "checklist-dialise":
      return (
        <>
          <p>
            Revise os pontos de observação que cabem à enfermagem. A rotina
            assistencial segue o plano de cuidados, a supervisão e o protocolo
            da unidade.
          </p>
          <SpecialtyChecklist groups={dialysisChecklist} />
          <StudyLinks
            links={[
              ["Modelos de anotações", toolsRoute + "/anotacoes"],
              [
                "Segurança em diálise · CDC",
                "#area-3/referencias?ref=cdc-dialise",
              ],
            ]}
          />
        </>
      );
    case "checklist-epis":
      return (
        <>
          <p>
            Use este roteiro para revisar a preparação e a retirada. A escolha
            dos EPIs e a sequência aplicável dependem da precaução, do
            procedimento e do protocolo local.
          </p>
          <SpecialtyChecklist groups={ppeChecklist} />
          <StudyLinks
            links={[
              ["Guia ilustrado de biossegurança", "#area-3/biosseguranca"],
              ["Seletor de EPIs", toolsRoute + "/epis"],
            ]}
          />
        </>
      );
    case "calculadoras":
      return <Area3Calculators openCalculator={openCalculator} />;
    case "anotacoes":
      return <NursingNotes />;
  }
}

export function Area3Tools({
  item,
  openCalculator,
}: {
  item?: string;
  openCalculator: OpenCalculator;
}) {
  const current = area3ToolEntries.find(({ id }) => id === item);

  if (current) {
    return (
      <div className="area3-tools neuro-content" key={current.id}>
        <nav
          className="neuro-section-nav"
          aria-label="Navegação das ferramentas"
        >
          <a href={toolsRoute}>← Todas as ferramentas</a>
        </nav>
        <h3 id={"area3-tool-" + current.id} tabIndex={-1}>
          {current.title}
        </h3>
        <ToolContent id={current.id} openCalculator={openCalculator} />
      </div>
    );
  }

  return (
    <ul className="area3-tools-index" aria-label="Ferramentas disponíveis">
      {area3ToolEntries.map(({ id, title, summary }) => {
        const Icon = icons[id];
        return (
          <li key={id}>
            <a href={toolsRoute + "/" + id}>
              <Icon size={22} aria-hidden="true" />
              <span>
                <strong>{title}</strong>
                <span>{summary}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
