export const woundObservations = [
  { id: 'mark', label: 'Marca avermelhada sob a fixação', text: 'Observada marca avermelhada na pele sob a fixação de um dispositivo.' },
  { id: 'skin', label: 'Pele aparentemente íntegra', text: 'Pele aparentemente íntegra, conforme observação do caso.' },
  { id: 'pain', label: 'Dor: não informada', text: 'Informação sobre dor não fornecida no caso.' },
  { id: 'onset', label: 'Tempo de aparecimento: não informado', text: 'Tempo de aparecimento não informado no caso.' },
] as const;

export function buildWoundHandoff(selected: readonly string[]) {
  const included = woundObservations.filter(({ id }) => selected.includes(id));
  return {
    text: included.map(({ text }) => text).join(' '),
    count: included.length,
    missing: woundObservations.filter(({ id }) => !selected.includes(id)).map(({ label }) => label),
  };
}
