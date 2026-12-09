import { describe, expect, it } from 'vitest';
import { appPdfs, findAppPdf, pdfReaderLink, validPdfPage } from './pdf-catalog';

describe('Acesso aos PDFs originais', () => {
  it('permite somente os nove documentos cadastrados', () => {
    expect(appPdfs).toHaveLength(9);
    expect(new Set(appPdfs.map(item => item.id)).size).toBe(appPdfs.length);
    expect(findAppPdf('curativos-feridas')?.pages).toBe(33);
    expect(findAppPdf('acolher-tambem-e-cuidar')?.pages).toBe(2);
    for (const id of [undefined, 'desconhecido', '__proto__', '../../outro.pdf', 'https://exemplo.com']) expect(findAppPdf(id)).toBeUndefined();
    for (const item of appPdfs) {
      expect(item.href).toMatch(/^\/materiais\/(?:(?:apostilas|carrinho)\/)?[a-z0-9-]+\.pdf$/);
      expect(pdfReaderLink(item.href)).toEqual({ href: `#pdf/${item.id}?page=1` });
    }
  });
  it('abre o leitor interno e preserva a página da referência', () => {
    expect(pdfReaderLink('/materiais/caderno-cti-adulto-digital.pdf#page=43')).toEqual({ href: `#pdf/${appPdfs.find(p=>p.href==='/materiais/caderno-cti-adulto-digital.pdf')!.id}?page=43` });
    expect(pdfReaderLink('/materiais/apostilas/cuidados-paciente-critico.pdf#page=4')).toEqual({ href: '#pdf/cuidados-paciente-critico?page=4' });
    expect(pdfReaderLink('/materiais/carrinho/planilha-carro-de-parada-adulto.pdf#page=4')).toEqual({ href: '#pdf/planilha-carro-de-parada-adulto?page=4' });
    expect(pdfReaderLink('https://www.gov.br/anvisa/')).toEqual({ href: 'https://www.gov.br/anvisa/', target: '_blank', rel: 'noopener noreferrer' });
  });
  it('aceita apenas páginas inteiras dentro do documento', () => {
    expect(validPdfPage('96', 96)).toBe(96);
    for (const value of [undefined, null, '', 'texto', '-1', '0', '97', '1.2', 'Infinity', '<script>']) expect(validPdfPage(value, 96)).toBe(1);
  });
});
