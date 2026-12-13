import { describe, expect, it } from 'vitest';
import { normalizeSearch, searchContent, searchIndex } from './search';
import { modules } from './content';
import { topicSlug } from './favorites';
import { glossaryTerms } from './starter-data';
import { learningMaterials } from './materials';
import { apostilas } from './apostilas';
import { caseStudies } from './cases';
import { area3SearchEntries } from './features/area3/area3-index';
import { cartItems, cartRoute } from './features/crash-cart/cart-data';
import { supplementalScaleEntries } from './features/scale-assessment/assessment-index';
import { vascularSearchEntries } from './features/vascular/vascular-search';
import { studySectionEntries } from './features/v2/study-catalog-index';

describe('Busca por nome e assunto', () => {
  it('prioriza o conteúdo específico para nomes, siglas e aliases', () => {
    expect(searchContent('PAV')[0].href).toBe('#rotinas/bundle-de-prevencao-da-pav');
    expect(searchContent('bundle de PAV')[0].href).toBe('#rotinas/bundle-de-prevencao-da-pav');
    expect(searchContent('RASS')[0].href).toBe('#escalas/rass');
    expect(searchContent('Escala Visual Analógica')[0].href).toBe('#escalas/eva');
    expect(searchContent('SNE')[0].href).toBe('#glossario/sne');
    expect(searchContent('SPO2')[0].href).toBe('#glossario/spo2');
    expect(searchContent('SpO₂')).toEqual(searchContent('spo2'));
    expect(searchContent('avp')[0].href).toBe('#glossario/avp');
    expect(searchContent('avp').some(item => item.href === '#rotinas/bundle-de-prevencao-da-pav')).toBe(false);
  });

  it('aceita acentos, pontuação, espaços e palavras em outra ordem sem exigir a frase completa', () => {
    expect(normalizeSearch('  SpO₂ — CÂNULA  ')).toBe('spo2 canula');
    expect(searchContent('CÂNULA NASAL DE ALTO FLUXO')[0].href).toBe('#equipamentos/canula-nasal-de-alto-fluxo');
    expect(searchContent('alto fluxo canula')[0].href).toBe('#equipamentos/canula-nasal-de-alto-fluxo');
    expect(searchContent('PAV cuff').map(item => item.href)).toContain('#rotinas/bundle-de-prevencao-da-pav');
    expect(searchContent('oral higiene')[0].href).toBe('#rotinas/bundle-de-prevencao-da-pav');
    expect(searchContent('  CVC  ')).toEqual(searchContent('cvc'));
    expect(searchContent('monitor-multiparametrico')).toEqual(searchContent('monitor multiparamétrico'));
  });

  it('leva aos PDFs, ferramentas e casos pelos destinos internos corretos', () => {
    expect(searchContent('Medicações e Bombas de Infusão')[0].href).toBe('#biblioteca/medicacoes-bombas-infusao');
    expect(searchContent('Caderno de bolso para imprimir')[0].href).toBe('#biblioteca/caderno-bolso');
    expect(searchContent('livro')[0].href).toBe('#caderno');
    expect(searchContent('meus favoritos')[0].href).toBe('#favoritos');
    expect(searchContent('checklist')[0].href).toBe('#primeiro-dia');
    expect(searchContent('A sonda está liberada para uso?')[0].href).toBe('#quiz/duvida-sobre-sonda');
  });

  it('localiza o Dicionário de Patologias pelo nome e pelos termos anteriores', () => {
    for (const query of ['Dicionário de Patologias', 'DOENCAS', 'Dicionário de Doenças', 'Enciclopédia clínica']) {
      expect(searchContent(query)[0]).toMatchObject({
        id: 'tool.clinica', title: 'Dicionário de Patologias', href: '#clinica',
      });
    }
  });

  it('prioriza palavras inteiras e mantém a busca por parte do nome', () => {
    const painResults = searchContent('dor');
    expect(painResults[0].href).toMatch(/^#(?:escalas(?:\/|$)|glossario\/(?:eva|bps|painad)$)/);
    expect(painResults.findIndex(item => item.href === '#escalas/eva')).toBeLessThan(painResults.findIndex(item => item.title === 'Ventilador mecânico'));
    expect(searchContent('canu')[0].href).toBe('#equipamentos/canula-nasal-de-alto-fluxo');
    expect(searchContent('infus').some(item => item.title.includes('infusão'))).toBe(true);
  });

  it('não lista resultados sem termo e não inventa respostas para consultas desconhecidas', () => {
    for (const query of ['', '   ', '!!!', 'inexistentezzz', '<script>alert(1)</script>']) expect(searchContent(query)).toEqual([]);
    const results = searchContent('dor');
    expect(results.length).toBeGreaterThan(5);
    expect(new Set(results.map(item => item.id)).size).toBe(results.length);
    expect(searchContent('dor')).toEqual(results);
  });

  it('indexa cada nome do catálogo uma vez e mantém todos os destinos dentro do app', () => {
    expect(new Set(searchIndex.map(item => item.id)).size).toBe(searchIndex.length);
    expect(searchIndex.filter(item => item.kind === 'Módulo')).toHaveLength(modules.length);
    expect(searchContent('derivacao ventricular externa')[0]?.href).toBe('#neuro');
    expect(searchContent('simulador de ECG')[0]?.href).toBe('#cardio');
    const materialIds = [...learningMaterials, ...apostilas].map(item => item.id);
    expect(searchIndex.filter(item => item.kind === 'PDF').map(item => item.id)).toEqual(materialIds.map(id => `material.${id}`));
    expect(searchContent('quem ama acolhe')[0]?.href).toBe('#biblioteca/acolher-tambem-e-cuidar');
    expect(searchIndex.filter(item => item.kind === 'Caso simulado')).toHaveLength(5);
    for (const item of searchIndex) {
      expect(item.title).toBeTruthy();
      expect(item.description).toBeTruthy();
      expect(item.external).not.toBe(true);
      expect(item.href).toMatch(/^#[a-z0-9-]+(?:\/[a-z0-9-]+){0,3}$/);
      const [route, target] = item.href.slice(1).split('/');
      if (route === 'glossario') { if (target) expect(glossaryTerms.some(term => term.id === target)).toBe(true); }
      else if (route === 'biblioteca') { if (target) expect(materialIds).toContain(target); }
      else if (route === 'quiz') { if (target) expect(caseStudies.some(studyCase => studyCase.id === target)).toBe(true); }
      else if (route === 'area-3' && target) expect(area3SearchEntries.some(entry => entry.href === item.href)).toBe(true);
      else if (route === 'acessos-vasculares' && target) expect(vascularSearchEntries.some(entry => entry.href === item.href)).toBe(true);
      else if (studySectionEntries.some(entry => entry.id === item.id)) expect(studySectionEntries.some(entry => entry.id === item.id && entry.href === item.href)).toBe(true);
      else if (route === 'calculadora') expect(['pam','balance','urine','drip','microdrops','convert','infusion','math']).toContain(target);
      else if (route === 'rcp' && target) expect(item.href === cartRoute || cartItems.some(entry => `${cartRoute}/atlas/${entry.id}` === item.href)).toBe(true);
      else if (['caderno', 'primeiro-dia', 'favoritos', 'clinica', 'diluicao', 'integracao', 'rcp', 'cti-virtual', 'isolamento-contato'].includes(route)) expect(target).toBeUndefined();
      else {
        const module = modules.find(entry => entry.id === route);
        expect(module).toBeDefined();
        if (target && route === 'escalas' && (['eva', 'bps', 'painad', 'rass', 'avaliacao-completa'].includes(target) || supplementalScaleEntries.some(({ id }) => id === target))) continue;
        if (target) expect(module!.topics.some(topic => topicSlug(topic.title) === target)).toBe(true);
      }
    }
  });

  it('leva a equipamentos, agentes, doenças, alarmes e precauções do CTI Área 3', () => {
    expect(searchContent('prismax')[0]?.href).toBe('#area-3/terapias/prismax');
    expect(searchContent('lesao renal aguda')[0]?.href).toBe('#area-3/nefrologia/lra');
    expect(searchContent('CÂNDIDA AURIS').map(item => item.href)).toContain('#area-3/atlas/candida-auris');
    expect(searchContent('pressao transmembrana').map(item => item.href)).toContain('#area-3/ferramentas/alarmes');
    expect(searchContent('precaucao para goticulas')[0]?.href).toBe('#area-3/precaucoes/goticulas');
  });

  it('encontra escalas complementares e a avaliação completa', () => {
    expect(searchContent('EVN')[0]?.href).toBe('#escalas/evn');
    expect(searchContent('GCS-P').map(item => item.href)).toContain('#escalas/glasgow-pupilar');
    expect(searchContent('avaliacao multiescalas')[0]?.href).toBe('#escalas/avaliacao-completa');
  });

  it('localiza o carrinho e cada registro separado pelo código e nome originais', () => {
    expect(searchContent('CARRO DE PARADA')[0]?.href).toBe(cartRoute);
    expect(searchContent('4254').filter(item => item.id.startsWith('cart.')).map(item => item.href).sort()).toEqual([
      `${cartRoute}/atlas/gaveta-3-kit-06`, `${cartRoute}/atlas/lateral-1-01`, `${cartRoute}/atlas/superior-18`,
    ]);
    expect(searchContent('lâmina p/ laringoscópio curva nº 5').map(item => item.href)).toContain(`${cartRoute}/atlas/superior-04`);
    expect(searchIndex.filter(item => item.id.startsWith('cart.'))).toHaveLength(108);
  });
  it('encontra o Siglário pelo nome novo e pelo nome anterior', () => {
    for (const query of ['Siglário', 'siglario', 'glossario']) {
      expect(searchContent(query)[0].title).toBe('Siglário');
      expect(searchContent(query)[0].href).toBe('#glossario');
    }
    expect(searchIndex.filter(item => item.kind === 'Siglário')).toHaveLength(glossaryTerms.length);
    expect(searchIndex.some(item => item.kind as string === 'Glossário')).toBe(false);
  });

});
