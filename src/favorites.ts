import { modules } from './content';
import { scales } from './scales';
import { glossaryTerms } from './starter-data';
import { legacyGlossaryFavorites } from './hospital-glossary';
import { studySectionEntries } from './features/v2/study-catalog-index';
import { vascularSearchEntries } from './features/vascular/vascular-search';
import { area3SearchEntries } from './features/area3/area3-index';
import { pathologyDictionaryHref, pathologyDictionaryTitle } from './features/knowledge/pathology-dictionary';
import { learningMaterials } from './materials';
import { apostilas } from './apostilas';

export type FavoriteEntry = { id: string; title: string; href: string; kind: string };

export const topicSlug = (title: string) => title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function topicHref(moduleId: string, title: string): string {
  const module = modules.find(item => item.id === moduleId);
  const index = module?.topics.findIndex(item => item.title === title) ?? -1;
  if (moduleId === 'escalas' && index >= 0 && index < scales.length) return `#escalas/${scales[index].id}`;
  return `#${moduleId}/${topicSlug(title)}`;
}

export function topicFavoriteId(moduleId: string, title: string): string {
  return `topic.${moduleId}.${topicSlug(title)}`;
}

export const favoriteCatalog: FavoriteEntry[] = [
  ...modules.map(module => ({ id: `module.${module.id}`, title: module.title, href: `#${module.id}`, kind: 'Módulo' })),
  ...modules.flatMap(module => module.topics.map(topic => ({ id: topicFavoriteId(module.id, topic.title), title: topic.title, href: topicHref(module.id, topic.title), kind: module.title }))),
  ...studySectionEntries.map(({ id, title, href, kind }) => ({ id, title, href, kind })),
  ...[...vascularSearchEntries, ...area3SearchEntries].map(({ href, title }) => (
    { id: href.slice(1).replaceAll('/', '.'), title, href, kind: 'Assunto' }
  )),
  ...[...learningMaterials, ...apostilas].map(({ id, title }) => (
    { id: `material.${id}`, title, href: `#biblioteca/${id}`, kind: 'PDF' }
  )),
  ...glossaryTerms.map(term => ({ id: `term.${term.id}`, title: `${term.term} — ${term.definition}`, href: `#glossario/${term.id}`, kind: 'Siglário' })),
  { id: 'tool.clinica', title: pathologyDictionaryTitle, href: pathologyDictionaryHref, kind: 'Ferramenta' },
  { id: 'tool.diluicao', title: 'Diluição', href: '#diluicao', kind: 'Ferramenta' },
  { id: 'tool.isolamento-contato', title: 'Isolamento de Contato', href: '#isolamento-contato', kind: 'Ferramenta' },
  { id: 'tool.glossario', title: 'Siglário', href: '#glossario', kind: 'Siglário' },
  { id: 'tool.primeiro-dia', title: 'Checklist do primeiro dia', href: '#primeiro-dia', kind: 'Roteiro' },
  { id: 'tool.caderno', title: 'Caderno CTI Adulto', href: '#caderno', kind: 'Leitura' },
];

export const readableFavoriteIds = [...favoriteCatalog.map(item => item.id), ...Object.keys(legacyGlossaryFavorites)];

export function normalizeFavoriteIds(ids: readonly string[]): string[] {
  return [...new Set(ids.map(id => Object.hasOwn(legacyGlossaryFavorites, id) ? legacyGlossaryFavorites[id] : id)
    .filter(id => favoriteCatalog.some(item => item.id === id)))];
}

export function findFavorites(ids: readonly string[]): FavoriteEntry[] {
  return normalizeFavoriteIds(ids).flatMap(id => {
    const entry = favoriteCatalog.find(item => item.id === id);
    return entry ? [entry] : [];
  });
}
