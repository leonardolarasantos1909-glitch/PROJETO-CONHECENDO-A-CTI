import { useEffect, useState } from "react";
import HomeSearch from "../../HomeSearch";
import { normalizeSearch, type SearchResult } from "../../search";
import { loadPocketBook, pocketBookHref, searchPocketBook } from "../pocket-book/pocket-book-model";
import { apostilaPath, findApostilaPages } from "../apostilas/native-apostilas";
import { useV2Account } from "./account";

export default function V2Search({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const { client, user } = useV2Account();
  const normalized = normalizeSearch(query);
  const owner = user?.id;
  const [medicines, setMedicines] = useState<{
    query: string;
    results: SearchResult[];
  }>();
  const [pocketBook, setPocketBook] = useState<{ query: string; results: SearchResult[] }>();
  const [apostilaPages, setApostilaPages] = useState<{ query: string; results: SearchResult[] }>();
  const [personal, setPersonal] = useState<{
    owner: string;
    query: string;
    results: SearchResult[];
    error?: boolean;
  }>();

  useEffect(() => {
    if (normalized.length < 2) return;
    let active = true;
    void import("../knowledge/diluicoes.json")
      .then(({ default: catalog }) => {
        if (!active) return;
        const words = normalized.split(" ");
        const results: SearchResult[] = catalog.records
          .filter(({ name, route }) => {
            const text = normalizeSearch(`${name} ${route}`);
            return words.every((word) => text.includes(word));
          })
          .map(({ name, column, route }) => ({
            id: `medicine.${column}`,
            title: name,
            description:
              route || "Apresentação cadastrada na tabela de Diluição.",
            kind: "Medicamento",
            href: `#diluicao?q=${encodeURIComponent(name)}`,
          }));
        setMedicines({ query: normalized, results });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [normalized]);

  useEffect(() => {
    if (normalized.length < 2) return;
    let active = true;
    void loadPocketBook()
      .then((book) => {
        if (!active) return;
        const results: SearchResult[] = searchPocketBook(book, normalized).slice(0, 8)
          .map(({ page, title, snippet }) => ({
            id: `pocket-book.page.${page}`,
            title,
            description: `Caderno de Bolso · Página ${page}${snippet ? ` · ${snippet}` : ""}`,
            kind: "Assunto",
            href: pocketBookHref(page, normalized),
          }));
        setPocketBook({ query: normalized, results });
      })
      .catch(() => {});
    return () => { active = false; };
  }, [normalized]);

  useEffect(() => {
    if (normalized.length < 3) return;
    let active = true;
    const timer = window.setTimeout(() => {
      void findApostilaPages(normalized).then(({ pages }) => {
        if (!active) return;
        setApostilaPages({ query: normalized, results: pages.slice(0, 8).map(({ material, page, title, snippet }) => ({
          id: `apostila.page.${material.id}.${page}`,
          title,
          description: `${material.title} · Página ${page}${snippet ? ` · ${snippet}` : ""}`,
          kind: "Assunto",
          href: apostilaPath(material.id, page, normalized),
        })) });
      });
    }, 200);
    return () => { active = false; window.clearTimeout(timer); };
  }, [normalized]);

  useEffect(() => {
    if (!client || !owner || normalized.length < 2) return;
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void import("./private-library")
        .then(({ searchMyFiles }) =>
          searchMyFiles(client, owner, normalized, controller.signal),
        )
        .then((items) => {
          if (!active) return;
          setPersonal({
            owner,
            query: normalized,
            results: items.map(({ id, name, category }) => ({
              id: `file.${id}`,
              title: name,
              description: category || "Biblioteca pessoal",
              kind: "Arquivo pessoal",
              href: `#arquivos?item=${encodeURIComponent(id)}`,
            })),
          });
        })
        .catch(() => {
          if (active)
            setPersonal({ owner, query: normalized, results: [], error: true });
        });
    }, 250);
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [client, owner, normalized]);

  const ownResults =
    owner && personal?.owner === owner && personal.query === normalized
      ? personal
      : undefined;
  const extras = [
    ...(medicines?.query === normalized ? medicines.results : []),
    ...(ownResults?.results ?? []),
    ...(pocketBook?.query === normalized ? pocketBook.results : []),
    ...(apostilaPages?.query === normalized ? apostilaPages.results : []),
  ];
  return (
    <>
      <HomeSearch
        query={query}
        onQueryChange={onQueryChange}
        supplementalResults={extras}
        filterByType
      />
      {ownResults?.error && (
        <p role="status">
          A conexão com a biblioteca pessoal falhou. A busca educacional
          continua disponível.
        </p>
      )}
    </>
  );
}
