import { useState } from "react";
import { ArrowRight, BookOpen, History, Search, Target } from "lucide-react";
import { FavoriteButton } from "../../Favorites";
import { searchContent, searchIndex } from "../../search";
import { categoryOf } from "./study-records";
import { StudyCompletion, useV2Study } from "./study";
import "./v2-study.css";

const pathways = [
  ["CTI Adulto", "#caderno"],
  ["CTI Neuro", "#neuro"],
  ["CTI Cardio", "#cardio"],
  ["CTI Área 3", "#area-3"],
  ["Farmacologia intensiva", "#cardio/medicamentos"],
  ["Medicamentos e diluição", "#diluicao"],
  ["Urgência e emergência", "#rcp/carrinho/revisao"],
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
  ["CTI virtual", "#cti-virtual"],
  ["Casos clínicos", "#quiz"],
  ["Anotações de enfermagem", "#registros"],
  ["Checklists", "#integracao"],
] as const;

const vascularLinks = [
  ["Cateteres e acessos vasculares", "#acessos-vasculares"],
  ["PICC", "#acessos-vasculares/atlas/picc"],
  ["PowerPICC", "#acessos-vasculares/atlas/powerpicc"],
  ["Cateter Shilley", "#acessos-vasculares/atlas/shilley"],
] as const;
const knownRoutes = new Set(searchIndex.map((item) => item.href));
const allPathways = [...pathways, ...vascularLinks.filter(([, href]) => knownRoutes.has(href))];
const categories = [...new Set(searchIndex.map(({ href, kind }) => categoryOf(href, kind)))].sort((a, b) => a.localeCompare(b, "pt-BR"));

export function V2Studies() {
  const { recent, completedIds } = useV2Study();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(12);
  const hasFilter = Boolean(query.trim() || category);
  const results = (query.trim() ? searchContent(query) : searchIndex).filter(({ href, kind }) => !category || categoryOf(href, kind) === category);
  const previous = recent[0];
  const recommendations = previous ? searchIndex.filter(({ href, kind }) => href !== previous.href && categoryOf(href, kind) === previous.category && !completedIds.has(href) && ["Assunto", "Escala", "Caso simulado"].includes(kind)).slice(0, 3) : [];

  return (
    <section className="v2-study" aria-labelledby="estudos-title">
      <header className="v2-study-heading">
        <div><h1 id="estudos-title">Estudos</h1><p>Encontre conteúdos por área, retome uma leitura ou explore um caso clínico.</p></div>
        <a className="secondary" href="#modulos"><BookOpen size={17} aria-hidden="true" /> Todos os módulos</a>
      </header>
      <nav className="v2-study-actions" aria-label="Organização dos estudos">
        <a className="secondary" href="#evolucao"><Target size={16} aria-hidden="true" /> Minha evolução</a>
        <a className="secondary" href="#favoritos">Favoritos</a>
        <a className="secondary" href="#evolucao?view=historico"><History size={16} aria-hidden="true" /> Histórico</a>
      </nav>
      <section className="v2-study-card" aria-labelledby="estudos-busca">
        <h2 id="estudos-busca">Pesquisar conteúdos</h2>
        <div className="v2-study-filter">
          <label>Nome, sigla ou assunto <input type="search" value={query} placeholder="Ex.: RASS, PICC, balanço hídrico" onChange={(event) => { setQuery(event.currentTarget.value); setLimit(12); }} /></label>
          <label>Categoria <select value={category} onChange={(event) => { setCategory(event.currentTarget.value); setLimit(12); }}><option value="">Todas as categorias</option>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
        </div>
        {hasFilter && (
          <>
            <p role="status">{results.length} {results.length === 1 ? "resultado" : "resultados"}</p>
            {results.length ? <ul className="v2-study-list">{results.slice(0, limit).map((result) => <li key={result.id}><div><small>{categoryOf(result.href, result.kind)} · {result.kind}</small><a href={result.href}>{result.title}</a><p>{result.description}</p></div><div className="v2-study-actions"><FavoriteButton id={result.id} /><StudyCompletion href={result.href} /></div></li>)}</ul> : <p>Nenhum conteúdo corresponde à busca. Tente outro termo ou categoria.</p>}
            {limit < results.length && <button type="button" className="secondary" onClick={() => setLimit((previous) => previous + 12)}>Mostrar mais resultados</button>}
            <a className="secondary" href="#arquivos">Buscar nos meus arquivos</a>
          </>
        )}
      </section>
      {!hasFilter && (
        <>
          {previous && <section className="v2-study-card"><h2>Continue de onde parou</h2><p>{previous.category}</p><a className="button" href={previous.href}>{previous.title} <ArrowRight size={17} aria-hidden="true" /></a></section>}
          <section aria-labelledby="estudos-areas" className="v2-study-group">
            <h2 id="estudos-areas">Áreas e conteúdos</h2>
            <div className="v2-study-grid">{allPathways.map(([label, href]) => <a className="v2-study-card v2-study-path" href={href} key={href}><BookOpen size={19} aria-hidden="true" /><strong>{label}</strong><ArrowRight size={17} aria-hidden="true" /></a>)}</div>
          </section>
          {recommendations.length > 0 && <section className="v2-study-card"><h2>Mais sobre {previous?.category}</h2><ul className="v2-study-list">{recommendations.map((item) => <li key={item.id}><a href={item.href}>{item.title}</a></li>)}</ul></section>}
          <a href="#modulos" className="secondary v2-study-explore"><Search size={17} aria-hidden="true" /> Explorar catálogo anterior</a>
        </>
      )}
    </section>
  );
}
