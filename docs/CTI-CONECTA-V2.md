# CTI Conecta 2.0

## Auditoria inicial

O checkpoint `cti-conecta-v2` parte de `2bb0301`, versão em produção antes do trabalho. A branch `main` é o ponto de retorno e deve permanecer na versão atual durante a homologação.

| Camada | Implementação existente |
| --- | --- |
| Interface | React 19, TypeScript estrito, Vite 6, Tailwind, Inter e Poppins, ícones Lucide |
| Navegação | React Router com fragmentos. `src/main.tsx` monta o shell, normaliza URLs diretas e carrega os guias sob demanda |
| Conteúdo | Catálogos de módulos, assuntos, siglário, medicamentos, PDFs e escalas no repositório. O índice local normaliza acentos, sinônimos e siglas |
| Experiência de estudo | Favoritos e página do caderno no navegador, checklists, quiz, cinco casos PBL, CTI virtual, anotações e pesquisa |
| Ferramentas clínicas educacionais | RCP com registro manual, carrinho adulto com simuladores, calculadoras, Diluição, Dicionário de Patologias e central de 14 escalas com resultados temporários |
| Especialidades | CTI Neuro, CTI Cardio, CTI Área 3, acesso independente ao Isolamento de Contato. Acessos Vasculares estava em rascunho local |
| Publicação | Workers Builds ligado à `main`, projeto de assets estáticos com fallback SPA em `wrangler.jsonc` |
| Offline | Manifesto standalone, ícones, Service Worker versionado, pré-cache de navegação/recursos e PDFs grandes sob demanda com suporte a Range |
| Validação | Vitest, Playwright em desktop e iPhone simulado, verificação de integridade dos PDFs e testes do Service Worker |

### Inventário conferido no checkpoint

- 11 módulos, 36 assuntos editoriais e 1.027 entradas na pesquisa.
- 765 termos no Siglário, 32 questões gerais, cinco casos PBL e 14 instrumentos interativos de avaliação.
- Nove PDFs originais cadastrados, 96 páginas no caderno digital e cinco apostilas sob demanda.
- 108 posições no inventário do carrinho de parada e 28 fichas de microbiologia do CTI Área 3.
- Rotas legadas incluem `#inicio`, `#modulos`, `#clinica`, `#diluicao`, `#rcp`, `#rcp/carrinho`, `#neuro`, `#cardio`, `#area-3`, `#isolamento-contato`, `#escalas`, `#glossario`, `#favoritos`, `#biblioteca`, `#caderno`, `#pdf`, `#primeiro-dia`, `#integracao`, `#cti-virtual` e `#projeto`.

### Riscos e validação

- A arquitetura original é estática. Supabase pode fornecer Auth, banco e objetos privados mantendo essa hospedagem. A ativação exige um projeto próprio e testes com pelo menos duas contas de homologação.
- A conta educacional deve manter dados separados por usuário. Resultados de escalas, configuração de calculadoras e eventos de RCP ficam fora do mecanismo de sincronização pessoal.
- O cache offline deve conter somente a aplicação e os materiais públicos autorizados. Os uploads pessoais ficam em bucket privado e dependem de conexão para visualização.
- A auditoria identificou textos de orientação anteriores à última entrega. Os PDFs, protocolos, calculadoras e critérios clínicos ficam sujeitos às referências e revisões do conteúdo de origem.
- O mockup 2.0 não estava disponível nos anexos no início. O proxy da workspace bloqueou as URLs públicas de referência e produção. A estrutura textual do brief e a identidade do app orientam a primeira versão visual.

## Entregas por etapa

| Etapa | Arquivos e comportamento |
| --- | --- |
| Interface | `src/main.tsx` e `src/features/v2/V2Home.tsx` organizam a Home e mantêm Neuro, Cardio e Área 3 em destaque no catálogo. `V2Navigation.tsx` fixa PCR no centro e abre a ferramenta por link direto. `theme.tsx`, `v2-theme.css` e `app-shell.css` integram os temas e as áreas seguras à navegação e aos módulos existentes. |
| Estudos | `V2Studies.tsx`, `V2Evolution.tsx` e `study*.ts*` registram visitas, conclusões explícitas, tempo ativo e tentativas educacionais. A barra indica a fração de conteúdos de estudo cadastrados que foram marcados como concluídos. Cada sessão conta somente enquanto a tela está ativa e até 30 segundos após a última interação. O progresso é uma medida de estudo. |
| Busca e acessos | `src/search.ts` e `V2Search.tsx` pesquisam assuntos, siglas, medicamentos e metadados de arquivos da conta ativa. `src/features/vascular/` reúne 27 fichas, 13 comparadores, 18 fichas de complicações e 54 exercícios comentados. A ficha do PowerPICC apresenta as famílias de produtos BD e exige conferência da documentação do REF e do lúmen antes da injeção sob pressão. |
| Conta e arquivos | `account.tsx`, `V2Profile.tsx`, `V2Files.tsx` e `supabase/` integram autenticação, perfis, exportação, exclusão e biblioteca privada. Pastas, metadados e documentos ficam sob o controle da conta. O Supabase exige configuração externa. |
| Sincronização e PWA | IndexedDB guarda o estudo por conta ou visitante. Alterações pessoais usam revisões de servidor e permitem resolver conflitos. `public/manifest.webmanifest` e `scripts/build-sw.mjs` mantêm o acervo público disponível offline. A interface oferece adoção explícita dos dados de visitante e aviso de atualização do cache. |

## Homologação

1. Instale as dependências com `npm ci` em Node.js 22.13 ou superior. Execute `npm test`, `npm run build` e `npm run test:e2e`. Para testes com Chromium instalado no sistema, informe seu caminho em `PLAYWRIGHT_EXECUTABLE_PATH`.
2. Rode `npm run preview -- --port 4175` para conferir `http://localhost:4175/`. Visite `/#rcp` e os módulos essenciais, espere a ativação do Service Worker e repita o acesso offline. A suíte de Playwright faz essa verificação para PCR no navegador. Use um navegador ou perfil de teste ao validar cache e atualizações.
3. Para homologação com conta, prepare o Supabase de teste e execute os cenários com duas contas e dois dispositivos descritos no [guia de configuração do Supabase](CTI-CONECTA-V2-SUPABASE.md).
4. Para validar o empacotamento Cloudflare, execute `npx wrangler deploy --dry-run --config wrangler.homologacao.jsonc`. A simulação executa o build e verifica os assets do Worker de homologação.
5. Para uma URL compartilhada de homologação, associe um Worker de teste ao mesmo repositório em **Workers Builds** e escolha `cti-conecta-v2` como branch desse Worker. Use Node.js 22.13 ou superior, `npm run build` como comando de build e `npx wrangler deploy --config wrangler.homologacao.jsonc` como comando de deploy. Configure as variáveis públicas de build do projeto de teste descritas no guia do Supabase. A configuração incluída chama o Worker de `cti-conecta-homologacao`. Se a equipe já tiver um Worker reservado para teste, confira o nome antes de iniciar o primeiro build.
6. Após o build da Cloudflare, confira o SHA da implantação e abra a URL de teste. A publicação na `main` requer aprovação após a homologação. No checkpoint `2bb0301`, o GitHub registrou `Workers Builds: cit-conecta`, e a configuração original `wrangler.jsonc` usa `projeto-cit-conecta`. Antes da publicação, confira no painel qual Worker serve o endereço aprovado para produção.

## Validações externas pendentes

- Comparação visual com o mockup do projeto e a referência de navegação, indisponíveis nesta sessão.
- Confirmação de conta, recuperação de senha, Google, armazenamento privado, sincronização em dois dispositivos e exclusão de uma conta de teste no Supabase hospedado. As políticas SQL foram exercitadas em PostgreSQL 16 com dois usuários e esquemas de teste.
- Conferência da instrução de uso BD por REF, revisão, calibre e lúmen da ficha PowerPICC para limites de pressão e vazão. A ficha mantém a orientação de consultar o fabricante e o protocolo institucional.
- Avisos publicados e lembretes de metas aparecem no aplicativo. A entrega por push depende de configuração de um serviço de notificações e de autorização do usuário. Apple Sign-In fica para a configuração futura do provedor.

## Verificações locais

- Vitest cobre a navegação de busca, integridade dos catálogos, progressos, validações de autenticação e arquivos, cálculos e pontuações. O teste do Service Worker cobre leitura offline, PDFs com Range, limites de cache e exclusão de rotas privadas.
- Playwright executa cenários em desktop e com viewport de iPhone, incluindo PCR offline, isolamento do fluxo visitante, temas, simuladores e rotas legadas.
- PostgreSQL 16 isolado executa as políticas de dois usuários, conflitos de sincronização e remoção do vínculo da foto de perfil.
- O Wrangler valida o build do Worker de homologação em modo de simulação. O Vite gera os recursos de PDF e alguns catálogos em arquivos JavaScript maiores que 500 kB antes da compactação.
