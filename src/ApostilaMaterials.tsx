import { ArrowUpRight, BookOpen, Download, FileText } from 'lucide-react';
import { apostilas } from './apostilas';
import { PdfOpenHelp } from './MobileInstructions';

export function ApostilaMaterials() {
  return <section className="apostila-materials pdf-materials" aria-labelledby="apostila-heading">
    <div className="eyebrow">APROFUNDE SEUS ESTUDOS</div>
    <h2 id="apostila-heading">Apostilas de estudo</h2>
    <p className="pdf-intro">Leia no aplicativo, pesquise no texto e amplie as figuras. Os PDFs do acervo seguem disponíveis para conferência e download.</p>
    <a className="secondary" href="#apostilas">Pesquisar nas cinco apostilas</a>
    <PdfOpenHelp/>
    <div className="pdf-grid">{apostilas.map(material => <article className="pdf-card apostila-card" key={material.id} id={`material-${material.id}`} tabIndex={-1} aria-label={material.title}>
      <div className="pdf-card-top"><span className="pdf-icon"><BookOpen size={25}/></span><span className="pdf-tag">APOSTILA DE ESTUDO</span></div>
      <h3>{material.title}</h3>
      <p>{material.description}</p>
      <div className="pdf-meta"><FileText size={14}/> {material.pages} páginas · PDF de {(material.bytes / 1024 / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB</div>
      <div className="pdf-actions">
        <a className="button" href={`#apostilas/${material.id}`}>Ler no app <ArrowUpRight size={15}/></a>
        <a className="pdf-open" href={`#pdf/${material.id}`} aria-label={`Abrir PDF: ${material.title} (leitor interno)`}><BookOpen size={16}/> Abrir PDF <ArrowUpRight size={15}/></a>
        <a className="pdf-open" href={material.href} download={material.downloadFilename} aria-label={`Baixar apostila: ${material.title}`}><Download size={15}/> Baixar PDF</a>
      </div>
    </article>)}</div>
    <p className="apostila-offline">A leitura nativa fica disponível offline depois da instalação do cache do aplicativo. Para guardar o PDF no dispositivo, use “Baixar PDF”.</p>
  </section>;
}

export function RelatedApostilas({ moduleId }: { moduleId: string }) {
  const related = apostilas.filter(material => material.moduleIds.includes(moduleId));
  if (!related.length) return null;
  return <section className="apostila-related" aria-label="Apostilas relacionadas ao módulo">
    <h2>Aprofunde com as apostilas</h2>
    <ul>{related.map(material => <li key={material.id}><a href={`#apostilas/${material.id}`}><FileText size={20}/><span><strong>{material.title}</strong><span>{material.pages} páginas</span></span><ArrowUpRight size={17}/><span className="sr-only">Leitura nativa</span></a></li>)}</ul>
    <a className="apostila-library-link" href="#biblioteca">Ver todas as apostilas na Biblioteca <ArrowUpRight size={14}/></a>
  </section>;
}
