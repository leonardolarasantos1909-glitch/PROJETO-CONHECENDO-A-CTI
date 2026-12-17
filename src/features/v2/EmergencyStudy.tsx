import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ClipboardCheck, HeartPulse, Siren } from "lucide-react";
import { cartRoute, cartTitle } from "../crash-cart/cart-data";
import { emergencyHref, emergencyTitle, pcrStudyHref, pcrStudyTitle } from "../emergency/emergency-routes";
import "./emergency-study.css";

const groups = [
  {
    title: "Diretrizes e revisão",
    Icon: BookOpen,
    links: [
      [emergencyTitle, emergencyHref],
      [pcrStudyTitle, pcrStudyHref],
      ["Diretrizes e algoritmos de RCP · AHA 2025", "https://professional.heart.org/en/science-news/2025-aha-guidelines-for-cpr-and-ecc"],
      ["Reconhecimento da PCR, suporte básico e compressões", `${cartRoute}/revisao`],
      ["Suporte avançado, atribuições da equipe e desfibrilação", "#cardio/emergencias"],
      ["Causas reversíveis · 5 Hs e 5 Ts", "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"],
      ["Cuidados pós-PCR e registros", `${cartRoute}/revisao`],
      ["Referências bibliográficas", "#cardio/referencias"],
    ],
  },
  {
    title: "Monitorização e prática",
    Icon: Activity,
    links: [
      ["Ritmos chocáveis e não chocáveis", `${cartRoute}/revisao`],
      ["Eletrocardiograma", "#cardio/ecg"],
      ["Simulador de monitor e ritmos cardíacos", "#cardio/arritmias"],
      ["Casos clínicos simulados", "#cardio/casos"],
    ],
  },
  {
    title: "Carrinho de parada",
    Icon: ClipboardCheck,
    links: [
      [cartTitle, cartRoute],
      ["Checklist de conferência do carrinho", `${cartRoute}/checklist`],
      ["Equipamentos e materiais", `${cartRoute}/atlas`],
      ["Medicamentos estudados para PCR", `${cartRoute}/medicamentos`],
    ],
  },
] as const;

export default function EmergencyStudy() {
  return (
    <section className="v2-emergency" aria-labelledby="emergency-study-title">
      <a className="back" href="#rcp">
        <ArrowLeft size={17} aria-hidden="true" /> Voltar à RCP
      </a>
      <header className="v2-emergency-heading">
        <span className="v2-emergency-symbol"><HeartPulse size={25} aria-hidden="true" /></span>
        <div>
          <h1 id="emergency-study-title">PCR e emergências</h1>
          <p>Diretrizes, checklist do carrinho e treinamento de ritmos.</p>
        </div>
        <a className="v2-emergency-timer" href="#rcp">
          <Siren size={17} aria-hidden="true" /> Temporizador e registro de RCP
        </a>
      </header>
      <p className="v2-emergency-scope">
        Consulte o protocolo vigente da sua unidade para uso assistencial. Os simuladores e os materiais desta página são educacionais.
      </p>
      <div className="v2-emergency-grid">
        {groups.map(({ title, Icon, links }) => (
          <section className="v2-emergency-group" key={title}>
            <h2><Icon size={19} aria-hidden="true" /> {title}</h2>
            <ul>
              {links.map(([label, href]) => {
                const external = href.startsWith("https:");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {label}
                      {external ? <ArrowUpRight size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
