import { apostilas } from "../../apostilas";
import { readPocketBook, searchPocketBook, type PocketBook } from "../pocket-book/pocket-book-model";

export type Apostila = (typeof apostilas)[number];
export const apostilaPath = (id?: string, page?: number, query = "") =>
  `#apostilas${id ? "/" + id : ""}${id && page ? "/" + page : ""}${query.trim() ? "?q=" + encodeURIComponent(query.trim()) : ""}`;

const requests = new Map<string, Promise<PocketBook>>();
export function loadApostila(material: Apostila): Promise<PocketBook> {
  const previous = requests.get(material.id);
  if (previous) return previous;
  const resource = `/apostilas/nativo/${material.id}.json`;
  const request = fetch(resource).then(async (response) => {
    if (!response.ok) throw new Error("A apostila ainda não está disponível neste dispositivo.");
    const book = readPocketBook(await response.json(), material);
    for (const page of book.pages) {
      for (const block of page.blocks) {
        if (block.kind === "figure" && !/^\/apostilas\/nativo\/imagens\/[a-z0-9-]+\.webp$/.test(block.src)) {
          throw new Error("Ilustração fora do acervo.");
        }
      }
    }
    return book;
  }).catch((error: unknown) => {
    requests.delete(material.id);
    throw error;
  });
  requests.set(material.id, request);
  return request;
}

export async function findApostilaPages(query: string, materials: readonly Apostila[] = apostilas) {
  const evaluations = await Promise.allSettled(materials.map(async (material) => ({
    material, book: await loadApostila(material),
  })));
  return {
    missing: evaluations.filter((result) => result.status === "rejected").length,
    pages: evaluations.flatMap((result) => result.status === "fulfilled"
      ? searchPocketBook(result.value.book, query).map((page) => ({ ...page, material: result.value.material }))
      : []),
  };
}
