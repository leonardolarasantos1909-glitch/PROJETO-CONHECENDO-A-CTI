import { useId, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Bookmark, ChevronDown, FileText, History, Search, Star } from "lucide-react";
import {
  highlightPocketBookText,
  pocketBookHref,
  type PocketBook,
  type PocketBookSearchResult,
} from "./pocket-book-model";
import "./pocket-book-home.css";

type PocketBookHomeProps = {
  book: PocketBook;
  query: string;
  onQueryChange: (query: string) => void;
  results: readonly PocketBookSearchResult[];
  lastPage?: number | null;
  readCount: number;
  favoriteChapters: readonly number[];
  recentPages: readonly number[];
  bookmarks?: readonly number[];
};

type PocketBookPage = PocketBook["pages"][number];

function Highlight({ text, query }: { text: string; query: string }) {
  return highlightPocketBookText(text, query).map((part, index) =>
    part.match ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>,
  );
}

function groupPages(pages: PocketBook["pages"]) {
  const categories = new Map<string, PocketBookPage[]>();
  for (const page of pages) {
    const group = categories.get(page.category) ?? [];
    group.push(page);
    categories.set(page.category, group);
  }
  return Array.from(categories, ([title, pages]) => ({ title, pages }));
}

export function PocketBookHome({
  book, query, onQueryChange, results, lastPage, readCount, favoriteChapters, recentPages, bookmarks = [],
}: PocketBookHomeProps) {
  const id = useId();
  const [resultLimit, setResultLimit] = useState(12);
  const categories = useMemo(() => groupPages(book.pages), [book.pages]);
  const favorites = book.chapters.filter(({ start }) => favoriteChapters.includes(start));
  const pagesByNumber = useMemo(() => new Map(book.pages.map((page) => [page.number, page])), [book.pages]);
  const previous = lastPage == null ? undefined : pagesByNumber.get(lastPage);
  const readPages = Math.min(book.pageCount, Math.max(0, readCount));
  const percentage = Math.round(readPages / book.pageCount * 100);
  const searching = Boolean(query.trim());
  const recent = new Map<number, { number: number; title: string }>();
  for (const number of recentPages) {
    const page = pagesByNumber.get(number);
    if (!page) continue;
    const chapter = book.chapters.find(({ start, end }) => number >= start && number <= end);
    const start = chapter?.start ?? number;
    if (!recent.has(start)) recent.set(start, { number, title: chapter?.title ?? page.title });
    if (recent.size === 4) break;
  }
  const markedPages = book.pages.filter(({ number }) => bookmarks.includes(number));

  return (
    <section className="pocket-book-home" aria-label="Consulta no Caderno de Bolso">
      <div className="pocket-book-home__tools">
        <search className="pocket-book-home__search" aria-label="Busca em todo o Caderno de Bolso">
          <label>
            <span>Pesquisar em todo o caderno</span>
            <span className="pocket-book-home__input">
              <Search size={20} aria-hidden="true" />
              <input
                type="search"
                value={query}
                placeholder="Ex.: gasometria, RASS, diurese"
                onChange={(event) => {
                  setResultLimit(12);
                  onQueryChange(event.currentTarget.value);
                }}
              />
            </span>
          </label>
        </search>
        <a className="pocket-book-home__pdf" href={book.source} target="_blank" rel="noopener noreferrer">
          <FileText size={18} aria-hidden="true" />
          Consultar PDF original
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      {searching && (
        <section className="pocket-book-home__panel" aria-labelledby={`${id}-results`}>
          <h2 id={`${id}-results`}>Resultados da busca</h2>
          <p role="status">
            {results.length === 1 ? "1 página encontrada" : `${results.length} páginas encontradas`}
          </p>
          {results.length ? (
            <ol className="pocket-book-home__results">
              {results.slice(0, resultLimit).map(({ page, title, snippet }) => (
                <li key={page}>
                  <a href={pocketBookHref(page, query)}>
                    <span>
                      <small>Página {page}</small>
                      <strong><Highlight text={title} query={query} /></strong>
                      {snippet && <span><Highlight text={snippet} query={query} /></span>}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          ) : <p>Tente outro termo ou consulte o índice abaixo.</p>}
          {results.length > resultLimit && (
            <button type="button" className="secondary" onClick={() => setResultLimit((limit) => limit + 12)}>
              Mostrar mais resultados
            </button>
          )}
        </section>
      )}

      {!searching && (
        <>
          <div className="pocket-book-home__overview">
            <section className="pocket-book-home__resume" aria-labelledby={`${id}-resume`}>
              <BookOpen size={24} aria-hidden="true" />
              <div>
                <h2 id={`${id}-resume`}>Continuar leitura</h2>
                {previous ? <p>Página {previous.number} · {previous.title}</p> : <p>{book.pageCount} páginas para consultar.</p>}
                <a href={pocketBookHref(previous?.number ?? 1)}>
                  {previous ? "Retomar leitura" : "Começar leitura"}
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </section>

            <section className="pocket-book-home__panel pocket-book-home__progress" aria-labelledby={`${id}-progress`}>
              <h2 id={`${id}-progress`}>Progresso de leitura</h2>
              <strong>{percentage}%</strong>
              <progress aria-labelledby={`${id}-progress`} value={readPages} max={book.pageCount} />
              <p>{readPages} de {book.pageCount} páginas concluídas</p>
            </section>
          </div>

          <div className="pocket-book-home__activity">
            <section className="pocket-book-home__panel" aria-labelledby={`${id}-favorites`}>
              <h2 id={`${id}-favorites`}><Star size={19} aria-hidden="true" /> Capítulos favoritos</h2>
              {favorites.length ? (
                <ul className="pocket-book-home__links">
                  {favorites.map(({ start, title }) => (
                    <li key={start}><a href={pocketBookHref(start)}>{title}<ArrowRight size={16} aria-hidden="true" /></a></li>
                  ))}
                </ul>
              ) : <p>Favorite um capítulo na leitura para encontrá-lo aqui.</p>}
            </section>
            <section className="pocket-book-home__panel" aria-labelledby={`${id}-recent`}>
              <h2 id={`${id}-recent`}><History size={19} aria-hidden="true" /> Capítulos recentes</h2>
              {recent.size ? (
                <ul className="pocket-book-home__links">
                  {Array.from(recent.values(), ({ number, title }) => (
                    <li key={number}>
                      <a href={pocketBookHref(number)}>
                        <span>{title}<small>Página {number}</small></span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : <p>Os últimos capítulos que você abrir aparecerão aqui.</p>}
            </section>
            <section className="pocket-book-home__panel" aria-labelledby={`${id}-bookmarks`}>
              <h2 id={`${id}-bookmarks`}><Bookmark size={19} aria-hidden="true" /> Marcadores de leitura</h2>
              {markedPages.length ? (
                <ul className="pocket-book-home__links">
                  {markedPages.map(({ number, title }) => (
                    <li key={number}>
                      <a href={pocketBookHref(number)}>
                        <span>{title}<small>Página {number}</small></span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : <p>Adicione um marcador durante a leitura para voltar à página.</p>}
            </section>
          </div>
        </>
      )}

      <section className="pocket-book-home__panel" aria-labelledby={`${id}-index`}>
        <div className="pocket-book-home__index-heading">
          <h2 id={`${id}-index`}>Índice completo</h2>
          <span>{book.pageCount} páginas</span>
        </div>
        <div className="pocket-book-home__categories" aria-label="Categorias do índice">
          {categories.map(({ title, pages }) => (
            <details key={title} className="pocket-book-home__category">
              <summary>
                <span>{title}</span>
                <small>
                  {pages.length === 1
                    ? `Página ${pages[0].number}`
                    : `Páginas ${pages[0].number}–${pages[pages.length - 1].number}`}
                </small>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <ul className="pocket-book-home__links pocket-book-home__index-pages">
                {pages.map(({ number, title }) => (
                  <li key={number}>
                    <a href={pocketBookHref(number)}>
                      <small className="pocket-book-home__page-number" aria-label={`Página ${number}`}>{number}</small>
                      <span>{title}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
