import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { vascularReferenceHref, vascularReferences } from "./vascular-references";

const categories = [...new Set(vascularReferences.map(({ category }) => category))];

export function VascularReferences({ reference }: { reference?: string | null }) {
  const active = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reference) active.current?.focus();
  }, [reference]);

  return (
    <section className="vascular-references" aria-labelledby="vascular-references-title">
      <header>
        <h2 id="vascular-references-title">Referências e segurança</h2>
        <p>Revisão editorial em 12 de dezembro de 2026.</p>
        <p>
          Consulte a versão vigente das diretrizes, a instrução de uso da
          apresentação instalada e o protocolo institucional antes de aplicar
          o conteúdo na assistência.
        </p>
      </header>
      {categories.map((category) => (
        <section key={category} className="vascular-reference-group">
          <h3>{category}</h3>
          {vascularReferences.filter((entry) => entry.category === category).map(({ id, title, links, description }) => {
            const selected = reference === id;
            return (
              <article key={id} id={`vascular-reference-${id}`} className="vascular-reference-card" data-selected={selected} tabIndex={selected ? -1 : undefined} ref={selected ? active : null}>
                <h4><a href={vascularReferenceHref(id)}>{title}</a></h4>
                <p>{description}</p>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>
      ))}
    </section>
  );
}
