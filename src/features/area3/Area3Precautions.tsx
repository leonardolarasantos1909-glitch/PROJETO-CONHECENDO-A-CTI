import {
  BadgePlus,
  DoorClosed,
  Droplets,
  Hand,
  Layers3,
  Maximize2,
  Printer,
  ShieldCheck,
  Shirt,
  SprayCan,
  Wind,
  X,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  area3Precautions,
  precautionReferenceNames,
  type Precaution,
  type PrecautionId,
} from "./precautionsData";
import "./area3-precautions.css";

const precautionsRoute = "#area-3/precaucoes";

const precautionIcons = {
  padrao: ShieldCheck,
  contato: Hand,
  goticulas: Droplets,
  aerossois: Wind,
  enterico: SprayCan,
  "ambiente-protetor": DoorClosed,
  combinadas: Layers3,
  "procedimentos-aerossol": BadgePlus,
};

const ppeExamples: Record<
  PrecautionId,
  { scenario: string; reason: string }
> = {
  padrao: {
    scenario: "Higiene oral com risco de respingos",
    reason: "A mucosa oral e o risco de respingos orientam a proteção das mãos, da roupa e das mucosas do profissional conforme a exposição prevista.",
  },
  contato: {
    scenario: "Curativo com drenagem e contato indicado",
    reason: "O contato com a lesão, os curativos e o ambiente pode contaminar mãos e roupa. O serviço define o EPI também para a tarefa de curativo.",
  },
  goticulas: {
    scenario: "Assistência próxima em caso suspeito de influenza",
    reason: "A máscara cirúrgica reduz a exposição respiratória próxima. A tarefa e os riscos adicionais orientam a proteção ocular, as luvas e o avental.",
  },
  aerossois: {
    scenario: "Entrada em quarto por suspeita de tuberculose pulmonar",
    reason: "A proteção respiratória indicada considera o risco por inalação. A acomodação e a vedação do respirador são parte da medida.",
  },
  enterico: {
    scenario: "Assistência em paciente com suspeita de C. difficile",
    reason: "As medidas de contato, a higiene das mãos orientada para o agente e a desinfecção específica reduzem a exposição a fezes e superfícies contaminadas.",
  },
  "ambiente-protetor": {
    scenario: "Cuidado de rotina em ambiente protetor prescrito",
    reason: "A proteção ambiental e o controle de acesso reduzem a exposição do paciente. A atividade determina o EPI da precaução padrão e outras indicações são avaliadas pela equipe.",
  },
  combinadas: {
    scenario: "Atendimento com indicação de aerossóis e contato",
    reason: "O respirador responde ao risco por inalação e as medidas de contato respondem ao risco por toque. As precauções padrão também se aplicam.",
  },
  "procedimentos-aerossol": {
    scenario: "Assistência em procedimento com risco respiratório indicado",
    reason: "A equipe combina respirador e proteção contra respingos conforme a avaliação do procedimento, do agente e do ambiente.",
  },
};

function PrecautionIllustration({ precaution }: { precaution: Precaution }) {
  const titleId = useId();

  return (
    <svg
      className="area3-precaution-figure"
      viewBox="0 0 280 112"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>{`Ilustração educativa de ${precaution.title.toLowerCase()}`}</title>
      <rect width="280" height="112" rx="18" className="area3-precaution-figure-background" />
      <circle cx="140" cy="56" r="43" className="area3-precaution-figure-ring" />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {precaution.id === "padrao" && (
          <>
            <path d="M140 25c-7 6-15 8-24 9v19c0 17 9 28 24 34 15-6 24-17 24-34V34c-9-1-17-3-24-9Z" />
            <path d="m129 55 8 8 15-16M76 54h16m-8-8v16m104-8h16m-8-8v16" />
          </>
        )}
        {precaution.id === "contato" && (
          <>
            <path d="M131 83c-4-4-8-5-13-11l-11-14a5 5 0 0 1 8-6l8 8V35a4 4 0 0 1 8 0v15-20a4 4 0 0 1 8 0v20-17a4 4 0 0 1 8 0v19-11a4 4 0 0 1 8 0v19c0 10-4 15-10 23zM129 83h18v6h-18z" />
            <path d="M166 36h23v19h-23m0 19h23v-9h-23m-5-43 5 5m7-9v7" />
          </>
        )}
        {precaution.id === "goticulas" && (
          <>
            <path d="M109 48c8 4 18 7 31 7s23-3 31-7v14c0 13-14 20-31 20s-31-7-31-20zm0 3c-8 0-17 1-17 7s9 6 17 6m62-13c8 0 17 1 17 7s-9 6-17 6m-51-1c13 6 27 6 40 0" />
            <path d="M131 40c-4 0-6-3-6-6s3-6 6-10c3 4 6 7 6 10s-2 6-6 6Zm20 2c-3 0-5-2-5-5s2-5 5-8c3 3 5 5 5 8s-2 5-5 5Z" />
          </>
        )}
        {precaution.id === "aerossois" && (
          <>
            <path d="M117 47c8-8 15-12 23-13 8 1 15 5 23 13v18c-8 8-15 12-23 13-8-1-15-5-23-13Zm0 0-12-4m12 20-12 4m58-20 12-4m-12 20 12 4m-35-33v44" />
            <path d="M80 38h12m-16 14h20m-16 14h12m96-28h12m-16 14h20m-16 14h12" />
          </>
        )}
        {precaution.id === "enterico" && (
          <>
            <path d="M120 57h30l4 11v16h-38V68Zm10 0V43h11v14m-6-14V31h16m-30 43h29" />
            <path d="M159 43c0 4 3 7 7 7s7-3 7-7c0-3-4-7-7-12-3 5-7 9-7 12Zm-54-3h11m-5-5v10m49 20h13m-6-6v12" />
          </>
        )}
        {precaution.id === "ambiente-protetor" && (
          <>
            <path d="M112 87V30h55v57m-61 0h67m-49 0V40h30v47m-7-24h1" />
            <path d="M98 57h-9m4-4-4 4 4 4m88-4h9m-4-4 4 4-4 4" />
          </>
        )}
        {precaution.id === "combinadas" && (
          <>
            <path d="m140 28 30 15-30 15-30-15 30-15zm-29 26 29 15 29-15m-58 11 29 15 29-15" />
            <path d="M77 56h13m-6-6v12m105-6h13m-6-6v12" />
          </>
        )}
        {precaution.id === "procedimentos-aerossol" && (
          <>
            <path d="M140 87c-15-6-24-17-24-34V34c9-1 17-3 24-9 7 6 15 8 24 9v19c0 17-9 28-24 34Z" />
            <path d="M129 56h22m-11-11v22m-60-25h15m-19 14h14m-10 14h10m95-28h15m-10 14h14m-14 14h10" />
          </>
        )}
      </g>
    </svg>
  );
}

function PrecautionPoster({ precaution }: { precaution: Precaution }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <div className="area3-poster-preview" data-precaution-color={precaution.color}>
      <PrecautionIllustration precaution={precaution} />
      <p className="area3-precaution-cue">{precaution.cue}</p>
      <button
        className="button area3-precaution-button"
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
      >
        <Maximize2 aria-hidden="true" size={18} />
        Ampliar cartaz
      </button>

      {createPortal(
        <dialog
          ref={dialog}
          className="area3-precaution-dialog"
          data-precaution-color={precaution.color}
          aria-labelledby={titleId}
        >
          <div className="area3-precaution-dialog-actions">
            <button
              type="button"
              className="button area3-precaution-button"
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" size={18} />
              Imprimir em A4
            </button>
            <button
              type="button"
              className="area3-precaution-button area3-precaution-secondary"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" size={18} />
              Fechar cartaz
            </button>
          </div>
          <article className="area3-precaution-poster">
            <header>
              <p>CTI Conecta · Cartaz educativo</p>
              <h3 id={titleId}>{precaution.title}</h3>
              <p>{precaution.cue}</p>
            </header>
            <PrecautionIllustration precaution={precaution} />
            <ol>
              {precaution.poster.map((instruction) => (
                <li key={instruction}>{instruction}</li>
              ))}
            </ol>
            <footer>
              <p>Confirme as medidas assistenciais com o protocolo institucional e o controle de infecção.</p>
              <p>Anvisa · Protocolo de Precauções e Isolamento. CDC · Isolation Precautions, Appendix A.</p>
            </footer>
          </article>
        </dialog>,
        document.body,
      )}
    </div>
  );
}

function PrecautionDetail({ precaution }: { precaution: Precaution }) {
  const fields = [
    ["Conceito", precaution.concept],
    ["Objetivo", precaution.goal],
    ["Forma de transmissão e exposição", precaution.transmission],
    ["Principais indicações", precaution.indication],
    ["Agentes associados", precaution.agents],
  ];
  const care = [
    ["Antes da assistência", precaution.before],
    ["Durante a assistência", precaution.during],
    ["Após a assistência", precaution.after],
    ["Higiene das mãos", precaution.hands],
    ["Transporte intra-hospitalar", precaution.transport],
    ["Limpeza e desinfecção", precaution.cleaning],
    ["Orientações aos visitantes", precaution.visitors],
    ["Manutenção e suspensão", precaution.duration],
    ["Erros frequentes", precaution.errors],
  ];

  return (
    <section className="neuro-section area3-precautions">
      <nav className="neuro-section-nav" aria-label="Navegação de precauções">
        <a href={precautionsRoute}>Todas as precauções</a>
        <a href="#area-3/biosseguranca">Guia de biossegurança</a>
      </nav>
      <h2>{precaution.title}</h2>
      <div className="area3-precaution-intro">
        <div className="neuro-content">
          <dl className="area3-precaution-definitions">
            {fields.map(([label, description]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <PrecautionPoster precaution={precaution} />
      </div>

      <div className="neuro-content">
        <h3>EPIs indicados</h3>
        <ul>
          {precaution.ppe.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>

        <h3>Cuidados e acompanhamento</h3>
        <dl className="area3-precaution-definitions area3-precaution-care">
          {care.map(([label, description]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>

        {precaution.id !== "padrao" && (
          <p className="neuro-alert area3-precaution-notice">
            A seleção, a manutenção e a suspensão das precauções dependem da
            equipe e do protocolo local. A validação institucional dos critérios
            está pendente.
          </p>
        )}

        <h3>Referências</h3>
        <ul className="neuro-inline-links">
          {precaution.refs.map((ref) => (
            <li key={ref}>
              <a href={`#area-3/referencias?ref=${ref}`}>
                {precautionReferenceNames[ref]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Area3Precautions({ item }: { item?: string }) {
  const precaution = area3Precautions.find(({ id }) => id === item);

  if (precaution) {
    return <PrecautionDetail key={precaution.id} precaution={precaution} />;
  }

  return (
    <section className="neuro-section area3-precautions">
      <h2>Precauções e isolamentos</h2>
      <div className="neuro-content">
        <p>
          Aplique a precaução padrão em toda assistência e associe as medidas
          adicionais indicadas pela avaliação de risco e pelo controle de
          infecção. As cores dos cartazes organizam o estudo.
        </p>
        {item && <p className="neuro-alert">Precaução indisponível. Selecione um dos tipos abaixo.</p>}
        <ul className="area3-precaution-index">
          {area3Precautions.map((entry) => {
            const Icon = precautionIcons[entry.id];
            return (
              <li key={entry.id}>
                <a
                  href={`${precautionsRoute}/${entry.id}`}
                  data-precaution-color={entry.color}
                  className="area3-precaution-card"
                >
                  <span className="area3-precaution-card-icon">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <span>
                    <strong>{entry.title}</strong>
                    <span>{entry.cue}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="neuro-section-note">
          A sinalização hospitalar segue a padronização da instituição.
        </p>
      </div>
    </section>
  );
}

export function Area3PpeSelector() {
  const labelId = useId();
  const [selected, setSelected] = useState("");
  const precaution = area3Precautions.find(({ id }) => id === selected);

  return (
    <div className="neuro-content area3-precautions area3-ppe-selector">
      <p>
        Selecione um cenário fictício para conferir o EPI e o motivo da escolha.
        A indicação assistencial depende do risco da tarefa e do protocolo do
        serviço.
      </p>
      <div className="area3-ppe-field">
        <label htmlFor={labelId}>Cenário de assistência</label>
        <select
          id={labelId}
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
        >
          <option value="">Selecione um cenário</option>
          {area3Precautions.map(({ id }) => (
            <option key={id} value={id}>
              {ppeExamples[id].scenario}
            </option>
          ))}
        </select>
      </div>
      <div aria-live="polite">
        {precaution && (
          <div className="area3-ppe-result" data-precaution-color={precaution.color}>
            <h3>
              <Shirt aria-hidden="true" size={20} />
              {precaution.title}
            </h3>
            <ul>
              {precaution.ppe.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
            <p>{ppeExamples[precaution.id].reason}</p>
            <a href={`${precautionsRoute}/${precaution.id}`}>Consultar cuidados e cartaz</a>
          </div>
        )}
      </div>
    </div>
  );
}
