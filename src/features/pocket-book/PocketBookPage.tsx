import { Fragment, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, BookOpen, Check, ChevronDown,
  ChevronLeft, ChevronRight, FileText, Maximize2, Star, TriangleAlert, X,
} from "lucide-react";
import {
  findPocketBookChapter, highlightPocketBookText, pocketBookHref,
  type PocketBook, type PocketBookEntry, type PocketBookLink,
} from "./pocket-book-model";
import type { PocketBookFontSize } from "./usePocketBookStudy";
import "./pocket-book-page.css";

type StudyNote = { title: string; body: string; date: string };

type PocketBookPageProps = {
  book: PocketBook;
  page: PocketBookEntry;
  query: string;
  studyReady?: boolean;
  fontSize: PocketBookFontSize;
  onFontSizeChange: (size: PocketBookFontSize) => void;
  isRead: boolean;
  onToggleRead: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isChapterFavorite: boolean;
  onToggleChapterFavorite: () => void;
  note?: StudyNote;
  onSaveNote: (title: string, body: string, confirmed: boolean) => boolean;
  onRemoveNote: () => void;
};

type Block = PocketBookEntry["blocks"][number];
type TextBlock = Exclude<Block, { kind: "table" | "figure" }>;
type TableBlock = Extract<Block, { kind: "table" }>;
type FigureBlock = Extract<Block, { kind: "figure" }>;
type ExternalLink = Extract<PocketBookLink, { kind: "external" }>;

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return text;
  return highlightPocketBookText(text, query).map(({ text: part, match }, index) => (
    match ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>
  ));
}

function ReferenceText({ text, links, query }: { text: string; links: ExternalLink[]; query: string }) {
  const positions = links.map((link) => ({ ...link, start: text.lastIndexOf(link.label) }))
    .sort((first, second) => first.start - second.start);
  let cursor = 0;
  return (
    <>
      {positions.map(({ label, href, start }) => {
        if (start < cursor) return null;
        const preceding = text.slice(cursor, start);
        cursor = start + label.length;
        return (
          <Fragment key={start}>
            <Highlight text={preceding} query={query} />
            <a href={href} target="_blank" rel="noopener noreferrer"><Highlight text={label} query={query} /></a>
          </Fragment>
        );
      })}
      <Highlight text={text.slice(cursor)} query={query} />
    </>
  );
}

function ReadingText({ block, query, references }: { block: TextBlock; query: string; references: ExternalLink[] }) {
  if (references.length) return <ReferenceText text={block.text} links={references} query={query} />;
  if (!block.runs?.length) return <Highlight text={block.text} query={query} />;
  return block.runs.map((line, lineIndex) => {
    // Match the line before splitting highlighted ranges across the source's style runs.
    const text = line.map((run) => run.text).join("");
    let position = 0;
    const ranges = highlightPocketBookText(text, query).map((part) => {
      const start = position;
      position += part.text.length;
      return { start, end: position, match: part.match };
    });
    position = 0;
    return (
      <Fragment key={lineIndex}>
        {lineIndex > 0 && "\n"}
        {line.map((run, runIndex) => {
          const start = position;
          position += run.text.length;
          const Run = run.bold ? "strong" : "span";
          return (
            <Run key={runIndex}>
              {ranges.filter((range) => range.end > start && range.start < position).map((range) => {
                const part = text.slice(Math.max(start, range.start), Math.min(position, range.end));
                return range.match ? <mark key={range.start}>{part}</mark> : <span key={range.start}>{part}</span>;
              })}
            </Run>
          );
        })}
      </Fragment>
    );
  });
}

function ReadingTable({ block, query, label }: { block: TableBlock; query: string; label: string }) {
  const isTemplate = block.role === "template";
  const captionId = useId();
  return (
    <div
      className="pocket-book-page__table-scroll"
      data-template={isTemplate || undefined}
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
    >
      <table>
        <caption id={captionId} className="sr-only">{label}</caption>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => {
                const scope = block.headerRows?.includes(rowIndex) ? "col" : isTemplate && cellIndex === 0 ? "row" : undefined;
                const blankLines = isTemplate && !cell ? block.blankLines?.[rowIndex] : undefined;
                const style = blankLines ? { "--pocket-book-blank-lines": blankLines } as CSSProperties : undefined;
                return scope ? (
                  <th key={cellIndex} scope={scope}><Highlight text={cell} query={query} /></th>
                ) : (
                  <td key={cellIndex} style={style}><Highlight text={cell} query={query} /></td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReadingFigure({ block, query }: { block: FigureBlock; query: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <figure className="pocket-book-page__figure">
      <img src={block.src} alt={block.alt} loading="lazy" />
      <figcaption>
        {block.caption && <p><Highlight text={block.caption} query={query} /></p>}
        <button
          type="button" className="pocket-book-page__action" aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Maximize2 size={16} aria-hidden="true" /> Ampliar ilustração
        </button>
      </figcaption>
      <dialog ref={dialog} aria-labelledby={titleId} className="pocket-book-page__dialog">
        <div className="pocket-book-page__dialog-head">
          <h3 id={titleId}>Ilustração ampliada</h3>
          <button type="button" className="pocket-book-page__action" onClick={() => dialog.current?.close()}>
            <X size={16} aria-hidden="true" /> Fechar
          </button>
        </div>
        <img src={block.src} alt={block.alt} loading="lazy" />
        {block.caption && <p><Highlight text={block.caption} query={query} /></p>}
      </dialog>
    </figure>
  );
}

export function ReadingBlock({ block, query, headingId, tableLabel, references }: {
  block: Block; query: string; headingId: string; tableLabel: string; references: ExternalLink[];
}) {
  if (block.kind === "table") return <ReadingTable block={block} query={query} label={tableLabel} />;
  if (block.kind === "figure") return <ReadingFigure block={block} query={query} />;
  const content = <ReadingText block={block} query={query} references={references} />;
  if (block.kind === "heading") {
    if (block.role === "page-title") return <h2 id={headingId}>{content}</h2>;
    return <h3 id={headingId} tabIndex={-1}>{content}</h3>;
  }
  if (block.kind === "alert") {
    return (
      <aside className="pocket-book-page__alert" aria-label="Alerta do documento">
        <TriangleAlert size={18} aria-hidden="true" />
        <p>{content}</p>
      </aside>
    );
  }
  return <p className="pocket-book-page__text" data-kind={block.kind} data-role={block.role}>{content}</p>;
}

function ReadingNote({ note, onSave, onRemove, studyReady }: {
  note?: StudyNote;
  onSave: PocketBookPageProps["onSaveNote"];
  onRemove: PocketBookPageProps["onRemoveNote"];
  studyReady: boolean;
}) {
  const id = useId();
  const [status, setStatus] = useState("");
  const [confirmRemove, setConfirmRemove] = useState(false);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const saved = onSave(String(values.get("title") ?? ""), String(values.get("body") ?? ""), values.has("confirmed"));
    setConfirmRemove(false);
    setStatus(saved
      ? "Anotação salva."
      : "Não foi possível salvar. Preencha os campos e retire dados identificáveis de pacientes.");
  }
  return (
    <details className="pocket-book-page__panel pocket-book-page__disclosure">
      <summary>Anotação de estudo<ChevronDown size={18} aria-hidden="true" /></summary>
      <p id={`${id}-help`}>Registre apenas conteúdo educacional. Não inclua nomes de pacientes, prontuários ou informações assistenciais identificáveis.</p>
      <form key={note?.date ?? "new"} onSubmit={save} aria-describedby={`${id}-help`}>
        <fieldset disabled={!studyReady}>
          <label>Título da anotação<input name="title" defaultValue={note?.title} maxLength={120} required /></label>
          <label>Anotação<textarea name="body" defaultValue={note?.body} maxLength={6000} rows={4} required /></label>
          <label className="pocket-book-page__check">
            <input type="checkbox" name="confirmed" required />
            Confirmo que a anotação não contém dados identificáveis de pacientes.
          </label>
          <div className="pocket-book-page__actions">
            <button type="submit" className="pocket-book-page__action pocket-book-page__action--primary">Salvar anotação</button>
            {note && !confirmRemove && (
              <button type="button" className="pocket-book-page__action" onClick={() => setConfirmRemove(true)}>Excluir anotação</button>
            )}
            {note && confirmRemove && (
              <>
                <button type="button" className="pocket-book-page__action" onClick={() => {
                  onRemove();
                  setConfirmRemove(false);
                  setStatus("Anotação excluída.");
                }}>Confirmar exclusão</button>
                <button type="button" className="pocket-book-page__action" onClick={() => setConfirmRemove(false)}>Cancelar exclusão</button>
              </>
            )}
          </div>
        </fieldset>
      </form>
      <p role="status">{status}</p>
    </details>
  );
}

export function PocketBookPage({
  book, page, query, studyReady = true, fontSize, onFontSizeChange, isRead, onToggleRead, isBookmarked, onToggleBookmark,
  isChapterFavorite, onToggleChapterFavorite, note, onSaveNote, onRemoveNote,
}: PocketBookPageProps) {
  const id = useId();
  const chapter = findPocketBookChapter(book, page.number);
  const currentChapter = book.chapters.findIndex(({ start }) => start === chapter?.start);
  const previousChapter = currentChapter > 0 ? book.chapters[currentChapter - 1] : undefined;
  const nextChapter = currentChapter < 0 ? undefined : book.chapters[currentChapter + 1];
  const chapterPages = chapter ? book.pages.slice(chapter.start - 1, chapter.end) : [];
  const pageTitleIndex = page.blocks.findIndex((block) => block.kind === "heading" && block.role === "page-title");
  const headingId = (index: number) => `${id}-section-${index}`;
  const headings = page.blocks.flatMap((block, index) => (
    block.kind === "heading" && index !== pageTitleIndex ? [{ index, text: block.text }] : []
  ));
  const references = new Map<number, ExternalLink[]>();
  const otherLinks = page.links.filter((link) => {
    if (link.kind !== "external" || link.block === undefined) return true;
    const block = page.blocks[link.block];
    if (block?.kind !== "reference" || !link.label || !block.text.includes(link.label)) return true;
    references.set(link.block, [...references.get(link.block) ?? [], link]);
    return false;
  });
  let tableNumber = 0;

  return (
    <section className="pocket-book-page" aria-label="Leitura do Caderno de Bolso" data-font-size={fontSize}>
      <div className="pocket-book-page__toolbar">
        <a href={pocketBookHref(undefined, query)} className="pocket-book-page__action">
          <ArrowLeft size={17} aria-hidden="true" /> Índice do caderno
        </a>
        <a className="pocket-book-page__action" href={`${book.source}#page=${page.number}`} target="_blank" rel="noopener noreferrer">
          <FileText size={17} aria-hidden="true" /> Consultar PDF original <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div className="pocket-book-page__toolbar pocket-book-page__toolbar--settings">
        <div className="pocket-book-page__actions" role="group" aria-label="Ferramentas de leitura">
          <button type="button" className="pocket-book-page__action" aria-pressed={isBookmarked} onClick={onToggleBookmark} disabled={!studyReady}>
            <Bookmark size={17} aria-hidden="true" /> {isBookmarked ? "Remover marcador" : "Marcar página"}
          </button>
          {chapter && (
            <button type="button" className="pocket-book-page__action" aria-pressed={isChapterFavorite} onClick={onToggleChapterFavorite} disabled={!studyReady}>
              <Star size={17} aria-hidden="true" /> {isChapterFavorite ? "Remover favorito" : "Favoritar capítulo"}
            </button>
          )}
        </div>
        <label className="pocket-book-page__font-control">
          Tamanho da letra
          <select value={fontSize} onChange={(event) => onFontSizeChange(event.currentTarget.value as PocketBookFontSize)} disabled={!studyReady}>
            <option value="small">Menor</option>
            <option value="normal">Padrão</option>
            <option value="large">Maior</option>
          </select>
        </label>
      </div>

      {(headings.length > 0 || chapterPages.length > 1) && (
        <details className="pocket-book-page__panel pocket-book-page__disclosure">
          <summary>Neste capítulo<ChevronDown size={18} aria-hidden="true" /></summary>
          <ul className="pocket-book-page__links">
            {headings.map(({ index, text }) => (
              <li key={index}>
                <button type="button" className="pocket-book-page__action" onClick={() => {
                  const heading = document.getElementById(headingId(index));
                  heading?.focus();
                }}>
                  <ArrowDown size={16} aria-hidden="true" /> <Highlight text={text} query={query} />
                </button>
              </li>
            ))}
            {chapterPages.length > 1 && chapterPages.map((entry) => (
              <li key={entry.number}>
                <a className="pocket-book-page__action" href={pocketBookHref(entry.number, query)} aria-current={entry.number === page.number ? "page" : undefined}>
                  Página {entry.number} · {entry.title}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}

      <article className="pocket-book-page__article pocket-book-page__panel" aria-labelledby={headingId(pageTitleIndex)}>
        <p className="pocket-book-page__provenance">Página {page.number} de {book.pageCount}</p>
        {pageTitleIndex === -1 && <h2 id={headingId(-1)}><Highlight text={page.title} query={query} /></h2>}
        {page.isTemplate && <p className="pocket-book-page__template-note">Modelo do caderno para consulta.</p>}
        {page.blocks.map((block, index) => {
          if (block.kind === "table") tableNumber += 1;
          return (
            <ReadingBlock
              key={index} block={block} query={query} headingId={headingId(index)}
              tableLabel={`${page.isTemplate ? "Modelo" : "Tabela"} ${tableNumber} da página ${page.number}`}
              references={references.get(index) ?? []}
            />
          );
        })}
      </article>

      {otherLinks.length > 0 && (
        <nav className="pocket-book-page__panel" aria-label="Links do documento">
          <h3>Links do documento</h3>
          <ul className="pocket-book-page__links">
            {otherLinks.map((link, index) => (
              <li key={index}>
                {link.kind === "page" ? (
                  <a className="pocket-book-page__action" href={pocketBookHref(link.page, query)}>
                    <BookOpen size={16} aria-hidden="true" /> <Highlight text={link.label} query={query} />
                  </a>
                ) : (
                  <a className="pocket-book-page__action" href={link.href} target="_blank" rel="noopener noreferrer">
                    <Highlight text={link.label} query={query} /> <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      <ReadingNote key={page.number} note={note} onSave={onSaveNote} onRemove={onRemoveNote} studyReady={studyReady} />

      <div className="pocket-book-page__actions">
        <button
          type="button" className="pocket-book-page__action pocket-book-page__action--primary"
          aria-pressed={isRead} onClick={onToggleRead} disabled={!studyReady}
        >
          <Check size={17} aria-hidden="true" /> {isRead ? "Desmarcar leitura" : "Marcar como lida"}
        </button>
      </div>

      <nav className="pocket-book-page__navigation" aria-label="Navegação entre páginas e capítulos">
        <div className="pocket-book-page__jump">
          {page.number > 1 && (
            <a className="pocket-book-page__action" href={pocketBookHref(page.number - 1)}>
              <ChevronLeft size={19} aria-hidden="true" /> Página anterior
            </a>
          )}
          {page.number < book.pageCount && (
            <a className="pocket-book-page__action" href={pocketBookHref(page.number + 1)} data-next>
              Próxima página <ChevronRight size={19} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="pocket-book-page__jump">
          {previousChapter && (
            <a className="pocket-book-page__action" href={pocketBookHref(previousChapter.start)}>
              <ArrowLeft size={17} aria-hidden="true" /> <span>Capítulo anterior<small>{previousChapter.title}</small></span>
            </a>
          )}
          {nextChapter && (
            <a className="pocket-book-page__action" href={pocketBookHref(nextChapter.start)} data-next>
              <span>Próximo capítulo<small>{nextChapter.title}</small></span> <ArrowRight size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </nav>
    </section>
  );
}
