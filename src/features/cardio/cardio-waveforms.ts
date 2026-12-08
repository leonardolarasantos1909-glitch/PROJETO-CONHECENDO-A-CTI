const tau = Math.PI * 2;

function pulse(time: number, center: number, width: number, amplitude: number) {
  const distance = (time - center) / width;
  return amplitude * Math.exp(-distance * distance);
}

function phase(time: number, period: number) {
  return ((time % period) + period) % period;
}

function narrowComplex(time: number) {
  return (
    pulse(time, -0.024, 0.012, -0.17) +
    pulse(time, 0, 0.021, 0.95) +
    pulse(time, 0.03, 0.014, -0.27)
  );
}

function normalBeat(time: number, atrialDelay = 0.16) {
  return (
    pulse(time, -atrialDelay, 0.037, 0.13) +
    narrowComplex(time) +
    pulse(time, 0.25, 0.075, 0.25)
  );
}

function wideBeat(time: number) {
  return (
    pulse(time, -0.049, 0.038, -0.28) +
    pulse(time, 0, 0.042, 0.9) +
    pulse(time, 0.062, 0.041, -0.52) +
    pulse(time, 0.2, 0.065, -0.15)
  );
}

function periodicBeat(
  time: number,
  center: number,
  period: number,
  beat: (offset: number) => number,
) {
  const offset = phase(time - center, period);
  return beat(offset) + beat(offset - period);
}

function rhythmWithAtrialActivity(time: number, interval: number, delays: (number | null)[]) {
  const period = interval * delays.length;
  return delays.reduce<number>((signal, delay, index) => {
    const atrialCenter = 0.2 + index * interval;
    const atrial = periodicBeat(time, atrialCenter, period, (offset) =>
      pulse(offset, 0, 0.036, 0.15),
    );
    const ventricular = delay === null ? 0 : periodicBeat(
      time,
      atrialCenter + delay,
      period,
      (offset) => narrowComplex(offset) + pulse(offset, 0.25, 0.07, 0.24),
    );
    return signal + atrial + ventricular;
  }, 0);
}

const sinus = (time: number) => periodicBeat(time, 0.36, 0.86, normalBeat);

interface RhythmTrace {
  id: string;
  name: string;
  features: string;
  period: number;
  signal: (time: number) => number;
  scenario?: string;
}

export const cardioRhythms = [
  {
    id: "sinusal",
    name: "Ritmo sinusal",
    features: "Complexos estreitos e espaçados regularmente. Uma pequena onda precede cada complexo neste exemplo.",
    period: 0.86,
    signal: sinus,
  },
  {
    id: "bradicardia-sinusal",
    name: "Bradicardia sinusal",
    features: "Complexos estreitos com uma pequena onda antes de cada um. Os intervalos são regulares e mais longos que no exemplo de ritmo sinusal.",
    period: 1.43,
    signal: (time) => periodicBeat(time, 0.4, 1.43, normalBeat),
  },
  {
    id: "taquicardia-sinusal",
    name: "Taquicardia sinusal",
    features: "Complexos estreitos com uma pequena onda antes de cada um. Os intervalos são regulares e mais curtos que no exemplo de ritmo sinusal.",
    period: 0.5,
    signal: (time) => periodicBeat(time, 0.35, 0.5, normalBeat),
  },
  {
    id: "fibrilacao-atrial",
    name: "Fibrilação atrial",
    features: "Os complexos têm intervalos desiguais. A linha de base ondula e a pequena onda que precede cada complexo no exemplo sinusal não se repete de forma definida.",
    period: 6.6,
    signal(time) {
      const base = 0.03 * Math.sin(tau * 53 * time / 6.6) + 0.026 * Math.sin(tau * 79 * time / 6.6);
      return [0.42, 1.09, 1.91, 2.38, 3.42, 4.04, 4.59, 5.58, 6.04].reduce(
        (signal, center) => signal + periodicBeat(time, center, 6.6, (offset) =>
          narrowComplex(offset) + pulse(offset, 0.23, 0.074, 0.18),
        ),
        base,
      );
    },
  },
  {
    id: "flutter-atrial",
    name: "Flutter atrial",
    features: "Ondas repetidas na linha de base formam um padrão serrilhado entre os complexos estreitos.",
    period: 0.63,
    signal(time) {
      const atrial = phase(time, 0.21) / 0.21;
      const saw = atrial < 0.8 ? atrial / 0.8 : (1 - atrial) / 0.2;
      return 0.27 * (saw - 0.5) + periodicBeat(time, 0.37, 0.63, narrowComplex);
    },
  },
  {
    id: "taquicardia-supraventricular",
    name: "Taquicardia supraventricular",
    features: "Complexos estreitos muito próximos e regulares. Neste exemplo, as pequenas ondas que antecedem os complexos no ritmo sinusal ficam encobertas.",
    period: 0.35,
    signal: (time) => periodicBeat(time, 0.2, 0.35, (offset) =>
      narrowComplex(offset) + pulse(offset, 0.17, 0.045, 0.19),
    ),
  },
  {
    id: "extrassistole-atrial",
    name: "Extrassístole atrial",
    features: "Um batimento estreito chega antes do momento esperado e é precedido por uma pequena onda com forma diferente das demais.",
    period: 4.15,
    signal(time) {
      const prematureBeat = periodicBeat(time, 2.53, 4.15, (offset) =>
        pulse(offset, -0.12, 0.031, -0.12) + narrowComplex(offset) + pulse(offset, 0.25, 0.07, 0.2),
      );
      return [0.36, 1.22, 2.08, 3.48].reduce(
        (signal, center) => signal + periodicBeat(time, center, 4.15, normalBeat),
        prematureBeat,
      );
    },
  },
  {
    id: "extrassistole-ventricular",
    name: "Extrassístole ventricular",
    features: "Um complexo mais largo chega antes do momento esperado e é seguido de um intervalo mais longo.",
    period: 4.3,
    signal(time) {
      const prematureBeat = periodicBeat(time, 2.53, 4.3, wideBeat);
      return [0.36, 1.22, 2.08, 3.8].reduce(
        (signal, center) => signal + periodicBeat(time, center, 4.3, normalBeat),
        prematureBeat,
      );
    },
  },
  {
    id: "bav-primeiro-grau",
    name: "Bloqueio atrioventricular de 1º grau",
    features: "Cada pequena onda é seguida por um complexo estreito. O intervalo entre os dois permanece longo e constante neste exemplo.",
    period: 0.94,
    signal: (time) => periodicBeat(time, 0.4, 0.94, (offset) => normalBeat(offset, 0.28)),
  },
  {
    id: "bav-mobitz-i",
    name: "Bloqueio atrioventricular de 2º grau · Mobitz I",
    features: "O intervalo entre a pequena onda e o complexo aumenta sucessivamente. Depois surge uma pequena onda sem complexo e o padrão recomeça.",
    period: 3.44,
    signal: (time) => rhythmWithAtrialActivity(time, 0.86, [0.14, 0.22, 0.3, null]),
  },
  {
    id: "bav-mobitz-ii",
    name: "Bloqueio atrioventricular de 2º grau · Mobitz II",
    features: "Uma pequena onda aparece sem o complexo seguinte. Entre os batimentos que mantêm o complexo, o intervalo anterior permanece constante.",
    period: 4.3,
    signal: (time) => rhythmWithAtrialActivity(time, 0.86, [0.2, 0.2, null, 0.2, 0.2]),
  },
  {
    id: "bav-terceiro-grau",
    name: "Bloqueio atrioventricular de 3º grau",
    features: "As pequenas ondas e os complexos largos seguem cadências independentes. A posição das ondas pequenas varia em relação aos complexos.",
    period: 29.6,
    signal(time) {
      return periodicBeat(time, 0.22, 0.8, (offset) => pulse(offset, 0, 0.036, 0.14)) +
        periodicBeat(time, 0.49, 1.48, wideBeat);
    },
  },
  {
    id: "taquicardia-ventricular",
    name: "Taquicardia ventricular",
    features: "Complexos largos de forma semelhante se repetem rapidamente, com espaçamento regular.",
    period: 0.38,
    signal: (time) => periodicBeat(time, 0.2, 0.38, wideBeat),
  },
  {
    id: "fibrilacao-ventricular",
    name: "Fibrilação ventricular",
    features: "A linha oscila com altura e espaçamento variáveis. O desenho não apresenta complexos individualizáveis.",
    period: 8,
    signal: (time) =>
      0.28 * Math.sin(tau * 31 * time / 8) +
      0.23 * Math.sin(tau * 43 * time / 8 + 0.9) +
      0.14 * Math.cos(tau * 57 * time / 8) +
      0.1 * Math.sin(tau * 73 * time / 8),
  },
  {
    id: "torsades",
    name: "Torsades de pointes",
    features: "Os complexos largos alternam gradualmente de altura e orientação em torno da linha de base neste exemplo.",
    period: 4.68,
    signal: (time) => periodicBeat(time, 0.2, 0.36, wideBeat) * Math.sin(tau * (time + 0.4) / 4.68),
  },
  {
    id: "assistolia",
    name: "Assistolia",
    features: "A linha permanece quase horizontal e sem complexos no traçado sintético.",
    period: 6,
    signal: (time) => 0.012 * Math.sin(tau * time / 6) + 0.006 * Math.cos(tau * 5 * time / 6),
  },
  {
    id: "aesp",
    name: "Atividade elétrica sem pulso (AESP)",
    features: "O traçado tem complexos organizados, igual ao exemplo sinusal. É a ausência de pulso no cenário que permite distingui-lo. O ECG isolado é insuficiente para identificar AESP.",
    period: 0.86,
    signal: sinus,
    scenario: "Cenário fictício. A pessoa está inconsciente e a avaliação da equipe informa ausência de pulso, apesar da atividade elétrica organizada no monitor.",
  },
] as const satisfies readonly RhythmTrace[];

export type CardioRhythm = Omit<RhythmTrace, "id"> & {
  id: (typeof cardioRhythms)[number]["id"];
};
