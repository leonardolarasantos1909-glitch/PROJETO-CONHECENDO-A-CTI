import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { normalizeSearch } from "../../search";
import type { Device, DeviceCategory } from "./device-data";
import { PowerPiccDetails } from "./PowerPiccDetails";
import { VascularArt } from "./VascularArt";
import {
  vascularAtlasHref,
  vascularCategories,
  vascularDeviceHref,
  vascularDevices,
  vascularDeviceTitle,
} from "./vascular-devices";
import { vascularReferences, vascularReferenceHref } from "./vascular-references";
import "./vascular-atlas.css";

const categories = Object.entries(vascularCategories) as [DeviceCategory, string][];

const searchable = vascularDevices.map((device) => ({
  device,
  text: normalizeSearch(
    [device.name, device.institutionalName, device.acronym, ...device.aliases].join(" "),
  ),
}));

function DeviceFacts({ fields }: { fields: readonly (readonly [string, string])[] }) {
  return (
    <dl className="vascular-device-facts">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function DeviceProfile({ device, query }: { device: Device; query?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const title = vascularDeviceTitle(device);
  const relatedReferences = device.refs.flatMap((id) => {
    const source = vascularReferences.find((entry) => entry.id === id);
    return source ? [source] : [];
  });
  const indexHref = query ? `${vascularAtlasHref}?q=${encodeURIComponent(query)}` : vascularAtlasHref;

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [device.id]);

  return (
    <article className="vascular-device-profile" aria-labelledby="vascular-device-title">
      <a className="vascular-atlas-back" href={indexHref}>
        <ArrowLeft size={17} aria-hidden="true" /> Voltar ao atlas
      </a>
      <header className="vascular-device-header">
        <p className="vascular-device-category">{vascularCategories[device.category]}</p>
        <h2 id="vascular-device-title" ref={heading} tabIndex={-1}>{title}</h2>
        <p>{device.purpose}</p>
      </header>

      <VascularArt key={device.id} id={device.id} title={title} />

      {device.id === "powerpicc" && <PowerPiccDetails />}

      <section className="vascular-device-section" aria-labelledby="vascular-device-identification">
        <h3 id="vascular-device-identification">Identificação</h3>
        <DeviceFacts fields={[
          ["Nome completo", device.name],
          ["Sigla ou designação", device.acronym],
          ["Nomenclatura institucional", title],
          ["Sinônimos e nomes comerciais", device.aliases.filter((alias) => alias !== "Shaldon").join(" · ")],
          ["Classificação", vascularCategories[device.category]],
          ["Características físicas", device.physical],
          ["Identificação visual", device.identification],
          ["Lúmens", device.lumens],
          ["Calibre", device.caliber],
          ["Comprimento e materiais", device.construction],
        ]} />
      </section>

      <section className="vascular-device-section" aria-labelledby="vascular-device-application">
        <h3 id="vascular-device-application">Trajeto e aplicação</h3>
        <DeviceFacts fields={[
          ["Local de inserção", device.insertion],
          ["Posição anatômica da ponta", device.tip],
          ["Indicações", device.indications],
          ["Contraindicações e condições a revisar", device.contraindications],
          ["Permanência habitual", device.dwell],
          ["Compatibilidade com terapias", device.therapies],
        ]} />
      </section>

      <section className="vascular-device-section" aria-labelledby="vascular-device-care">
        <h3 id="vascular-device-care">Assistência e segurança</h3>
        <DeviceFacts fields={[
          ["Cuidados de enfermagem", device.care],
          ["Fixação e curativos", device.dressing],
          ["Monitorização", device.monitoring],
          ["Complicações", device.complications],
          ["Sinais de alerta", device.alerts],
          ["Limites de atuação profissional", device.scope],
        ]} />
      </section>

      <section className="vascular-device-section" aria-labelledby="vascular-device-references">
        <h3 id="vascular-device-references">Referências e consulta relacionada</h3>
        <p>Confirme a versão do dispositivo, suas indicações e as rotinas com a equipe responsável e o protocolo institucional.</p>
        <ul className="vascular-atlas-links">
          {relatedReferences.map(({ id, title: label }) => (
            <li key={id}><a href={vascularReferenceHref(id)}>{label}</a></li>
          ))}
          <li><a href="#acessos-vasculares/mapa">Mapa anatômico</a></li>
          <li><a href="#acessos-vasculares/complicacoes">Atlas de complicações</a></li>
        </ul>
      </section>
    </article>
  );
}

function AtlasIndex({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("");
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = searchable.filter(({ device, text }) =>
    (!category || category === device.category) && terms.every((term) => text.includes(term)),
  );
  const queryString = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";

  return (
    <section className="vascular-atlas" aria-labelledby="vascular-atlas-title">
      <div>
        <h2 id="vascular-atlas-title">Atlas de acessos vasculares</h2>
        <p>Identifique os dispositivos pelo nome, pela sigla ou pela nomenclatura institucional.</p>
      </div>
      <div className="vascular-atlas-filters">
        <label>
          Buscar no atlas
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label>
          Categoria do acesso
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas as categorias</option>
            {categories.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      <p className="vascular-atlas-count" role="status">
        {visible.length} {visible.length === 1 ? "ficha encontrada" : "fichas encontradas"}
      </p>

      {categories.map(([id, label]) => {
        const group = visible.filter(({ device }) => device.category === id);
        if (group.length === 0) return null;
        return (
          <section className="vascular-atlas-group" key={id} aria-labelledby={`vascular-atlas-${id}`}>
            <h3 id={`vascular-atlas-${id}`}>{label}</h3>
            <ul className="vascular-atlas-cards">
              {group.map(({ device }) => {
                const title = vascularDeviceTitle(device);
                return (
                  <li key={device.id}>
                    <a className="vascular-atlas-card" href={`${vascularDeviceHref(device.id)}${queryString}`}>
                      <div aria-hidden="true"><VascularArt id={device.id} title={title} compact /></div>
                      <strong>{title}</strong>
                      <p>{device.purpose}</p>
                      <span className="vascular-atlas-card-action">Consultar ficha <ArrowRight size={16} aria-hidden="true" /></span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {visible.length === 0 && <p>Altere a busca ou selecione outra categoria.</p>}
    </section>
  );
}

export function VascularAtlas({ item, query }: { item?: string; query?: string }) {
  const device = vascularDevices.find(({ id }) => id === item);
  return (
    <>
      {item && !device && <p role="status">Ficha indisponível. Consulte os acessos do atlas.</p>}
      {device ? <DeviceProfile device={device} query={query} /> : <AtlasIndex key={query} initialQuery={query} />}
    </>
  );
}
