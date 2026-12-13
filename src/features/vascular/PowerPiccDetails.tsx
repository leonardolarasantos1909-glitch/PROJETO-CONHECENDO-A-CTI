import { useId, useState } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import "./powerpicc-details.css";

const models = [
  {
    id: "powerpicc",
    name: "PowerPICC®",
    recognition:
      "O nome PowerPICC identifica a família. Na apresentação registrada como PowerPICC, confira o código REF e as inscrições de cada via, mesmo quando houver apenas um lúmen.",
    catalogDetails:
      "O calibre em Fr, o comprimento e o número de lúmens fazem parte da identificação do produto. Confirme esses dados na embalagem ou no registro de inserção.",
  },
  {
    id: "solo-2",
    name: "PowerPICC® SOLO 2",
    recognition:
      "A identificação SOLO 2 distingue a apresentação valvulada. Confirme o desenho do hub e o manejo da válvula na instrução de uso da apresentação registrada.",
    catalogDetails:
      "Confirme a referência SOLO 2 e a configuração valvulada na instrução de uso. Calibre, comprimento e número de lúmens dependem da apresentação.",
  },
  {
    id: "provena",
    name: "PowerPICC® Provena",
    recognition:
      "Procure a identificação completa PowerPICC® Provena no registro e na embalagem. As marcações nos extensores ajudam a conferir a via indicada na instrução de uso.",
    catalogDetails:
      "Consulte a ficha técnica da referência Provena encontrada. Confira calibre, comprimento, número de lúmens e identificação dos extensores correspondentes.",
  },
  {
    id: "sv",
    name: "PowerPICC® SV",
    recognition:
      "A linha SV inclui apresentações de pequeno calibre. Procure a identificação SV no registro do dispositivo e na embalagem.",
    catalogDetails:
      "Consulte o calibre em Fr, o comprimento e a configuração da referência SV. A instrução de uso desse produto especifica os limites de injeção aplicáveis.",
  },
] as const;

type ModelId = (typeof models)[number]["id"];

export function PowerPiccDetails() {
  const [selected, setSelected] = useState<ModelId>("powerpicc");
  const model = models.find(({ id }) => id === selected) ?? models[0];
  const heading = useId();

  return (
    <section className="powerpicc-details" aria-labelledby={heading}>
      <h3 id={heading}>PowerPICC® da BD por modelo</h3>
      <p>
        Cateter central de inserção periférica para terapias intravenosas com
        ponta em posição central documentada. O local de entrada pode ser uma
        veia do membro superior. Em adultos, a posição central esperada
        frequentemente fica no segmento inferior da veia cava superior ou na
        transição cavoatrial, conforme o dispositivo e o contexto assistencial.
      </p>
      <div className="powerpicc-safety">
        <ShieldCheck size={21} aria-hidden="true" />
        <p>
          <strong>A coloração roxa é apenas uma pista visual.</strong> A equipe
          habilitada confirma a compatibilidade com injeção sob pressão pela
          identificação do fabricante, modelo e código REF, rotulagem do lúmen
          autorizado, registro de inserção e instrução de uso vigente para a
          apresentação instalada. Confira também o protocolo institucional.
        </p>
      </div>
      <label className="powerpicc-model-select">
        Modelo PowerPICC
        <select
          value={selected}
          onChange={(event) => setSelected(event.target.value as ModelId)}
        >
          {models.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <article className="powerpicc-model" aria-live="polite">
        <h4>{model.name}</h4>
        <p>{model.recognition}</p>
        <dl className="powerpicc-limits">
          <div>
            <dt>Calibre, comprimento e lúmens</dt>
            <dd>{model.catalogDetails}</dd>
          </div>
          <div>
            <dt>Fluxo máximo de contraste (mL/s)</dt>
            <dd>
              <strong>Pendente de verificação.</strong> Localize a vazão máxima
              na instrução de uso correspondente ao código REF e ao lúmen
              autorizado.
            </dd>
          </div>
          <div>
            <dt>Limite de pressão de injeção (psi)</dt>
            <dd>
              <strong>Pendente de verificação.</strong> Consulte separadamente
              a pressão limite especificada para o injetor na instrução de uso
              dessa referência.
            </dd>
          </div>
          <div>
            <dt>Monitorização da pressão venosa central (PVC)</dt>
            <dd>
              Somente se a instrução de uso autorizar a indicação para a
              apresentação e o lúmen selecionados, conforme protocolo
              institucional.
            </dd>
          </div>
        </dl>
        <a
          className="powerpicc-manual-link"
          href="https://eifu.bd.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar instrução de uso da BD pelo código REF
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </article>
      <p className="powerpicc-source-note">
        O acesso às instruções de uso por referência estava indisponível na
        revisão editorial. A confirmação dos limites exige o manual vigente
        da apresentação instalada. Confira também as condições de uso dos
        conectores, extensões e demais componentes do circuito com o serviço
        de radiologia.
      </p>
      <dl className="powerpicc-practice">
        <div>
          <dt>Indicações e terapias</dt>
          <dd>
            Considere os usos de acesso venoso central autorizados pelo
            fabricante, incluindo medicamentos ou soluções prescritos, quando
            compatíveis com a indicação, a posição da ponta e a política de
            lúmens da unidade. A avaliação inclui o plano de preservação venosa
            em pessoas com doença renal crônica.
          </dd>
        </div>
        <div>
          <dt>Contraste sob pressão</dt>
          <dd>
            A liberação depende da confirmação da posição da ponta, da
            permeabilidade, do lúmen autorizado, do limite de vazão e do limite
            de pressão registrados para o código REF. Compare esses dados com
            a instrução de uso da BD e o protocolo de radiologia.
          </dd>
        </div>
        <div>
          <dt>Contraindicações e impedimentos a revisar</dt>
          <dd>
            A equipe avalia condições como trombose venosa, infecção no sítio
            proposto e anatomia inadequada antes de indicar o dispositivo.
            Suspeita de dano, deslocamento, obstrução ou identificação
            inconclusiva impedem considerar o acesso liberado para injetor até
            avaliação e confirmação.
          </dd>
        </div>
        <div>
          <dt>Fixação, curativo e permeabilidade</dt>
          <dd>
            Registre a medida externa de referência. Observe a integridade da
            fixação, o curativo, as conexões e o sítio. A avaliação de
            permeabilidade, o flushing e a solução de bloqueio seguem a
            apresentação e o protocolo local. Comunique resistência, vazamento
            ou alteração do comprimento externo.
          </dd>
        </div>
        <div>
          <dt>Monitorização e intercorrências</dt>
          <dd>
            Observe dor, edema, alteração de perfusão, extravasamento,
            dificuldade de infusão, sinais de infecção e suspeita de trombose.
            Em caso de alteração durante infusão ou contraste, interrompa o uso
            suspeito e acione a equipe conforme o fluxo local.
          </dd>
        </div>
      </dl>
      <ul className="powerpicc-links">
        <li>
          <a
            href="https://www.bd.com/en-us/products-and-solutions/products/product-families/powerpicc-catheter"
            target="_blank"
            rel="noopener noreferrer"
          >
            Catálogo oficial BD PowerPICC®{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </li>
        <li>
          <a href="#acessos-vasculares/referencias?ref=bd-powerpicc">
            Referência do fabricante e validação
          </a>
        </li>
      </ul>
    </section>
  );
}
