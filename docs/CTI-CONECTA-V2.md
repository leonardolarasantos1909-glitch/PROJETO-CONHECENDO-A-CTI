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

## Homologação

Instale as dependências com `npm ci`, execute `npm test`, `npm run build` e `npm run test:e2e`. Use `npm run preview -- --port 4175` para conferir a versão compilada, inclusive offline depois da ativação do Service Worker. O SSR do Vite usado para contar os catálogos não substitui esses testes.

Consulte o [guia de configuração do Supabase](CTI-CONECTA-V2-SUPABASE.md) para banco, Auth, uploads privados e cenários de validação. Para publicar em uma URL compartilhada de homologação, use um Worker de teste selecionado pelo responsável e as credenciais públicas do Supabase de teste. O build local e um push em `cti-conecta-v2` deixam a aplicação pronta para revisão. O deploy na `main` depende da aprovação após a homologação.
