import { Fragment, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { searchContent, type SearchResult } from './search';
import './home-search.css';

type HomeSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  supplementalResults?: SearchResult[];
  filterByType?: boolean;
};

const RESULTS_PER_PAGE = 8;
const QUICK_SEARCHES = ['PAV', 'RASS', 'Curativos'];

export default function HomeSearch({ query, onQueryChange, supplementalResults = [], filterByType = false }: HomeSearchProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const firstNewResultRef = useRef<string | null>(null);
  const [pagination, setPagination] = useState({ query, limit: RESULTS_PER_PAGE });
  const [kind, setKind] = useState('');
  const hasQuery = query.trim().length > 0;
  const matches = hasQuery ? [...searchContent(query), ...supplementalResults] : [];
  const kinds = [...new Set(matches.map(result => result.kind))].sort((a,b) => a.localeCompare(b, 'pt-BR'));
  const currentKind = filterByType && kinds.some(value => value === kind) ? kind : '';
  const results = currentKind ? matches.filter(item => item.kind === currentKind) : matches;
  const limit = pagination.query === query ? pagination.limit : RESULTS_PER_PAGE;
  const visibleResults = results.slice(0, limit);
  const groups = new Map<string, SearchResult[]>();
  for (const result of visibleResults) {
    const group = filterByType && !currentKind ? result.kind : '';
    const entries = groups.get(group);
    if (entries) entries.push(result);
    else groups.set(group, [result]);
  }
  useEffect(() => {
    const resultId = firstNewResultRef.current;
    if (resultId === null) return;
    firstNewResultRef.current = null;
    [...(listRef.current?.querySelectorAll<HTMLAnchorElement>('a[data-result-id]') ?? [])]
      .find(link => link.dataset.resultId === resultId)?.focus();
  }, [limit, query]);
  const status = hasQuery
    ? results.length === 0
      ? `Nenhum resultado encontrado para “${query.trim()}”.`
      : `${results.length === 1 ? '1 resultado encontrado' : `${results.length} resultados encontrados`} para “${query.trim()}”. Mostrando ${visibleResults.length} de ${results.length}.`
    : '';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (hasQuery) {
      resultsHeadingRef.current?.focus();
    } else {
      inputRef.current?.focus();
    }
  }

  function clearSearch() {
    firstNewResultRef.current = null;
    onQueryChange('');
    setPagination({ query: '', limit: RESULTS_PER_PAGE });
    inputRef.current?.focus();
  }

  function selectQuickSearch(value: string) {
    firstNewResultRef.current = null;
    onQueryChange(value);
    setPagination({ query: value, limit: RESULTS_PER_PAGE });
    inputRef.current?.focus();
  }

  return (
    <section className="home-search" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} tabIndex={-1}>Pesquisar no app</h2>
      <p className="home-search-intro">
        Encontre assuntos, escalas, termos e materiais pelo nome.
      </p>

      <form role="search" aria-label="Pesquisar no app" onSubmit={handleSubmit}>
        <label className="home-search-sr-only" htmlFor={`${id}-input`}>
          Pesquisar pelo nome ou assunto
        </label>
        <div className="home-search-controls">
          <div className="home-search-field">
            <Search size={21} aria-hidden="true" />
            <input
              ref={inputRef}
              id={`${id}-input`}
              type="search"
              autoComplete="off"
              placeholder="Ex.: PAV, RASS, bomba de infusão..."
              value={query}
              onChange={(event) => {
                const value = event.target.value;
                firstNewResultRef.current = null;
                setPagination({ query: value, limit: RESULTS_PER_PAGE });
                onQueryChange(value);
              }}
              enterKeyHint="search"
            />
            {query.length > 0 && (
              <button
                className="home-search-clear"
                type="button"
                onClick={clearSearch}
                aria-label="Limpar pesquisa"
                title="Limpar pesquisa"
              >
                <X size={21} aria-hidden="true" />
              </button>
            )}
          </div>
          <button className="home-search-submit" type="submit">
            Buscar
          </button>
        </div>
      </form>

      {filterByType && kinds.length > 0 && <label className="v2-search-filter">
        Categoria dos resultados
        <select value={currentKind} onChange={event => { setKind(event.target.value); setPagination({ query, limit: RESULTS_PER_PAGE }); }}>
          <option value="">Todas as categorias</option>
          {kinds.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>}

      <div className="home-search-shortcuts" aria-label="Atalhos de pesquisa">
        <span>Busca rápida:</span>
        {QUICK_SEARCHES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => selectQuickSearch(value)}
            aria-label={`Pesquisar ${value}`}
          >
            {value}
          </button>
        ))}
      </div>

      <p className="home-search-status" role="status" aria-live="polite" aria-atomic="true">
        {status}
      </p>

      {hasQuery && (
        <div className="home-search-results">
          <h3 ref={resultsHeadingRef} tabIndex={-1}>
            Resultados da pesquisa
          </h3>

          {results.length === 0 ? (
            <div className="home-search-empty">
              <p>Tente outro nome ou uma palavra do assunto que você procura.</p>
              <button type="button" onClick={clearSearch}>
                Limpar pesquisa
              </button>
            </div>
          ) : (
            <>
              <ul ref={listRef} id={`${id}-results`} className="home-search-list">
                {[...groups].map(([category, resultsInCategory]) => (
                  <Fragment key={category}>
                    {category && <li className="home-search-category" role="presentation">{category}</li>}
                    {resultsInCategory.map((result) => (
                      <li key={result.id}>
                        <a
                          data-result-id={result.id}
                          href={result.href}
                          {...(result.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          <div className="home-search-result-copy">
                            <span className="home-search-kind">{result.kind}</span>
                            <h4>{result.title}</h4>
                            <p>{result.description}</p>
                            {result.external && (
                              <span className="home-search-sr-only">Abre em nova aba.</span>
                            )}
                          </div>
                          <ArrowRight size={21} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </Fragment>
                ))}
              </ul>
              {visibleResults.length < results.length && (
                <button
                  className="home-search-more"
                  type="button"
                  aria-controls={`${id}-results`}
                  onClick={() => {
                    firstNewResultRef.current = results[limit]?.id ?? null;
                    setPagination({ query, limit: limit + RESULTS_PER_PAGE });
                  }}
                >
                  Mostrar mais resultados
                  <ChevronDown size={19} aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
