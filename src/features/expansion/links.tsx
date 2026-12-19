import { ArrowUpRight } from "lucide-react";
import "./expansion.css";

export type ExpansionLink = { title: string; href: string; detail?: string };

export function ExpansionLinks({ items }: { items: readonly ExpansionLink[] }) {
  return <div className="expansion-grid">{items.map(({ title, href, detail }) => (
    <a key={href} className="expansion-card expansion-link" href={href}>
      <strong>{title}</strong><ArrowUpRight size={17} aria-hidden="true" />
      {detail && <span>{detail}</span>}
    </a>
  ))}</div>;
}
