import { SpecialtyCases, type TrainingCase } from "../specialties/SpecialtyTraining";
import "../neuro/neuro.css";

const examples = [
  ["Chegada do paciente clínico", "O box está preparado, mas as alergias não foram informadas na chegada.", "Confirmar a informação com a equipe e registrar a pendência até obtê-la.", "Registrar que não há alergias.", "Ausência de informação não equivale a ausência de alergia."],
  ["Recepção em cirurgia cardíaca", "No cenário, o paciente chega com um dreno e a equipe informa que o sistema tem orientações específicas.", "Identificar o dispositivo, ouvir as orientações e comunicar os dados observados.", "Assumir o mesmo manejo para todos os drenos.", "O plano da equipe depende do tipo de dreno e do contexto cirúrgico."],
  ["Admissão neurocirúrgica", "A avaliação de chegada não inclui a resposta verbal porque o cenário informa presença de TOT.", "Registrar a limitação e os componentes observados.", "Atribuir uma resposta verbal normal.", "Registre o que é avaliável e informe a limitação conforme o instrumento."],
  ["Cirurgia geral", "Parte das orientações e da comunicação de destino não está disponível na ficha simulada.", "Marcar pendência e confirmar com a equipe.", "Assumir que todos os dados foram conferidos.", "Checklist e registro devem mostrar o que falta efetivamente confirmar."],
  ["RASS abaixo da meta", "No cenário, o RASS observado é −4 e o alvo registrado é de −2 a 0.", "Comunicar que o resultado está abaixo do alvo informado.", "Determinar a nova velocidade apenas pelo resultado.", "O comparador descreve a relação com a meta. A avaliação e a conduta dependem da equipe."],
  ["Agitação observada", "A movimentação aumentou durante a avaliação fictícia.", "Descrever a mudança e registrar a avaliação disponível.", "Registrar um diagnóstico definitivo com base apenas no movimento.", "Dados objetivos e contexto tornam a comunicação mais clara."],
  ["Delirium hiperativo", "O cenário descreve mudança flutuante e agitação.", "Documentar a mudança e usar a avaliação validada quando o cenário permitir.", "Classificar todos os casos de agitação como delirium.", "A triagem exige os critérios do instrumento e avaliação de possibilidade."],
  ["Delirium hipoativo", "A pessoa está menos interativa e o comportamento alterna ao longo do dia.", "Comparar com o basal e registrar flutuação e atenção avaliadas.", "Desconsiderar porque não há agitação.", "Alterações sem agitação também podem exigir avaliação."],
  ["Dor com via aérea artificial", "O paciente fictício não consegue autorrelatar dor durante ventilação.", "Conferir qual escala observacional é aplicável ao contexto.", "Registrar ausência de dor sem avaliar.", "A escolha da escala depende das condições de comunicação e da população."],
  ["Alarme ventilatório", "O alarme do ventilador do cenário coincide com uma mudança observada.", "Comunicar a alteração e os dados do suporte conforme o fluxo do cenário.", "Prescrever um novo parâmetro pelo alarme isolado.", "Um alarme precisa ser contextualizado com o paciente, a interface e a equipe."],
  ["Tendência hemodinâmica", "Duas medidas de pressão do cenário foram obtidas por métodos diferentes.", "Identificar método, horário e tendência antes de comparar.", "Tratar ambas como medidas invasivas.", "O método de medida é parte do dado a comunicar."],
  ["Conferência de DVA", "A simulação fornece uma taxa em unidades/h e uma quantidade em mg.", "Identificar a incompatibilidade dimensional e pedir conferência.", "Converter unidades biológicas para mg pelo mesmo fator de tempo.", "Unidades biológicas e massa são dimensões distintas."],
  ["Conversão de tempo", "O exercício informa 250 mL para 5 horas.", "Dividir o volume pelo tempo em horas, obtendo 50 mL/h.", "Multiplicar o volume pelo tempo, obtendo 1.250 mL/h.", "A taxa volumétrica é volume dividido pelo intervalo."],
  ["Gasometria e oxigenação", "Amostras antes e depois de alteração no suporte foram coletadas no cenário.", "Relacionar cada amostra ao horário, tipo e suporte observado.", "Comparar como se o suporte fosse igual.", "O contexto da coleta muda a interpretação dos resultados."],
  ["Eletrólitos e amostra", "O laudo fictício informa potássio e presença de hemólise.", "Comunicar o resultado e a observação sobre a amostra.", "Omitir a observação e estabelecer uma intervenção.", "Interferências pré-analíticas são parte importante da avaliação."],
  ["Glicemia abaixo do intervalo", "A glicemia fictícia foi obtida durante mudança do estado observado.", "Comunicar valor, unidade, horário e manifestações conforme o fluxo do exercício.", "Deixar para comunicar apenas na passagem de plantão.", "O dado objetivo com horário e contexto permite priorizar a avaliação."],
  ["Glicemia acima do intervalo", "O campo de unidade está em branco no valor exibido no cenário.", "Confirmar a unidade e registrar o contexto da amostra.", "Assumir que a unidade de todos os aparelhos é a mesma.", "Valores sem unidade podem ser interpretados incorretamente."],
  ["Monitorização neurológica", "O cenário descreve mudança pupilar em relação à observação anterior.", "Registrar horário, lateralidade e a mudança observada e comunicar à equipe.", "Inserir um resultado normal porque a avaliação anterior era normal.", "Tendência e lateralidade precisam permanecer explícitas."],
  ["Hemodiálise convencional", "Parte da sessão foi interrompida no cenário.", "Separar horário previsto, tempo efetivo e motivo comunicado.", "Registrar que a duração programada foi cumprida.", "Duração prevista e efetiva são informações diferentes."],
  ["Diálise contínua", "O exercício apresenta vazão de efluente e remoção líquida do paciente em campos distintos.", "Registrar os dois dados separadamente.", "Usar a vazão de efluente como remoção líquida do paciente.", "As duas grandezas têm finalidades diferentes."],
  ["Preparação de via aérea", "O cenário inclui equipamento de capnografia dentre os materiais.", "Identificar o material e conferir disponibilidade no exercício.", "Confundir o equipamento com o oxímetro de pulso.", "Capnografia e oximetria avaliam variáveis diferentes."],
  ["Comunicação em PCR", "O cenário fictício pede que um participante comunique o reconhecimento do evento.", "Transmitir o evento e as informações observadas ao time do cenário sem esperar a nota final.", "Adiar a comunicação até completar o formulário.", "A comunicação de emergência tem precedência sobre a redação do registro."],
  ["Perda de acesso", "A linha que estava em uso se desprendeu no cenário.", "Descrever acesso, sítio observado, terapia afetada e comunicação.", "Registrar acesso pérvio sem avaliação.", "A anotação preserva fatos conferidos e comunica a interrupção."],
  ["Round noturno", "Uma meta combinada na manhã aparece sem reavaliação no treinamento.", "Manter como pendência e indicar o que falta conferir.", "Marcar a meta como alcançada.", "Revisar uma meta exige distinguir avaliação realizada de tarefa pendente."],
  ["Anotação com tubo", "O texto fictício diz apenas que há um tubo.", "Solicitar esclarecimento do tipo e manter a informação original até confirmar.", "Substituir automaticamente por TOT.", "O tipo do dispositivo não se infere pela palavra tubo."],
  ["Passagem de plantão", "A equipe receptora pergunta pelos exames que ainda aguardam resultado.", "Distinguir resultados disponíveis e pendências comunicadas.", "Completar o resumo com resultados assumidos.", "A passagem deve transmitir fatos e pendências."],
  ["Transferência", "O destino do transporte fictício mudou após a preparação.", "Confirmar a equipe receptora e comunicar a mudança com os dados atuais.", "Manter o destino anterior no registro e na comunicação.", "O checklist precisa refletir as condições vigentes no cenário."],
] as const;

const cases: TrainingCase[] = examples.map(([title, situation, correct, distractor, explanation], index) => ({
  title,
  situation,
  options: index % 2 ? [distractor, correct] : [correct, distractor],
  answer: index % 2 ? "B" : "A",
  explanation,
}));

export function Scenarios() {
  return <section className="expansion-card expansion" aria-label="Treinamento por casos">
    <h2>Casos do plantão</h2>
    <p>Situações fictícias com pontuação educacional. Responda com base nos dados apresentados.</p>
    <SpecialtyCases cases={cases} />
    <div className="expansion-links">
      <a href="#caderno">Caderno de Bolso</a>
      <a href="#escalas">Instrumentos de avaliação</a>
      <a href="#urgencia-emergencia">Referências de urgência</a>
    </div>
  </section>;
}
