import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Printer, X } from "lucide-react";
import { cartActionCodes, cartUnits, compartments } from "./cart-data";
import {
  checkRoles,
  expiryLabels,
  rowStatusLabels,
  type CheckRow,
  type CheckSession,
} from "./cart-checklist-model";

const emptyValue = "Em branco";

function dateLabel(value: string) {
  if (!value) return emptyValue;
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function sealLabels(seals: string[]) {
  return seals
    .map((seal, index) => `${index + 1}. ${seal || emptyValue}`)
    .join(" · ");
}

function reportCells(row: CheckRow) {
  if (!row.editable) {
    const blocked = row.status === "locked" ? "#" : "—";
    return [blocked, blocked, blocked, blocked, blocked, blocked];
  }
  const {
    values,
    difference,
    expiry,
    replacementExpiry,
    invalidCounted,
    invalidFinal,
  } = row;
  return [
    invalidCounted ? "Valor inválido" : values.counted || "—",
    values.expiry
      ? `${dateLabel(values.expiry)} · ${expiryLabels[expiry]}`
      : "—",
    difference,
    values.action || "—",
    invalidFinal ? "Valor inválido" : values.final || "—",
    values.replacementExpiry
      ? `${dateLabel(values.replacementExpiry)} · ${expiryLabels[replacementExpiry]}`
      : "—",
  ];
}

type ReportProps = {
  session: CheckSession;
  rows: CheckRow[];
  totals: { label: string; count: number }[];
  onClose: () => void;
};

export function CartChecklistReport({
  session,
  rows,
  totals,
  onClose,
}: ReportProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const unit = cartUnits.find(({ id }) => id === session.unit)?.label;

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className="cart-checklist-report"
      aria-labelledby="cart-checklist-report-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="cart-checklist-report-actions">
        <button className="button" type="button" onClick={() => window.print()}>
          <Printer size={18} aria-hidden="true" /> Imprimir ou salvar PDF
        </button>
        <button className="secondary" type="button" onClick={onClose}>
          <X size={17} aria-hidden="true" /> Fechar relatório
        </button>
      </div>
      <article className="cart-checklist-document">
        <h2 id="cart-checklist-report-title">
          Relatório demonstrativo do carrinho de parada adulto
        </h2>
        <p>
          <strong>Uso educacional.</strong> Simulação baseada no Anexo 25. A
          conferência e o registro assistenciais dependem dos protocolos da
          instituição.
        </p>
        <dl className="cart-checklist-report-grid">
          <div>
            <dt>Carrinho fictício</dt>
            <dd>{session.number || emptyValue}</dd>
          </div>
          <div>
            <dt>Unidade</dt>
            <dd>{unit || emptyValue}</dd>
          </div>
          <div>
            <dt>Tipo de conferência</dt>
            <dd>{session.kind}</dd>
          </div>
          <div>
            <dt>Data e hora</dt>
            <dd>
              {dateLabel(session.date)} · {session.time || emptyValue}
            </dd>
          </div>
          <div>
            <dt>Lacres iniciais</dt>
            <dd>{sealLabels(session.openingSeals)}</dd>
          </div>
          <div>
            <dt>Novos lacres</dt>
            <dd>{sealLabels(session.closingSeals)}</dd>
          </div>
          <div>
            <dt>Lacre de reposição de divergência</dt>
            <dd>{session.replacementSeal || emptyValue}</dd>
          </div>
        </dl>
        <h3>Indicadores da conferência</h3>
        <dl className="cart-checklist-report-grid">
          {totals.map(({ label, count }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
        <h3>Inventário da planilha</h3>
        <p>
          {rows.length} registros. # indica campo bloqueado na planilha.
          Validades em branco ficam sem avaliação.
        </p>
        <div
          className="cart-checklist-table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Tabela da conferência"
        >
          <table>
            <thead>
              <tr>
                {[
                  "Item, código e página",
                  "Padrão",
                  "Conferida",
                  "Validade",
                  "Divergência",
                  "Ação",
                  "Final",
                  "Validade da reposição",
                  "Situação",
                ].map((label) => (
                  <th scope="col" key={label}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            {compartments.map((part) => (
              <tbody key={part.id}>
                <tr className="cart-checklist-part">
                  <th scope="rowgroup" colSpan={9}>
                    {part.nome}
                  </th>
                </tr>
                {rows
                  .filter(({ item }) => item.compartmentId === part.id)
                  .map((row) => (
                    <tr key={row.item.id}>
                      <th scope="row">
                        {row.item.item}
                        <br />
                        Código {row.item.codigo} · Pág. {row.item.pagina_fonte}
                      </th>
                      <td>{row.item.quantidade_padrao}</td>
                      {reportCells(row).map((value, position) => (
                        <td key={position}>{value}</td>
                      ))}
                      <td>
                        {rowStatusLabels[row.status]}
                        {row.awaiting ? " · Aguardando ação" : ""}
                      </td>
                    </tr>
                  ))}
              </tbody>
            ))}
          </table>
        </div>
        <h3>Rubricas demonstrativas</h3>
        <dl className="cart-checklist-report-grid">
          {checkRoles.map(({ id, label }) => {
            const role = session.roles[id];
            return (
              <div key={id}>
                <dt>{label}</dt>
                <dd>
                  {role?.signed
                    ? `Marcada · ${dateLabel(role.date)} · ${role.time || emptyValue}`
                    : "Em branco"}
                </dd>
              </div>
            );
          })}
        </dl>
        <h3>Códigos de divergência e ação</h3>
        <ol className="cart-checklist-codes">
          {cartActionCodes.map(({ code, label }) => (
            <li key={code} value={Number(code)}>
              {label}
            </li>
          ))}
        </ol>
      </article>
    </dialog>,
    document.body,
  );
}
