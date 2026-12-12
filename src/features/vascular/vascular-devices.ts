import { devices, type Device, type DeviceCategory } from "./device-data";

export const vascularAtlasHref = "#acessos-vasculares/atlas";

export const vascularCategories: Record<DeviceCategory, string> = {
  periferico: "Acessos periféricos",
  central: "Acessos venosos centrais",
  dialitico: "Acessos dialíticos",
  arterial: "Monitorização invasiva",
  avancado: "Acessos de emergência e avançados",
};

const powerPicc: Device = {
  id: "powerpicc",
  name: "Cateter central de inserção periférica compatível com injeção sob pressão",
  acronym: "PowerPICC®",
  institutionalName: "PowerPICC®",
  aliases: [
    "Power PICC",
    "PowerPICC SOLO 2",
    "PowerPICC Provena",
    "PowerPICC SV",
    "PICC injetável sob pressão",
    "PICC para injeção de contraste",
  ],
  category: "central",
  art: "powerpicc",
  physical:
    "Cateter longo e flexível com hub, extensão externa, conectores e marcações de comprimento. O desenho dos conectores, válvulas e clamps depende da apresentação.",
  identification:
    "Confira o nome BD, o código REF, o registro de inserção, a instrução de uso e as marcações do lúmen autorizado. A coloração roxa pode ajudar a reconhecer o produto, mas é insuficiente para confirmar o uso com injetor.",
  insertion:
    "Uma veia periférica selecionada pela equipe habilitada. No membro superior, o vaso depende da anatomia, do plano terapêutico e da preservação venosa.",
  tip: "Posição venosa central confirmada. Em adultos com acesso pelo membro superior, a referência costuma ser o trecho inferior da veia cava superior ou a transição cavoatrial, conforme avaliação e protocolo.",
  lumens:
    "A quantidade e a indicação de cada lúmen variam por apresentação. Confira o rótulo individual dos extensores e os usos autorizados na documentação da BD.",
  caliber:
    "O calibre externo é informado em French. Confirme no rótulo da referência instalada o diâmetro, o comprimento e as características de cada via.",
  construction:
    "Polímero flexível com marcações que permitem comparar o comprimento externo. Material, comprimento, válvula e demais componentes variam por referência.",
  indications:
    "Acesso venoso central para terapias prescritas, incluindo contraste sob pressão quando a apresentação, o lúmen e as condições constam nas instruções da BD e no protocolo de radiologia.",
  contraindications:
    "Trombose, infecção, anatomia inadequada e necessidade de preservar veias para diálise exigem avaliação especializada. Deslocamento suspeito, resistência, dano ou identificação incompleta exigem avaliação antes de usar o acesso.",
  purpose:
    "Obter acesso venoso central pela periferia e permitir injeção sob pressão nas condições especificadas pelo fabricante.",
  dwell:
    "A permanência depende da necessidade clínica, do funcionamento e das condições do sítio. Reavalie a indicação durante o tratamento e coordene a retirada com a equipe.",
  therapies:
    "Medicamentos e soluções centrais conforme prescrição, compatibilidade e política de lúmens. Para contraste e monitorização de pressão venosa central, confira a autorização e os limites da referência e do lúmen.",
  care: "Antes do uso, confirme a liberação registrada. Observe a permeabilidade, mantenha técnica asséptica e identifique as conexões. As orientações de manutenção e bloqueio variam com a apresentação e o protocolo.",
  dressing:
    "Confirme o comprimento externo registrado, proteja contra tração e verifique a integridade da fixação e do curativo. Higiene, escolha e troca da cobertura seguem a política institucional.",
  monitoring:
    "Observe o sítio, as extensões, o comprimento externo e a resposta à infusão. A equipe verifica se a apresentação e o lúmen estão autorizados para monitorizar a pressão venosa central.",
  complications:
    "Infecção, trombose, obstrução, ruptura, migração, extravasamento ou perda da integridade do sistema.",
  alerts:
    "Dor, rubor, edema, febre, vazamento, alteração do comprimento externo e resistência inesperada exigem comunicação à equipe responsável.",
  scope:
    "A equipe habilitada confirma posição, liberação, modelo, autorização do lúmen e integridade do sistema antes de conectar injetor ou transdutor. A atuação da enfermagem segue as normas aplicáveis, a instrução de uso e o protocolo institucional.",
  refs: ["bd-powerpicc", "cofen-picc", "anvisa", "cdc", "kdoqi"],
};

export const vascularDevices: readonly Device[] = [
  ...devices,
  powerPicc,
];

export function vascularDeviceHref(id: string) {
  return `${vascularAtlasHref}/${id}`;
}

export function vascularDeviceTitle(device: Device) {
  return device.institutionalName;
}
