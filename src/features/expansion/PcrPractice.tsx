import { useEffect, useState } from "react";
import { pcrStudyHref } from "../emergency/emergency-routes";

const labels = ["Equipe acionada no cenário", "Compressões simuladas iniciadas", "Pausa simulada", "Ritmo observado no cenário"] as const;
type Event = { at: number; name: (typeof labels)[number] };
const format = (milliseconds: number) => {
  const seconds = Math.floor(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

export function PcrPractice() {
  const [started, setStarted] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [sample, setSample] = useState(0);
  const [events, setEvents] = useState<Event[]>([]);
  useEffect(() => {
    if (started === null) return;
    const interval = window.setInterval(() => setSample(performance.now()), 200);
    return () => window.clearInterval(interval);
  }, [started]);
  const displayed = elapsed + (started === null ? 0 : Math.max(0, sample - started));
  return <section className="expansion-card expansion" aria-label="Simulação de PCR">
    <h2>Cronômetro do exercício</h2>
    <p>Pratique a comunicação e a sequência de eventos fictícios. Os controles deste exercício são independentes do acesso rápido à PCR.</p>
    <output aria-label="Tempo de simulação">{format(displayed)}</output>
    <div className="expansion-actions">
      <button type="button" className="button" onClick={() => {
        const instant = performance.now();
        if (started === null) { setSample(instant); setStarted(instant); }
        else { setElapsed(elapsed + instant - started); setStarted(null); }
      }}>{started === null ? elapsed ? "Continuar exercício" : "Iniciar exercício" : "Pausar exercício"}</button>
      <button type="button" className="secondary" disabled={!started && !elapsed && !events.length} onClick={() => {
        setStarted(null); setElapsed(0); setEvents([]);
      }}>Reiniciar exercício</button>
    </div>
    <div className="expansion-actions">{labels.map((name) => <button type="button" className="secondary" disabled={started === null} key={name} onClick={() =>
      setEvents((entries) => [...entries, { name, at: elapsed + performance.now() - (started ?? 0) }])}>{name}</button>)}</div>
    {events.length > 0 && <ol aria-label="Eventos fictícios">{events.map(({ name, at }, index) =>
      <li key={index}>{format(at)} · {name}</li>)}</ol>}
    <div className="expansion-links"><a className="secondary" href={pcrStudyHref}>Ritmos, casos e referências de PCR</a></div>
  </section>;
}
