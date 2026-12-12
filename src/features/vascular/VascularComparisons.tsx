import { useId } from "react";
import { ArrowUpRight, GitCompareArrows } from "lucide-react";
import { VascularArt } from "./VascularArt";
import { vascularDevices, vascularDeviceHref } from "./vascular-devices";
import "./vascular-comparisons.css";

const comparisonRoute = "#acessos-vasculares/comparadores";

const comparisons = [
  {
    id: "picc-midline", title: "PICC × Midline", pair: ["picc", "midline"], labels: ["PICC", "Midline"],
    focus: "Os dois podem entrar em uma veia do braço. A ponta documentada distingue o PICC central do Midline periférico e orienta a escolha de terapias compatíveis.",
  },
  {
    id: "picc-cvc", title: "PICC × CVC", pair: ["picc", "cvc-duplo"], labels: ["PICC", "CVC não tunelizado"],
    focus: "Ambos oferecem acesso central. O PICC entra por uma veia periférica. O CVC não tunelizado deste exemplo entra diretamente por uma veia central, conforme o planejamento registrado.",
  },
  {
    id: "cvc-shilley", title: "CVC × Shilley", pair: ["cvc-duplo", "shilley"], labels: ["CVC não tunelizado", "Cateter Shilley"],
    focus: "Duas extensões podem aparecer nos dois dispositivos. O Shilley é um cateter não tunelizado para terapia renal substitutiva, com vias destinadas à retirada e ao retorno de sangue no circuito.",
  },
  {
    id: "shilley-permcath", title: "Shilley × Permcath", pair: ["shilley", "permcath"], labels: ["Cateter Shilley", "Permcath"],
    focus: "Os dois são acessos dialíticos. O Permcath percorre um túnel subcutâneo com cuff, enquanto o Shilley tem trajeto não tunelizado. Confira no registro a ponta planejada para a rota e o modelo.",
  },
  {
    id: "hickman-permcath", title: "Hickman × Permcath", pair: ["hickman", "permcath"], labels: ["Hickman", "Permcath"],
    focus: "Túnel e cuff podem estar presentes nos dois. Hickman é voltado a terapias intravenosas centrais. Permcath é destinado à hemodiálise. A indicação documentada e o modelo confirmam a diferença.",
  },
  {
    id: "hickman-port-a-cath", title: "Hickman × Port-a-Cath", pair: ["hickman", "port-a-cath"], labels: ["Hickman", "Port-a-Cath"],
    focus: "O Hickman mantém um segmento externo acessível. O Port-a-Cath tem reservatório sob a pele e apresenta conexão externa apenas quando acessado. O cuidado do sítio acompanha essa diferença.",
  },
  {
    id: "fav-eav", title: "FAV × EAV", pair: ["fav", "eav"], labels: ["Fístula arteriovenosa", "Enxerto arteriovenoso"],
    focus: "A fístula conecta vasos próprios. O enxerto usa um conduto implantado entre artéria e veia. O frêmito sugere fluxo em ambos. A documentação cirúrgica esclarece o tipo e o trajeto.",
  },
  {
    id: "avp-pai", title: "AVP × PAI", pair: ["avp", "pai-radial"], labels: ["Acesso venoso periférico", "Linha arterial radial"],
    focus: "O AVP admite terapia intravenosa compatível com via periférica. A linha arterial radial usa um sistema de monitorização de pressão e permite coletas conforme o protocolo. Identifique a linha arterial de ponta a ponta e mantenha-a reservada à sua indicação.",
  },
  {
    id: "venoso-arterial", title: "Venoso × Arterial", pair: ["avp", "pai-radial"], labels: ["Via venosa", "Via arterial"],
    focus: "Os desenhos usam AVP e linha arterial radial como exemplos. O tipo de vaso e a finalidade registrada orientam o uso. Cor do sangue e aparência do conector ficam sujeitas a variação. Diante de dúvida, confirme a documentação e rastreie a linha com a equipe.",
  },
  {
    id: "picc-powerpicc", title: "PICC convencional × PowerPICC", pair: ["picc", "powerpicc"], labels: ["PICC convencional", "PowerPICC®"],
    focus: "O PowerPICC é uma família de PICCs com apresentações avaliadas para injeção sob pressão. Cada utilização depende da autorização para o modelo, código REF e lúmen específicos. A cor roxa e o termo PICC, isoladamente, deixam essa autorização indeterminada.",
  },
  {
    id: "powerpicc-midline", title: "PowerPICC × Midline", pair: ["powerpicc", "midline"], labels: ["PowerPICC®", "Midline"],
    focus: "A entrada pode ser semelhante, mas a ponta do PowerPICC tem posição central documentada e o Midline permanece periférico. A elegibilidade para injeção sob pressão é uma autorização adicional, específica do produto e do lúmen.",
  },
  {
    id: "powerpicc-cvc", title: "PowerPICC × CVC", pair: ["powerpicc", "cvc-duplo"], labels: ["PowerPICC®", "CVC não tunelizado"],
    focus: "O PowerPICC é um CVC inserido pela periferia. O CVC não tunelizado ilustrado tem entrada central direta. Para contraste sob pressão, ambos exigem confirmação de autorização do fabricante para o modelo e o lúmen utilizados.",
  },
  {
    id: "powerpicc-shilley", title: "PowerPICC × Shilley", pair: ["powerpicc", "shilley"], labels: ["PowerPICC®", "Cateter Shilley"],
    focus: "O PowerPICC oferece acesso central com eventual autorização específica para injeção sob pressão. O Shilley conecta a circulação ao circuito dialítico. Fluxo dialítico e compatibilidade com contraste sob pressão são propriedades distintas.",
  },
] as const;

export const vascularComparisonIndex = comparisons.map(({ id, title }) => ({ id, title }));

type Comparison = (typeof comparisons)[number];

function ComparisonBody({ comparison }: { comparison: Comparison }) {
  const devices = comparison.pair.flatMap((id) => vascularDevices.filter((device) => device.id === id));
  const [first, second] = devices;
  if (!first || !second) return null;

  const rows = [
    { label: "Inserção", cells: [first.insertion, second.insertion] },
    { label: "Posição da ponta ou do trajeto", cells: [first.tip, second.tip] },
    { label: "Finalidade", cells: [first.purpose, second.purpose] },
    { label: "Características visuais", cells: [first.physical, second.physical] },
    { label: "Cuidados de enfermagem", cells: [first.care, second.care] },
    { label: "Como confirmar", cells: [first.identification, second.identification] },
  ];

  return (
    <article className="vascular-comparison-body">
      <h3>{comparison.title}</h3>
      <p className="vascular-comparison-focus">{comparison.focus}</p>
      <div className="vascular-comparison-split">
        {devices.map(({ id }, index) => (
          <div className="vascular-comparison-device" key={id}>
            <h4>{comparison.labels[index]}</h4>
            <VascularArt id={id} title={`Esquema de ${comparison.labels[index]}`} compact />
            <a href={vascularDeviceHref(id)} aria-label={`Abrir ficha de ${comparison.labels[index]}`}>
              Consultar ficha <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
      <div className="vascular-comparison-rows">
        {rows.map(({ label, cells }) => (
          <section className="vascular-comparison-row" key={label} aria-label={label}>
            <h4>{label}</h4>
            <div className="vascular-comparison-split">
              {cells.map((cell, index) => (
                <p key={comparison.pair[index]}>
                  <strong>{comparison.labels[index]}</strong>
                  {cell}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

export function VascularComparisons({ item }: { item?: string }) {
  const id = useId();
  const comparison = comparisons.find(({ id }) => id === item) ?? comparisons[0];

  return (
    <section className="vascular-comparison" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}><GitCompareArrows size={22} aria-hidden="true" /> Comparadores de acessos</h2>
      <label htmlFor={id} className="vascular-comparison-picker">
        Selecione uma comparação
        <select id={id} value={comparison.id} onChange={(event) => { window.location.hash = `${comparisonRoute}/${event.target.value}`; }}>
          {comparisons.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>
      <ComparisonBody comparison={comparison} />
    </section>
  );
}
