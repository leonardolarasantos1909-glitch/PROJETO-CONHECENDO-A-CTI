import { ArrowLeft, ArrowRight, HeartPulse } from "lucide-react";

const sections = [
  ["Reconhecimento da PCR", "#rcp/carrinho/revisao"],
  ["Suporte básico de vida e compressões torácicas", "#rcp/carrinho/revisao"],
  ["Suporte avançado e atribuições da equipe", "#cardio/emergencias"],
  ["Ritmos chocáveis e não chocáveis", "#cardio/arritmias"],
  ["Desfibrilação e cardioversão", "#rcp/carrinho/revisao"],
  ["Medicamentos estudados para PCR", "#rcp/carrinho/medicamentos"],
  [
    "Causas reversíveis · 5 Hs e 5 Ts",
    "https://professional.heart.org/en/science-news/2025-aha-guidelines-for-cpr-and-ecc",
  ],
  ["Cuidados pós-PCR e registros", "#rcp/carrinho/revisao"],
  ["Carrinho de parada", "#rcp/carrinho"],
  ["Checklist de conferência do carrinho", "#rcp/carrinho/checklist"],
  ["Equipamentos e materiais", "#rcp/carrinho/atlas"],
  ["Treino de ritmos e monitorização", "#cardio/arritmias"],
  ["Casos clínicos simulados", "#cardio/casos"],
  ["Referências bibliográficas", "#cardio/referencias"],
] as const;

export default function EmergencyStudy() {
  return (
    <section className="v2-emergency">
      <a className="back" href="#rcp">
        <ArrowLeft size={17} aria-hidden="true" /> Voltar à PCR
      </a>
      <header className="v2-emergency-heading">
        <HeartPulse size={32} aria-hidden="true" />
        <h1>PCR e emergências</h1>
        <p>Consulta, revisão e exercícios educacionais.</p>
      </header>
      <div className="v2-emergency-grid">
        {sections.map(([label, href]) => (
          <a
            className="panel"
            key={label}
            href={href}
            target={href.startsWith("https:") ? "_blank" : undefined}
            rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}
          >
            {label}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
