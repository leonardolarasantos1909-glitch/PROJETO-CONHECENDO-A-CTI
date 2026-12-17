import type { ReactNode } from 'react';

const materials: Record<string, ReactNode> = {
  tube: <>
    <path d="M27 27h27v23H27zM54 31h12v15H54" />
    <path d="M66 33c47-1 83 21 109 58l-8 6C142 62 109 42 66 44" />
    <path d="M169 82c4-3 9-2 13 3l12 17M174 92l9 10" />
    <path d="M136 65c8-6 18-1 27 9 8 10 10 20 3 24-7 4-17-1-25-10-8-10-11-19-5-23Z" fill="currentColor" fillOpacity=".14" />
    <path d="M91 47c-6 14-20 17-34 16H48M48 59H33a4 4 0 0 0 0 8h15z" strokeWidth="1.6" />
    <path d="M102 43l-1 5m11-1-2 5m12-1-2 5m11 0-2 5" strokeWidth="1.4" />
  </>,
  'cuff-syringe': <>
    <rect x="69" y="39" width="86" height="33" rx="3" />
    <path d="M62 34v43m7-22H39m0-15v30m41-25v20M155 50h17v11h-17m17-7h13v3h-13" />
    <path d="M89 40v13m11-13v7m11-7v13m11-13v7m11-7v13m11-13v7" strokeWidth="1.5" />
    <path d="M81 56h73v15H81z" fill="currentColor" fillOpacity=".095" stroke="none" />
  </>,
  laryngoscope: <>
    <rect x="46" y="39" width="26" height="63" rx="7" />
    <path d="M49 90h20M48 52h22m-22 8h22m-22 8h22m-22 8h22m-22 8h22" opacity=".55" />
    <path d="M54 38v-8h19c38 2 62-6 87-21l14 4c-21 23-57 34-101 36" />
    <path d="M79 38c35 2 63-7 86-19" strokeWidth="1.5" />
    <circle cx="67" cy="36" r="3" fill="currentColor" />
  </>,
  videolaryngoscope: <>
    <rect x="38" y="13" width="62" height="36" rx="5" />
    <rect x="44" y="19" width="48" height="24" rx="2" fill="currentColor" fillOpacity=".09" />
    <path d="M62 20v8h-17m26-9v13h20m-25 10v-7h-7v7" opacity=".54" strokeWidth="1.5" />
    <path d="M72 49v12l13 29c2 4 5 7 10 7h9l-2-19-9-19v-11" />
    <path d="M102 78c28-1 50-11 72-33l11 4c-13 22-44 42-81 48" />
    <circle cx="177" cy="53" r="3" fill="currentColor" />
  </>,
  stylet: <>
    <path d="M34 36c-13-5-17 14-3 14h105c20 0 34 7 38 24l4 12" strokeWidth="5" />
    <path d="M135 50c20 0 35 8 39 24l4 12" strokeWidth="8" opacity=".19" />
    <circle cx="178" cy="86" r="2.7" fill="currentColor" />
  </>,
  bougie: <>
    <path d="M24 63h145c8 0 12 0 17-6l14-15" strokeWidth="5" />
    <path d="M34 63v-7m18 7v-7m18 7v-7m18 7v-7m18 7v-7m18 7v-7m18 7v-7m18 7v-7" strokeWidth="1.35" />
    <circle cx="200" cy="42" r="2.5" fill="currentColor" />
  </>,
  'bag-mask': <>
    <path d="M24 54c6-16 22-24 47-24 21 0 37 10 47 25v5c-10 15-26 25-47 25-25 0-41-8-47-24Z" fill="currentColor" fillOpacity=".1" />
    <path d="M62 30c-14 9-19 17-19 27 0 11 5 20 19 28m17-55c13 7 20 17 20 27 0 11-7 20-20 28M24 55H13v7h11m94-8h20v8h-20" opacity=".65" />
    <path d="M138 49h13v18h-13zM151 49c-4-15 7-29 17-40 13 12 30 35 30 53s-10 24-26 24-21-3-21-19" />
    <path d="M158 40c2-8 7-16 10-20 11 11 23 29 23 42 0 11-8 17-19 17-8 0-14-2-14-9" opacity=".67" strokeWidth="1.6" />
  </>,
  suction: <>
    <path d="M29 33h68v10H29zm5 10v40c0 11 8 16 17 16h24c10 0 17-5 17-16V43M46 33V21h13v12m16 0V21h11v12" />
    <path d="M48 59h11m-11 9h7m-7 9h11m-11 9h7" opacity=".6" strokeWidth="1.6" />
    <path d="M86 22c15-26 70-16 70 14v21" />
    <path d="M154 55h10v13h-10zm10 5h21l16-14 5 6-16 18h-26" />
    <circle cx="201" cy="51" r="2.1" fill="currentColor" />
  </>,
  capnograph: <>
    <rect x="33" y="20" width="144" height="70" rx="8" />
    <rect x="42" y="29" width="106" height="42" rx="3" fill="currentColor" fillOpacity=".10" />
    <path d="M46 62h9l4-21 20-2 2 23h15l4-21 20-2 2 23h18" />
    <circle cx="162" cy="56" r="5" />
    <path d="M155 36h14m-31 54v10h32m0-6h20v11h-20z" strokeWidth="1.6" />
  </>,
  ventilator: <>
    <rect x="29" y="12" width="110" height="58" rx="7" />
    <rect x="38" y="21" width="74" height="33" rx="3" fill="currentColor" fillOpacity=".10" />
    <path d="M44 45h9l6-14 10 14h10l5-14 10 14h10m-36 25v26m-26 0h52m-52 0v4m52-4v4" strokeWidth="1.6" />
    <circle cx="125" cy="46" r="5" />
    <path d="M139 30h10v12h-10m0 8h10v12h-10m10-27c24 0 21 23 40 23h13m-53-2c12 0 19 21 39 21h14" />
    <path d="M199 54h8v8h-8zm0 19h8v8h-8z" fill="currentColor" fillOpacity=".10" />
  </>,
  tape: <>
    <ellipse cx="100" cy="56" rx="39" ry="35" fill="currentColor" fillOpacity=".085" />
    <ellipse cx="100" cy="56" rx="17" ry="15" />
    <path d="M61 56v12c0 17 17 31 39 31s39-14 39-31V56m-78 12c6 16 21 23 39 23" />
    <path d="M130 80l61-33 9 15-66 33" fill="currentColor" fillOpacity=".13" />
    <path d="M190 48l1 8 5 2-1 5m-13-10 7 13" strokeWidth="1.45" opacity=".6" />
  </>,
  'cuff-manometer': <>
    <circle cx="74" cy="45" r="34" fill="currentColor" fillOpacity=".085" />
    <circle cx="74" cy="45" r="25" />
    <path d="M57 61l4-4m-9-12h5m0-15 4 4m13-12v5m16 3-4 4m9 11h-5m0 15-4-4M74 45l12-12m-17 47v8h12v-8m0 5c23 0 20 15 48 15 34 0 27-34 54-34h13" />
    <circle cx="74" cy="45" r="2.5" fill="currentColor" />
    <path d="M195 61h13v11h-13z" strokeWidth="1.6" />
  </>,
  monitoring: <>
    <rect x="27" y="13" width="159" height="79" rx="8" />
    <rect x="36" y="21" width="140" height="50" rx="3" fill="currentColor" fillOpacity=".1" />
    <path d="M41 38h29l4-5 4 5h5l4 5 6-18 6 16 5-3h22l5-5 4 5h5l4 5 6-18 6 16 4-3h10m-129 20h10c7-10 14-10 21 0h22c7-10 14-10 21 0h22c7-10 14-10 21 0h11" strokeWidth="1.7" />
    <circle cx="164" cy="81" r="4" />
    <path d="M52 93v11h37m55-11v11h-32" strokeWidth="1.6" />
  </>,
  supraglottic: <>
    <path d="M37 21h22v21H37zM59 24h12v15H59m12-12c45 2 59 18 67 45m-67-34c39 2 52 12 58 38" />
    <path d="M132 67c14-12 29-4 38 5 13 13 10 24-3 30-14 5-32-5-38-17-4-7-3-13 3-18Z" fill="currentColor" fillOpacity=".10" />
    <path d="M140 72c7-5 18-1 25 6 8 9 8 16 0 19-9 3-22-5-27-12-3-5-3-9 2-13Z" strokeWidth="1.55" />
    <path d="M86 42c-2 19-18 20-32 20H44m0-4H31a4 4 0 0 0 0 8h13z" strokeWidth="1.6" />
  </>,
  ppe: <>
    <path d="M24 25c7-5 24-5 34 0l8 5 8-5c10-5 27-5 34 0l-2 16c-4 7-17 9-27 6l-9-7h-8l-9 7c-10 3-23 1-27-6Z" fill="currentColor" fillOpacity=".1" />
    <path d="M23 27l-11 4 4 9 10 2m81-15 11 4-4 9-9 2M35 35l11-7m34 8 11-7" strokeWidth="1.55" />
    <path d="M33 65c10-3 23-7 33-7 11 0 23 4 33 7v17c-5 8-20 17-33 22-13-5-28-14-33-22Z" />
    <path d="M33 67c-24-4-24 19 3 19m63-19c24-4 24 19-3 19M43 73h45M43 80h45M46 87h39" strokeWidth="1.5" />
    <path d="M154 101v-14c-4-4-11-12-15-19-6-10 2-14 7-7l7 9V35c0-7 9-7 9 0v21-32c0-6 9-7 9 0v31-23c0-7 9-7 9 0v26-14c0-7 9-6 9 0v34c0 6-4 10-7 13v10Z" />
  </>,
};

export function MaterialIllustration({ id, title }: { id: string; title: string }) {
  if (!Object.hasOwn(materials, id)) return null;

  return (
    <svg
      className="emergency-material-illustration"
      viewBox="0 0 220 112"
      width="100%"
      role="img"
      aria-label={`Ilustração de identificação: ${title}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {materials[id]}
    </svg>
  );
}

type RhythmId = 'fv' | 'tvsp' | 'aesp' | 'assistolia';

const traces: Record<RhythmId, string> = {
  fv: 'M0 58l10-4 6 10 6-17 8 23 7-38 9 45 9-30 8 4 7 19 12-14 8 6 9-23 8 30 10-39 7 40 8-11 9-4 8 8 11-18 5 16 8-5 10 14 8-33 9 47 12-52 7 41 10-12 9 3 8-18 5 26 9-14 9 6 8-28 8 39 12-35 8 25 10-2 7-12 11 20 8-39 10 52 8-36 9 6 7 15 12-14 10-6 9 31 8-36 8 23 11-6 12 10 8-12 12 3 8 9 9-26 7 23 10-13 8 6 10 21 8-44 10 29 9-7 10 15 8-20 9 7 9-9 8 15 11-26 9 32 10-27 9 12 6 1',
  tvsp: 'M0 70h12l9-12 12-30 10-6 11 38 10 23 12-13h12l9-12 12-30 10-6 11 38 10 23 12-13h12l9-12 12-30 10-6 11 38 10 23 12-13h12l9-12 12-30 10-6 11 38 10 23 12-13h12l9-12 12-30 10-6 11 38 10 23 12-13h12l9-12 12-30 10-6 11 38 10 23 12-13h12l9-12 12-30 10-6 11 38 10 23 12-13h45',
  aesp: 'M0 66h28q7-9 14 0h14l5 5 6-37 6 43 8-11h16q11-16 26 0h24q7-9 14 0h14l5 5 6-37 6 43 8-11h16q11-16 26 0h24q7-9 14 0h14l5 5 6-37 6 43 8-11h16q11-16 26 0h24q7-9 14 0h14l5 5 6-37 6 43 8-11h16q11-16 26 0h24q7-9 14 0h14l5 5 6-37 6 43 8-11h16q11-16 26 0h32',
  assistolia: 'M0 61h43l16-1 12 1h42l22 1 16-1h29l19-1 23 1h65l17 1 23-1h50l19-1 22 1h39l18 1 16-1h31l16-1 19 1h45',
};

const grid = [
  ...Array.from({ length: 31 }, (_, index) => `M${index * 20} 0v120`),
  ...Array.from({ length: 7 }, (_, index) => `M0 ${index * 20}h600`),
].join(' ');

export function PcrRhythmTrace({ id, title, description }: {
  id: RhythmId;
  title: string;
  description: string;
}) {
  return (
    <svg
      className="emergency-rhythm-trace"
      viewBox="0 0 600 120"
      width="100%"
      role="img"
      aria-label={`Traçado ilustrativo de ${title}. ${description}`}
      fill="none"
      stroke="currentColor"
    >
      <rect width="600" height="120" fill="currentColor" fillOpacity=".04" stroke="none" />
      <path d={grid} strokeOpacity=".20" strokeWidth="1" />
      <path d={traces[id]} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
