import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BadgePlus,
  Bookmark,
  ClipboardList,
  FlaskConical,
  FolderClosed,
  HeartPulse,
  LibraryBig,
  ListChecks,
  Pill,
  Search,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
  Syringe,
  Waypoints,
  Wind,
} from "lucide-react";
import { FavoriteButton, useFavorites } from "../../Favorites";
import { normalizeSearch, searchContent, searchIndex, type SearchResult } from "../../search";
import { emergencyHref, emergencyTitle } from "../emergency/emergency-routes";
import "./v2-library.css";

const sections = [
  { id: "patologias", title: "Dicionário de patologias", href: "#clinica", routes: ["#clinica", "#cardio/patologias", "#neuro/patologias", "#area-3/nefrologia"], Icon: Stethoscope },
  { id: "glossario", title: "Glossário de termos", href: "#glossario", routes: ["#glossario"], Icon: LibraryBig },
  { id: "medicamentos", title: "Medicamentos", href: "#farmacologia", routes: ["#farmacologia", "#cardio/medicamentos", "#neuro/medicamentos", "#diluicao", "#rcp/carrinho/medicamentos"], Icon: Pill },
  { id: "diluicoes", title: "Diluição de medicamentos", href: "#diluicao", routes: ["#diluicao"], Icon: FlaskConical },
  { id: "procedimentos", title: "Procedimentos", href: "#rotinas", routes: ["#rotinas", "#primeiro-dia", "#rcp/carrinho/checklist"], Icon: ListChecks },
  { id: "dispositivos", title: "Dispositivos", href: "#dispositivos", routes: ["#dispositivos", "#equipamentos", "#cardio/dispositivos", "#neuro/dispositivos"], Icon: Syringe },
  { id: "acessos", title: "Tipos de acesso", href: "#acessos-vasculares", routes: ["#acessos-vasculares", "#area-3/terapias/acessos"], Icon: Waypoints },
  { id: "monitorizacao", title: "Monitorização", href: "#cardio/hemodinamica", routes: ["#cardio/hemodinamica", "#equipamentos/monitor-multiparametrico", "#neuro/dispositivos", "#acessos-vasculares/atlas/pai-radial"], Icon: Activity },
  { id: "ventilacao", title: "Ventilação mecânica", href: "#equipamentos/ventilador-mecanico", routes: ["#equipamentos/ventilador-mecanico", "#rotinas/bundle-de-prevencao-da-pav"], Icon: Wind },
  { id: "oxigenoterapia", title: "Oxigenoterapia", href: "#equipamentos/oxigenoterapia", routes: ["#equipamentos/oxigenoterapia", "#equipamentos/canula-nasal-de-alto-fluxo"], Icon: BadgePlus },
  { id: "isolamentos", title: "Isolamentos", href: "#area-3/precaucoes", routes: ["#area-3/precaucoes", "#isolamento-contato", "#area-3/biosseguranca"], Icon: ShieldPlus },
  { id: "seguranca", title: "Segurança do paciente", href: "#acolhimento/seguranca-e-primeiro-dia", routes: ["#acolhimento", "#rotinas/administracao-segura-de-medicamentos", "#primeiro-dia", "#isolamento-contato"], Icon: ShieldCheck },
  { id: "rotinas", title: "Rotinas de enfermagem", href: "#rotinas", routes: ["#rotinas", "#registros", "#integracao"], Icon: ClipboardList },
  { id: "urgencia", title: emergencyTitle, href: emergencyHref, routes: [emergencyHref, "#rcp", "#cardio/emergencias"], Icon: HeartPulse },
  { id: "pdf", title: "Cadernos e apostilas", href: "#biblioteca", routes: ["#biblioteca", "#caderno", "#apostilas"], Icon: FolderClosed },
] as const;

type LibrarySection = (typeof sections)[number];
const emptyResults: SearchResult[] = [];

function inSection({ href }: SearchResult, section: LibrarySection) {
  const path = href.split("?")[0];
  return section.routes.some((route) => path === route || path.startsWith(`${route}/`));
}

function useMedicines(query: string) {
  const normalized = normalizeSearch(query);
  const [results, setResults] = useState<{ query: string; entries: SearchResult[] }>();
  useEffect(() => {
    if (normalized.length < 2) return;
    let current = true;
    const terms = normalized.split(" ");
    void import("../knowledge/diluicoes.json")
      .then(({ default: catalog }) => {
        if (!current) return;
        const entries: SearchResult[] = catalog.records
          .filter(({ name, route }) => {
            const label = normalizeSearch(`${name} ${route}`);
            return terms.every((term) => label.includes(term));
          })
          .map(({ column, name, route }) => ({
            id: `medicine.${column}`,
            title: name,
            description: route || "Apresentação cadastrada na tabela de Diluição.",
            kind: "Medicamento",
            href: `#diluicao?q=${encodeURIComponent(name)}`,
          }));
        setResults({ query: normalized, entries });
      })
      .catch(() => {});
    return () => { current = false; };
  }, [normalized]);
  return results?.query === normalized ? results.entries : emptyResults;
}

export function V2ClinicalLibrary({
  children,
  materialId,
}: {
  children: ReactNode;
  materialId?: string;
}) {
  const id = useId();
  const materialTitle = useRef<HTMLHeadingElement>(null);
  const { search } = useLocation();
  const categoryParam = new URLSearchParams(search).get("categoria");
  const initialCategory = sections.find((item) => item.id === categoryParam)?.id ?? "";
  const { ids } = useFavorites();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(initialCategory);
  const [onlySaved, setOnlySaved] = useState(false);
  const [limit, setLimit] = useState(12);
  const section = sections.find((item) => item.id === category);
  const filtered = Boolean(query.trim() || section || onlySaved);
  const medicines = useMedicines(query);
  const searchResults = useMemo(
    () => query.trim() ? [...medicines, ...searchContent(query)] : searchIndex,
    [medicines, query],
  );
  const results = filtered ? searchResults.filter(
    (item) => (!section || inSection(item, section)) && (!onlySaved || ids.includes(item.id)),
  ) : [];

  useEffect(() => {
    setQuery("");
    setOnlySaved(false);
    setCategory(initialCategory);
    setLimit(12);
  }, [materialId, initialCategory]);

  useEffect(() => {
    if (!materialId) return;
    const material = document.getElementById(`material-${materialId}`);
    if (!material) return;
    const frame = requestAnimationFrame(() => {
      material.scrollIntoView({ block: "start", behavior: "auto" });
      material.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [materialId]);

  function reset() {
    setQuery("");
    setCategory("");
    setOnlySaved(false);
    setLimit(12);
  }

  const chapter = (
    <section className="v2-library-materials" aria-labelledby={`${id}-materials`}>
      <h2 ref={materialTitle} id={`${id}-materials`} tabIndex={-1}>Acervo e fontes</h2>
      {children}
    </section>
  );

  return (
    <section className="v2-library" aria-labelledby={`${id}-title`}>
      <header className="v2-library-hero">
        <div className="v2-library-heading-icon"><LibraryBig size={27} aria-hidden="true" /></div>
        <div>
          <h1 id={`${id}-title`} tabIndex={-1}>Biblioteca</h1>
          <p>Encontre materiais e referências de terapia intensiva.</p>
        </div>
        <a className="v2-library-private" href="#arquivos"><FolderClosed size={17} aria-hidden="true" /> Meus arquivos</a>
      </header>
      {materialId && chapter}
      <search aria-label="Consulta ao acervo">
        <div className="v2-library-filters">
          <label className="v2-library-search">
            <span>Pesquisar na biblioteca</span>
            <span>
              <Search size={19} aria-hidden="true" />
              <input
                type="search"
                placeholder="Ex.: PICC, insulina, ventilação"
                value={query}
                onChange={(event) => { setQuery(event.currentTarget.value); setLimit(12); }}
              />
            </span>
          </label>
          <label>
            <span>Categoria</span>
            <select value={category} onChange={(event) => { setCategory(event.currentTarget.value); setLimit(12); }}>
              <option value="">Todas as categorias</option>
              {sections.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
          <button
            className="v2-library-saved"
            type="button"
            aria-pressed={onlySaved}
            onClick={() => { setOnlySaved(!onlySaved); setLimit(12); }}
          >
            <Bookmark size={18} aria-hidden="true" /> Favoritos
          </button>
        </div>
      </search>
      {filtered ? (
        <section className="v2-library-results" aria-labelledby={`${id}-results`}>
          <div className="v2-library-results-heading">
            <div>
              <h2 id={`${id}-results`}>{section?.title ?? "Resultados"}</h2>
              <p role="status">{results.length} {results.length === 1 ? "resultado" : "resultados"}</p>
            </div>
            <button className="secondary" type="button" onClick={reset}>Limpar filtros</button>
          </div>
          {section && section.id !== "pdf" && <a className="v2-library-plain-link" href={section.href}>Abrir seção <ArrowRight size={16} aria-hidden="true" /></a>}
          {results.length ? (
            <ul className="v2-library-result-list">
              {results.slice(0, limit).map(({ id, title, href, kind, description }) => (
                <li key={id}>
                  <div>
                    <small>{kind}</small>
                    <a href={href}>{title}</a>
                    <p>{description}</p>
                  </div>
                  <FavoriteButton id={id} />
                </li>
              ))}
            </ul>
          ) : <p>{onlySaved ? "Nenhum favorito corresponde aos filtros." : "Nenhum conteúdo corresponde à busca."}</p>}
          {limit < results.length && <button type="button" className="secondary" onClick={() => setLimit((value) => value + 12)}>Mostrar mais resultados</button>}
        </section>
      ) : (
        <section aria-labelledby={`${id}-categories`}>
          <div className="v2-library-results-heading">
            <h2 id={`${id}-categories`}>Consultar por categoria</h2>
            <a className="v2-library-plain-link" href="#modulos">Todos os módulos <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="v2-library-grid">
            {sections.map(({ id, title, href, Icon }) => (
              id === "pdf" ? (
                <button type="button" key={id} onClick={() => {
                  materialTitle.current?.scrollIntoView({ block: "start" });
                  materialTitle.current?.focus({ preventScroll: true });
                }}>
                  <span><Icon size={20} aria-hidden="true" /></span>{title}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <a href={href} key={id}>
                  <span><Icon size={20} aria-hidden="true" /></span>{title}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              )
            ))}
          </div>
        </section>
      )}
      {!materialId && chapter}
    </section>
  );
}
