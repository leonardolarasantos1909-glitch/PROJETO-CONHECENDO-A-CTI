import { useState } from "react";
import { normalizeSearch } from "../../search";
import catalog from "./diluicoes.json";
import "./dilution.css";

const routePatterns = [
  ["Intravenosa (IV)", /\biv\b/],
  ["IV direta", /\biv diret[ao]\b/],
  ["IV em bolus", /\biv bolus\b/],
  ["IV em infusão", /\biv infusao\b/],
  ["IV lenta", /\biv lent[ao]\b/],
  ["Intramuscular (IM)", /\bim\b/],
  ["Subcutânea (SC)", /\bsc\b/],
  ["Via oral (VO)", /\b(vo|via oral)\b/],
  ["Via inalatória", /\b(via inalatoria|inalatorio)\b/],
  ["Nebulização", /\bnebulizacao\b/],
  ["Instilação intratraqueal", /\binstilacao intratraqueal\b/],
  ["Intra-arterial", /\bintra arterial\b/],
  [
    "Intra-articular",
    /\b(intraarticular|intra articular|intra e periarticular)\b/,
  ],
  ["Periarticular", /\bperiarticular\b/],
  ["Intralesional", /\bintralesional\b/],
  ["Intrabúrsica", /\bintrabursica\b/],
  ["Intradérmica", /\bintradermica\b/],
  ["Intraóssea", /\bintraosseo\b/],
  ["Endotraqueal", /\bendotraqueal\b/],
  ["Epidural", /\bepidural\b/],
  ["Intratecal", /\bintratecal\b/],
  ["Intraretal", /\bintraretal\b/],
  ["Intravaginal", /\bintravaginal\b/],
  ["Infiltração local e perineural", /\binfiltracao local e perineural\b/],
  ["Subconjuntival", /\bsubconjuntival\b/],
  ["Subcapsular (cápsula de Tenon)", /\bsubcapsular\b/],
  ["Tópica", /\btopic[ao]\b/],
  ["CC", /\bcc\b/],
] as const;

const fields = [
  { key: "route", label: catalog.source.rows[1], className: "" },
  {
    key: "reconstitution",
    label: catalog.source.rows[2],
    className: "dilution-field-highlight",
  },
  {
    key: "diluent",
    label: catalog.source.rows[3],
    className: "dilution-field-highlight dilution-field-wide",
  },
  {
    key: "infusion",
    label: catalog.source.rows[4],
    className: "dilution-field-highlight",
  },
  {
    key: "stability",
    label: catalog.source.rows[5],
    className: "dilution-field-highlight",
  },
  {
    key: "notes",
    label: catalog.source.rows[6],
    className: "dilution-field-highlight dilution-field-wide",
  },
  { key: "vesicantIrritant", label: catalog.source.rows[7], className: "" },
] as const;

const collator = new Intl.Collator("pt-BR", {
  sensitivity: "base",
  numeric: true,
});
const records = catalog.records
  .map((record) => {
    const route = normalizeSearch(record.route ?? "");
    const name = normalizeSearch(record.name);
    return {
      record,
      name,
      routes: routePatterns
        .filter(([, pattern]) => pattern.test(route))
        .map(([label]) => label),
      risk: normalizeSearch(record.vesicantIrritant ?? ""),
      highAlert: /\balta vigilancia\b/.test(name),
      restricted: /\buso restrito\b/.test(name),
    };
  })
  .sort((a, b) => collator.compare(a.record.name, b.record.name));
const routes = [...new Set(records.flatMap((item) => item.routes))].sort(
  collator.compare,
);

export default function Dilution({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [route, setRoute] = useState("");
  const [risk, setRisk] = useState("");
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = records.filter(
    (item) =>
      terms.every((term) => item.name.includes(term)) &&
      (!route || item.routes.some((via) => via === route)) &&
      (!risk || item.risk === risk),
  );

  return (
    <section className="panel dilution-panel">
      <h1>Tabela institucional de diluição</h1>
      <div className="dilution-controls">
        <label>
          Princípio ativo ou nome comercial
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <span id="dilution-route-label">Via de administração</span>
          <select
            aria-labelledby="dilution-route-label"
            value={route}
            onChange={(event) => setRoute(event.target.value)}
          >
            <option value="">Todas as vias</option>
            {routes.map((via) => (
              <option key={via}>{via}</option>
            ))}
          </select>
        </label>
        <label>
          <span id="dilution-risk-label">Vesicante ou irritante</span>
          <select
            aria-labelledby="dilution-risk-label"
            value={risk}
            onChange={(event) => setRisk(event.target.value)}
          >
            <option value="">Todos os registros</option>
            <option value="vesicante">Vesicante</option>
            <option value="irritante">Irritante</option>
          </select>
        </label>
      </div>

      <details className="dilution-source">
        <summary>Fonte e avisos</summary>
        <p>
          <a href={catalog.source.url}>{catalog.source.file}</a> ·{" "}
          {catalog.source.sheet}
        </p>
        <p>
          Confirme a procedência, a versão e a validade institucional da
          planilha antes do uso assistencial.
        </p>
        <p>
          Confira as informações com a prescrição, os protocolos institucionais
          e a farmácia clínica. A tabela de diluição não confirma
          compatibilidade entre medicamentos.
        </p>
        <p>
          Campos vazios, traços e sublinhados não confirmam ausência de risco.
        </p>
      </details>

      <p className="dilution-count" role="status">
        {records.length} medicamentos cadastrados · {visible.length}{" "}
        {visible.length === 1 ? "registro exibido" : "registros exibidos"}
      </p>
      {visible.length === 0 && (
        <p>Nenhum medicamento encontrado com os filtros selecionados.</p>
      )}
      <div className="dilution-catalog">
        {visible.map(({ record, risk, highAlert, restricted }) => (
          <details key={record.column} className="dilution-card">
            <summary>
              <span className="dilution-card-title">{record.name}</span>
              <span className="dilution-badges">
                {highAlert && (
                  <span className="dilution-badge dilution-badge-alert">
                    Alta vigilância
                  </span>
                )}
                {restricted && (
                  <span className="dilution-badge dilution-badge-restricted">
                    Uso restrito
                  </span>
                )}
                {(risk === "vesicante" || risk === "irritante") && (
                  <span className="dilution-badge">
                    {record.vesicantIrritant}
                  </span>
                )}
              </span>
            </summary>
            <dl className="dilution-detail-grid">
              {fields.map(({ key, label, className }) => (
                <div className={`dilution-field ${className}`.trim()} key={key}>
                  <dt>{label}</dt>
                  <dd>{record[key] ?? "Campo em branco na planilha"}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </section>
  );
}
