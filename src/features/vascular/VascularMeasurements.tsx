import { useState } from "react";
import { NeedlelessDiagram } from "./VascularArt";

const gauges = Array.from({ length: 13 }, (_, index) => 14 + index);
const commonSizes = [14, 16, 18, 20, 22, 24];
const lumenNames = ["Mono", "Duplo", "Triplo", "Quádruplo"];

function GaugeAtlas() {
  const [gauge, setGauge] = useState(20);
  const thickness = 14 - (gauge - 14) * 0.8;
  const common = commonSizes.includes(gauge);
  return (
    <section
      className="va-measure-section"
      aria-labelledby="vascular-gauge-title"
    >
      <h3 id="vascular-gauge-title">Atlas de calibres periféricos</h3>
      <p>
        Compare a numeração Gauge de 14G a 26G. Os calibres pares de 14G a 24G
        aparecem com frequência em linhas periféricas adultas. Outras
        numerações, incluindo 26G, dependem do catálogo e do tipo de
        dispositivo.
      </p>
      <div
        className="va-measure-options"
        role="group"
        aria-label="Calibre em Gauge"
      >
        {gauges.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === gauge}
            onClick={() => setGauge(value)}
          >
            {value}G
          </button>
        ))}
      </div>
      <figure className="va-measure-figure">
        <svg
          viewBox="0 0 360 126"
          role="img"
          aria-label={`Comparação esquemática: referência 14G acima, calibre selecionado ${gauge}G abaixo`}
        >
          <text x="32" y="38" className="va-measure-label">
            14G
          </text>
          <text x="32" y="96" className="va-measure-label">
            {gauge}G
          </text>
          <rect
            x="69"
            y="20"
            width="45"
            height="27"
            rx="6"
            className="va-art-hub"
          />
          <rect
            x="69"
            y="78"
            width="45"
            height="27"
            rx="6"
            className="va-art-hub"
          />
          <path
            d="M114 34h210"
            className="va-art-tube"
            style={{ strokeWidth: 14 }}
          />
          <path
            d="M114 92h210"
            className="va-art-tube"
            style={{ strokeWidth: thickness }}
          />
        </svg>
        <figcaption aria-live="polite">
          <strong>{gauge}G.</strong>{" "}
          {common
            ? "Calibre encontrado em linhas adultas. Confira a embalagem e a ficha do produto."
            : "Disponibilidade específica da linha e fabricante. Confirme no catálogo e na embalagem."}{" "}
          A espessura está ampliada e fora de escala.
        </figcaption>
      </figure>
      <dl className="va-measure-units">
        <div>
          <dt>Gauge (G)</dt>
          <dd>
            Na mesma família de cateter, um número maior costuma corresponder a
            diâmetro externo menor. Consulte o fabricante para validar o
            diâmetro em mm.
          </dd>
        </div>
        <div>
          <dt>French (Fr)</dt>
          <dd>
            Medida do diâmetro externo. Para converter a medida nominal, divida
            o valor em Fr por 3. Por exemplo, 6 Fr correspondem a 2 mm.
          </dd>
        </div>
        <div>
          <dt>Milímetros e comprimento</dt>
          <dd>
            Verifique se o valor descreve diâmetro externo, interno ou
            comprimento. O comprimento geralmente aparece em mm ou cm e também
            influencia a resistência ao fluxo.
          </dd>
        </div>
        <div>
          <dt>Número de lúmens</dt>
          <dd>
            Indica quantas vias internas independentes existem. Diâmetro externo
            e número de lúmens não informam sozinhos a capacidade de fluxo de
            cada via.
          </dd>
        </div>
      </dl>
    </section>
  );
}

function LumenAtlas() {
  const [count, setCount] = useState(1);
  const centers = [
    [[66, 78]],
    [
      [56, 78],
      [76, 78],
    ],
    [
      [66, 66],
      [56, 87],
      [76, 87],
    ],
    [
      [56, 68],
      [76, 68],
      [56, 88],
      [76, 88],
    ],
  ][count - 1];
  const ports = [300, 276, 252, 228].slice(0, count);
  return (
    <section
      className="va-measure-section"
      aria-labelledby="vascular-lumen-title"
    >
      <h3 id="vascular-lumen-title">Cortes de cateteres e aberturas distais</h3>
      <div
        className="va-measure-options"
        role="group"
        aria-label="Quantidade de lúmens"
      >
        {lumenNames.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={count === index + 1}
            onClick={() => setCount(index + 1)}
          >
            {name} lúmen
          </button>
        ))}
      </div>
      <figure className="va-measure-figure">
        <svg
          viewBox="0 0 360 137"
          role="img"
          aria-label={`Corte transversal mostrando ${count} ${count === 1 ? "via" : "vias"} e vista lateral com o exemplo das aberturas`}
        >
          <text x="17" y="26" className="va-measure-label">
            Corte transversal
          </text>
          <text x="180" y="26" className="va-measure-label">
            Vista lateral
          </text>
          <circle cx="66" cy="78" r="35" className="va-art-hub" />
          {centers.map(([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={count === 1 ? 17 : 8}
              className="va-measure-dot"
            />
          ))}
          <path
            d="M177 78H302"
            className="va-art-tube"
            style={{ strokeWidth: 14 }}
          />
          {ports.map((x, index) => (
            <g key={x}>
              <path
                d={`M${x} 77v${index % 2 === 0 ? 26 : -25}`}
                className="va-art-tick"
              />
              <circle cx={x} cy="78" r="4" className="va-measure-dot" />
            </g>
          ))}
          <text x="171" y="121" className="va-measure-label">
            Hub
          </text>
          <text x="270" y="121" className="va-measure-label">
            Ponta
          </text>
        </svg>
        <figcaption aria-live="polite">
          {count}{" "}
          {count === 1
            ? "lúmen representado"
            : "lúmens independentes representados"}
          . As aberturas podem ter outra configuração de acordo com o modelo.
        </figcaption>
      </figure>
      <ul className="va-measure-key">
        <li>
          <strong>Distal</strong> · Abertura mais próxima da ponta interna no
          esquema.
        </li>
        <li>
          <strong>Medial ou intermediário</strong> · Abertura entre a distal e a
          mais proximal, quando existe.
        </li>
        <li>
          <strong>Proximal</strong> · Abertura mais próxima do ponto de inserção
          em relação às demais, dentro do segmento intravascular do modelo
          ilustrado.
        </li>
      </ul>
      <p>
        As cores e inscrições dos conectores são específicas do fabricante.
        Confirme a indicação de cada lúmen e sua compatibilidade com a terapia
        pela identificação do dispositivo, pela instrução de uso e pelo registro
        da equipe.
      </p>
      <NeedlelessDiagram />
    </section>
  );
}

export function VascularMeasurements() {
  return (
    <div className="va-measure">
      <h2>Calibres e lúmens</h2>
      <GaugeAtlas />
      <LumenAtlas />
    </div>
  );
}
