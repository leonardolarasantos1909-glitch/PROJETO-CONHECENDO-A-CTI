import { useId, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Bug,
  Microscope,
  ShieldAlert,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { normalizeSearch } from "../../search";
import {
  area3AtlasProfiles,
  atlasPrecautionLabels,
  atlasReferenceLabels,
  type AtlasProfile,
} from "./area3-atlas-data";
import { area3AtlasEntries, type Area3AtlasEntry } from "./area3-atlas-index";
import "./area3-atlas.css";

const atlasRoute = "#area-3/atlas";
const kinds = [
  "Resistência",
  "Bactéria",
  "Fungo",
  "Vírus",
  "Doença",
  "Parasita",
] as const;
const kindIcons: Record<Area3AtlasEntry["kind"], LucideIcon> = {
  Resistência: ShieldAlert,
  Bactéria: Microscope,
  Fungo: Sprout,
  Vírus: Microscope,
  Doença: Activity,
  Parasita: Bug,
};

const searchable = [...area3AtlasEntries]
  .sort((left, right) => left.title.localeCompare(right.title, "pt-BR"))
  .map((entry) => ({
    entry,
    text: normalizeSearch(
      [
        entry.title,
        entry.kind,
        ...entry.aliases,
        area3AtlasProfiles[entry.id].definition,
      ].join(" "),
    ),
  }));

function AtlasProfileDetail({
  entry,
  profile,
  query,
}: {
  entry: Area3AtlasEntry;
  profile: AtlasProfile;
  query?: string;
}) {
  const fields = [
    ["Classificação", profile.classification],
    ["Características", profile.traits],
    ["Transmissão", profile.transmission],
    ["Colonização ou infecção assintomática", profile.colonization],
    ["Manifestações clínicas", profile.symptoms],
    ["Diagnóstico laboratorial", profile.laboratory],
    ["Relevância hospitalar", profile.hospital],
    ["Precauções", profile.isolation],
    ["Prevenção", profile.prevention],
    ["Cuidados de enfermagem", profile.nursing],
  ];
  const indexHref = query
    ? `${atlasRoute}?q=${encodeURIComponent(query)}`
    : atlasRoute;

  return (
    <article
      className="area3-atlas-profile"
      aria-labelledby="area3-atlas-profile-title"
    >
      <ul className="neuro-inline-links">
        <li>
          <a href={indexHref}>
            <ArrowLeft size={16} aria-hidden="true" /> Voltar às fichas
          </a>
        </li>
      </ul>
      <h3 id="area3-atlas-profile-title" tabIndex={-1}>
        {entry.title}
      </h3>
      <p className="area3-atlas-kind">{entry.kind}</p>
      <p>{profile.definition}</p>
      <dl className="area3-atlas-facts">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="neuro-alert">
        A indicação e a suspensão de precauções dependem do quadro, do agente e
        do protocolo do Serviço ou da Comissão de Controle de Infecção
        Hospitalar (SCIH/CCIH). Confirme a conduta com a equipe responsável.
      </p>
      <h4>Guias de precauções relacionados</h4>
      <ul className="neuro-inline-links">
        {profile.precautions.map((id) => (
          <li key={id}>
            <a href={`#area-3/precaucoes/${id}`}>{atlasPrecautionLabels[id]}</a>
          </li>
        ))}
      </ul>
      <h4>Referências</h4>
      <ul className="neuro-inline-links">
        {profile.references.map((id) => (
          <li key={id}>
            <a href={`#area-3/referencias?ref=${id}`}>
              {atlasReferenceLabels[id]}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

function AtlasIndex({ initialQuery = "" }: { initialQuery?: string }) {
  const classificationLabelId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState("");
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = searchable.filter(
    ({ entry, text }) =>
      (!kind || kind === entry.kind) &&
      terms.every((term) => text.includes(term)),
  );
  const queryString = query.trim()
    ? `?q=${encodeURIComponent(query.trim())}`
    : "";

  return (
    <>
      <p>
        Consulte agentes infecciosos, doenças e perfis de resistência.
        Correlacione os achados microscópicos com métodos laboratoriais
        validados e com o quadro clínico para identificar o agente.
      </p>
      <div className="specialty-dashboard-filters">
        <label>
          Buscar no atlas
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <span id={classificationLabelId}>Classificação</span>
          <select
            aria-labelledby={classificationLabelId}
            value={kind}
            onChange={(event) => setKind(event.target.value)}
          >
            <option value="">Todas as classificações</option>
            {kinds.map((kindName) => (
              <option key={kindName}>{kindName}</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {visible.length}{" "}
        {visible.length === 1 ? "ficha encontrada" : "fichas encontradas"}
      </p>
      {visible.length ? (
        <ul
          className="area3-atlas-list specialty-dashboard-categories"
          aria-label="Fichas de microbiologia"
        >
          {visible.map(({ entry }) => {
            const Icon = kindIcons[entry.kind];
            return (
              <li key={entry.id}>
                <a
                  className="specialty-dashboard-card"
                  href={`${atlasRoute}/${entry.id}${queryString}`}
                >
                  <Icon aria-hidden="true" />
                  <strong>{entry.title}</strong>
                  <span>
                    <span className="area3-atlas-kind">{entry.kind}</span>
                    {area3AtlasProfiles[entry.id].definition}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>Revise o termo de busca ou selecione outra classificação.</p>
      )}
    </>
  );
}

export function Area3Atlas({ item, query }: { item?: string; query?: string }) {
  const entry = area3AtlasEntries.find(({ id }) => id === item);
  return (
    <section
      className="neuro-section area3-atlas"
      aria-labelledby="area3-atlas-title"
    >
      <h2 id="area3-atlas-title">Atlas de microbiologia</h2>
      {entry ? (
        <AtlasProfileDetail
          entry={entry}
          query={query}
          profile={area3AtlasProfiles[entry.id]}
        />
      ) : (
        <>
          {item && <p>Ficha indisponível. Consulte o índice do atlas.</p>}
          <AtlasIndex initialQuery={query} />
        </>
      )}
    </section>
  );
}
