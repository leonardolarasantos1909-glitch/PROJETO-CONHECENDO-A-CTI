import { learningMaterials } from "../../materials";
import { normalizeSearch } from "../../search";

const sourceMaterial = learningMaterials.find(({ id }) => id === "caderno-digital")!;
export const pocketBookSource = sourceMaterial.href;
export const pocketBookPageCount = sourceMaterial.pages;

export type PocketBookLink =
  | { kind: "page"; page: number; label: string; block?: number }
  | { kind: "external"; href: string; label: string; block?: number };

export type PocketBookBlock =
  | {
      kind: "heading" | "text" | "procedure" | "care" | "alert" | "reference" | "values";
      text: string;
      lines?: string[];
      runs?: { text: string; bold?: boolean }[][];
      level?: number;
      role?: "page-title" | "category" | "footer" | "sources" | "note";
    }
  | { kind: "table"; rows: string[][]; headerRows?: number[]; role?: "template"; blankLines?: number[] }
  | { kind: "figure"; src: string; alt: string; caption?: string };

export type PocketBookEntry = {
  number: number;
  title: string;
  category: string;
  blocks: PocketBookBlock[];
  links: PocketBookLink[];
  isTemplate?: boolean;
};

export type PocketBookChapter = { title: string; start: number; end: number };
export type PocketBook = {
  version: 1;
  source: string;
  sourceSha256: string;
  pageCount: number;
  pages: PocketBookEntry[];
  chapters: PocketBookChapter[];
};

export type PocketBookSearchResult = { page: number; title: string; snippet: string };

export function pocketBookHref(page?: number, query = "") {
  const term = query.trim();
  return `#caderno${page ? `/${page}` : ""}${term ? `?q=${encodeURIComponent(term)}` : ""}`;
}

export function readPocketBook(value: unknown, material: { href: string; sha256: string; pages: number } = sourceMaterial): PocketBook {
  const book = value as Partial<PocketBook> | null;
  if (
    book?.version !== 1 || book.source !== material.href ||
    book.sourceSha256 !== material.sha256 || book.pageCount !== material.pages ||
    !Array.isArray(book.pages) || book.pages.length !== book.pageCount ||
    !book.pages.every((page, index) => page?.number === index + 1 &&
      typeof page.title === "string" && typeof page.category === "string" &&
      Array.isArray(page.blocks) && page.blocks.length > 0 &&
      Array.isArray(page.links) && page.links.every((link: PocketBookLink) =>
        typeof link?.label === "string" && (link.kind === "page"
          ? Number.isInteger(link.page) && link.page >= 1 && link.page <= material.pages
          : link.kind === "external" && typeof link.href === "string" && /^https?:\/\//i.test(link.href)))) ||
    !Array.isArray(book.chapters) || book.chapters.length === 0 ||
    book.chapters.at(-1)?.end !== book.pageCount ||
    !book.chapters.every((chapter, index, chapters) =>
      chapter?.start === (index ? chapters[index - 1].end + 1 : 1) &&
      Number.isInteger(chapter.end) && chapter.end >= chapter.start && typeof chapter.title === "string")
  ) {
    throw new Error("O conteúdo nativo do Caderno de Bolso está incompleto.");
  }
  return book as PocketBook;
}

let bookRequest: Promise<PocketBook> | undefined;

export function loadPocketBook(): Promise<PocketBook> {
  bookRequest ??= fetch("/caderno/nativo/conteudo.json")
    .then(async (response) => {
      if (!response.ok) throw new Error("O Caderno de Bolso está indisponível.");
      return readPocketBook(await response.json());
    })
    .catch((error: unknown) => {
      bookRequest = undefined;
      throw error;
    });
  return bookRequest;
}

export function findPocketBookChapter(book: PocketBook, page: number) {
  return book.chapters.find(({ start, end }) => page >= start && page <= end);
}

function termsOf(query: string) {
  return normalizeSearch(query).split(" ").filter(Boolean);
}

function textOf(block: PocketBookBlock): string[] {
  if (block.kind === "table") return block.rows.map((row) => row.join(" · "));
  if (block.kind === "figure") return [block.alt, block.caption ?? ""];
  return [block.text];
}

const searchIndexes = new WeakMap<PocketBook, {
  page: PocketBookEntry;
  title: string;
  text: string;
  parts: { text: string; normalized: string }[];
}[]>();

function indexOf(book: PocketBook) {
  const existing = searchIndexes.get(book);
  if (existing) return existing;
  const index = book.pages.map((page) => {
    const parts = page.blocks.flatMap(textOf).map((text) => ({
      text: text.replace(/\s+/g, " ").trim(),
      normalized: normalizeSearch(text),
    }));
    const title = normalizeSearch(page.title);
    const text = [title, normalizeSearch(page.category), ...parts.map(({ normalized }) => normalized)].join(" ");
    return { page, title, text, parts };
  });
  searchIndexes.set(book, index);
  return index;
}

function excerpt(text: string, query: string) {
  const limit = 175;
  if (text.length <= limit) return text;
  const chunks = highlightPocketBookText(text, query);
  let position = 0;
  for (const chunk of chunks) {
    if (chunk.match) break;
    position += chunk.text.length;
  }
  const start = Math.max(0, Math.min(position - 45, text.length - limit));
  const end = start + limit;
  return `${start ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

export function searchPocketBook(book: PocketBook, query: string): PocketBookSearchResult[] {
  const terms = termsOf(query);
  if (!terms.length) return [];
  return indexOf(book)
    .filter(({ text }) => terms.every((term) => text.includes(term)))
    .map(({ page, title, parts }) => {
      const best = parts.find(({ normalized }) => terms.every((term) => normalized.includes(term)))
        ?? parts.find(({ normalized }) => terms.some((term) => normalized.includes(term)));
      return {
        page: page.number,
        title: page.title,
        snippet: best ? excerpt(best.text, query) : "",
        score: terms.filter((term) => title.includes(term)).length,
      };
    })
    .sort((a, b) => b.score - a.score || a.page - b.page)
    .map(({ page, title, snippet }) => ({ page, title, snippet }));
}

export function highlightPocketBookText(text: string, query: string) {
  const terms = termsOf(query);
  if (!terms.length) return [{ text, match: false }];
  return text.split(/([\p{L}\p{N}\p{M}]+)/u).filter(Boolean).map((part) => {
    const word = normalizeSearch(part);
    return { text: part, match: terms.some((term) => word.includes(term)) };
  });
}
