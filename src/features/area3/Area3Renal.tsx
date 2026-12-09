import { SpecialtyMarkdown } from "../specialties/SpecialtyMarkdown";
import { area3RenalTopics } from "./area3-renal-content";
import "./area3-renal.css";

const renalRoute = "#area-3/nefrologia";

const nephronParts = [
  [
    "Glomérulo e cápsula de Bowman",
    "O filtrado passa do sangue para a cápsula.",
  ],
  [
    "Túbulo proximal",
    "Reabsorve grande parte da água e dos solutos filtrados.",
  ],
  ["Alça de Henle", "Contribui para o gradiente de concentração na medula."],
  ["Túbulo distal", "Realiza ajustes na composição do filtrado."],
  [
    "Ducto coletor",
    "Ajusta a excreção final de água e solutos e conduz a urina.",
  ],
] as const;

function NephronDiagram() {
  return (
    <figure className="area3-nephron">
      <figcaption>
        <strong>Trajeto do filtrado no néfron</strong>
        <span>Esquema simplificado</span>
      </figcaption>
      <svg
        viewBox="0 0 300 206"
        role="img"
        aria-label="Trajeto do filtrado, da cápsula de Bowman ao ducto coletor, com cinco estruturas na ordem da legenda"
      >
        <path
          d="M12 98H288"
          fill="none"
          stroke="var(--neuro-border)"
          strokeDasharray="4 4"
          strokeWidth="2"
        />
        <g fontSize="11" fontWeight="600" fill="var(--neuro-muted)">
          <text x="16" y="91">
            Córtex
          </text>
          <text x="16" y="113">
            Medula
          </text>
        </g>
        <g
          fill="none"
          stroke="var(--neuro-accent)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M74 55H80C85 55 82 43 91 43S101 65 110 65 115 47 124 47C131 47 131 58 131 68V147Q131 168 152 168Q173 168 173 147V65Q173 47 185 47C196 47 187 69 199 69C211 69 205 48 218 48S224 75 239 75H264" />
          <path d="M264 38V177m-6-7 6 7 6-7" />
          <circle cx="56" cy="55" r="18" />
        </g>
        <path
          d="M32 45H44C47 45 47 66 54 66S49 44 60 45 56 65 66 65L68 58"
          fill="none"
          stroke="var(--neuro-muted)"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
        {[
          [56, 22],
          [110, 22],
          [152, 190],
          [216, 22],
          [264, 22],
        ].map(([x, y], index) => (
          <g key={index} transform={`translate(${x}, ${y})`}>
            <circle r="11" fill="var(--neuro-accent)" />
            <text
              y="4"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="var(--neuro-tint)"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
      <ol>
        {nephronParts.map(([title, description]) => (
          <li key={title}>
            <strong>{title}.</strong> {description}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function Area3Renal({ item }: { item?: string }) {
  const topic = area3RenalTopics.find(({ id }) => id === item);

  if (topic) {
    return (
      <section className="neuro-section" aria-labelledby="area3-renal-title">
        <h2 id="area3-renal-title">Nefrologia intensiva</h2>
        <div className="neuro-inline-links">
          <a href={renalRoute}>Todos os temas de nefrologia</a>
        </div>
        <article aria-labelledby="area3-renal-topic">
          <h3 id="area3-renal-topic">{topic.title}</h3>
          {topic.id === "anatomia" && <NephronDiagram />}
          <SpecialtyMarkdown specialty={topic.title}>
            {topic.text}
          </SpecialtyMarkdown>
        </article>
      </section>
    );
  }

  return (
    <section className="neuro-section" aria-labelledby="area3-renal-title">
      <h2 id="area3-renal-title">Nefrologia intensiva</h2>
      <p className="neuro-content">
        Estude como o rim regula o meio interno, reconheça alterações na UTI e
        saiba quais achados comunicar à equipe.
      </p>
      <nav className="neuro-index" aria-label="Temas de nefrologia intensiva">
        <ul>
          {area3RenalTopics.map(({ id, title }) => (
            <li key={id}>
              <a href={`${renalRoute}/${id}`}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
