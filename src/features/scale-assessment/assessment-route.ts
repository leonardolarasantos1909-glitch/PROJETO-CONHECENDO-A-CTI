export const scalesRoute = "#escalas";
export const assessmentRoute = `${scalesRoute}/avaliar`;
export const completeAssessmentRoute = `${scalesRoute}/avaliacao-completa`;

export function scaleConsultationHref(id: string) {
  return `${scalesRoute}/${id === "glasgow" ? "escala-de-coma-de-glasgow" : id}`;
}
