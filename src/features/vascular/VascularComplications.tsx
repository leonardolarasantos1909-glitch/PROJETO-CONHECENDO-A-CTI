import { ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { normalizeSearch } from "../../search";
import { vascularComplications, type Complication } from "./complications-data";
import {
  vascularComplicationsIndex,
  type ComplicationId,
} from "./complications-index";
import "./vascular-care.css";

const overview = "#acessos-vasculares/complicacoes";
const groups = {
  sítio: "Sítio e tecido adjacente",
  permeabilidade: "Permeabilidade e fluxo",
  infecção: "Infecção",
  integridade: "Integridade e posição",
  perfusão: "Perfusão e diálise",
};

const referenceLabels: Record<string, string> = {
  anvisa: "Anvisa · prevenção de infecção",
  cdc: "CDC · prevenção de infecção relacionada a cateter",
  cofen: "Cofen · atribuições de enfermagem",
  kdoqi: "KDOQI · acessos para hemodiálise",
  sbn: "Sociedade Brasileira de Nefrologia",
  bd: "BD · documentação oficial",
};

export function CareReferences({ ids }: { ids: readonly string[] }) {
  return (
    <ul
      className="vascular-care-references"
      aria-label="Referências relacionadas"
    >
      {ids.map((id) => (
        <li key={id}>
          <a href={`#acessos-vasculares/referencias?ref=${id}`}>
            {referenceLabels[id] ?? id}
          </a>
        </li>
      ))}
    </ul>
  );
}

function FeatureMarks({ id }: { id: ComplicationId }) {
  switch (id) {
    case "flebite-mecanica":
      return <path className="vc-warning-line" d="M122 133q27 8 58 1" />;
    case "flebite-quimica":
      return (
        <g>
          <path className="vc-warning-line" d="M126 124H260M126 181H260" />
          <path
            className="vc-warning-line vc-fine"
            d="M147 151l15-6 15 8 15-7 15 8 15-6"
          />
        </g>
      );
    case "flebite-infecciosa":
      return (
        <g>
          <path
            className="vc-warning-line"
            d="M95 129q46-12 94-3M96 176q46 15 100 2"
          />
          <circle className="vc-warning-fill" cx="64" cy="107" r="9" />
          <circle className="vc-warning-fill" cx="85" cy="173" r="6" />
        </g>
      );
    case "infiltracao":
    case "extravasamento":
      return (
        <g>
          <path className="vc-device" d="M31 38q47 29 63 65t55 26" />
          <path
            className="vc-warning-line vc-fine"
            d="M150 130q17-8 22-24m-22 24q10-16 7-31m-7 31q18 1 33-10"
          />
          <ellipse
            className={id === "infiltracao" ? "vc-fluid" : "vc-lesion"}
            cx="177"
            cy="109"
            rx="36"
            ry="18"
          />
          {id === "extravasamento" && (
            <circle className="vc-warning-fill" cx="184" cy="110" r="8" />
          )}
        </g>
      );
    case "obstrucao":
      return (
        <g>
          <rect
            className="vc-warning-fill"
            x="126"
            y="145"
            width="23"
            height="15"
            rx="7"
          />
          <path className="vc-warning-line vc-fine" d="M150 128v48" />
        </g>
      );
    case "trombose":
      return (
        <path
          className="vc-warning-fill"
          d="M132 170q13-17 28-6 12-13 30-2 24-9 40 8l13 10h-116Z"
        />
      );
    case "infeccao-local":
      return (
        <g>
          <ellipse className="vc-lesion" cx="68" cy="91" rx="37" ry="13" />
          <circle className="vc-warning-fill" cx="52" cy="89" r="5" />
          <circle className="vc-warning-fill" cx="76" cy="87" r="6" />
        </g>
      );
    case "infeccao-corrente-sanguinea":
      return (
        <g>
          {[172, 206, 254, 303].map((x, index) => (
            <path
              key={x}
              className="vc-warning-line vc-fine"
              d={`M${x} ${139 + index * 5}v13m-6-6h12`}
            />
          ))}
          <path className="vc-warning-line vc-fine" d="M288 133l24 19-24 19" />
        </g>
      );
    case "biofilme":
      return (
        <g>
          <path
            className="vc-warning-line"
            strokeDasharray="3 5"
            d="M47 73q13 52 56 65l55 2M57 65q11 52 52 63l51 2"
          />
          <circle
            className="vc-warning-line vc-fine"
            cx="154"
            cy="134"
            r="26"
          />
          <path className="vc-warning-line vc-fine" d="M175 118l27-25" />
        </g>
      );
    case "hematoma":
      return <ellipse className="vc-lesion" cx="77" cy="109" rx="35" ry="15" />;
    case "sangramento":
      return (
        <path
          className="vc-warning-fill"
          d="M60 43q-10 13-10 18a10 10 0 1 0 20 0q0-5-10-18Zm18 18q-8 11-8 15a8 8 0 1 0 16 0q0-4-8-15Z"
        />
      );
    case "embolia-gasosa":
      return (
        <g>
          <circle className="vc-bubble" cx="105" cy="148" r="5" />
          <circle className="vc-bubble" cx="181" cy="151" r="7" />
          <circle className="vc-bubble" cx="208" cy="161" r="4" />
          <circle className="vc-bubble" cx="243" cy="147" r="6" />
        </g>
      );
    case "migracao":
      return (
        <g>
          <path className="vc-device-faded" d="M153 153h85" />
          <circle className="vc-warning-fill" cx="151" cy="153" r="8" />
          <circle className="vc-bubble" cx="238" cy="153" r="7" />
          <path
            className="vc-warning-line vc-fine"
            d="M226 170h-56l9-6m-9 6 9 6"
          />
        </g>
      );
    case "ruptura":
      return (
        <g>
          <path
            className="vc-device"
            d="M36 52q16-3 22 3m14 16q10 10 14 28t48 54h21"
          />
          <path
            className="vc-warning-line vc-fine"
            d="M71 45l-9 15 9-2-5 16M51 61l-12 6m35 4 13 4"
          />
        </g>
      );
    case "exteriorizacao":
      return (
        <g>
          <path className="vc-device-faded" d="M36 51c46 0 31 102 89 102h57" />
          <circle className="vc-warning-fill" cx="38" cy="38" r="7" />
          <path
            className="vc-warning-line vc-fine"
            d="M97 41H59l9-6m-9 6 9 6"
          />
          <path className="vc-warning-line vc-fine" d="M82 75l10 8" />
        </g>
      );
    case "isquemia-arterial":
      return (
        <g>
          <path
            className="vc-warning-fill"
            d="M148 133q25-3 29 14-4 16-29 15l-9-14Z"
          />
          <path className="vc-device-faded" d="M189 152h100" />
          <path className="vc-warning-line vc-fine" d="M270 145l19 7-19 7" />
        </g>
      );
    case "disfuncao-fav":
      return (
        <g>
          <path
            className="vc-vessel vc-join"
            d="M52 107h98q38 1 50 45l11 28h106"
          />
          <path className="vc-vessel-other vc-join" d="M54 181h98m64-74h101" />
          <path className="vc-warning-line" d="M182 127l19 27" />
          <circle className="vc-warning-fill" cx="194" cy="144" r="8" />
        </g>
      );
  }
}

function ComplicationDiagram({
  id,
  description,
}: {
  id: ComplicationId;
  description: string;
}) {
  const isFistula = id === "disfuncao-fav";
  const isArtery = id === "isquemia-arterial";
  const hiddenBase =
    isFistula ||
    id === "infiltracao" ||
    id === "extravasamento" ||
    id === "ruptura";
  return (
    <svg
      className="vascular-complication-svg"
      viewBox="0 0 360 222"
      role="img"
      aria-label={description}
    >
      <rect
        x="1"
        y="1"
        width="358"
        height="220"
        rx="16"
        className="vc-background"
      />
      <rect
        x="22"
        y="78"
        width="316"
        height="120"
        rx="21"
        className="vc-tissue"
      />
      <path className="vc-skin-border" d="M36 79h288" />
      {!isFistula && (
        <g>
          <rect
            className={isArtery ? "vc-arterial-fill" : "vc-vein-fill"}
            x="35"
            y="130"
            width="290"
            height="46"
            rx="23"
          />
          <path className="vc-vessel-flow" d="M231 153h61l-10-5m10 5-10 5" />
        </g>
      )}
      {!hiddenBase && (
        <path className="vc-device" d="M36 52c46 0 29 101 88 101h29" />
      )}
      <FeatureMarks id={id} />
    </svg>
  );
}

function DiagramFigure({
  id,
  definition,
  title,
}: {
  id: ComplicationId;
  definition: Complication;
  title: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure className="vascular-complication-figure">
      <ComplicationDiagram id={id} description={definition.artLabel} />
      <figcaption>
        <p>{definition.artLabel}</p>
        <button
          type="button"
          className="vascular-care-button"
          onClick={() => dialog.current?.showModal()}
        >
          <Maximize2 size={16} aria-hidden="true" /> Ampliar esquema
        </button>
      </figcaption>
      <dialog
        ref={dialog}
        className="vascular-complication-dialog"
        aria-label={`Esquema de ${title}`}
      >
        <form method="dialog">
          <button className="vascular-care-button" value="close">
            <X size={16} aria-hidden="true" /> Fechar ampliação
          </button>
        </form>
        <h3>{title}</h3>
        <ComplicationDiagram id={id} description={definition.artLabel} />
        <p>{definition.artLabel}</p>
      </dialog>
    </figure>
  );
}

const fields = [
  ["Definição", "definition"],
  ["Causas", "causes"],
  ["Sinais e sintomas", "signs"],
  ["Prevenção", "prevention"],
  ["Reconhecimento precoce", "recognition"],
  ["Comunicação de intercorrências", "communication"],
  ["Cuidados conforme protocolo", "care"],
] as const;

export function VascularComplications({ item }: { item?: string }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const selected = vascularComplicationsIndex.find(({ id }) => id === item);

  if (selected) {
    const definition = vascularComplications[selected.id];
    return (
      <section
        className="vascular-care-panel"
        aria-labelledby="vascular-complication-heading"
      >
        <a className="vascular-care-return" href={overview}>
          Voltar às complicações
        </a>
        <h2 id="vascular-complication-heading">{selected.title}</h2>
        <p>{groups[definition.group]} · Ficha educacional</p>
        <div className="vascular-complication-content">
          <DiagramFigure
            key={selected.id}
            id={selected.id}
            title={selected.title}
            definition={definition}
          />
          <dl className="vascular-complication-facts">
            {fields.map(([label, key]) => (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{definition[key]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <CareReferences ids={definition.refs} />
      </section>
    );
  }

  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = vascularComplicationsIndex.filter(
    ({ id, title, aliases }) => {
      const normalized = normalizeSearch([title, ...aliases].join(" "));
      return (
        (!group || vascularComplications[id].group === group) &&
        terms.every((term) => normalized.includes(term))
      );
    },
  );

  return (
    <section
      className="vascular-care-panel"
      aria-labelledby="vascular-complications-heading"
    >
      <h2 id="vascular-complications-heading">Atlas de complicações</h2>
      <p>
        Consulte sinais de alerta e o que comunicar à equipe. Os esquemas
        resumem mecanismos possíveis. A avaliação clínica orienta o
        reconhecimento e o protocolo da unidade orienta as ações.
      </p>
      {item && <p role="status">Ficha indisponível. Consulte o atlas.</p>}
      <div className="vascular-complication-filters">
        <label>
          Buscar complicação
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Tipo de complicação
          <select
            value={group}
            onChange={(event) => setGroup(event.target.value)}
          >
            <option value="">Todos os tipos</option>
            {Object.entries(groups).map(([id, label]) => (
              <option value={id} key={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {visible.length} de {vascularComplicationsIndex.length} fichas
      </p>
      {visible.length ? (
        <ul
          className="vascular-complication-list"
          aria-label="Fichas de complicações"
        >
          {visible.map(({ id, title }) => (
            <li key={id}>
              <a href={`${overview}/${id}`}>
                <strong>{title}</strong>
                <span>{groups[vascularComplications[id].group]}</span>
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>Revise a busca ou selecione outro tipo.</p>
      )}
    </section>
  );
}
