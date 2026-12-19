import { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ClipboardList,
  Droplets,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { normalizeSearch } from "../../search";
import { cartRoute, cartTitle } from "../crash-cart/cart-data";
import { SpecialtyDashboard } from "../specialties/SpecialtyDashboard";
import type { Area3Calculation } from "./Area3Calculators";
import { Area3Renal } from "./Area3Renal";
import { Area3Dialysis } from "./Area3Dialysis";
import { Area3Precautions } from "./Area3Precautions";
import { Area3Atlas } from "./Area3Atlas";
import { Area3Biosafety } from "./Area3Biosafety";
import { Area3Tools } from "./Area3Tools";
import { area3SearchEntries, area3Sections, associatedAccesses } from "./area3-index";
import { area3References } from "./area3-references";
import "../neuro/neuro.css";
import "./area3.css";

const icons = {
  nefrologia: Stethoscope,
  terapias: Droplets,
  precaucoes: ShieldCheck,
  atlas: Microscope,
  biosseguranca: FlaskConical,
  ferramentas: Activity,
  referencias: BookOpen,
};

const categories = area3Sections.map((entry) => ({
  ...entry,
  icon: icons[entry.id],
  href: `#area-3/${entry.id}`,
  searchText: area3SearchEntries
    .filter(({ section }) => section === entry.id)
    .flatMap(({ title, aliases }) => [title, ...aliases])
    .join(" "),
}));

const searchable = area3SearchEntries.map((entry) => ({
  ...entry,
  text: normalizeSearch(
    [entry.title, entry.description, ...entry.aliases].join(" "),
  ),
}));

const relatedResources = [
  {
    title: "Terapias e equipamentos",
    Icon: Droplets,
    links: [
      ["Hemodiálise convencional", "#area-3/terapias/hemodialise"],
      ["Modalidades de terapia contínua", "#area-3/ferramentas/modalidades"],
      ["Prismaflex e PrisMax", "#area-3/ferramentas/equipamentos"],
      ["Equipamentos da CTI", "#equipamentos"],
    ],
  },
  {
    title: "Fichas de acessos",
    Icon: Activity,
    links: associatedAccesses,
  },
  {
    title: "Rotinas e conferência",
    Icon: ClipboardList,
    links: [
      ["Isolamento de Contato", "#isolamento-contato"],
      ["Rotinas assistenciais", "#rotinas"],
      [cartTitle, cartRoute],
      ["Checklist do carrinho", `${cartRoute}/checklist`],
    ],
  },
] as const;

function RelatedResources() {
  return (
    <section className="area3-related" aria-labelledby="area3-related-title">
      <h2 id="area3-related-title">Acesso direto</h2>
      <div className="area3-related-grid">
        {relatedResources.map(({ title, links, Icon }) => (
          <section className="area3-related-card" key={title}>
            <h3><Icon size={19} aria-hidden="true" /> {title}</h3>
            <ul>
              {links.map(([label, href]) => (
                <li key={href}><a href={href}>{label}<ArrowRight size={14} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

function Dashboard({ initialQuery }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [category, setCategory] = useState("");
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const results =
    terms.length > 0
      ? searchable.filter(
          (entry) =>
            (!category || entry.section === category) &&
            terms.every((term) => entry.text.includes(term)),
        )
      : [];

  return (
    <>
      <SpecialtyDashboard
        specialty="CTI Área 3"
        overview={
          <>
            <h2>Explore o CTI Área 3</h2>
            <p>
              Estude a função renal, compare modalidades dialíticas e pratique a
              prevenção de infecções com casos fictícios, diagramas e cartazes.
            </p>
            <p>
              Capacitação de estudantes e profissionais de enfermagem. A
              aplicação assistencial depende de supervisão e dos protocolos da
              instituição.
            </p>
          </>
        }
        categories={categories}
        query={query}
        category={category}
        onQuery={setQuery}
        onCategory={setCategory}
      />
      {terms.length === 0 && !category && <RelatedResources />}
      {terms.length > 0 && (
        <section
          className="neuro-section area3-results"
          aria-labelledby="area3-results-title"
        >
          <h2 id="area3-results-title">Resultados por assunto</h2>
          <p role="status">
            {results.length}{" "}
            {results.length === 1
              ? "assunto encontrado"
              : "assuntos encontrados"}
          </p>
          {results.length > 0 && (
            <ul className="neuro-inline-links">
              {results.map(({ href, title }) => (
                <li key={href}>
                  <a href={href}>{title}</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}

function References({ reference }: { reference: string | null }) {
  useEffect(() => {
    if (!reference) return;
    const frame = requestAnimationFrame(() => {
      const cited = document.getElementById(`area3-reference-${reference}`);
      cited?.scrollIntoView({ block: "nearest" });
      cited?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [reference]);

  return (
    <section className="neuro-section area3-references">
      <h2>Referências e segurança</h2>
      <div className="neuro-alert">
        <strong>Validação institucional pendente</strong>
        <p>
          Revisão editorial do módulo em 8 de dezembro de 2026. Revisão clínica
          e aprovação institucional pendentes. Confirme com as equipes
          responsáveis a suspensão de precauções, configurações dos equipamentos
          e atribuições assistenciais. Use as fontes junto ao protocolo da
          unidade, à prescrição e à supervisão profissional.
        </p>
      </div>
      <p className="area3-reference-note">
        O ambiente de desenvolvimento bloqueou o acesso aos sites externos. A
        disponibilidade atual dos links e a edição vigente dos materiais devem
        ser conferidas nos portais oficiais.
      </p>
      <ol className="neuro-reference-list">
        {area3References.map(
          ({ id, title, edition, description, href, linkLabel }) => (
            <li key={id} id={`area3-reference-${id}`} tabIndex={-1}>
              <h3>{title}</h3>
              <p>
                {edition}. {description}
              </p>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ),
        )}
      </ol>
    </section>
  );
}

export default function Area3Guide({
  section,
  item,
  query,
  reference,
  openCalculator,
}: {
  section?: string;
  item?: string;
  query?: string;
  reference: string | null;
  openCalculator: (kind: Area3Calculation) => void;
}) {
  const active = categories.find(({ id }) => id === section);
  const routeKey = `${section ?? ""}/${item ?? ""}`;

  return (
    <div className="neuro-guide area3-guide">
      {active ? (
        <>
          <nav className="area3-nav" aria-label="Navegação do CTI Área 3">
            <a className="back" href="#area-3">
              <ArrowLeft size={16} aria-hidden="true" /> Painel do CTI Área 3
            </a>
            <ul className="neuro-inline-links">
              {categories.map(({ id, href, title }) => (
                <li key={id}>
                  <a
                    href={href}
                    aria-current={id === section ? "location" : undefined}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {(section === "nefrologia" || section === "terapias") && (
            <nav className="area3-nav" aria-label="Ferramentas complementares">
              <a className="secondary" href="#plantao/exames">Central de Exames</a>
              <a className="secondary" href="#plantao/anotacoes/procedimentos">Treinar registros</a>
              <a className="secondary" href="#plantao/round">Round multidisciplinar</a>
            </nav>
          )}
          {section === "nefrologia" && (
            <Area3Renal key={routeKey} item={item} />
          )}
          {section === "terapias" && (
            <Area3Dialysis key={routeKey} item={item} />
          )}
          {section === "precaucoes" && (
            <Area3Precautions key={routeKey} item={item} />
          )}
          {section === "atlas" && (
            <Area3Atlas
              key={`${routeKey}?${query ?? ""}`}
              item={item}
              query={query}
            />
          )}
          {section === "biosseguranca" && (
            <section className="neuro-section">
              <h2>Biossegurança</h2>
              <Area3Biosafety />
            </section>
          )}
          {section === "ferramentas" && (
            <section className="neuro-section">
              <h2>Ferramentas interativas</h2>
              <Area3Tools
                key={routeKey}
                item={item}
                openCalculator={openCalculator}
              />
            </section>
          )}
          {section === "referencias" && <References reference={reference} />}
        </>
      ) : (
        <Dashboard key={query} initialQuery={query} />
      )}
    </div>
  );
}
