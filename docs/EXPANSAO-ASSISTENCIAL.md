# Expansão assistencial do CTI Conecta

## Auditoria inicial

A branch `cti-conecta-expansao-assistencial` partiu da `main` em
`15f03674c5b0d56af50959d6cc00025c74332336`. O aplicativo usa React 19, Vite,
TypeScript e React Router com rotas por hash. O Worker `app` serve a pasta
`dist`. O build de produção valida o livro e as apostilas, gera os assets e o
Service Worker versionado. Antes das alterações passaram o build, 272 testes
unitários e as verificações do Service Worker.

A auditoria identificou componentes existentes de escalas, cálculos, simulações
de especialidade, IOT, PCR, carrinho de parada, Biblioteca, Caderno nativo,
acessos vasculares e diálise. Supabase Auth e IndexedDB já fornecem o sistema
de visitante, sincronização educacional e histórico. A expansão reutiliza o
catálogo de estudos, as regras locais de persistência, o leitor de diluição e
as estruturas de busca sem mudanças em migrations, Edge Functions ou RLS.
O projeto não define um script independente de lint.

## Entrega local

| Área | Implementação | Rotas |
| --- | --- | --- |
| Experiência | Cartões Study, Plantão e Simulator, cinco abas e acesso rápido elevado à PCR | `#estudos`, `#plantao`, `#simular`, `#rcp` |
| Anotações | Gerador de dados observados, múltiplos acessos, prévia, desfazer, edição, confirmação, 29 modelos de procedimentos e revisão local com sugestões selecionáveis | `#plantao/anotacoes` e subabas |
| Comunicação | Passagem estruturada e SBAR, com dados preenchidos somente no exercício | `#plantao/passagem`, `#plantao/sbar` |
| Intercorrências | 26 fichas de reconhecimento e comunicação, registro fictício e links para consulta | `#plantao/intercorrencias` e fichas |
| Checklists | Quatro perfis de admissão, round por turno, alta, transferência e transporte, com status e resumo de pendências | `#plantao/admissao`, `#plantao/round`, `#plantao/alta` |
| PADIS | Dor, RASS, CAM-ICU, imobilidade e sono, com os instrumentos existentes vinculados | `#plantao/padis` |
| Infusão | RASS atual e meta informada, referências a medicamentos, conversor dimensional compartilhado e memória de cálculo | `#plantao/sedoanalgesia`, `#plantao/dva` |
| Exames | Catálogo pesquisável de 45 exames e medidas, fichas iniciais, comparação com intervalo fictício informado e gráfico de tendência. Relação PaO₂/FiO₂ vinculada à calculadora existente | `#plantao/exames` e fichas |
| Simulação | 27 casos fictícios com feedback e pontuação de estudo, cronômetro de PCR com eventos locais e acesso aos simuladores existentes | `#simular`, `#simular/pcr` |
| Integrações | Busca e favoritos para novos conteúdos, atalhos personalizados no registro educacional existente e links no Cardio, Neuro e Área 3 | `#pesquisa`, `#favoritos`, rotas das especialidades |

A nova implementação fica em `src/features/expansion/`. As alterações
de integração ficam em `src/main.tsx`, `src/features/v2/`, nos três guias
de especialidade e em `src/search.ts`. O Caderno de Bolso nativo, seus 96
conteúdos e o PDF de consulta continuam na Biblioteca. O acesso rápido à PCR
continua separado do cronômetro de casos fictícios.

Os textos experimentais, as listas de conferência e os eventos do cronômetro
são estados temporários da interface. Nenhum texto dos exercícios entra no
cache, nos registros de estudo ou em serviços de terceiros. A revisão exige
confirmação de dados fictícios e bloqueia padrões comuns de identificação
para cópia. Isso não equivale a anonimização automática de texto livre.
Atalhos, favoritos e resultados educacionais reutilizam a persistência por
conta ou visitante.

## Validação científica e escopo em aberto

A expansão é educacional e a revisão clínica institucional está pendente.
O núcleo de registros aponta para a Resolução Cofen nº 736/2024. Os módulos
clínicos encaminham para as referências e instrumentos que o aplicativo já
inclui, o ICU Liberation da SCCM e o Bulário Eletrônico da Anvisa. As novas
fichas não devem ser apresentadas como protocolos, e o vínculo com os
instrumentos existentes não certifica outra versão ou licença.

Estão pendentes a revisão específica das referências externas nesta execução,
as monografias completas com farmacocinética e contraindicações por apresentação,
a validação de intervalos laboratoriais, a expansão de coleta e causas por
exame, casos específicos por intercorrência, as ilustrações e monitorização
próprias de cada cenário, o aprofundamento especializado e a conversão nativa
das apostilas que ainda são PDFs. Braden e Morse exigem conferência de versão
e condições de uso. Valores críticos e quantidades institucionais não foram
definidos. As divergências sinalizadas sobre fentanil, dexmedetomidina,
noradrenalina e vasopressina aguardam conferência clínica e farmacêutica.
A titulação automatizada e os protocolos restritos ficaram fora da interface
e do bundle público. Login e exclusão em conta real exigem ambiente de
homologação com autorização e dados de teste.

## Revisão técnica

A validação usa `npm test`, `npm run typecheck`, `npm run build` e
`npm run test:e2e` com os projetos desktop e mobile. A suíte cobre navegação,
progresso, continuidade das rotas e uso offline com o Service Worker. Os testes
da expansão verificam geração de texto vazio, múltiplos acessos, detecção de
contradições, aplicação restrita de correções, unidades, ausência de valores,
preservação de dimensões, personalização e navegação interativa.

Para revisar localmente, gere `dist` com `npm run build`, inicie
`npm run preview` e abra o Início, Plantão, Simulator e Estudos. Para conferir
o offline, aguarde o Service Worker controlar a página antes de desligar a
conexão. Para um futuro deploy, depois de aprovação, verifique as alterações
na branch de revisão, confirme a base da `main` e acompanhe o build do Worker
`app` pelo GitHub e pela Cloudflare. Esta branch fica local.

### Resultados da execução

- Build final, TypeScript e 282 testes unitários aprovados. A rotina de
  integridade também aprovou o Service Worker e os PDFs existentes.
- 110 testes de navegação aprovados na regressão completa. Após os ajustes da
  calculadora de oxigenação, busca de exames e formulários, a suíte dirigida
  aprovou 30 cenários em desktop e celular emulado.
- Troca de cache verificada em iPhone 13 e Pixel 7 emulados. A ativação removeu
  o cache anterior e manteve a página retomada, o Caderno nativo e o PDF offline.
- Capturas locais da página inicial, do Plantão no celular e da Central de
  Anotações estão em `/workspace/cti-expansao-previa/`.
