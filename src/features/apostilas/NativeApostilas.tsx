import { useEffect, useId, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { apostilas } from "../../apostilas";
import { FavoriteButton } from "../../Favorites";
import { ReadingBlock } from "../pocket-book/PocketBookPage";
import { highlightPocketBookText, type PocketBook } from "../pocket-book/pocket-book-model";
import { apostilaPath, findApostilaPages, loadApostila, type Apostila } from "./native-apostilas";
import "./native-apostilas.css";

function Mark({ value, query }: { value: string; query: string }) {
  return highlightPocketBookText(value, query).map(({ text, match }, index) =>
    match ? <mark key={index}>{text}</mark> : text,
  );
}

function ApostilaSearch({ material, initialQuery }: { material?: Apostila; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [limit, setLimit] = useState(12);
  const [results, setResults] = useState<{ query: string; found: Awaited<ReturnType<typeof findApostilaPages>> }>();
  const id = useId();
  const term = query.trim();
  useEffect(() => {
    if (!term) return;
    let current = true;
    void findApostilaPages(term, material ? [material] : apostilas).then((found) => {
      if (current) setResults({ query: term, found });
    });
    return () => { current = false; };
  }, [material, term]);
  const result = term && results?.query === term ? results.found : null;
  return <section className="pocket-book-page__panel native-apostila-search" aria-label="Busca nas apostilas">
    <label htmlFor={id}>{material ? "Pesquisar nesta apostila" : "Pesquisar nas cinco apostilas"}</label>
    <input id={id} type="search" value={query} placeholder="Busque no texto das páginas"
      onChange={(event) => { setQuery(event.currentTarget.value); setLimit(12); }} maxLength={180} />
    {term && !result && <p role="status">Pesquisando no acervo…</p>}
    {result && <>
      <p role="status">{result.pages.length} páginas encontradas{result.missing ? ` · ${result.missing} apostila(s) indisponível(is) para busca neste momento` : ""}.</p>
      {result.pages.length > 0 && <ol className="native-apostila-results">{result.pages.slice(0, limit).map(({ page, title, snippet, material: source }) =>
        <li key={source.id + "/" + page}><a href={apostilaPath(source.id, page, term)}>
          <strong><Mark value={title} query={term} /></strong>
          <small>{material ? "" : source.title + " · "}Página {page}</small>
          {snippet && <span><Mark value={snippet} query={term} /></span>}
        </a></li>
      )}</ol>}
      {result.pages.length > limit && <button className="secondary" type="button" onClick={() => setLimit(limit + 12)}>Mais resultados</button>}
    </>}
  </section>;
}

function ApostilaContents({ material, requestedPage, query }: { material: Apostila; requestedPage?: string; query: string }) {
  const [book, setBook] = useState<PocketBook>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const id = useId();
  useEffect(() => {
    let active = true;
    void loadApostila(material).then(
      (value) => { if (active) setBook(value); },
      () => { if (active) setError(true); },
    );
    return () => { active = false; };
  }, [material, attempt]);
  const number = requestedPage && /^[1-9]\d*$/.test(requestedPage) ? Number(requestedPage) : 0;
  const page = book?.pages[number - 1];
  return <>
    <p>{material.description}</p>
    <div className="pocket-book-page__toolbar">
      <FavoriteButton id={`material.${material.id}`} />
      <a className="pocket-book-page__action" href={`#pdf/${material.id}${page ? "?page=" + page.number : ""}`}>
        <FileText size={16} aria-hidden="true" /> Consultar PDF
      </a>
      {requestedPage && <a className="pocket-book-page__action" href={apostilaPath(material.id, undefined, query)}>Índice da apostila</a>}
    </div>
    {error && <p className="pocket-book-page__panel" role="status">Não foi possível abrir a leitura nativa. <button type="button" onClick={() => { setError(false); retry(attempt + 1); }}>Tentar novamente</button></p>}
    {!book && !error && <p role="status">Carregando apostila…</p>}
    {book && !page && <>
      {requestedPage && <p role="status">Página indisponível. Escolha uma página no índice.</p>}
      <ApostilaSearch material={material} initialQuery={query} />
      <section className="pocket-book-page__panel" aria-labelledby={`${id}-indice`}>
        <h2 id={`${id}-indice`}>Índice da apostila</h2>
        <ol className="native-apostila-results">{book.pages.map((entry) => <li key={entry.number}>
          <a href={apostilaPath(material.id, entry.number)}><small>Página {entry.number}</small><strong>{entry.title}</strong></a>
        </li>)}</ol>
      </section>
    </>}
    {page && <>
      <label className="native-apostila-jump">Ir para página
        <select value={page.number} onChange={(event) => { location.hash = apostilaPath(material.id, Number(event.currentTarget.value), query); }}>
          {book?.pages.map((entry) => <option key={entry.number} value={entry.number}>{entry.number} · {entry.title}</option>)}
        </select>
      </label>
      {material.id === "evolucao-anotacao-enfermagem" && [16, 17].includes(page.number) &&
        <p className="pocket-book-page__panel">O roteiro desta página faz parte do material de ensino da apostila. A aplicação e a frequência de registros dependem das orientações do serviço.</p>}
      <article className="pocket-book-page__panel pocket-book-page__article" aria-label={`${page.title} · página ${page.number}`}>
        <p className="pocket-book-page__provenance">Página {page.number} de {material.pages}</p>
        {!page.blocks.some(block => block.kind === "heading" && block.role === "page-title") && <h2>{page.title}</h2>}
        {page.blocks.map((block, index) => <ReadingBlock key={index} block={block} query={query}
          headingId={`${id}-bloco-${index}`} tableLabel={`Tabela da página ${page.number}`} references={[]} />)}
      </article>
      {page.links.length > 0 && <section className="pocket-book-page__panel">
        <h2>Links da página</h2>
        <ul>{page.links.map((link, index) => <li key={index}>{link.kind === "external"
          ? <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
          : <a href={apostilaPath(material.id, link.page, query)}>{link.label}</a>}</li>)}</ul>
      </section>}
      <nav className="pocket-book-page__toolbar" aria-label="Navegação da apostila">
        {page.number > 1 && <a className="pocket-book-page__action" href={apostilaPath(material.id, page.number - 1, query)}><ChevronLeft size={16} aria-hidden="true" /> Página anterior</a>}
        {page.number < material.pages && <a className="pocket-book-page__action" href={apostilaPath(material.id, page.number + 1, query)}>Próxima página <ChevronRight size={16} aria-hidden="true" /></a>}
      </nav>
    </>}
  </>;
}

export default function NativeApostilas({ id, page, query = "" }: { id?: string; page?: string; query?: string }) {
  const material = apostilas.find((entry) => entry.id === id);
  return <div className="pocket-book-page native-apostilas">
    <div className="pocket-book-page__toolbar">
      <a className="back" href={material ? apostilaPath() : "#biblioteca"}><ArrowLeft size={16} />{material ? "Todas as apostilas" : "Voltar à Biblioteca"}</a>
    </div>
    <h1 className="page-title" tabIndex={-1}>{material?.title ?? "Apostilas nativas"}</h1>
    {material ? <ApostilaContents key={id} material={material} requestedPage={page} query={query} /> : <>
      <p>Leia o texto de {apostilas.reduce((sum, entry) => sum + entry.pages, 0)} páginas, com tabelas, ilustrações ampliáveis e acesso aos PDFs do acervo.</p>
      <ApostilaSearch initialQuery={query} />
      <div className="native-apostila-catalog">{apostilas.map(entry => <section key={entry.id} className="pocket-book-page__panel">
        <h2><a href={apostilaPath(entry.id)}>{entry.title}</a></h2><p>{entry.description}</p><p>{entry.pages} páginas</p>
      </section>)}</div>
    </>}
  </div>;
}
