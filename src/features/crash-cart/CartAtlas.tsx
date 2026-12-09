import { useId, useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { normalizeSearch } from "../../search";
import { CartMaterialArt } from "./CartMaterialArt";
import {
  applicability,
  cartItems,
  cartQuantityUnit,
  cartRoute,
  cartUnitNotes,
  cartUnits,
  compartments,
  type CartItem,
} from "./cart-data";
import { cartMaterialProfile } from "./cart-materials";

const atlasRoute = `${cartRoute}/atlas`;
const itemIndex = cartItems.map((item) => ({
  item,
  terms: normalizeSearch(`${item.item} ${item.codigo}`),
}));

function atlasHref(compartment?: string) {
  return compartment
    ? `${atlasRoute}?compartimento=${encodeURIComponent(compartment)}`
    : atlasRoute;
}

function Applicability({ item }: { item: CartItem }) {
  const unitLabel = useId();
  const [unit, setUnit] = useState("");
  const [number, setNumber] = useState("");
  const note = item.nota_especifica && cartUnitNotes[item.nota_especifica];
  const status = applicability(item, unit, number);
  const labels = {
    applies: "Aplicável conforme a nota da planilha",
    "not-applicable": "Não previsto para esta unidade ou carrinho",
    verify: "Aplicabilidade a confirmar",
  };

  return (
    <section
      className="cart-atlas-applicability"
      aria-label="Aplicabilidade por unidade"
    >
      <h3>Aplicabilidade por unidade</h3>
      {note ? (
        <>
          <p>{note}</p>
          <div className="cart-atlas-fields">
            <label>
              <span id={unitLabel}>Unidade para consulta</span>
              <select
                aria-labelledby={unitLabel}
                value={unit}
                onChange={(event) => setUnit(event.target.value)}
              >
                <option value="">Selecione a unidade</option>
                {cartUnits.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            {unit === "bl16" && item.id === "gaveta-3-09" && (
              <label>
                Número do carrinho
                <input
                  inputMode="numeric"
                  value={number}
                  onChange={(event) => setNumber(event.target.value)}
                />
              </label>
            )}
          </div>
          <p className="cart-atlas-badge" role="status">
            {labels[status]}
          </p>
          {status === "verify" && (
            <p>
              Confira o número do carrinho e a correspondência entre as unidades
              do documento e as áreas atuais com a instituição.
            </p>
          )}
        </>
      ) : (
        <p>
          A linha do inventário não traz restrição específica por unidade.
          Confirme a padronização vigente.
        </p>
      )}
    </section>
  );
}

function MaterialDetail({
  item,
  compartment,
}: {
  item: CartItem;
  compartment?: string;
}) {
  const profile = cartMaterialProfile(item);

  return (
    <section
      className="crash-cart-panel cart-atlas-detail"
      aria-labelledby="cart-item-title"
    >
      <a href={atlasHref(compartment)} className="crash-cart-back">
        <ArrowLeft size={16} aria-hidden="true" /> Voltar ao atlas
      </a>
      <h2 id="cart-item-title">{item.item}</h2>
      <div className="cart-atlas-summary">
        <figure className="cart-atlas-figure">
          <CartMaterialArt item={item} />
          {profile.artwork && (
            <figcaption>Ilustração esquemática do material</figcaption>
          )}
        </figure>
        <dl className="cart-atlas-facts">
          <div>
            <dt>Código institucional</dt>
            <dd>{item.codigo}</dd>
          </div>
          <div>
            <dt>Quantidade padronizada</dt>
            <dd>{item.quantidade_padrao}</dd>
          </div>
          <div>
            <dt>Unidade de medida</dt>
            <dd>{cartQuantityUnit(item)}</dd>
          </div>
          <div>
            <dt>Localização no carrinho</dt>
            <dd>{item.compartmentName}</dd>
          </div>
        </dl>
      </div>
      <section>
        <h3>Finalidade</h3>
        <p>{profile.purpose}</p>
      </section>
      <section>
        <h3>Conservação e cuidados de enfermagem</h3>
        <p>{profile.care}</p>
      </section>
      <section>
        <h3>Observações</h3>
        {profile.note && <p>{profile.note}</p>}
        {item.campos_marcados_com_hash && (
          <p>
            Os campos de conferência, divergência e reposição desta linha estão
            marcados com # na planilha.
          </p>
        )}
        {!profile.note && !item.campos_marcados_com_hash && (
          <p>Sem observação adicional registrada.</p>
        )}
      </section>
      <Applicability item={item} />
      <div className="cart-atlas-links">
        <a
          className="crash-cart-inline"
          href={`#pdf/planilha-carro-de-parada-adulto?page=${item.pagina_fonte}`}
        >
          <FileText size={17} aria-hidden="true" /> Página {item.pagina_fonte}{" "}
          da planilha original
        </a>
        <a
          className="crash-cart-inline"
          href={`${cartRoute}?compartimento=${item.compartmentId}`}
        >
          <ArrowDownRight size={17} aria-hidden="true" /> Ver compartimento no
          carrinho
        </a>
      </div>
    </section>
  );
}

function Inventory({
  compartment,
  unknownItem,
}: {
  compartment?: string;
  unknownItem: boolean;
}) {
  const compartmentLabel = useId();
  const [query, setQuery] = useState("");
  const [area, setArea] = useState(
    compartments.find(({ id }) => id === compartment)?.id ?? "",
  );
  const search = normalizeSearch(query);
  const tokens = search ? search.split(" ") : [];
  const filtered = itemIndex.filter(
    ({ item, terms }) =>
      (!area || area === item.compartmentId) &&
      (query.trim() === "#"
        ? item.codigo === "#"
        : tokens.every((token) => terms.includes(token))),
  );

  return (
    <section
      className="crash-cart-panel cart-atlas"
      aria-labelledby="cart-atlas-title"
    >
      <h2 id="cart-atlas-title">Atlas e inventário</h2>
      {unknownItem && (
        <p>Ficha indisponível. Busque outro material no inventário.</p>
      )}
      <div className="cart-atlas-fields">
        <label>
          Buscar por nome ou código
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <span id={compartmentLabel}>Compartimento</span>
          <select
            aria-labelledby={compartmentLabel}
            value={area}
            onChange={(event) => setArea(event.target.value)}
          >
            <option value="">Todos os compartimentos</option>
            {compartments.map(({ id, nome }) => (
              <option key={id} value={id}>
                {nome}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {filtered.length} de {cartItems.length} registros
      </p>
      {filtered.length > 0 ? (
        <ul className="cart-atlas-items">
          {filtered.map(({ item }) => (
            <li key={item.id}>
              <a
                href={`${atlasRoute}/${item.id}${area ? `?compartimento=${encodeURIComponent(area)}` : ""}`}
              >
                <strong>{item.item}</strong>
                <span>{item.compartmentName}</span>
                <span>
                  Código {item.codigo} · {item.quantidade_padrao}
                  {item.nota_especifica && " · Regra por unidade"}
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Nenhum material corresponde à busca e ao compartimento selecionado.
        </p>
      )}
    </section>
  );
}

export function CartAtlas({
  item,
  compartment,
}: {
  item?: string;
  compartment?: string;
}) {
  const material = cartItems.find(({ id }) => id === item);
  return material ? (
    <MaterialDetail
      key={material.id}
      item={material}
      compartment={compartment}
    />
  ) : (
    <Inventory
      key={compartment ?? ""}
      compartment={compartment}
      unknownItem={Boolean(item)}
    />
  );
}
