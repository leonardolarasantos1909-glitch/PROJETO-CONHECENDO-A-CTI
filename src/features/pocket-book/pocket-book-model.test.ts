import data from "../../../public/caderno/nativo/conteudo.json";
import { describe, expect, it } from "vitest";
import {
  findPocketBookChapter,
  highlightPocketBookText,
  pocketBookHref,
  readPocketBook,
  searchPocketBook,
} from "./pocket-book-model";

const book = readPocketBook(data);

describe("conteúdo nativo do Caderno de Bolso", () => {
  it("mantém a correspondência entre as 96 páginas e os destinos do PDF", () => {
    expect(book.pages.map(({ number }) => number)).toEqual(
      Array.from({ length: 96 }, (_, index) => index + 1),
    );
    expect(book.chapters).toHaveLength(47);
    expect(findPocketBookChapter(book, 96)).toMatchObject({ start: 47, end: 96 });
    expect(book.pages[3].links).toEqual(expect.arrayContaining([
      expect.objectContaining({ kind: "page", page: 6 }),
    ]));
    expect(book.pages.slice(46).every((page) => page.isTemplate)).toBe(true);
  });

  it("rejeita um caderno incompleto ou associado a outro PDF", () => {
    expect(() => readPocketBook({ ...book, pages: book.pages.slice(1) })).toThrow();
    expect(() => readPocketBook({ ...book, sourceSha256: "outro" })).toThrow();
  });

  it("pesquisa texto e tabelas sem acentos e preserva o texto original nos destaques", () => {
    expect(searchPocketBook(book, "PERFUSAO")[0]).toMatchObject({ page: 5, title: "Perfusão e pressão" });
    expect(searchPocketBook(book, "7,35 a 7,45").some(({ page }) => page === 6)).toBe(true);
    expect(highlightPocketBookText("Perfusão e SpO₂.", "PERFUSAO spo2"))
      .toEqual([
        { text: "Perfusão", match: true },
        { text: " ", match: false },
        { text: "e", match: false },
        { text: " ", match: false },
        { text: "SpO₂", match: true },
        { text: ".", match: false },
      ]);
    expect(pocketBookHref(5, "pressão e perfusão")).toBe("#caderno/5?q=press%C3%A3o%20e%20perfus%C3%A3o");
  });
});
