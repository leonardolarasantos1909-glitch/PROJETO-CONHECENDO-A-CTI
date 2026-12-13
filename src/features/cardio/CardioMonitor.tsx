import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Activity, Pause, Play } from "lucide-react";
import { useV2Study } from "../v2/study";
import { cardioRhythms, type CardioRhythm } from "./cardio-waveforms";
import "./cardio-monitor.css";

type StudyNote = { characteristics: string; alerts: string };

const sourceLabels: Record<CardioRhythm["id"], string> = {
  sinusal: "Sinusal",
  "bradicardia-sinusal": "Bradicardia sinusal",
  "taquicardia-sinusal": "Taquicardia sinusal",
  "fibrilacao-atrial": "Fibrilação atrial",
  "flutter-atrial": "Flutter atrial",
  "taquicardia-supraventricular": "TSV",
  "extrassistole-atrial": "Extrassístoles",
  "extrassistole-ventricular": "Extrassístoles",
  "bav-primeiro-grau": "BAV de 1º grau",
  "bav-mobitz-i": "BAV de 2º grau Mobitz I",
  "bav-mobitz-ii": "BAV de 2º grau Mobitz II",
  "bav-terceiro-grau": "BAV total",
  "taquicardia-ventricular": "TV monomórfica",
  "fibrilacao-ventricular": "FV",
  torsades: "Torsades de pointes",
  assistolia: "Assistolia",
  aesp: "AESP",
};

function shuffle<T>(items: readonly T[]) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function makeTraining() {
  const rhythms: readonly CardioRhythm[] = cardioRhythms;
  return shuffle(rhythms).map((rhythm) => {
    const distractors = shuffle(
      rhythms.filter((item) => item.id !== rhythm.id),
    ).slice(0, 3);
    return { rhythm, options: shuffle([rhythm, ...distractors]) };
  });
}

const motionPreference = "(prefers-reduced-motion: reduce)";

function CardioTrace({
  rhythm,
  animated,
  description,
}: {
  rhythm: CardioRhythm;
  animated: boolean;
  description: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const offset = useRef(0);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const points = Math.ceil(rhythm.period * 220);
    const signal = Float32Array.from({ length: points }, (_, index) =>
      rhythm.signal((index / points) * rhythm.period),
    );
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let start: number | undefined;
    const startOffset = offset.current;

    function draw() {
      if (!context || width < 1 || height < 1) return;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      context.lineWidth = 1;
      context.strokeStyle = "#43343e";
      context.beginPath();
      for (let column = 1; column < 30; column++) {
        const x = (column / 30) * width;
        context.moveTo(x, 0);
        context.lineTo(x, height);
      }
      for (let row = 1; row < 12; row++) {
        const y = (row / 12) * height;
        context.moveTo(0, y);
        context.lineTo(width, y);
      }
      context.stroke();

      context.strokeStyle = "#a3edb2";
      context.lineWidth = 2;
      context.lineJoin = "round";
      context.beginPath();
      const steps = 720;
      for (let step = 0; step <= steps; step++) {
        const ratio = step / steps;
        const time = ratio * 6 + offset.current;
        const index = ((time % rhythm.period) / rhythm.period) * points;
        const lower = Math.floor(index);
        const mix = index - lower;
        const value = signal[lower % points] * (1 - mix) + signal[(lower + 1) % points] * mix;
        const x = ratio * width;
        const y = height * (0.55 - value * 0.4);
        if (step === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }

    function resize() {
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
      draw();
    }

    function animate(timestamp: number) {
      start ??= timestamp;
      offset.current = (startOffset + (timestamp - start) / 1800) % rhythm.period;
      draw();
      frame = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    if (animated) frame = requestAnimationFrame(animate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [rhythm, animated]);

  return (
    <canvas
      ref={canvas}
      className="cardio-monitor-trace"
      role="img"
      aria-label={description}
    >
      {description}
    </canvas>
  );
}

export function CardioMonitor({
  studyNotes = {},
}: {
  studyNotes?: Readonly<Record<string, StudyNote | undefined>>;
}) {
  const { recordQuiz } = useV2Study();
  const id = useId();
  const [mode, setMode] = useState<"study" | "training">("study");
  const [studyId, setStudyId] = useState<CardioRhythm["id"]>("sinusal");
  const [training, setTraining] = useState(makeTraining);
  const [roundIndex, setRoundIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(motionPreference).matches,
  );
  const legend = useRef<HTMLLegendElement>(null);
  const studying = mode === "study";
  const round = training[roundIndex];
  const rhythm: CardioRhythm = studying
    ? cardioRhythms.find((item) => item.id === studyId) ?? cardioRhythms[0]
    : round.rhythm;
  const note = studyNotes[sourceLabels[rhythm.id]];
  const visualFeatures = rhythm.scenario ? cardioRhythms[0].features : rhythm.features;

  useEffect(() => {
    const preference = window.matchMedia(motionPreference);
    const update = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer || checked) return;
    recordQuiz(answer === round.rhythm.id);
    setChecked(true);
  }

  function next() {
    const last = roundIndex === training.length - 1;
    if (last) setTraining(makeTraining());
    setRoundIndex(last ? 0 : roundIndex + 1);
    setAnswer("");
    setChecked(false);
    legend.current?.focus();
  }

  return (
    <section className="cardio-monitor" aria-labelledby={id + "-title"}>
      <div className="cardio-monitor-intro">
        <h3 id={id + "-title"}>Simulador de monitor cardíaco</h3>
        <p>Traçados sintéticos para estudo, sem calibração para medidas clínicas.</p>
      </div>

      <div className="cardio-monitor-controls">
        <div className="cardio-monitor-modes" role="group" aria-label="Modo do simulador">
          <button type="button" aria-pressed={studying} onClick={() => setMode("study")}>
            Modo estudo
          </button>
          <button type="button" aria-pressed={!studying} onClick={() => setMode("training")}>
            Modo treinamento
          </button>
        </div>
        {studying && (
          <label className="cardio-monitor-select">
            Ritmo ou cenário
            <select
              value={studyId}
              onChange={(event) => {
                const item = cardioRhythms.find((entry) => entry.id === event.currentTarget.value);
                if (item) setStudyId(item.id);
              }}
            >
              {cardioRhythms.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
            </select>
          </label>
        )}
      </div>

      <div className="cardio-monitor-screen">
        <div className="cardio-monitor-screen-label">
          <span><Activity size={16} aria-hidden="true" /> ECG simulado</span>
          {reducedMotion ? (
            <span>Traçado estático</span>
          ) : (
            <button type="button" onClick={() => setPaused(!paused)}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              {paused ? "Animar traçado" : "Pausar traçado"}
            </button>
          )}
        </div>
        <CardioTrace
          key={rhythm.id}
          rhythm={rhythm}
          animated={!paused && !reducedMotion}
          description={"Traçado sintético de ECG. " + visualFeatures}
        />
      </div>

      {rhythm.scenario && <p className="cardio-monitor-scenario">{rhythm.scenario}</p>}

      {studying ? (
        <div className="cardio-monitor-study">
          <h4>{rhythm.name}</h4>
          <p>{rhythm.features}</p>
          {note && (
            <dl>
              <dt>Características educacionais</dt>
              <dd>{note.characteristics}</dd>
              <dt>O que observar e comunicar</dt>
              <dd>{note.alerts}</dd>
            </dl>
          )}
        </div>
      ) : (
        <form className="cardio-monitor-training" onSubmit={checkAnswer}>
          <fieldset disabled={checked}>
            <legend ref={legend} tabIndex={-1}>
              Qual ritmo ou cenário este exemplo representa?
            </legend>
            <div className="cardio-monitor-choices">
              {round.options.map((item) => (
                <label key={item.id}>
                  <input
                    type="radio"
                    name={id + "-answer"}
                    value={item.id}
                    checked={answer === item.id}
                    onChange={() => setAnswer(item.id)}
                    required
                  />
                  {item.name}
                </label>
              ))}
            </div>
          </fieldset>
          {checked ? (
            <>
              <p className="cardio-monitor-feedback" role="status">
                <strong>{answer === rhythm.id ? "Resposta correta." : "Resposta esperada."} {rhythm.name}.</strong>{" "}
                {rhythm.features}
              </p>
              <button type="button" className="button" onClick={next}>
                {roundIndex === training.length - 1 ? "Reiniciar treinamento" : "Próximo traçado"}
              </button>
            </>
          ) : (
            <button className="button" type="submit" disabled={!answer}>Conferir resposta</button>
          )}
        </form>
      )}
    </section>
  );
}
