import { useState, type ReactNode } from "react";
import { ClipboardCheck, Printer } from "lucide-react";
import { normalizeSearch } from "../../search";
import { CartChecklistReport } from "./CartChecklistReport";
import {
  cart,
  cartActionCodes,
  cartItems,
  cartUnits,
  compartments,
} from "./cart-data";
import {
  checkCartEntry,
  checkRoles,
  checkTotals,
  emptyCheckEntry,
  emptyDemoRole,
  expiryLabels,
  localCheckDateTime,
  rowStatusLabels,
  type CheckEntry,
  type CheckRow,
  type CheckSession,
} from "./cart-checklist-model";
import "./cart-checklist.css";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="cart-checklist-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function DemoIdentifier({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Field label={label}>
      <input
        value={value}
        inputMode="numeric"
        maxLength={16}
        onChange={(event) =>
          onChange(event.currentTarget.value.replace(/\D/g, ""))
        }
      />
    </Field>
  );
}

function SealGroup({
  label,
  seals,
  onChange,
}: {
  label: string;
  seals: string[];
  onChange: (seals: string[]) => void;
}) {
  return (
    <fieldset className="cart-checklist-fieldset">
      <legend>{label}</legend>
      <div className="cart-checklist-fields">
        {seals.map((seal, index) => (
          <DemoIdentifier
            key={index}
            label={`${label} ${index + 1}`}
            value={seal}
            onChange={(value) =>
              onChange(
                seals.map((current, position) =>
                  position === index ? value : current,
                ),
              )
            }
          />
        ))}
      </div>
    </fieldset>
  );
}

type UpdateEntry = (field: keyof CheckEntry, value: string) => void;

function CheckItem({
  row,
  onChange,
}: {
  row: CheckRow;
  onChange: UpdateEntry;
}) {
  const [open, setOpen] = useState(false);
  const {
    item,
    status,
    editable,
    values,
    rule,
    difference,
    expiry,
    replacementExpiry,
    invalidCounted,
    invalidFinal,
    awaiting,
  } = row;
  const blockedLabels = [
    "Quantidade conferida",
    "Validade",
    "Quantidade divergente",
    "Código de ação",
    "Quantidade final",
    "Validade do item reposto",
  ];

  return (
    <details
      className="cart-checklist-item"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        <div>
          <strong>{item.item}</strong>
          <span className="cart-checklist-item-meta">
            Código {item.codigo} · Padrão {item.quantidade_padrao} ·{" "}
            {item.compartmentName}
          </span>
        </div>
        <span className="cart-checklist-status" data-status={status}>
          {rowStatusLabels[status]}
        </span>
      </summary>
      {open && (
        <div className="cart-checklist-item-body">
          {item.nota_especifica && (
            <p className="cart-checklist-note">
              {
                cart.notas_itens_especificos[
                  item.nota_especifica as keyof typeof cart.notas_itens_especificos
                ]
              }
            </p>
          )}
          {editable ? (
            <>
              {rule && (
                <p>
                  Unidade de conferência · {rule.unit}
                  {rule.minimum
                    ? ` · Padrão estritamente superior a ${rule.standard} L`
                    : ""}
                </p>
              )}
              <div className="cart-checklist-fields">
                <Field label="Quantidade conferida">
                  <input
                    value={values.counted}
                    inputMode={rule?.minimum ? "decimal" : "numeric"}
                    maxLength={12}
                    aria-invalid={invalidCounted}
                    onChange={(event) =>
                      onChange("counted", event.currentTarget.value)
                    }
                  />
                  {invalidCounted && (
                    <small>
                      {rule?.minimum
                        ? "Informe um volume não negativo em litros."
                        : "Informe uma quantidade inteira não negativa."}
                    </small>
                  )}
                </Field>
                <Field label="Validade">
                  <input
                    type="date"
                    value={values.expiry}
                    onChange={(event) =>
                      onChange("expiry", event.currentTarget.value)
                    }
                  />
                  <small>{expiryLabels[expiry]}</small>
                </Field>
                <dl className="cart-checklist-difference" aria-live="polite">
                  <dt>Quantidade divergente</dt>
                  <dd>{difference}</dd>
                </dl>
                <Field label="Código de ação">
                  <select
                    value={values.action}
                    onChange={(event) =>
                      onChange("action", event.currentTarget.value)
                    }
                  >
                    <option value="">Sem código registrado</option>
                    {cartActionCodes.map(({ code, label }) => (
                      <option value={code} key={code}>
                        {code} · {label}
                      </option>
                    ))}
                  </select>
                  {awaiting && (
                    <small>Aguardando resolução da ação registrada.</small>
                  )}
                </Field>
                <Field label="Quantidade final">
                  <input
                    value={values.final}
                    inputMode={rule?.minimum ? "decimal" : "numeric"}
                    maxLength={12}
                    aria-invalid={invalidFinal}
                    onChange={(event) =>
                      onChange("final", event.currentTarget.value)
                    }
                  />
                  {invalidFinal && (
                    <small>
                      {rule?.minimum
                        ? "Informe um volume não negativo em litros."
                        : "Informe uma quantidade inteira não negativa."}
                    </small>
                  )}
                </Field>
                <Field label="Validade do item reposto">
                  <input
                    type="date"
                    value={values.replacementExpiry}
                    onChange={(event) =>
                      onChange("replacementExpiry", event.currentTarget.value)
                    }
                  />
                  <small>{expiryLabels[replacementExpiry]}</small>
                </Field>
              </div>
            </>
          ) : (
            <>
              {status === "locked" && (
                <p>
                  Os seis campos estão marcados com # na página{" "}
                  {item.pagina_fonte} da planilha original.
                </p>
              )}
              {status === "verify" && (
                <p>
                  Confirme o número do carrinho e a correspondência da unidade
                  com a nomenclatura da planilha. A regra depende da validação
                  institucional.
                </p>
              )}
              <div className="cart-checklist-fields">
                {blockedLabels.map((label) => (
                  <Field label={label} key={label}>
                    <input
                      disabled
                      value={
                        status === "locked" ? "#" : rowStatusLabels[status]
                      }
                    />
                  </Field>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </details>
  );
}

function initialSession(): CheckSession {
  return {
    ...localCheckDateTime(),
    number: "",
    unit: "",
    kind: cart.tipos_conferencia[0],
    openingSeals: ["", "", ""],
    closingSeals: ["", "", ""],
    replacementSeal: "",
    roles: {},
  };
}

export function CartChecklist() {
  const [session, setSession] = useState(initialSession);
  const [entries, setEntries] = useState<Record<string, CheckEntry>>({});
  const [compartment, setCompartment] = useState("");
  const [search, setSearch] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const rows = cartItems.map((item) =>
    checkCartEntry(
      item,
      entries[item.id] ?? emptyCheckEntry,
      session.unit,
      session.number,
      session.date,
    ),
  );
  const totals = checkTotals(rows);
  const term = search.trim();
  const query = normalizeSearch(term);
  const matching = rows.filter(
    ({ item }) =>
      (!compartment || compartment === item.compartmentId) &&
      (term === "#"
        ? item.codigo === "#"
        : normalizeSearch(`${item.item} ${item.codigo}`).includes(query)),
  );

  function updateSession<Key extends keyof CheckSession>(
    field: Key,
    value: CheckSession[Key],
  ) {
    setSession((current) => ({ ...current, [field]: value }));
  }

  function setEntry(id: string, field: keyof CheckEntry, value: string) {
    setEntries((current) => ({
      ...current,
      [id]: { ...(current[id] ?? emptyCheckEntry), [field]: value },
    }));
  }

  return (
    <div className="cart-checklist">
      <section
        className="cart-checklist-section"
        aria-labelledby="cart-checklist-data"
      >
        <h2 id="cart-checklist-data">Dados da conferência</h2>
        <p>
          Use números fictícios. O exercício permanece nesta tela, sem registro
          oficial nem autorização para abrir lacres.
        </p>
        <div className="cart-checklist-fields">
          <DemoIdentifier
            label="Número do carrinho fictício"
            value={session.number}
            onChange={(value) => updateSession("number", value)}
          />
          <Field label="Unidade">
            <select
              value={session.unit}
              onChange={(event) =>
                updateSession("unit", event.currentTarget.value)
              }
            >
              <option value="">Selecione a unidade</option>
              {cartUnits.map(({ id, label }) => (
                <option value={id} key={id}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Tipo de conferência">
            <select
              value={session.kind}
              onChange={(event) =>
                updateSession("kind", event.currentTarget.value)
              }
            >
              {cart.tipos_conferencia.map((kind) => (
                <option key={kind}>{kind}</option>
              ))}
            </select>
          </Field>
          <Field label="Data da conferência">
            <input
              type="date"
              value={session.date}
              onChange={(event) =>
                updateSession("date", event.currentTarget.value)
              }
            />
          </Field>
          <Field label="Hora da conferência">
            <input
              type="time"
              value={session.time}
              onChange={(event) =>
                updateSession("time", event.currentTarget.value)
              }
            />
          </Field>
        </div>
        <SealGroup
          label="Lacre inicial"
          seals={session.openingSeals}
          onChange={(values) => updateSession("openingSeals", values)}
        />
      </section>

      <section
        className="cart-checklist-section"
        aria-labelledby="cart-checklist-items"
      >
        <h2 id="cart-checklist-items">Conferência dos itens</h2>
        <dl
          className="cart-checklist-totals"
          aria-label="Indicadores da conferência"
          aria-live="polite"
        >
          {totals.map(({ label, count }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
        <p className="cart-checklist-note">
          Itens conferidos têm quantidade registrada. A pendência pode continuar
          em aberto. Validades em branco ficam sem avaliação. As divergências e
          validades iniciais permanecem visíveis após a reposição simulada.
        </p>
        <p className="cart-checklist-note">
          {rows.filter(({ status }) => status === "locked").length} bloqueados
          pela planilha ·{" "}
          {rows.filter(({ status }) => status === "not-applicable").length} não
          aplicáveis · {rows.filter(({ status }) => status === "verify").length}{" "}
          com aplicabilidade a validar
        </p>
        <div className="cart-checklist-fields">
          <Field label="Buscar item por nome ou código">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
          </Field>
          <Field label="Compartimento">
            <select
              value={compartment}
              onChange={(event) => setCompartment(event.currentTarget.value)}
            >
              <option value="">Todos os compartimentos</option>
              {compartments.map(({ id, nome }) => (
                <option key={id} value={id}>
                  {nome}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <p className="cart-checklist-note" role="status">
          {matching.length} de {cartItems.length} registros exibidos
        </p>
        {matching.length ? (
          matching.map((row) => (
            <CheckItem
              key={row.item.id}
              row={row}
              onChange={(field, value) => setEntry(row.item.id, field, value)}
            />
          ))
        ) : (
          <p>Nenhum item corresponde à busca neste compartimento.</p>
        )}
        <details className="cart-checklist-item">
          <summary>Códigos de divergência e ação da planilha</summary>
          <ol className="cart-checklist-codes">
            {cartActionCodes.map(({ code, label }) => (
              <li key={code} value={Number(code)}>
                {label}
              </li>
            ))}
          </ol>
        </details>
      </section>

      <section
        className="cart-checklist-section"
        aria-labelledby="cart-checklist-closing"
      >
        <h2 id="cart-checklist-closing">Encerramento demonstrativo</h2>
        <SealGroup
          label="Novo lacre"
          seals={session.closingSeals}
          onChange={(values) => updateSession("closingSeals", values)}
        />
        <DemoIdentifier
          label="Lacre de reposição de divergência"
          value={session.replacementSeal}
          onChange={(value) => updateSession("replacementSeal", value)}
        />
        <div className="cart-checklist-roles">
          {checkRoles.map(({ id, label }) => {
            const role = session.roles[id] ?? emptyDemoRole;
            const updateRole = (change: Partial<typeof role>) => {
              setSession((current) => ({
                ...current,
                roles: {
                  ...current.roles,
                  [id]: { ...(current.roles[id] ?? emptyDemoRole), ...change },
                },
              }));
            };
            return (
              <fieldset key={id} className="cart-checklist-fieldset">
                <legend>{label}</legend>
                <label className="cart-checklist-rubric">
                  <input
                    type="checkbox"
                    checked={role.signed}
                    onChange={(event) =>
                      updateRole({ signed: event.currentTarget.checked })
                    }
                  />
                  <span>Marcar rubrica demonstrativa</span>
                </label>
                <div className="cart-checklist-fields">
                  <Field label="Data da rubrica">
                    <input
                      type="date"
                      disabled={!role.signed}
                      value={role.date}
                      onChange={(event) =>
                        updateRole({ date: event.currentTarget.value })
                      }
                    />
                  </Field>
                  <Field label="Hora da rubrica">
                    <input
                      type="time"
                      disabled={!role.signed}
                      value={role.time}
                      onChange={(event) =>
                        updateRole({ time: event.currentTarget.value })
                      }
                    />
                  </Field>
                </div>
              </fieldset>
            );
          })}
        </div>
        <button
          className="button cart-checklist-report-button"
          type="button"
          onClick={() => setReportOpen(true)}
          aria-haspopup="dialog"
        >
          <Printer size={18} aria-hidden="true" /> Gerar relatório demonstrativo
        </button>
        <p className="cart-checklist-note">
          <ClipboardCheck size={16} aria-hidden="true" /> O relatório inclui os
          108 registros, inclusive os pendentes.
        </p>
      </section>

      {reportOpen && (
        <CartChecklistReport
          session={session}
          rows={rows}
          totals={totals}
          onClose={() => setReportOpen(false)}
        />
      )}
    </div>
  );
}
