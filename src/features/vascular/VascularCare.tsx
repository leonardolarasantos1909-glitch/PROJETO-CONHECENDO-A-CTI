import { ArrowRight } from "lucide-react";
import { CareReferences } from "./VascularComplications";
import "./vascular-care.css";

const topics = [
  {
    id: "higiene",
    title: "Higiene das mãos",
    details: [
      "Higienize as mãos antes da tarefa asséptica, antes e depois do contato com o paciente e após contato com material potencialmente contaminado ou superfícies próximas.",
      "A escolha entre preparação alcoólica e água e sabonete depende da condição das mãos e da precaução indicada. As luvas complementam a higiene das mãos.",
    ],
  },
  {
    id: "assepsia",
    title: "Técnica asséptica",
    details: [
      "Planeje a manipulação com superfície limpa, material apropriado e reconhecimento prévio das partes críticas. Preserve esterilidade das partes que entram em contato com o sistema e do sítio durante a tarefa indicada.",
      "A inserção de dispositivos centrais exige barreiras e equipe habilitada conforme a recomendação aplicável. O serviço define os materiais, a técnica e a avaliação de competência para cada procedimento.",
    ],
  },
  {
    id: "conectores",
    title: "Desinfecção de conectores",
    details: [
      "Desinfete o conector antes do acesso com o produto, a fricção e o tempo de contato validados no serviço e compatíveis com o fabricante. Respeite a secagem e a técnica asséptica.",
      "Inspecione a integridade e a limpeza de conexões. Use tampas ou protetores aprovados para o sistema e comunique contaminação, abertura ou desconexão.",
    ],
  },
  {
    id: "sitio",
    title: "Avaliação do sítio de inserção",
    details: [
      "Observe dor, edema, rubor, calor, secreção, sangramento e condição da pele. Compare com avaliações anteriores. Inspecione os tecidos adjacentes e, em cateteres que o exigem, perfusão distal e marcação externa.",
      "Aumente a vigilância quando o paciente não consegue relatar desconforto, quando o local tem visibilidade reduzida ou quando a terapia pode causar lesão.",
    ],
  },
  {
    id: "curativos",
    title: "Curativos",
    details: [
      "Mantenha barreira íntegra e sítio observável quando a condição permite. Escolha a cobertura indicada para o dispositivo, pele e presença de exsudato.",
      "Curativo úmido, solto, saturado ou sujo precisa de avaliação e troca conforme o protocolo. A periodicidade programada depende da cobertura, do dispositivo e do serviço. Identifique a troca conforme a rotina local.",
    ],
  },
  {
    id: "fixacao",
    title: "Fixação",
    details: [
      "Verifique que o dispositivo e a extensão tenham apoio adequado e que as conexões estejam sem tensão. Reveja a fixação se mudar a posição do paciente ou do equipamento.",
      "Considere pele frágil, edema, alergias, articulações e possibilidade de inspeção. A escolha de estabilizador e cobertura segue as instruções do produto e o protocolo.",
    ],
  },
  {
    id: "permeabilidade",
    title: "Permeabilidade",
    details: [
      "Compare as condições antes do uso com a avaliação basal, verificando integridade, resistência, retorno quando indicado e sinais no sítio. Resistência, vazamento ou alteração da marca externa exigem avaliação.",
      "Em caso de suspeita de obstrução ou extravasamento, suspenda o uso do lúmen conforme o protocolo e comunique a equipe. Forçar solução pode agravar o problema.",
    ],
  },
  {
    id: "flushing",
    title: "Flushing",
    details: [
      "É a lavagem do lúmen no contexto de manutenção e compatibilidade de terapia. Confirme indicação, solução, volume, sequência, pressão e método para o modelo e a população.",
      "Faça a avaliação de permeabilidade antes de executar a lavagem prescrita ou prevista. Resistência e sintomas exigem avaliação, inclusive quando houve mudança recente de terapia.",
    ],
  },
  {
    id: "bloqueio",
    title: "Soluções de bloqueio ou lock",
    details: [
      "Lock é a solução mantida no lúmen quando indicado para um dispositivo sem uso. A indicação, a composição, a concentração e o manejo variam com o modelo, finalidade e protocolo.",
      "Cateter dialítico pode ter solução e volume específicos por lúmen. O plano considera o volume interno indicado no dispositivo, a prescrição e o risco de exposição sistêmica. A equipe habilitada confirma a conduta.",
    ],
  },
  {
    id: "compatibilidade",
    title: "Compatibilidade medicamentosa",
    details: [
      "Confira indicação da via e do dispositivo, compatibilidade física e química, concentração e tempo de administração usando fontes validadas pela instituição.",
      "Havendo infusões simultâneas, verifique se elas se encontram no sistema. Discuta incompatibilidades, lúmen dedicado ou nova via com enfermeiro, farmácia e equipe responsável.",
    ],
    links: [["Consultar Diluição", "#diluicao"]],
  },
  {
    id: "vasoativas",
    title: "Cuidados com drogas vasoativas",
    details: [
      "Siga a via e o plano definidos pela equipe responsável. Se o protocolo admitir administração periférica, o risco deve ser avaliado caso a caso, com critérios de seleção da veia, medicamento, concentração e vigilância.",
      "Inspecione o sítio, confirme identificação e continuidades do sistema e monitore o paciente. Dor, palidez, edema, alteração de perfusão ou falha na infusão exigem comunicação pronta. A resposta segue o protocolo de extravasamento da substância.",
    ],
    links: [
      [
        "Ficha de extravasamento",
        "#acessos-vasculares/complicacoes/extravasamento",
      ],
    ],
  },
  {
    id: "parenteral",
    title: "Cuidados com nutrição parenteral",
    details: [
      "A via depende das características da formulação, da osmolaridade, da duração prevista e da condição vascular. A avaliação e prescrição são multiprofissionais.",
      "Identifique a via e use lúmen dedicado conforme o serviço. Planeje manipulação asséptica e verifique a compatibilidade com outras terapias. Vigie a integridade do sistema e a resposta clínica.",
    ],
  },
  {
    id: "infeccao",
    title: "Prevenção de infecção da corrente sanguínea",
    details: [
      "Aplique o conjunto de medidas de prevenção na inserção e na manutenção. Higiene, barreiras, antissepsia, conexões protegidas e curativo íntegro reduzem oportunidades de contaminação.",
      "Reavalie a necessidade diariamente com a equipe. Febre, calafrios, secreção ou deterioração exigem reconhecimento e comunicação. A investigação segue o fluxo de infecção e sepse.",
    ],
    links: [
      ["Biossegurança", "#area-3/biosseguranca"],
      ["Isolamento de Contato", "#isolamento-contato"],
    ],
  },
  {
    id: "dialise",
    title: "Cuidados com acessos dialíticos",
    details: [
      "Reserve o cateter dialítico para a finalidade prescrita. Usos distintos exigem autorização explícita e protocolo. Mantenha as barreiras assépticas e acione a equipe de diálise em caso de dano, alteração de fluxo ou suspeita de infecção.",
      "Preserve a rede venosa na doença renal crônica. Quando possível, planeje punções e dispositivos em conjunto com a nefrologia, considerando futuros acessos para diálise. Evite compressão e procedimentos não indicados sobre FAV ou EAV.",
    ],
    links: [
      ["Nefrologia intensiva", "#area-3/nefrologia"],
      ["Acessos para diálise", "#area-3/terapias/acessos"],
    ],
  },
  {
    id: "arterial",
    title: "Cuidados com linhas arteriais",
    details: [
      "Identifique a natureza arterial em todo o sistema e acompanhe integridade, perfusão distal e traçado. Utilize a linha para a finalidade arterial prescrita. A administração intravenosa de medicamentos requer uma via venosa adequada.",
      "A equipe treinada confirma nivelamento, zeragem e qualidade do sinal conforme o protocolo. Sangramento, desconexão, dor, esfriamento ou mudança de cor no membro exigem resposta imediata.",
    ],
    links: [
      ["Monitorização hemodinâmica no CTI Cardio", "#cardio/dispositivos"],
    ],
  },
  {
    id: "retirada",
    title: "Prevenção de retirada acidental",
    details: [
      "Antes de mobilização, banho ou transporte, confira trajetos e folga suficiente para evitar tração. Organize as extensões, atribua a vigilância do dispositivo e proteja o curativo.",
      "Comunicação com o paciente e a equipe ajuda a reconhecer dor e tração. Em deslocamento ou sangramento, interrompa o uso suspeito e siga a avaliação e o protocolo de urgência.",
    ],
  },
  {
    id: "registro",
    title: "Identificação e registro dos dispositivos",
    details: [
      "Confira identificação do fabricante, prontuário e registro de inserção. Confirme tipo, modelo, lúmens autorizados, vaso, lateralidade, localização da ponta quando exigida e condições iniciais.",
      "Documente avaliação, curativo, intercorrências, condutas, comunicação e revisão da necessidade. Descreva marca externa conforme o dispositivo e protocole passagem de plantão para terapias que não podem ser interrompidas sem planejamento.",
    ],
  },
];

export function VascularCare() {
  return (
    <section
      className="vascular-care-panel"
      aria-labelledby="vascular-care-heading"
    >
      <h2 id="vascular-care-heading">Cuidados de enfermagem</h2>
      <p>
        Abra cada tópico para revisar a manutenção, a vigilância e o registro.
        As rotinas assistenciais exigem protocolo da instituição e confirmação
        das instruções do modelo utilizado.
      </p>
      <div className="vascular-care-topics">
        {topics.map(({ id, title, details, links }) => (
          <details key={id} className="vascular-care-topic">
            <summary>{title}</summary>
            <div className="vascular-care-topic-detail">
              {details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
              {links?.map(([label, href]) => (
                <a className="vascular-care-return" key={href} href={href}>
                  {label} <ArrowRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </details>
        ))}
      </div>
      <section
        className="vascular-care-scope"
        aria-labelledby="vascular-care-scope"
      >
        <h3 id="vascular-care-scope">Atribuições e supervisão</h3>
        <dl className="vascular-complication-facts">
          <div>
            <dt>Enfermeiro</dt>
            <dd>
              Avalia riscos e necessidades, planeja e supervisiona a
              assistência, registra o processo de enfermagem e executa os atos
              previstos para sua formação, competência e habilitação. A punção
              arterial para monitorização invasiva é privativa do enfermeiro no
              âmbito da equipe de enfermagem, conforme a Resolução Cofen nº
              703/2022.
            </dd>
          </div>
          <div>
            <dt>Técnico de enfermagem</dt>
            <dd>
              Participa da assistência e do monitoramento, executa atividades
              compatíveis com sua competência e capacitação sob orientação e
              supervisão do enfermeiro, registra observações e comunica
              intercorrências. Procedimentos privativos e atividades
              especializadas cabem aos profissionais legalmente habilitados.
            </dd>
          </div>
          <div>
            <dt>Demais profissionais e equipes de referência</dt>
            <dd>
              Atuam conforme formação e legislação. Indicação de terapias,
              confirmação de posição, manejo de complicações e decisões sobre
              dispositivos avançados envolvem a equipe responsável. Nefrologia,
              terapia intravenosa, farmácia, controle de infecções ou perfusão
              podem precisar participar.
            </dd>
          </div>
        </dl>
      </section>
      <CareReferences ids={["anvisa", "cdc", "cofen", "kdoqi", "sbn"]} />
    </section>
  );
}
