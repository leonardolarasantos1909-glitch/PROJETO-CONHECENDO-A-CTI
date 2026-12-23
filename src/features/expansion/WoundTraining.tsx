import { useState } from "react";
import { ExpansionLinks } from "./links";
import { buildWoundHandoff, woundObservations } from "./wound-observation";

const chapters = [
  { title: "Avaliação sistemática da ferida", href: "#apostilas/curativos-feridas/5" },
  { title: "Lesão por pressão e prevenção", href: "#apostilas/curativos-feridas/15" },
  { title: "Feridas e dispositivos no CTI", href: "#apostilas/curativos-feridas/18" },
  { title: "Registros e comunicação", href: "#apostilas/curativos-feridas/26" },
];

export function WoundTraining() {
  const [selected, setSelected] = useState<string[]>([]);
  const [generated, setGenerated] = useState(false);
  const result = buildWoundHandoff(selected);
  function toggle(id: string, checked: boolean) {
    setSelected((previous) => checked ? [...previous, id] : previous.filter((value) => value !== id));
    setGenerated(false);
  }
  return <>
    <section className="expansion-card" aria-labelledby="wound-case">
      <p className="expansion-alert">Simulação educacional · caso fictício · validação clínica pendente</p>
      <h2 id="wound-case">Caso 01 · Observação da pele</h2>
      <p>Durante o plantão, você observa uma marca avermelhada na pele sob a fixação de um dispositivo. A pele parece íntegra. Dor e tempo de aparecimento não foram informados.</p>
      <fieldset>
        <legend>O que comunicar ao enfermeiro supervisor?</legend>
        <p>Selecione apenas as informações fornecidas pelo caso.</p>
        {woundObservations.map(({ id, label }) => <label key={id} className="expansion-option">
          <input type="checkbox" checked={selected.includes(id)} onChange={(event) => toggle(id, event.currentTarget.checked)} />{label}
        </label>)}
      </fieldset>
      <progress value={result.count} max={woundObservations.length} aria-label="Informações selecionadas" />
      <p role="status">{result.count} de {woundObservations.length} informações selecionadas</p>
      <div className="expansion-actions">
        <button type="button" className="button" disabled={!result.count} onClick={() => setGenerated(true)}>Gerar passagem</button>
        <button type="button" className="secondary" onClick={() => {setSelected([]); setGenerated(false);}}>Recomeçar</button>
      </div>
    </section>
    {generated && <section className="expansion-card" aria-labelledby="wound-result" aria-live="polite">
      <h2 id="wound-result">Prévia da passagem ao enfermeiro</h2>
      <p className="expansion-output">{result.text}</p>
      {result.missing.length > 0 ? <><p><strong>Informações do caso ainda não incluídas:</strong></p><ul>{result.missing.map((label) => <li key={label}>{label}</li>)}</ul></> : <p>Todas as informações fornecidas foram incluídas.</p>}
      <p>Ausência de informação não significa ausência de dor ou de alteração. Não invente achados. Em uma situação real, os dados faltantes devem ser esclarecidos e comunicados conforme orientação da equipe.</p>
      <p className="expansion-reference">Este exercício não gera diagnóstico, classificação de lesão, indicação de cobertura ou prescrição. As seleções não são salvas nem enviadas.</p>
    </section>}
    <section aria-labelledby="wound-book" className="expansion">
      <h2 id="wound-book">Consultar apostila</h2>
      <ExpansionLinks items={chapters} />
      <p className="expansion-reference">Material de estudo; não substitui avaliação clínica, protocolo institucional ou supervisão profissional.</p>
    </section>
  </>;
}
