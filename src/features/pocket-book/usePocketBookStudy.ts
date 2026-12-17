import { useCallback } from "react";
import { readLastPage, saveLastPage } from "../../learning-storage";
import { pocketBookRecordPrefix, useV2Study } from "../v2/study";
import { numberOf, textOf } from "../v2/study-records";

export type PocketBookFontSize = "small" | "normal" | "large";

function validPage(page: number, pageCount: number) {
  return Number.isSafeInteger(page) && page >= 1 && page <= pageCount;
}

function pageFromKey(key: string, pageCount: number) {
  if (!/^[1-9]\d*$/.test(key)) return null;
  const page = Number(key);
  return validPage(page, pageCount) ? page : null;
}

export function hasPocketBookNoteIdentifier(value: string) {
  const text = value.normalize("NFKC");
  return /[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)
    || /\b(?:\d{3}\.\d{3}\.\d{3}-\d{2}|\d{11}|\d{15})\b/u.test(text)
    || /(?:\+55\s*)?\(\d{2}\)\s*\d{4,5}[- ]?\d{4}\b/u.test(text)
    || /\b(?:prontu[aá]rio|registro hospitalar|CPF|CNS|cart[aã]o SUS|telefone|celular|whatsapp)\s*(?:n[ºo°.]*\s*)?[:#-]?\s*(?:\+|\()?\d/iu.test(text)
    || /\b(?:nome(?:\s+(?:do|da) paciente)?|iniciais(?:\s+(?:do|da) paciente)?|paciente)\s*[:=]\s*\p{L}/iu.test(text);
}

export function usePocketBookStudy(pageCount: number) {
  const {
    ready, signedIn, durable, syncStatus, pocketBookScope, pocketBookRecords,
    writePocketBookRecord,
  } = useV2Study();
  const readPages = new Set<number>();
  const bookmarks = new Set<number>();
  const favoriteChapters = new Set<string>();
  const seen: { page: number; at: number }[] = [];
  const notes = new Map<number, { title: string; body: string; date: string }>();
  let fontSize: PocketBookFontSize = "normal";

  for (const { kind, key, data, updated_at } of pocketBookRecords) {
    const [group, value = "", extra] = key.slice(pocketBookRecordPrefix.length).split("/");
    if (extra !== undefined) continue;
    if (kind === "settings" && group === "font-size") {
      const size = data?.value;
      if (size === "small" || size === "large") fontSize = size;
    }
    const page = pageFromKey(value, pageCount);
    if (page === null) continue;
    if (kind === "completion" && group === "page") readPages.add(page);
    if (kind === "visit" && group === "page") seen.push({ page, at: numberOf(data?.at) });
    if (kind === "favorite" && group === "bookmark") bookmarks.add(page);
    if (kind === "favorite" && group === "chapter") favoriteChapters.add(value);
    if (kind === "note" && group === "note") {
      const title = textOf(data?.title);
      const body = textOf(data?.body);
      if (title && body) notes.set(page, { title, body, date: updated_at });
    }
  }

  const recentPages = seen.sort((a, b) => b.at - a.at).map(({ page }) => page);
  // The old reader stored one unscoped page. Only guests may recover it.
  const legacyPage = ready && !signedIn && !recentPages.length ? readLastPage(pageCount) : 1;

  const recordVisit = useCallback((page: number) => {
    if (!ready || !validPage(page, pageCount)) return;
    if (writePocketBookRecord("visit", `page/${page}`, { at: Date.now() }) && !signedIn) saveLastPage(page);
  }, [ready, pageCount, signedIn, writePocketBookRecord]);

  return {
    ready,
    durable,
    syncStatus,
    scope: pocketBookScope,
    lastPage: recentPages[0] ?? (legacyPage > 1 ? legacyPage : null),
    recentPages,
    readPages,
    bookmarks,
    favoriteChapters,
    notes,
    fontSize,
    recordVisit,
    toggleRead(page: number) {
      if (validPage(page, pageCount)) {
        writePocketBookRecord("completion", `page/${page}`, { at: Date.now() }, true);
      }
    },
    toggleBookmark(page: number) {
      if (validPage(page, pageCount)) {
        writePocketBookRecord("favorite", `bookmark/${page}`, { selected: true }, true);
      }
    },
    toggleFavorite(chapterId: string) {
      if (pageFromKey(chapterId, pageCount) !== null) {
        writePocketBookRecord("favorite", `chapter/${chapterId}`, { selected: true }, true);
      }
    },
    setFontSize(size: PocketBookFontSize) {
      writePocketBookRecord("settings", "font-size", { value: size });
    },
    saveNote(page: number, title: string, body: string, confirmed: boolean) {
      const safeTitle = title.trim();
      const safeBody = body.trim();
      if (!ready || !confirmed || !validPage(page, pageCount) || !safeTitle || !safeBody
        || safeTitle.length > 120 || safeBody.length > 6000
        || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(`${safeTitle}\n${safeBody}`)
        || hasPocketBookNoteIdentifier(`${safeTitle}\n${safeBody}`)) return false;
      return writePocketBookRecord("note", `note/${page}`, { title: safeTitle, body: safeBody });
    },
    deleteNote(page: number) {
      if (validPage(page, pageCount) && notes.has(page)) writePocketBookRecord("note", `note/${page}`, null);
    },
  };
}
