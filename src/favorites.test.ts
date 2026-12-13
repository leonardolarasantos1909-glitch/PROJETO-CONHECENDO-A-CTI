import { describe, expect, it } from 'vitest';
import { favoriteCatalog, findFavorites, topicFavoriteId, topicHref, topicSlug, normalizeFavoriteIds } from './favorites';
import { modules } from './content';
import { glossaryTerms } from './starter-data';
import { studySectionEntries } from './features/v2/study-catalog-index';
import { searchIndex } from './search';

describe('Favoritos e atalhos de conteúdo', () => {
  it('abre a aba exata de uma escala e o tópico exato de um módulo', () => {
    expect(topicHref('escalas', 'RASS')).toBe('#escalas/rass');
    expect(topicHref('equipamentos', 'Ventilador mecânico')).toBe('#equipamentos/ventilador-mecanico');
    expect(topicSlug('Higiene, conforto e mobilização')).toBe('higiene-conforto-e-mobilizacao');
  });

  it('mantém um catálogo único com destinos existentes, sem usar URLs salvas pelo navegador', () => {
    expect(new Set(favoriteCatalog.map(item => item.id)).size).toBe(favoriteCatalog.length);
    for (const item of favoriteCatalog) {
      expect(item.title).toBeTruthy();
      if (item.id.startsWith('section.')) {
        expect(studySectionEntries.find(section => section.id === item.id)?.href).toBe(item.href);
        continue;
      }
      if (/^(material\.|acessos-vasculares\.|area-3\.|tool\.(clinica|diluicao|isolamento-contato)$)/.test(item.id)) {
        expect(searchIndex.find(entry => entry.id === item.id)?.href).toBe(item.href);
        continue;
      }
      const [route, target] = item.href.slice(1).split('/');
      if (route === 'glossario') { if (target) expect(glossaryTerms.some(term => term.id === target)).toBe(true); }
      else if (route === 'caderno' || route === 'primeiro-dia') expect(target).toBeUndefined();
      else {
        const module = modules.find(entry => entry.id === route);
        expect(module).toBeDefined();
        if (target && route === 'escalas') expect(['eva', 'bps', 'painad', 'rass', 'escala-de-coma-de-glasgow']).toContain(target);
        else if (target) expect(module!.topics.some(topic => topicSlug(topic.title) === target)).toBe(true);
      }
    }
    const known = topicFavoriteId('equipamentos', 'Monitor multiparamétrico');
    const entries = findFavorites(['javascript:alert(1)', known, 'term.spo2']);
    expect(entries.map(entry => entry.id)).toEqual([known, 'term.spo2']);
    expect(entries[0].href).toBe('#equipamentos/monitor-multiparametrico');
    expect(entries[1].href).toBe('#glossario/spo2');
  });
  it('preserva favoritos ao substituir o glossário sem confundir PAI com PAI + CD', () => {
    expect(normalizeFavoriteIds(['module.acolhimento', 'term.glasgow', 'term.pai', 'term.bps', 'term.spo2', 'term.nao-existe', 'term.pai']))
      .toEqual(['module.acolhimento', 'term.gcs', 'tool.glossario', 'term.spo2']);
    expect(findFavorites(['term.pai'])[0].href).toBe('#glossario');
  });

});
