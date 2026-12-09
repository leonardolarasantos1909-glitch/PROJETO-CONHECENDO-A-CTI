import { Droplets, Glasses, Hand, ScanFace, Shirt } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useId, useState } from "react";
import "./area3-biosafety.css";

type ProcedureStep = {
  label: string;
  detail: string;
  icon: LucideIcon;
};

const donning: ProcedureStep[] = [
  {
    label: "Higienize as mãos",
    detail:
      "Confira a precaução, a indicação e a integridade dos EPIs antes da entrada.",
    icon: Droplets,
  },
  {
    label: "Vista o avental",
    detail:
      "Cubra o tronco e os braços até os punhos. Feche conforme o modelo.",
    icon: Shirt,
  },
  {
    label: "Coloque a máscara ou o respirador",
    detail:
      "Cubra nariz e boca. Faça a verificação de vedação a cada colocação de um respirador.",
    icon: ScanFace,
  },
  {
    label: "Coloque a proteção ocular",
    detail:
      "Ajuste os óculos de proteção ou o protetor facial indicado para o atendimento.",
    icon: Glasses,
  },
  {
    label: "Calce as luvas",
    detail: "Cubra os punhos do avental quando a indicação exigir ambos.",
    icon: Hand,
  },
];

const doffing: ProcedureStep[] = [
  {
    label: "Retire as luvas",
    detail:
      "Evite tocar a superfície externa com a pele. Higienize as mãos se houver suspeita de contaminação.",
    icon: Hand,
  },
  {
    label: "Retire a proteção ocular",
    detail:
      "Segure pelas hastes ou pelo elástico. Encaminhe os itens reutilizáveis para processamento.",
    icon: Glasses,
  },
  {
    label: "Retire o avental",
    detail:
      "Manuseie pela face interna, dobre a face usada para dentro e encaminhe ao local indicado.",
    icon: Shirt,
  },
  {
    label: "Retire a máscara ou o respirador",
    detail:
      "Segure pelos elásticos ou tiras. Na precaução por aerossóis, retire o respirador após sair e fechar a porta, no local designado pelo serviço.",
    icon: ScanFace,
  },
  {
    label: "Higienize as mãos",
    detail:
      "Higienize ao terminar e imediatamente a qualquer etapa em que houver suspeita de contaminação.",
    icon: Droplets,
  },
];

const handHygieneMoments = [
  "Antes de tocar o paciente",
  "Antes de realizar um procedimento limpo ou asséptico",
  "Após risco de exposição a fluidos corporais",
  "Após tocar o paciente",
  "Após tocar superfícies próximas ao paciente",
];

const transmissionModes = [
  {
    id: "contato",
    label: "Contato",
    diagram: "Contato indireto entre pacientes por mãos e superfícies",
    note: "O contato pode ser direto, entre pessoas, ou indireto, por mãos, equipamentos ou superfícies contaminadas. Higienize as mãos nos momentos indicados, processe os itens compartilhados e aplique a precaução definida pela equipe.",
  },
  {
    id: "goticulas",
    label: "Gotículas",
    diagram: "Gotículas alcançam as mucosas de uma pessoa próxima",
    note: "Em determinadas infecções, gotículas respiratórias podem alcançar olhos, nariz ou boca de pessoas próximas. A máscara cirúrgica integra as precauções de gotículas, com proteção ocular quando indicada. Use as orientações de controle da fonte e de transporte do serviço.",
  },
  {
    id: "aerossois",
    label: "Aerossóis",
    diagram: "Partículas respiratórias podem permanecer suspensas no ar",
    note: "Partículas respiratórias infecciosas podem permanecer no ar e ser inaladas. Para agente ou situação que exija precaução por aerossóis, a equipe define o respirador e o ambiente adequados, de acordo com as condições do serviço.",
  },
] as const;

const pressureModes = [
  {
    label: "Pressão negativa",
    direction: "O ar tende a fluir do corredor para o quarto",
    detail:
      "O quarto tem pressão menor que a do ambiente adjacente. O fluxo para dentro contribui para conter partículas no quarto de isolamento respiratório. A equipe responsável verifica o funcionamento e orienta a manutenção da porta fechada.",
  },
  {
    label: "Pressão positiva",
    direction: "O ar tende a fluir do quarto para o corredor",
    detail:
      "O quarto tem pressão maior que a do ambiente adjacente. O fluxo para fora integra a proteção de pacientes selecionados, como alguns receptores de transplante de células-tronco hematopoiéticas. Se o paciente também necessitar de isolamento respiratório, solicite avaliação do controle de infecções e da engenharia.",
  },
] as const;

function Procedure({
  title,
  steps,
  open,
}: {
  title: string;
  steps: ProcedureStep[];
  open?: boolean;
}) {
  return (
    <details className="neuro-disclosure" open={open}>
      <summary>{title}</summary>
      <ol className="area3-bio-steps">
        {steps.map(({ label, detail, icon: Icon }) => (
          <li key={label}>
            <Icon aria-hidden="true" className="area3-bio-step-icon" />
            <div>
              <strong>{label}</strong>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </details>
  );
}

function DiagramOptions({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: readonly string[];
  selected: number;
  onChange: (index: number) => void;
}) {
  const id = useId();

  return (
    <fieldset className="area3-bio-options">
      <legend>{label}</legend>
      <div>
        {options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name={id}
              checked={selected === index}
              onChange={() => onChange(index)}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PersonSymbol({
  x,
  facingLeft = false,
}: {
  x: number;
  facingLeft?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} 35) scale(${facingLeft ? -1 : 1} 1)`}
      className="area3-bio-outline"
    >
      <circle cx="0" cy="18" r="17" />
      <path d="M-29 85v-9a29 29 0 0 1 58 0v9z" />
      <path d="M8 15h1m0 10h8" />
    </g>
  );
}

function TransmissionDiagram() {
  const [selected, setSelected] = useState(0);
  const mode = transmissionModes[selected];

  return (
    <section className="area3-bio-diagram">
      <h4>Vias de transmissão</h4>
      <DiagramOptions
        label="Via de transmissão"
        options={transmissionModes.map(({ label }) => label)}
        selected={selected}
        onChange={setSelected}
      />
      <figure>
        <svg viewBox="0 0 360 150" role="img" aria-label={mode.diagram}>
          <PersonSymbol x={65} />
          <PersonSymbol x={295} facingLeft />
          {mode.id === "contato" && (
            <g className="area3-bio-outline">
              <path d="M95 82h53l-8-7m8 7-8 7m72-7h53l-8-7m8 7-8 7" />
              <rect
                x="155"
                y="75"
                width="50"
                height="14"
                rx="3"
                className="area3-bio-surface"
              />
              <path d="M162 89v30m36-30v30" />
              <circle cx="173" cy="67" r="3" className="area3-bio-marker" />
              <circle cx="186" cy="65" r="3" className="area3-bio-marker" />
            </g>
          )}
          {mode.id === "goticulas" && (
            <g className="area3-bio-marker">
              <path d="M99 57q9 7 0 12q-9-4 0-12Zm37 4q10 8 0 13q-10-5 0-13Zm39 3q12 9 0 14q-12-5 0-14Zm39-5q9 8 0 13q-10-5 0-13Zm32-5q8 7 0 11q-8-4 0-11Z" />
            </g>
          )}
          {mode.id === "aerossois" && (
            <g className="area3-bio-marker">
              <circle cx="101" cy="54" r="3" />
              <circle cx="128" cy="63" r="3" />
              <circle cx="137" cy="38" r="3" />
              <circle cx="162" cy="49" r="3" />
              <circle cx="175" cy="69" r="3" />
              <circle cx="198" cy="37" r="3" />
              <circle cx="214" cy="67" r="3" />
              <circle cx="237" cy="47" r="3" />
              <circle cx="253" cy="60" r="3" />
            </g>
          )}
        </svg>
        <figcaption aria-live="polite">{mode.note}</figcaption>
      </figure>
    </section>
  );
}

function PressureDiagram() {
  const [selected, setSelected] = useState(0);
  const mode = pressureModes[selected];

  return (
    <section className="area3-bio-diagram">
      <h4>Fluxo de ar entre ambientes</h4>
      <DiagramOptions
        label="Pressão do ambiente"
        options={pressureModes.map(({ label }) => label)}
        selected={selected}
        onChange={setSelected}
      />
      <figure>
        <svg viewBox="0 0 360 150" role="img" aria-label={mode.direction}>
          <rect
            x="180"
            y="23"
            width="160"
            height="106"
            className="area3-bio-surface"
          />
          <path
            d="M180 50V23h160v106H180V99M20 23h160M20 129h160"
            className="area3-bio-outline"
          />
          <path d="M20 23v106" className="area3-bio-outline area3-bio-dashed" />
          <path
            d="M248 97V60h12v14h55v23Zm0 0v10m67-10v10"
            className="area3-bio-outline"
          />
          <path
            d="M82 75h139m-14-11 14 11-14 11"
            transform={
              selected === 1 ? "translate(303 0) scale(-1 1)" : undefined
            }
            className="area3-bio-flow-arrow"
          />
        </svg>
        <div className="area3-bio-room-labels" aria-hidden="true">
          <span>Corredor</span>
          <span>Quarto</span>
        </div>
        <figcaption aria-live="polite">
          <strong>{mode.direction}.</strong> {mode.detail}
        </figcaption>
      </figure>
    </section>
  );
}

export function Area3Biosafety() {
  return (
    <div className="neuro-content area3-biosafety">
      <p>
        Previna a transmissão entre pacientes, visitantes e profissionais com
        higiene das mãos, barreiras adequadas e processamento seguro de
        materiais.
      </p>

      <section className="area3-bio-card">
        <h3>Paramentação e desparamentação</h3>
        <p>
          Os guias ilustram um exemplo de uso conjunto dos EPIs. A indicação dos
          itens, a sequência e os locais de colocação e retirada dependem da
          precaução, da atividade e do protocolo institucional.
        </p>
        <Procedure
          title="Guia ilustrado de paramentação"
          steps={donning}
          open
        />
        <Procedure title="Guia ilustrado de desparamentação" steps={doffing} />
        <p>
          Confira as barreiras de cada situação em{" "}
          <a href="#area-3/precaucoes">Precauções e isolamentos</a> e as fontes
          em <a href="#area-3/referencias?ref=anvisa-precaucoes">Anvisa</a> e{" "}
          <a href="#area-3/referencias?ref=cdc-isolamento">CDC</a>.
        </p>
      </section>

      <section className="area3-bio-card">
        <h3>Higiene das mãos</h3>
        <h4>Cinco momentos</h4>
        <ol className="area3-bio-moments">
          {handHygieneMoments.map((moment, index) => (
            <li key={moment}>
              <span aria-hidden="true">{index + 1}</span>
              {moment}
            </li>
          ))}
        </ol>
        <p>Higienize as mãos antes de calçar e após retirar luvas.</p>
        <div className="area3-bio-grid">
          <div className="area3-bio-panel">
            <h4>Água e sabonete · 40 a 60 segundos</h4>
            <p>
              Use quando houver sujeira visível ou após usar o banheiro. Para
              suspeita de exposição a agentes formadores de esporos, siga as
              orientações da unidade sobre a lavagem das mãos.
            </p>
            <p>
              Molhe as mãos, aplique sabonete e friccione palmas, dorsos,
              espaços entre os dedos, dorso dos dedos, polegares e pontas dos
              dedos. Enxágue e seque com papel-toalha. Se a torneira for manual,
              use o papel para fechá-la.
            </p>
          </div>
          <div className="area3-bio-panel">
            <h4>Preparação alcoólica · 20 a 30 segundos</h4>
            <p>
              Use em mãos sem sujidade visível nas situações indicadas. Aplique
              produto próprio para as mãos em quantidade que cubra todas as
              superfícies. Friccione palmas, dorsos, espaços entre os dedos,
              dorso dos dedos, polegares e pontas dos dedos até secar.
            </p>
          </div>
        </div>
        <p>
          Fonte técnica.{" "}
          <a href="#area-3/referencias?ref=oms-maos">OMS · Higiene das mãos</a>
        </p>
      </section>

      <section className="area3-bio-card">
        <h3>Proteção respiratória e ambiente</h3>
        <dl className="area3-bio-grid">
          <div className="area3-bio-panel">
            <dt>Máscara cirúrgica</dt>
            <dd>
              Barreira contra gotículas e respingos, conforme a indicação.
              Também pode ser utilizada para controle da fonte. Seu ajuste ao
              rosto difere do de um respirador.
            </dd>
          </div>
          <div className="area3-bio-panel">
            <dt>PFF2</dt>
            <dd>
              Peça semifacial filtrante da classe PFF2 na classificação
              brasileira. Requer vedação ao rosto. O serviço orienta a seleção
              e o teste de ajuste.
            </dd>
          </div>
          <div className="area3-bio-panel">
            <dt>N95</dt>
            <dd>
              Respirador com classificação N95 do NIOSH, nos Estados Unidos. A
              conformidade, a indicação e o ajuste ao rosto precisam ser
              conferidos no programa de proteção respiratória da unidade.
            </dd>
          </div>
        </dl>
        <p>
          Verifique a vedação do respirador ao colocá-lo. Barba na região de
          vedação pode comprometer o ajuste. A seleção do EPI e o controle do
          ambiente devem seguir a avaliação da unidade.
        </p>
        <div className="area3-bio-grid">
          <TransmissionDiagram />
          <PressureDiagram />
        </div>
        <p>
          Orientações de referência.{" "}
          <a href="#area-3/referencias?ref=anvisa-precaucoes">
            Protocolo Anvisa
          </a>
        </p>
      </section>

      <section className="area3-bio-card">
        <h3>Perfurocortantes e exposição ocupacional</h3>
        <div className="area3-bio-grid">
          <div className="area3-bio-panel">
            <h4>Prevenção</h4>
            <ul>
              <li>
                Posicione o coletor rígido próximo ao local de uso e observe seu
                limite de preenchimento.
              </li>
              <li>
                Use os dispositivos de segurança previstos e descarte o
                perfurocortante imediatamente após o uso.
              </li>
              <li>
                Evite reencapar agulhas ou desconectá-las manualmente. Encaminhe
                o conjunto conforme o fluxo de descarte do serviço.
              </li>
            </ul>
          </div>
          <div className="area3-bio-panel">
            <h4>Após exposição a material biológico</h4>
            <ul>
              <li>
                Lave a pele atingida com água e sabonete. Irrigue mucosas com
                água ou solução fisiológica. Evite espremer o ferimento e usar
                produtos irritantes.
              </li>
              <li>
                Comunique imediatamente a exposição e procure atendimento pelo
                fluxo institucional. A avaliação para profilaxia pós-exposição é
                urgente.
              </li>
              <li>
                Registre o acidente pelo canal autorizado. A equipe de
                referência avalia o tipo de exposição, a necessidade de
                profilaxia e o seguimento para HIV, hepatite B e hepatite C.
              </li>
            </ul>
          </div>
        </div>
        <p>
          Fluxo de referência para avaliação.{" "}
          <a href="#area-3/referencias?ref=ms-pep">Ministério da Saúde · PEP</a>
        </p>
      </section>

      <section className="area3-bio-card">
        <h3>Limpeza, resíduos e transmissão cruzada</h3>
        <div className="area3-bio-grid">
          <div className="area3-bio-panel">
            <h4>Limpeza concorrente</h4>
            <p>
              Ocorre durante a ocupação e quando há sujidade. Inclua superfícies
              de alto toque e equipamentos conforme a rotina e a divisão de
              responsabilidades da unidade.
            </p>
          </div>
          <div className="area3-bio-panel">
            <h4>Limpeza terminal</h4>
            <p>
              Abrange a área e as superfícies previstas no protocolo, por
              exemplo após alta, transferência ou desocupação do leito. Confirme
              a conclusão antes de liberar o ambiente.
            </p>
          </div>
        </div>
        <ul>
          <li>
            Use produtos autorizados, respeitando a remoção de sujidade, o tempo
            de contato e a compatibilidade da superfície. Confirme a indicação
            de produto esporicida quando o agente exigir.
          </li>
          <li>
            Separe resíduos no momento da geração de acordo com o plano de
            gerenciamento de resíduos do serviço. Use o recipiente destinado a
            cada grupo, incluindo o coletor rígido para perfurocortantes.
          </li>
          <li>
            Separe o material limpo do utilizado, troque as luvas entre
            pacientes e conforme a atividade e processe os equipamentos
            compartilhados antes do próximo uso.
          </li>
        </ul>
        <p>
          Orientações sobre descarte.{" "}
          <a href="#area-3/referencias?ref=anvisa-residuos">
            Anvisa · Resíduos de serviços de saúde
          </a>
        </p>
      </section>

      <section className="area3-bio-card">
        <h3>Prevenção de infecções em diálise</h3>
        <div className="area3-bio-grid">
          <div className="area3-bio-panel">
            <h4>Cateter dialítico</h4>
            <ul>
              <li>
                Higienize as mãos, mantenha a técnica asséptica e desinfete as
                conexões a cada acesso conforme o protocolo.
              </li>
              <li>
                Avalie se o curativo está seco, íntegro e aderido. Use a
                técnica, a cobertura e o antisséptico definidos pelo serviço.
              </li>
              <li>
                Reconheça e comunique dor, hiperemia, secreção, febre ou
                calafrios. Registre o achado e revise a necessidade do cateter
                com a equipe.
              </li>
            </ul>
          </div>
          <div className="area3-bio-panel">
            <h4>Serviços de hemodiálise</h4>
            <ul>
              <li>
                Prepare medicamentos na área limpa. Mantenha materiais usados e
                utensílios contaminados separados e preserve a técnica
                asséptica.
              </li>
              <li>
                Limpe e desinfete a estação, as superfícies e os equipamentos
                entre pacientes. Siga o plano do serviço para vigilância de
                infecções e qualidade da água e das soluções.
              </li>
              <li>
                Confirme com a equipe o acompanhamento vacinal e sorológico, bem
                como as medidas de isolamento e de equipamento dedicado na
                hepatite B, quando indicadas.
              </li>
            </ul>
          </div>
        </div>
        <p>
          Medidas de referência para serviços de hemodiálise.{" "}
          <a href="#area-3/referencias?ref=cdc-dialise">
            CDC · Dialysis Safety
          </a>
        </p>
      </section>
    </div>
  );
}
