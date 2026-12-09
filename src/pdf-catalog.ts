import { learningMaterials } from './materials';
import { apostilas } from './apostilas';
import { cart, cartSourceHref } from './features/crash-cart/cart-data';

export type AppPdf = { id: string; title: string; href: string; pages: number; filename: string };

export const appPdfs: AppPdf[] = [
  ...learningMaterials.map(item => ({ id: item.id, title: item.title, href: item.href, pages: item.pages, filename: item.originalFilename })),
  ...apostilas.map(item => ({ id: item.id, title: item.title, href: item.href, pages: item.pages, filename: item.downloadFilename })),
  { id: 'planilha-carro-de-parada-adulto', title: 'Anexo 25 · Planilha Carro de Parada Adulto', href: cartSourceHref, pages: 4, filename: cart.fonte },
];

export function findAppPdf(id: string | undefined): AppPdf | undefined {
  return appPdfs.find(item => item.id === id);
}

export function validPdfPage(value: unknown, total: number): number {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 && page <= total ? page : 1;
}

/** Route known documents to the internal reader and preserve reference pages. */
export function pdfReaderLink(href: string): { href: string; target?: '_blank'; rel?: string } {
  const [path, fragment] = href.split('#');
  const document = appPdfs.find(item => item.href === path);
  if (!document) return { href, target: '_blank', rel: 'noopener noreferrer' };
  const page = validPdfPage(new URLSearchParams(fragment).get('page'), document.pages);
  return { href: `#pdf/${document.id}?page=${page}` };
}
