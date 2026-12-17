import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Cross,
  FileText,
  LocateFixed,
  Search,
  Pill,
} from "lucide-react";
import { CartAtlas } from "./CartAtlas";
import { CartChecklist } from "./CartChecklist";
import { CartDiagram } from "./CartDiagram";
import { CartStudy } from "./CartStudy";
import { CartTraining } from "./CartTraining";
import { pcrStudyHref, pcrStudyTitle } from "../emergency/emergency-routes";
import {
  cartItems,
  cartPhotoHref,
  cartRoute,
  cartTitle,
  cartUnitNotes,
  compartments,
} from "./cart-data";
import "./crash-cart.css";

const tabs = [
  { id: "", label: "Carrinho virtual", icon: Cross },
  { id: "atlas", label: "Atlas e inventário", icon: Search },
  { id: "checklist", label: "Checklist", icon: ClipboardCheck },
  { id: "medicamentos", label: "Medicamentos", icon: Pill },
  { id: "localizacao", label: "Encontre o material", icon: LocateFixed },
  { id: "conferencia", label: "Simular conferência", icon: FileText },
  { id: "revisao", label: "Estudo de PCR", icon: BookOpen },
];

function CartOverview({ compartment }: { compartment?: string }) {
  const [selected, setSelected] = useState(compartment ?? "");
  const current = compartments.find(({ id }) => id === selected);

  return (
    <>
      <div className="crash-cart-overview">
        <section
          className="crash-cart-panel"
          aria-labelledby="cart-virtual-title"
        >
          <h2 id="cart-virtual-title">Carrinho virtual</h2>
          <p>Selecione um compartimento para consultar os materiais.</p>
          <CartDiagram selected={current?.id} onSelect={setSelected} />
        </section>
        <section
          className="crash-cart-panel crash-cart-contents"
          aria-labelledby="cart-compartment-title"
        >
          <h2 id="cart-compartment-title">
            {current?.nome ?? "Inventário por localização"}
          </h2>
          {current ? (
            <>
              <p role="status">
                {current.itens.length}{" "}
                {current.itens.length === 1 ? "registro" : "registros"}
              </p>
              <ul className="crash-cart-content-list" key={current.id}>
                {current.itens.map((item) => (
                  <li key={item.id}>
                    <a href={`${cartRoute}/atlas/${item.id}`}>
                      <strong>{item.item}</strong>
                      <span>
                        {item.quantidade_padrao} · Código {item.codigo}
                        {item.nota_especifica ? " · Regra por unidade" : ""}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                className="secondary crash-cart-inline"
                href={`${cartRoute}/atlas?compartimento=${current.id}`}
              >
                Filtrar atlas neste compartimento{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </>
          ) : (
            <>
              <p>
                {cartItems.length} registros em {compartments.length}{" "}
                compartimentos. A distribuição segue a planilha de conferência
                do carrinho adulto.
              </p>
              <a
                className="secondary crash-cart-inline"
                href={`${cartRoute}/atlas`}
              >
                Buscar nome ou código no atlas{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </>
          )}
        </section>
      </div>
      <section
        className="crash-cart-panel crash-cart-sources"
        aria-labelledby="cart-sources-title"
      >
        <h2 id="cart-sources-title">Planilha de origem e regras por unidade</h2>
        <p>
          Itens, códigos, quantidades e campos bloqueados conferidos com o Anexo
          25, Planilha Carro de Parada Adulto. Confirme a versão vigente e a
          correspondência entre as siglas do documento e os nomes atuais das
          unidades.
        </p>
        <div className="crash-cart-source-links">
          <a href="#pdf/planilha-carro-de-parada-adulto?page=1">
            Abrir PDF original
          </a>
          <a href="#pdf/planilha-carro-de-parada-adulto?page=4">
            Consultar página 4
          </a>
        </div>
        <details>
          <summary>Aplicabilidade dos materiais específicos</summary>
          <ul>
            {Object.entries(cartUnitNotes).map(([marker, note]) => (
              <li key={marker}>
                <b>{marker}</b> {note}
              </li>
            ))}
          </ul>
        </details>
        <details>
          <summary>Ver a fotografia de referência</summary>
          <figure>
            <img
              src={cartPhotoHref}
              loading="lazy"
              alt="Carrinho de parada de estrutura azul e branca com gavetas, rodízios e suportes laterais"
            />
            <figcaption>
              Fotografia utilizada como referência para a ilustração.
            </figcaption>
          </figure>
        </details>
      </section>
    </>
  );
}

export default function CrashCart({
  section,
  item,
  compartment,
}: {
  section?: string;
  item?: string;
  compartment?: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const active = tabs.find(({ id }) => id === (section ?? ""));
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [section, item]);

  return (
    <div className="crash-cart">
      <header className="crash-cart-header">
        <a href="#rcp" className="crash-cart-back">
          <ArrowLeft size={18} aria-hidden="true" /> Voltar à RCP
        </a>
        <h1 ref={heading} tabIndex={-1}>
          {cartTitle}
        </h1>
        <p>Consulta e treinamento em parada cardiorrespiratória</p>
        <a href={pcrStudyHref} className="crash-cart-back">
          <BookOpen size={17} aria-hidden="true" /> {pcrStudyTitle}
        </a>
      </header>
      <nav
        className="crash-cart-tabs"
        aria-label="Navegação do Carrinho de Parada"
      >
        {tabs.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={id ? `${cartRoute}/${id}` : cartRoute}
            aria-current={active?.id === id ? "page" : undefined}
          >
            <Icon size={17} aria-hidden="true" /> {label}
          </a>
        ))}
      </nav>
      <div className="crash-cart-notice">
        <Activity size={20} aria-hidden="true" />
        <p>
          <strong>Uso educacional.</strong> A conferência assistencial e o
          manuseio de lacres seguem a autorização e os protocolos da
          instituição.
        </p>
      </div>
      {!active && (
        <p role="status">
          Seção indisponível. Use a navegação do carrinho para continuar.
        </p>
      )}
      {!active?.id && (
        <CartOverview key={compartment} compartment={compartment} />
      )}
      {active?.id === "atlas" && (
        <CartAtlas
          key={item ?? compartment}
          item={item}
          compartment={compartment}
        />
      )}
      {active?.id === "checklist" && <CartChecklist />}
      {(active?.id === "medicamentos" || active?.id === "revisao") && (
        <CartStudy section={active.id} />
      )}
      {(active?.id === "localizacao" || active?.id === "conferencia") && (
        <CartTraining key={active.id} mode={active.id} />
      )}
    </div>
  );
}
