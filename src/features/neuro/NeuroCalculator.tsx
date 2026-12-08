import { useState, type FormEvent } from "react";
import { numberInput } from "../calculator/calculations";

type Result = {
  pam: number;
  pic: number;
  ppc: number;
  checkReadings: boolean;
};

const format = new Intl.NumberFormat("pt-BR", { maximumSignificantDigits: 12 });

export function NeuroCalculator() {
  const [estimated, setEstimated] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => numberInput(String(data.get(name)));

    try {
      const pic = read("pic");
      let pam: number;
      let arterialReadings: number[];
      if (estimated) {
        const pas = read("pas");
        const pad = read("pad");
        if (pas < pad) throw new Error("A PAS deve ser maior ou igual à PAD.");
        pam = pas / 3 + (pad / 3) * 2;
        arterialReadings = [pas, pad];
      } else {
        pam = read("pam");
        arterialReadings = [pam];
      }
      const ppc = pam - pic;
      if (!Number.isFinite(ppc))
        throw new Error(
          "Resultado fora do intervalo numérico. Confira os valores.",
        );

      // Limites amplos para sinalizar possíveis erros de entrada.
      const checkReadings =
        arterialReadings.some((pressure) => pressure <= 0 || pressure > 300) ||
        Math.abs(pic) > 100;
      setResult({ pam, pic, ppc, checkReadings });
      setError("");
    } catch (reason) {
      setResult(null);
      setError((reason as Error).message);
    }
  }

  return (
    <form
      className="tool-form"
      onSubmit={submit}
      onChange={() => {
        setResult(null);
        setError("");
      }}
      autoComplete="off"
      noValidate
    >
      <label>
        Origem da PAM
        <select
          value={estimated ? "estimated" : "measured"}
          onChange={(event) => setEstimated(event.target.value === "estimated")}
        >
          <option value="measured">PAM medida</option>
          <option value="estimated">PAM estimada por PAS/PAD</option>
        </select>
      </label>
      {estimated ? (
        <>
          <label>
            PAS (mmHg)
            <input name="pas" inputMode="decimal" required />
          </label>
          <label>
            PAD (mmHg)
            <input name="pad" inputMode="decimal" required />
          </label>
        </>
      ) : (
        <label>
          PAM medida (mmHg)
          <input name="pam" inputMode="decimal" required />
        </label>
      )}
      <label>
        PIC (mmHg)
        <input name="pic" required />
      </label>
      <button type="submit" className="button">
        Calcular PPC
      </button>
      {error && <p role="alert">{error}</p>}
      {result && (
        <output aria-live="polite">
          <strong>PPC calculada de {format.format(result.ppc)} mmHg</strong>
          <br />
          {estimated ? "PAM estimada" : "PAM medida"} de{" "}
          {format.format(result.pam)} mmHg e PIC de {format.format(result.pic)}{" "}
          mmHg.
          <br />
          PPC = PAM − PIC.
          {estimated && <> PAM estimada = (PAS + 2 × PAD) ÷ 3.</>}
          {result.checkReadings && (
            <>
              <br />
              Valores incomuns. Confira as medidas e as unidades informadas.
            </>
          )}
        </output>
      )}
    </form>
  );
}
