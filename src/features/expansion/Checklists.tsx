import { useState } from "react";

type ChecklistSection = { title: string; items: readonly string[] };
const box = [
  "Cama preparada e zeragem para pesagem conferida", "Bolsa-válvula-máscara montada e testada", "Monitor, cabos e sensores conferidos",
  "Bombas compatíveis com o plano simulado", "Campainha acessível", "Fonte de oxigênio disponível", "Sistema de aspiração conferido",
  "Materiais de higiene", "Materiais de glicemia capilar", "Recipiente de perfurocortantes", "EPIs do cenário", "Materiais de aspiração",
  "Materiais de conexão vascular", "Materiais de admissão", "Manutenção dos equipamentos conferida",
];
const receiving = [
  "Alergias e histórico de via aérea difícil", "Metas pressóricas e de saturação prescritas", "Dor, RASS, sedação e analgesia",
  "Dieta e eliminações", "Acessos, sondas, drenos e curativos", "Cabeceira e posicionamento previstos",
  "Profilaxias registradas no plano", "Pertences e pendências", "Comunicação entre técnico, enfermeiro, médico e fisioterapeuta",
];
const admissions: Record<string, ChecklistSection[]> = Object.fromEntries(Object.entries({
  "Paciente clínico": ["Monitorização não invasiva", "Sensor de oximetria", "Materiais de avaliação inicial"],
  "Cirurgia cardíaca": ["Ventilador e materiais previstos", "Cabos de PAM e PVC", "Materiais do sistema de drenagem", "Gerador e bateria de marcapasso quando previstos", "Manta térmica e régua de nível quando indicadas"],
  "Cirurgia neurológica": ["Ventilador e materiais previstos", "Régua graduada quando indicada", "Glasgow e monitorização", "Materiais de monitorização intracraniana e DVE conforme plano"],
  "Cirurgia geral": ["Ventilador e materiais previstos", "Monitorização hemodinâmica", "Materiais de drenos conforme plano", "Cuidados do pós-operatório discutidos com a equipe"],
}).map(([title, items]) => [title, [
  { title: "Preparação geral do box", items: box },
  { title: "Equipamentos do perfil", items },
  { title: "Recebimento e avaliação inicial", items: receiving },
]]));

const goals = [
  "Segurança do paciente", "Dor, sedação e delirium", "Hemodinâmica e perfusão", "Ventilação e desmame", "Mobilização e lesão por pressão",
  "Nutrição, eliminações e balanço hídrico", "Infecção, sepse e antibioticoterapia", "Dispositivos invasivos", "Profilaxia de tromboembolismo",
  "Medicações, exames e procedimentos", "Participação familiar", "Apoio psicológico e social", "Pendências para o próximo turno",
];
const rounds = {
  "Manhã": [{ title: "Discutir as metas simuladas", items: goals }],
  "Noite": [{ title: "Revisar as metas simuladas", items: goals }],
};
const transfer = [
  "Destino e equipe receptora confirmados", "Identificação fictícia conferida", "Pertences conferidos",
  "Dispositivos e documentação conferidos", "Exames e prescrição vigente comunicados",
  "Condições do transporte acordadas", "Orientações e pendências transmitidas",
];
const transitions = {
  "Alta para internação": [{ title: "Conferência antes da saída", items: transfer }],
  "Alta hospitalar": [{ title: "Conferência de alta", items: [...transfer, "Compreensão das orientações verificada no exercício"] }],
  "Transferência externa": [{ title: "Preparação e comunicação", items: [...transfer, "Plano para intercorrências discutido no cenário"] }],
  "Transporte intra-hospitalar": [{ title: "Ida e retorno", items: [...transfer, "Retorno e registro fictício planejados"] }],
  "Cuidados pós-óbito": [{ title: "Conferência com a equipe", items: ["Fluxo validado pela equipe", "Cuidados e documentação fictícios conferidos", "Pertences e encaminhamento comunicados"] }],
};

const descriptions = {
  admissao: "O monitor reúne sinais e tendências. A bolsa-válvula-máscara, a aspiração e a fonte de oxigênio integram a preparação de emergência. As bombas e os acessórios dependem da terapia prevista no cenário e da validação local.",
  round: "Exercício de discussão de metas. A equipe define e reavalia os objetivos conforme o cenário, o plano de cuidados e suas atribuições.",
  alta: "Organize a continuidade do cuidado no exercício. Use o SBAR para transmitir condições, dispositivos e pendências ao destino.",
};

type ChecklistKind = keyof typeof descriptions;
type Mark = "" | "Conferido" | "Pendente" | "Não aplicável";

export function Checklists({ kind }: { kind: ChecklistKind }) {
  const profiles: Record<string, ChecklistSection[]> = kind === "admissao" ? admissions : kind === "round" ? rounds : transitions;
  const [profile, setProfile] = useState(Object.keys(profiles)[0]);
  const [allMarks, setAllMarks] = useState<Record<string, Record<string, Mark>>>({});
  const sections = profiles[profile];
  const items = sections.flatMap((section) => section.items);
  const marks = allMarks[profile] ?? {};
  const reviewed = items.filter((item) => marks[item]).length;
  const pending = items.filter((item) => marks[item] === "Pendente");
  const unchecked = items.length - reviewed;
  return <>
    <p className="expansion-alert">{descriptions[kind]}</p>
    <section className="expansion-card">
      <label>{kind === "round" ? "Turno simulado" : "Cenário fictício"}<select value={profile} onChange={(event) => setProfile(event.currentTarget.value)}>
        {Object.keys(profiles).map((option) => <option key={option}>{option}</option>)}
      </select></label>
      <p role="status">{reviewed} de {items.length} itens avaliados · {pending.length} pendentes · {unchecked} por avaliar</p>
      <progress max={items.length} value={reviewed} aria-label="Itens avaliados" />
    </section>
    {sections.map(({ title, items: group }) => <details className="expansion-card" key={title} open>
      <summary className="expansion-summary">{title}</summary>
      <ul className="expansion-checks">{group.map((item) =>
        <li key={item}><label className="expansion-check">{item}<select value={marks[item] ?? ""} onChange={(event) =>
          setAllMarks({ ...allMarks, [profile]: { ...marks, [item]: event.currentTarget.value as Mark } })}>
          <option value="">Por avaliar</option><option>Conferido</option><option>Pendente</option><option>Não aplicável</option>
        </select></label></li>)}
      </ul>
    </details>)}
    {pending.length > 0 && <section className="expansion-card"><h2>Pendências</h2><ul>{pending.map((item) => <li key={item}>{item}</li>)}</ul></section>}
    {kind === "admissao" && <section className="expansion-card"><h2>Comunicação da equipe</h2>
      <p>O técnico observa, confere e comunica dentro de suas atribuições e supervisão. O enfermeiro realiza a avaliação e planejamento de enfermagem. No exercício, a equipe médica responde pela avaliação e prescrição médica. A fisioterapia participa da avaliação e do plano respiratório e funcional conforme atribuições e fluxo local.</p>
    </section>}
    <div className="expansion-actions">
      <button className="secondary" type="button" disabled={!reviewed} onClick={() => setAllMarks({ ...allMarks, [profile]: {} })}>Reiniciar checklist</button>
      <a className="secondary" href="#plantao/sbar">Abrir SBAR</a>
      <a className="secondary" href="#plantao/anotacoes/procedimentos">Praticar o registro</a>
    </div>
  </>;
}
