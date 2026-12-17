import { useEffect, useMemo, useState } from "react";
import { PocketBookHome } from "./PocketBookHome";
import { PocketBookPage } from "./PocketBookPage";
import {
  findPocketBookChapter,
  loadPocketBook,
  pocketBookHref,
  pocketBookPageCount,
  pocketBookSource,
  searchPocketBook,
  type PocketBook as Book,
} from "./pocket-book-model";
import { usePocketBookStudy } from "./usePocketBookStudy";

export default function PocketBook({ page: requestedPage, query: initialQuery = "" }: {
  page?: string;
  query?: string;
}) {
  const [book, setBook] = useState<Book>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState(initialQuery);
  const study = usePocketBookStudy(pocketBookPageCount);
  const { recordVisit } = study;
  const page = /^[1-9][0-9]*$/.test(requestedPage ?? "") ? book?.pages[Number(requestedPage) - 1] : undefined;
  const pageNumber = page?.number;

  useEffect(() => {
    let active = true;
    void loadPocketBook()
      .then((loaded) => { if (active) setBook(loaded); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);

  useEffect(() => {
    if (pageNumber !== undefined) recordVisit(pageNumber);
  }, [pageNumber, recordVisit]);

  useEffect(() => { setQuery(initialQuery); }, [initialQuery]);

  const results = useMemo(() => book ? searchPocketBook(book, query) : [], [book, query]);

  if (failed) {
    return (
      <section className="panel" aria-label="Caderno indisponível">
        <p role="status">O conteúdo do caderno ainda não está disponível neste dispositivo. Conecte-se à internet e tente novamente.</p>
        <button type="button" className="secondary" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Tentar novamente</button>
        <p><a href={pocketBookSource} target="_blank" rel="noopener noreferrer">Consultar PDF original</a></p>
      </section>
    );
  }

  if (!book) return <p role="status">Preparando as {pocketBookPageCount} páginas do caderno…</p>;

  if (!requestedPage) {
    return (
      <PocketBookHome
        book={book}
        query={query}
        onQueryChange={setQuery}
        results={results}
        lastPage={study.lastPage}
        readCount={study.readPages.size}
        favoriteChapters={Array.from(study.favoriteChapters, Number)}
        recentPages={study.recentPages}
        bookmarks={Array.from(study.bookmarks)}
      />
    );
  }

  if (!page) {
    return <section className="panel">
      <h2>Página indisponível</h2>
      <p>O caderno tem {book.pageCount} páginas.</p>
      <a href={pocketBookHref()}>Voltar ao índice</a>
    </section>;
  }

  const chapter = findPocketBookChapter(book, page.number);
  const chapterId = String(chapter?.start ?? page.number);

  return (
    <>
      {!study.durable && <p role="status">O navegador não conseguiu guardar o progresso neste dispositivo.</p>}
      <PocketBookPage
        key={`${study.scope ?? "loading"}/${page.number}`}
        book={book}
        page={page}
        query={initialQuery}
        studyReady={study.ready}
        fontSize={study.fontSize}
        onFontSizeChange={study.setFontSize}
        isRead={study.readPages.has(page.number)}
        onToggleRead={() => study.toggleRead(page.number)}
        isBookmarked={study.bookmarks.has(page.number)}
        onToggleBookmark={() => study.toggleBookmark(page.number)}
        isChapterFavorite={study.favoriteChapters.has(chapterId)}
        onToggleChapterFavorite={() => study.toggleFavorite(chapterId)}
        note={study.notes.get(page.number)}
        onSaveNote={(title, body, confirmed) => study.saveNote(page.number, title, body, confirmed)}
        onRemoveNote={() => study.deleteNote(page.number)}
      />
    </>
  );
}
