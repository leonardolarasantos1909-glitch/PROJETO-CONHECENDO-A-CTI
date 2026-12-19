import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  History,
  NotebookPen,
  Target,
  Waypoints,
} from "lucide-react";
import { FavoriteButton } from "../../Favorites";
import { cartRoute } from "../crash-cart/cart-data";
import { emergencyHref } from "../emergency/emergency-routes";
import { searchContent, searchIndex } from "../../search";
import { categoryOf, studyCatalog } from "./study-records";
import { StudyCompletion, useV2Study } from "./study";
import "./v2-study.css";
import "./v2-study-hub.css";

const modules = [
  { title: "CTI Adulto", href: "#caderno", routes: ["#acolhimento", "#caderno", emergencyHref] },
  { title: "CTI Neuro", href: "#neuro", routes: ["#neuro"] },
  { title: "CTI Cardio", href: "#cardio", routes: ["#cardio"] },
  { title: "CTI Área 3", href: "#area-3", routes: ["#area-3"] },
];

const pathways = [
  ["Biblioteca e apostilas", "#biblioteca"],
  ["Caderno de Bolso nativo", "#caderno"],
  ["Central PADIS", "#plantao/padis"],
  ["Central de Sedoanalgesia", "#plantao/sedoanalgesia"],
  ["Central de Drogas Vasoativas", "#plantao/dva"],
  ["Central de Exames", "#plantao/exames"],
  ["Farmacologia intensiva", "#cardio/medicamentos"],
  ["Medicamentos e diluição", "#diluicao"],
  ["Urgência e emergência", emergencyHref],
  ["Hemodiálise e terapias contínuas", "#area-3/terapias"],
  ["Monitorização hemodinâmica", "#cardio/hemodinamica"],
  ["Ventilação mecânica", "#equipamentos/ventilador-mecanico"],
  ["Oxigenoterapia", "#equipamentos/oxigenoterapia"],
  ["Dispositivos invasivos", "#dispositivos"],
  ["Escalas clínicas", "#escalas"],
  ["Isolamento de contato", "#isolamento-contato"],
  ["Segurança do paciente", "#acolhimento/seguranca-e-primeiro-dia"],
  ["Rotinas de enfermagem", "#rotinas"],
  ["Dicionário de Patologias", "#clinica"],
  ["Siglário", "#glossario"],
  ["Checklist de integração", "#integracao"],
  ["Cateteres e acessos vasculares", "#acessos-vasculares"],
  ["PICC", "#acessos-vasculares/atlas/picc"],
  ["PowerPICC", "#acessos-vasculares/atlas/powerpicc"],
  ["Cateter Shilley", "#acessos-vasculares/atlas/shilley"],
] as const;

const practice = [
  { title: "Casos clínicos e exercícios", href: "#quiz", Icon: GraduationCap },
  { title: "CTI Virtual", href: "#cti-virtual", Icon: Activity },
  { title: "Laboratório de anotações", href: "#registros", Icon: NotebookPen },
  { title: "Checklist do primeiro plantão", href: "#primeiro-dia", Icon: ClipboardCheck },
  { title: "Simulador de acessos", href: "#acessos-vasculares/simulador", Icon: Waypoints },
  { title: "Simulação do carrinho", href: `${cartRoute}/localizacao`, Icon: Activity },
  { title: "Casos do CTI Neuro", href: "#neuro/casos", Icon: BookOpen },
  { title: "Casos do CTI Cardio", href: "#cardio/casos", Icon: BookOpen },
  { title: "Casos do CTI Área 3", href: "#area-3/ferramentas/casos", Icon: BookOpen },
] as const;

const categories = [...new Set(searchIndex.map(({ href, kind }) => categoryOf(href, kind)))]
  .sort((a, b) => a.localeCompare(b, "pt-BR"));
const moduleItems = modules.map(({ routes, ...module }) => ({
  ...module,
  items: studyCatalog.filter(({ href }) => routes.some((route) => href === route || href.startsWith(`${route}/`))),
}));

export function V2Studies() {
  const { recent, completedIds, completed, total } = useV2Study();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(12);
  const [activity, setActivity] = useState<"started" | "completed">("started");
  const hasFilter = Boolean(query.trim() || category);
  const results = useMemo(
    () => (query.trim() ? searchContent(query) : searchIndex)
      .filter(({ href, kind }) => !category || categoryOf(href, kind) === category),
    [query, category],
  );
  const previous = recent[0];
  const activityEntries = activity === "started"
    ? recent.filter(({ complete }) => !complete)
    : studyCatalog.filter(({ href }) => completedIds.has(href));
  const recommendations = previous ? searchIndex.filter(({ href, kind }) =>
    href !== previous.href &&
    categoryOf(href, kind) === previous.category &&
    !completedIds.has(href) &&
    ["Assunto", "Escala", "Caso simulado"].includes(kind),
  ).slice(0, 3) : [];

  return (
    <section className="v2-study v2-study-hub" aria-labelledby="estudos-title">
      <header className="v2-study-heading v2-study-hero">
        <span className="v2-study-hub-icon"><BookOpen size={25} aria-hidden="true" /></span>
        <div>
          <h1 id="estudos-title">Estudos</h1>
          <p>Retome uma leitura, pratique e acompanhe seu aprendizado.</p>
        </div>
        <a className="secondary" href="#modulos">Todos os módulos <ArrowRight size={17} aria-hidden="true" /></a>
      </header>

      <nav className="v2-study-actions" aria-label="Organização dos estudos">
        <a className="secondary" href="#evolucao"><Target size={16} aria-hidden="true" /> Minha evolução</a>
        <a className="secondary" href="#favoritos">Favoritos</a>
        <a className="secondary" href="#biblioteca">Biblioteca</a>
        <a className="secondary" href="#evolucao?view=historico"><History size={16} aria-hidden="true" /> Histórico</a>
      </nav>

      {!hasFilter && (
        <div className="v2-study-activity">
          <section className="v2-study-card v2-study-overview" aria-labelledby="estudos-progresso">
            <h2 id="estudos-progresso">Seu progresso</h2>
            <strong>{completed} de {total} conteúdos concluídos</strong>
            <progress aria-label="Progresso de estudos" max={Math.max(total, 1)} value={completed} />
            <a href="#evolucao">Ver detalhes <ArrowRight size={16} aria-hidden="true" /></a>
          </section>
          <section className="v2-study-card v2-study-continue" aria-labelledby="estudos-continuar">
            <h2 id="estudos-continuar">Continue de onde parou</h2>
            {previous ? (
              <>
                <p>{previous.category} · {previous.complete ? "Concluído" : "Em andamento"}</p>
                <a href={previous.href}>{previous.title} <ArrowRight size={17} aria-hidden="true" /></a>
              </>
            ) : <p>O último conteúdo que você abrir aparecerá aqui.</p>}
          </section>
        </div>
      )}

      <section className="v2-study-card" aria-labelledby="estudos-busca">
        <h2 id="estudos-busca">Pesquisar conteúdos</h2>
        <div className="v2-study-filter">
          <label>Nome, sigla ou assunto
            <input type="search" value={query} placeholder="Ex.: RASS, PICC, balanço hídrico" onChange={(event) => { setQuery(event.currentTarget.value); setLimit(12); }} />
          </label>
          <label>Categoria
            <select value={category} onChange={(event) => { setCategory(event.currentTarget.value); setLimit(12); }}>
              <option value="">Todas as categorias</option>
              {categories.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
        </div>
        {hasFilter && (
          <>
            <p role="status">{results.length} {results.length === 1 ? "resultado" : "resultados"}</p>
            {results.length ? (
              <ul className="v2-study-list">
                {results.slice(0, limit).map((result) => (
                  <li key={result.id}>
                    <div>
                      <small>{categoryOf(result.href, result.kind)} · {result.kind}</small>
                      <a href={result.href}>{result.title}</a>
                      <p>{result.description}</p>
                    </div>
                    <div className="v2-study-actions">
                      <FavoriteButton id={result.id} />
                      <StudyCompletion href={result.href} />
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p>Nenhum conteúdo corresponde à busca.</p>}
            {limit < results.length && <button type="button" className="secondary" onClick={() => setLimit((value) => value + 12)}>Mostrar mais resultados</button>}
            <a className="secondary" href="#arquivos">Buscar nos meus arquivos</a>
          </>
        )}
      </section>

      {!hasFilter && (
        <>
          <section aria-labelledby="estudos-areas" className="v2-study-group">
            <h2 id="estudos-areas">Áreas e conteúdos</h2>
            <div className="v2-study-module-grid">
              {moduleItems.map(({ title, href, items }) => {
                const count = items.filter((item) => completedIds.has(item.href)).length;
                const caption = `study-${href.slice(1)}-progress`;
                return (
                  <a className="v2-study-card v2-study-module" href={href} key={href} aria-label={title} aria-describedby={caption}>
                    <span><BookOpen size={17} aria-hidden="true" /></span>
                    <strong>{title}</strong>
                    <ArrowRight size={17} aria-hidden="true" />
                    <progress aria-label={`Progresso em ${title}`} max={Math.max(items.length, 1)} value={count} />
                    <small id={caption}>{count} de {items.length} concluídos</small>
                  </a>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="estudos-pratica" className="v2-study-group">
            <h2 id="estudos-pratica">Prática e simulações</h2>
            <div className="v2-study-grid">
              {practice.map(({ href, title, Icon }) => (
                <a className="v2-study-card v2-study-path" href={href} key={href}>
                  <Icon size={19} aria-hidden="true" />
                  <strong>{title}</strong>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          <section className="v2-study-card" aria-labelledby="estudos-atividade">
            <h2 id="estudos-atividade">Minha atividade</h2>
            <div className="v2-study-actions" role="group" aria-label="Estado do conteúdo">
              <button type="button" className="secondary" aria-pressed={activity === "started"} onClick={() => setActivity("started")}>Em andamento</button>
              <button type="button" className="secondary" aria-pressed={activity === "completed"} onClick={() => setActivity("completed")}>Concluídos</button>
            </div>
            {activityEntries.length ? (
              <ul className="v2-study-list">
                {activityEntries.slice(0, 6).map(({ href, title }) => <li key={href}><a href={href}>{title}</a></li>)}
              </ul>
            ) : <p>{activity === "started" ? "Nenhum conteúdo em andamento." : "Você ainda não marcou conteúdos como concluídos."}</p>}
            <a className="secondary" href="#evolucao?view=historico">Ver histórico</a>
          </section>

          <section className="v2-study-group" aria-labelledby="estudos-outros">
            <h2 id="estudos-outros">Outros temas de estudo</h2>
            <div className="v2-study-grid">
              {pathways.map(([label, href]) => (
                <a className="v2-study-card v2-study-path" href={href} key={href}>
                  <BookOpen size={18} aria-hidden="true" />
                  <strong>{label}</strong>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {recommendations.length > 0 && (
            <section className="v2-study-card">
              <h2>Mais sobre {previous?.category}</h2>
              <ul className="v2-study-list">
                {recommendations.map((item) => <li key={item.id}><a href={item.href}>{item.title}</a></li>)}
              </ul>
            </section>
          )}
        </>
      )}
    </section>
  );
}
