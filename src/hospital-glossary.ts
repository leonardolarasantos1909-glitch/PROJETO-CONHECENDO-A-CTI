import transcription from './data/glossario-hospital.txt?raw';
import confirmation from './data/siglario-confirmacao.json';

export type GlossarySpecialty = 'cardio';

export type GlossaryTerm = {
  id: string;
  term: string;
  aliases: string[];
  definition: string;
  href?: string;
  sourceLabel: string;
  sourcePage?: number;
  reviewNote?: string;
  supplement?: string;
  reference?: { label: string; href: string };
  group: string;
  specialty?: GlossarySpecialty;
};

export const glossarySource = {
  label: 'Transcrição fornecida para o projeto; fonte indicada: glossário no Google Looker Studio',
  href: 'https://datastudio.google.com/u/0/reporting/43feb19a-9a1e-41e5-b86a-2dd1914020ea/page/p_tx8e7de5fd',
};

export const cardioGlossarySource = {
  label: 'CTI Cardio · Glossário',
  href: '#cardio/glossario',
};

export const vascularGlossarySource = { label: 'CTI Conecta · Acessos Vasculares', href: '#acessos-vasculares/atlas/powerpicc' };

// Only acronym matches with the same meaning in the original transcription.
const sharedCardioTerms = new Set([
  'SCA', 'IAM', 'IAMCSST', 'IAMSSST', 'IC', 'EAP', 'PCR', 'FV', 'TV', 'TSV',
  'BAV', 'AESP', 'PAM', 'PVC', 'CVC', 'TEP',
]);

// CTI_Conecta_Modulo_Cardio.md, seção 14.
const newCardioTerms = [
  ['ICFEr', 'IC com fração de ejeção reduzida'],
  ['FEVE', 'fração de ejeção do ventrículo esquerdo'],
  ['RCP', 'ressuscitação cardiopulmonar'],
  ['RCE', 'retorno da circulação espontânea'],
  ['DEA', 'desfibrilador externo automático'],
  ['FA', 'fibrilação atrial'],
  ['PAI', 'pressão arterial invasiva'],
  ['PAS', 'pressão sistólica'],
  ['PAD', 'pressão diastólica'],
  ['DC', 'débito cardíaco'],
  ['VS', 'volume sistólico'],
  ['SC', 'superfície corporal'],
  ['BIA', 'balão intra-aórtico'],
  ['ECMO VA', 'oxigenação por membrana extracorpórea venoarterial'],
  ['CRM', 'cirurgia de revascularização miocárdica'],
  ['CEC', 'circulação extracorpórea'],
  ['TAVI', 'implante transcateter de valva aórtica'],
  ['CDI', 'cardiodesfibrilador implantável'],
  ['SBAR', 'situação, breve histórico, avaliação, recomendação/solicitação'],
] as const;

const reviewNotes: Record<string, string> = {
  MSSA: 'A redação mantida traz “resistant” em inglês e “sensível” em português na mesma definição.',
  SIRS: 'Confirmar com o responsável a correspondência entre esta sigla e a expansão enviada.',
  PPlato: 'Conferir a expressão “Pressão de Plantô” na transcrição. O texto enviado foi preservado.',
  VEF1: 'Conferir a expressão de tempo “minuto 1” com a fonte. O texto enviado foi preservado.',
  ECOG: 'Conferir a repetição “Cooperative Cooperative” na transcrição.',
  KeV: 'Conferir a correspondência entre a sigla e a unidade informada na fonte.',
  MeV: 'Conferir a correspondência entre a sigla e a unidade informada na fonte.',
  'AC + D': 'Conferir a grafia dos nomes e a composição informada com o responsável pelo material; não usar como orientação de tratamento.',
  FOLFIRI: 'Conferir a grafia dos nomes e a composição informada com o responsável pelo material; não usar como orientação de tratamento.',
  'R-CHOP': 'O complemento fornecido menciona cinco medicamentos, enquanto a lista recebida contém quatro. Nenhum componente foi acrescentado.',
  'R-CVP': 'Conferir a composição informada com o responsável pelo material. Nenhum componente foi acrescentado ao texto enviado.',
};

type SuppliedUpdate = { term: string; definition: string; supplement?: string; reference?: { label: string; href: string } };
const suppliedUpdates: Record<string, SuppliedUpdate> = confirmation.entries;
export const glossaryConfirmationLabel = confirmation.sourceLabel;

// Related learning screens only; these links do not validate the transcription.
const related: Record<string, string> = {
  AVP: '#dispositivos', BH: '#rotinas', BHP: '#rotinas', BHT: '#rotinas', BI: '#equipamentos',
  BIPAP: '#equipamentos', CNAF: '#equipamentos', CPAP: '#equipamentos', CTI: '#acolhimento', CTIA: '#acolhimento',
  CVA: '#dispositivos', CVC: '#dispositivos', CVD: '#dispositivos', EPI: '#acolhimento', EVA: '#escalas',
  FC: '#equipamentos', FiO2: '#equipamentos', FR: '#equipamentos', GCS: '#escalas', PA: '#equipamentos',
  PAM: '#equipamentos', PEEP: '#equipamentos', PICC: '#dispositivos', RASS: '#escalas',
  SNE: '#dispositivos', SNG: '#dispositivos', SVA: '#dispositivos', SVD: '#dispositivos',
  SpO2: '#equipamentos', TET: '#dispositivos', TOT: '#dispositivos', TQT: '#dispositivos', VM: '#equipamentos',
};

const lines = transcription.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
const pairs: { term: string; definition: string }[] = [];
const displacedDefinition = 'Tangente externa';
for (let i = 0; i < lines.length;) {
  if (lines[i] === 'TG EXT' && lines[i + 1] === 'TS') {
    if (lines.filter(line => line === displacedDefinition).length !== 1) throw new Error('Conferir o trecho deslocado de TG EXT na transcrição.');
    pairs.push({ term: lines[i], definition: displacedDefinition });
    i += 1;
  } else if (lines[i] === displacedDefinition && lines[i - 1] === 'Volume corpuscular médio') {
    i += 1;
  } else {
    if (!lines[i + 1]) throw new Error(`Definição ausente na transcrição: ${lines[i]}`);
    pairs.push({ term: lines[i], definition: lines[i + 1] });
    i += 2;
  }
}

function termSlug(term: string): string {
  return term.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'termo';
}

function termGroup(term: string): string {
  const initial = term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().charAt(0);
  return /[0-9]/.test(initial) ? '0–9' : /[A-Z]/.test(initial) ? initial : 'O';
}

const ids = new Map<string, number>();
const originalGlossaryTerms: GlossaryTerm[] = pairs.map(({ term, definition }) => {
  const update = Object.hasOwn(suppliedUpdates, term) ? suppliedUpdates[term] : undefined;
  const visibleTerm = update?.term ?? term;
  // IDs remain based on the original transcription, preserving saved links and favorites.
  const base = termSlug(term);
  const count = (ids.get(base) ?? 0) + 1;
  ids.set(base, count);
  const supplement = term === 'IC'
    ? [update?.supplement, 'No CTI Cardio, IC também significa índice cardíaco. Explicite o contexto.'].filter(Boolean).join(' ')
    : update?.supplement;
  return {
    id: count === 1 ? base : `${base}-${count}`,
    term: visibleTerm, definition: update?.definition ?? definition, aliases: visibleTerm === term ? [] : [term],
    href: Object.hasOwn(related, term) ? related[term] : undefined,
    sourceLabel: update ? glossaryConfirmationLabel : glossarySource.label,
    reviewNote: Object.hasOwn(reviewNotes, term) ? reviewNotes[term] : undefined,
    supplement,
    reference: update?.reference,
    group: term === 'ºC' ? 'C' : termGroup(visibleTerm),
    specialty: sharedCardioTerms.has(term) ? 'cardio' : undefined,
  };
});

export const glossaryTerms: GlossaryTerm[] = [
  ...originalGlossaryTerms,
  ...newCardioTerms.map(([term, definition]): GlossaryTerm => ({
    id: `cardio-${termSlug(term)}`,
    term,
    definition,
    aliases: [],
    group: termGroup(term),
    sourceLabel: cardioGlossarySource.label,
    specialty: 'cardio',
  })),
  {
    id: 'powerpicc', term: 'PowerPICC®', aliases: ['Power PICC', 'PowerPICC SOLO 2', 'PowerPICC Provena', 'PowerPICC SV'],
    definition: 'Família BD de cateteres centrais de inserção periférica com apresentações compatíveis com injeção sob pressão. Confirme o modelo, a referência e o lúmen autorizado na documentação do fabricante.',
    href: vascularGlossarySource.href, sourceLabel: vascularGlossarySource.label, group: 'P',
  },
];

const normalize = (value: string) => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/\s*([+/*.-])\s*/g, '$1').replace(/\s+/g, ' ').trim();

/** Search the supplied text locally, preserving meaningful punctuation and case. */
export function filterGlossary(query: string, specialty?: GlossarySpecialty): GlossaryTerm[] {
  const terms = specialty ? glossaryTerms.filter(item => item.specialty === specialty) : glossaryTerms;
  const normalized = normalize(query);
  if (!normalized) return terms;
  const words = normalized.split(' ');
  return terms.filter(item => {
    const text = normalize([item.term, ...item.aliases, item.definition, item.supplement ?? ''].join(' '));
    return words.every(word => text.includes(word));
  }).sort((a, b) => {
    const rank = (item: GlossaryTerm) => item.term === query.trim() ? 4 : normalize(item.term) === normalized ? 3 : normalize(item.term).startsWith(normalized) ? 2 : 0;
    return rank(b) - rank(a);
  });
}

/** Migrate only known old bookmarks, never infer equivalence from similar siglas. */
export const legacyGlossaryFavorites: Record<string, string> = {
  'term.glasgow': 'term.gcs',
  'term.bps': 'tool.glossario', 'term.diurese': 'tool.glossario', 'term.pai': 'tool.glossario',
  'term.painad': 'tool.glossario', 'term.perfusao': 'tool.glossario', 'term.pni': 'tool.glossario',
  'term.pop': 'tool.glossario', 'term.sbar': 'tool.glossario',
};
