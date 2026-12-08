import { useId, useMemo, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { normalizeSearch } from "../../search";
import "./specialty-dashboard.css";

export type SpecialtyCategory = {
  id: string;
  title: string;
  summary: string;
  href: string;
  icon: LucideIcon;
  searchText?: string;
};

type Props = {
  specialty: string;
  overview: ReactNode;
  categories: readonly SpecialtyCategory[];
  query: string;
  category: string;
  onQuery: (value: string) => void;
  onCategory: (value: string) => void;
  className?: string;
};

export function SpecialtyDashboard({
  specialty,
  overview,
  categories,
  query,
  category,
  onQuery,
  onCategory,
  className,
}: Props) {
  const categoryLabelId = useId();
  const searchableCategories = useMemo(
    () =>
      categories.map((entry) => ({
        entry,
        text: normalizeSearch(
          [entry.title, entry.summary, entry.searchText].join(" "),
        ),
      })),
    [categories],
  );
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = searchableCategories.filter(
    ({ entry, text }) =>
      (!category || entry.id === category) &&
      terms.every((term) => text.includes(term)),
  );

  return (
    <div
      className={className ? `specialty-dashboard ${className}` : "specialty-dashboard"}
    >
      <div className="specialty-dashboard-overview">{overview}</div>
      <div className="specialty-dashboard-filters">
        <label>
          Buscar no {specialty}
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
          />
        </label>
        <label>
          <span id={categoryLabelId}>Categoria</span>
          <select
            aria-labelledby={categoryLabelId}
            value={category}
            onChange={(event) => onCategory(event.target.value)}
          >
            <option value="">Todas as categorias</option>
            {categories.map(({ id, title }) => (
              <option value={id} key={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {visible.length}{" "}
        {visible.length === 1 ? "categoria encontrada" : "categorias encontradas"}
      </p>
      {visible.length > 0 ? (
        <nav
          className="specialty-dashboard-categories"
          aria-label={`Categorias do ${specialty}`}
        >
          {visible.map(({ entry: { id, title, summary, href, icon: Icon } }) => (
            <a className="specialty-dashboard-card" href={href} key={id}>
              <Icon size={24} aria-hidden="true" />
              <strong>{title}</strong>
              <span>{summary}</span>
            </a>
          ))}
        </nav>
      ) : (
        <p>Nenhuma categoria corresponde aos filtros.</p>
      )}
    </div>
  );
}
