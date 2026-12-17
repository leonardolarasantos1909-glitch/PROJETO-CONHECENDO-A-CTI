import { useEffect, useRef, useState, type ReactNode } from "react";
import { Activity, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, HeartPulse, ShieldCheck } from "lucide-react";
import { cartRoute } from "../crash-cart/cart-data";
import { useV2Study } from "../v2/study";
import { MaterialIllustration, PcrRhythmTrace } from "./EmergencyIllustrations";
import { TrainingChecklist, TrainingExercise } from "./EmergencyPractice";
import { emergencyHref, emergencyTitle, iotHref, iotTitle, pcrStudyHref, pcrStudyTitle } from "./emergency-routes";
import {
  iotCapnography, iotCareStages, iotChecklist, iotConcept, iotIndications,
  iotMaterials, iotMedicationGroups, iotReferences, iotTrayCases,
} from "./iot-content";
import {
  pcrAftercare, pcrCases, pcrEquipment, pcrMedicines, pcrNursingRoles,
  pcrRecognition, pcrReferences, pcrRestockChecklist, pcrReversibleCauses, pcrRhythms,
} from "./pcr-content";
import "./emergency.css";

const reviewDate = "2026-12-16";
const iotTopics = [
  ["indicacoes", "Conceito e indicações"],
  ["materiais", "Materiais"],
  ["medicamentos", "Medicamentos"],
  ["preparacao", "Preparação para IOT"],
  ["enfermagem", "Cuidados de enfermagem"],
  ["capnografia", "Confirmação do TOT por capnografia"],
  ["bandeja", "Bandeja virtual"],
] as const;
const pcrTopics = [
  ["reconhecimento", "Reconhecimento da PCR"],
  ["equipamentos", "Equipamentos e materiais"],
  ["ritmos", "Ritmos da PCR"],
  ["medicamentos", "Medicamentos da PCR"],
  ["causas", "Causas reversíveis · 5 Hs e 5 Ts"],
  ["pos-pcr", "Cuidados pós-PCR"],
  ["equipe", "Funções da equipe de enfermagem"],
  ["simulador", "Simulador de casos"],
  ["reposicao", "Reposição do carrinho"],
] as const;

const modules = [
  { href: iotHref, title: iotTitle, Icon: Activity, summary: "Preparação, materiais, capnografia e cuidados de enfermagem." },
  { href: pcrStudyHref, title: pcrStudyTitle, Icon: HeartPulse, summary: "Reconhecimento, ritmos, AHA 2025 e casos comentados." },
] as const;

function ModuleHome() {
  const { completedIds } = useV2Study();
  const count = modules.filter(({ href }) => completedIds.has(href)).length;
  return (
    <>
      <div className="cti-emergency-module-grid">
        {modules.map(({ href, title, Icon, summary }) => (
          <a className="cti-emergency-module" href={href} key={href}>
            <span className="cti-emergency-module-icon"><Icon size={25} aria-hidden="true" /></span>
            <span>
              <strong>{title}</strong>
              <span>{summary}</span>
              {completedIds.has(href) && (
                <span className="cti-emergency-completed"><CheckCircle2 size={16} aria-hidden="true" /> Concluído</span>
              )}
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="cti-emergency-home-progress">
        <label htmlFor="cti-emergency-progress">Módulos concluídos</label>
        <progress id="cti-emergency-progress" max={modules.length} value={count} />
        <span>{count} de {modules.length}</span>
      </div>
    </>
  );
}

function ChapterNav({ topics }: { topics: readonly (readonly [string, string])[] }) {
  return (
    <nav className="cti-emergency-topic-nav" aria-label="Tópicos deste módulo">
      {topics.map(([id, label]) => (
        <button className="secondary" type="button" key={id} onClick={() => {
          const heading = document.getElementById(`emergency-${id}`);
          heading?.focus({ preventScroll: true });
          heading?.scrollIntoView({ block: "start" });
        }}>
          {label}
        </button>
      ))}
    </nav>
  );
}

function Chapter({ topic: [id, label], children }: {
  topic: readonly [string, string];
  children: ReactNode;
}) {
  return (
    <section className="cti-emergency-chapter" aria-labelledby={`emergency-${id}`}>
      <h2 id={`emergency-${id}`} tabIndex={-1}>{label}</h2>
      {children}
    </section>
  );
}

function TopicCards({ topics }: { topics: readonly { title: string; text: string }[] }) {
  return (
    <ul className="cti-emergency-topic-grid">
      {topics.map(({ title, text }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

function DrugSearch({ name }: { name: string }) {
  return <a href={`#diluicao?q=${encodeURIComponent(name.split(" (")[0])}`}>Buscar na Diluição</a>;
}

function References({ references }: {
  references: readonly { title: string; href: string; scope?: string }[];
}) {
  return (
    <Chapter topic={["referencias", "Referências bibliográficas"]}>
      <p className="cti-emergency-meta">
        Revisão editorial em <time dateTime={reviewDate}>16 de dezembro de 2026</time>.
        Validação clínica institucional pendente.
      </p>
      <ul className="cti-emergency-references">
        {references.map(({ title, href, scope }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">{title}</a>
            {scope && <span>{scope}</span>}
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

const materialKinds = {
  airway: "Via aérea",
  visualization: "Visualização",
  ventilation: "Ventilação e aspiração",
  monitoring: "Monitorização",
  fixation: "Fixação",
  safety: "Proteção",
} as const;
const materialsById = new Map(iotMaterials.map(material => [material.id, material]));
const trayQuestions = iotTrayCases.map(({ prompt, options, answer, explanation }) => ({
  prompt,
  options: options.map(id => materialsById.get(id)?.title ?? id),
  correct: options.indexOf(answer),
  explanation,
}));

function IotModule() {
  const [materialKind, setMaterialKind] = useState<keyof typeof materialKinds | "all">("all");
  const materials = materialKind === "all" ? iotMaterials : iotMaterials.filter(material => material.kind === materialKind);
  return (
    <>
      <ChapterNav topics={iotTopics} />
      <Chapter topic={iotTopics[0]}>
        <p>{iotConcept}</p>
        <ul className="cti-emergency-list">{iotIndications.map(indication => <li key={indication}>{indication}</li>)}</ul>
      </Chapter>
      <Chapter topic={iotTopics[1]}>
        <div className="cti-emergency-select">
          <label htmlFor="emergency-material-kind">Filtrar materiais</label>
          <select id="emergency-material-kind" value={materialKind}
            onChange={event => setMaterialKind(event.currentTarget.value as typeof materialKind)}>
            <option value="all">Todos os materiais</option>
            {Object.entries(materialKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <ul className="cti-emergency-material-grid">
          {materials.map(({ id, title, purpose, care }) => (
            <li key={id}>
              <MaterialIllustration id={id} title={title} />
              <h3>{title}</h3>
              <p>{purpose}</p>
              <p><strong>Cuidados.</strong> {care}</p>
            </li>
          ))}
        </ul>
      </Chapter>
      <Chapter topic={iotTopics[2]}>
        <p className="cti-emergency-meta">Consulte o fármaco pelo nome. Preparo e administração seguem a prescrição e o protocolo vigente.</p>
        {iotMedicationGroups.map(({ title, description, drugs }) => (
          <details className="cti-emergency-details" key={title}>
            <summary>{title} <span>{drugs.length} fichas</span></summary>
            <p>{description}</p>
            <div className="cti-emergency-drug-grid">
              {drugs.map(({ name, purpose, attention, nursing }) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <p>{purpose}</p>
                  <p><strong>Atenção.</strong> {attention}</p>
                  <p><strong>Enfermagem.</strong> {nursing}</p>
                  <DrugSearch name={name} />
                </article>
              ))}
            </div>
          </details>
        ))}
      </Chapter>
      <Chapter topic={iotTopics[3]}>
        <p className="cti-emergency-meta">Checklist de treinamento de preparação da sala e da equipe.</p>
        <TrainingChecklist items={iotChecklist} />
      </Chapter>
      <Chapter topic={iotTopics[4]}>
        {iotCareStages.map(({ title, technical, nurse }) => (
          <div className="cti-emergency-care-stage" key={title}>
            <h3>{title}</h3>
            <div className="cti-emergency-role-grid">
              <div>
                <h4>Técnico de enfermagem</h4>
                <ul className="cti-emergency-list">{technical.map(text => <li key={text}>{text}</li>)}</ul>
              </div>
              <div>
                <h4>Enfermeiro</h4>
                <ul className="cti-emergency-list">{nurse.map(text => <li key={text}>{text}</li>)}</ul>
              </div>
            </div>
          </div>
        ))}
      </Chapter>
      <Chapter topic={iotTopics[5]}><TopicCards topics={iotCapnography} /></Chapter>
      <Chapter topic={iotTopics[6]}>
        <p className="cti-emergency-meta">Selecione, na bandeja ilustrada, o item indicado na situação fictícia.</p>
        <TrainingExercise questions={trayQuestions} renderOption={(questionIndex, optionIndex) => {
          const id = iotTrayCases[questionIndex].options[optionIndex];
          return <MaterialIllustration id={id} title={materialsById.get(id)?.title ?? id} />;
        }} />
      </Chapter>
      <References references={iotReferences.map(({ label, href }) => ({ title: label, href }))} />
    </>
  );
}

function PcrModule() {
  const [caseId, setCaseId] = useState(pcrCases[0].id);
  const activeCase = pcrCases.find(({ id }) => id === caseId) ?? pcrCases[0];
  return (
    <>
      <ChapterNav topics={pcrTopics} />
      <Chapter topic={pcrTopics[0]}>
        <TopicCards topics={pcrRecognition} />
        <div className="cti-emergency-links">
          <a className="secondary" href={`${cartRoute}/revisao`}>Suporte de vida e desfibrilação</a>
          <a className="secondary" href="#rcp">Abrir registro de RCP</a>
        </div>
      </Chapter>
      <Chapter topic={pcrTopics[1]}>
        <TopicCards topics={pcrEquipment} />
        <a className="secondary" href={`${cartRoute}/atlas`}>Consultar atlas e inventário do carrinho</a>
      </Chapter>
      <Chapter topic={pcrTopics[2]}>
        <p className="cti-emergency-meta">Traçados esquemáticos para estudo. A classificação depende da avaliação clínica e da qualidade do sinal.</p>
        <div className="cti-emergency-rhythm-grid">
          {pcrRhythms.map(({ id, name, trace, clues, caveat, shockable }) => (
            <article key={id}>
              <span className="cti-emergency-rhythm-label" data-shockable={shockable}>{shockable ? "Chocável" : "Não chocável"}</span>
              <h3>{name}</h3>
              <PcrRhythmTrace id={id} title={name} description={trace} />
              <p>{trace}</p>
              <p>{clues}</p>
              <p className="cti-emergency-meta">{caveat}</p>
            </article>
          ))}
        </div>
        <div className="cti-emergency-links">
          <a className="secondary" href="#cardio/ecg">Revisar eletrocardiograma</a>
          <a className="secondary" href="#cardio/arritmias">Simulador de ritmos do CTI Cardio</a>
        </div>
      </Chapter>
      <Chapter topic={pcrTopics[3]}>
        <p className="cti-emergency-meta">Indicações para estudo conforme a AHA 2025. Confira a apresentação e a prescrição antes de qualquer preparo.</p>
        {(["principais", "especificas"] as const).map(category => (
          <details className="cti-emergency-details" key={category} open={category === "principais"}>
            <summary>{category === "principais" ? "Medicamentos principais da PCR" : "Medicamentos para situações específicas"}</summary>
            <div className="cti-emergency-drug-grid">
              {pcrMedicines.filter(medicine => medicine.category === category).map(({ name, indication, care, glossary }) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <p>{indication}</p>
                  <p><strong>Enfermagem.</strong> {care}</p>
                  <div className="cti-emergency-links">
                    <DrugSearch name={name} />
                    {glossary && <a href={`#glossario?q=${encodeURIComponent(glossary)}`}>Siglário · {glossary}</a>}
                  </div>
                </article>
              ))}
            </div>
          </details>
        ))}
        <a className="secondary" href={`${cartRoute}/medicamentos`}>Abrir medicamentos do carrinho</a>
      </Chapter>
      <Chapter topic={pcrTopics[4]}>
        <div className="cti-emergency-role-grid">
          {(["H", "T"] as const).map(group => (
            <div key={group}>
              <h3>5 {group}s</h3>
              <dl className="cti-emergency-causes">
                {pcrReversibleCauses.filter(cause => cause.group === group).map(({ name, clue, discussion }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{clue} {discussion}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter topic={pcrTopics[5]}><TopicCards topics={pcrAftercare} /></Chapter>
      <Chapter topic={pcrTopics[6]}><TopicCards topics={pcrNursingRoles} /></Chapter>
      <Chapter topic={pcrTopics[7]}>
        <p className="cti-emergency-meta">Casos fictícios para discutir em equipe e revisar os conceitos da diretriz.</p>
        <div className="cti-emergency-select">
          <label htmlFor="emergency-case">Caso para estudo</label>
          <select id="emergency-case" value={caseId} onChange={event => setCaseId(event.currentTarget.value)}>
            {pcrCases.map(({ id, title }) => <option value={id} key={id}>{title}</option>)}
          </select>
        </div>
        <p className="cti-emergency-scenario">{activeCase.scenario}</p>
        <TrainingExercise key={activeCase.id} questions={activeCase.questions} />
      </Chapter>
      <Chapter topic={pcrTopics[8]}>
        <p className="cti-emergency-meta">Exercício de reposição após atendimento simulado. Para itens, quantidades e regras de conferência, consulte o carrinho.</p>
        <TrainingChecklist items={pcrRestockChecklist} />
        <a className="secondary" href={`${cartRoute}/checklist`}>Abrir conferência do carrinho</a>
      </Chapter>
      <References references={pcrReferences} />
    </>
  );
}

export default function EmergencySection({ section }: { section?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const mode = section === "iot" || section === "pcr" ? section : "home";
  const title = mode === "iot" ? iotTitle : mode === "pcr" ? pcrStudyTitle : emergencyTitle;
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [mode]);

  return (
    <section className="cti-emergency" aria-labelledby="cti-emergency-title">
      <a className="back" href={mode === "home" ? "#estudos" : emergencyHref}>
        <ArrowLeft size={17} aria-hidden="true" /> {mode === "home" ? "Voltar a Estudos" : "Voltar a Urgência e Emergência"}
      </a>
      <header className="cti-emergency-hero">
        <div>
          <p>CTI Adulto</p>
          <h1 id="cti-emergency-title" ref={heading} tabIndex={-1}>{title}</h1>
          <p>{mode === "home" ? "Estudo e treinamento de enfermagem em cuidados críticos." : "Consulta e treinamento para a equipe de enfermagem."}</p>
        </div>
        <HeartPulse size={100} strokeWidth={1.2} aria-hidden="true" />
      </header>
      <aside className="cti-emergency-scope" aria-label="Uso educacional">
        <ShieldCheck size={22} aria-hidden="true" />
        <p><strong>Uso educacional.</strong> Os exercícios usam casos fictícios. Na assistência, siga a avaliação da equipe habilitada e o protocolo validado pela instituição.</p>
      </aside>
      {mode !== "home" && (
        <nav className="cti-emergency-module-nav" aria-label="Módulos de Urgência e Emergência">
          {modules.map(({ href, title: label }) => (
            <a className="secondary" key={href} href={href} aria-current={label === title ? "page" : undefined}>{label}</a>
          ))}
        </nav>
      )}
      {mode === "iot" ? <IotModule /> : mode === "pcr" ? <PcrModule /> : <ModuleHome />}
      <nav className="cti-emergency-resource-nav" aria-label="Recursos relacionados">
        <a className="secondary" href={cartRoute}>Carrinho de Parada</a>
        <a className="secondary" href="#glossario">Siglário</a>
        <a className="secondary" href="#biblioteca?categoria=medicamentos">Módulo de medicamentos</a>
        <a className="secondary" href="#diluicao">Diluição</a>
        <a className="secondary" href="#rcp"><BookOpen size={17} aria-hidden="true" /> Registro de RCP</a>
      </nav>
    </section>
  );
}
