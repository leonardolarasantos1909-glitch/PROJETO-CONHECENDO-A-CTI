# Reformulação da interface do CTI Conecta

## Auditoria do código e da publicação

- A branch `cti-conecta-interface` parte de `df54506`. O ref local `checkpoint-interface-20261213` preserva esse ponto de restauração e a `main` continua em `2bb0301` durante a homologação.
- `index.html` carrega `src/main.tsx`. A aplicação usa React 19, TypeScript e Vite. O `HashRouter` conserva as rotas antigas, como `/#clinica`, `/#diluicao`, `/#rcp`, `/#area-3` e os links dos PDFs.
- A Home anterior da branch combinava `V2Home` com uma cópia da vitrine e da busca da página de módulos. A nova Home é renderizada diretamente em `#inicio`. O catálogo completo, os cards originais e seus favoritos continuam em `#modulos`. As branches anteriores preservam o histórico do projeto.
- `src/style.css` e `src/connect.css` continuam a fornecer estilos de conteúdo. A estrutura de navegação usa `app-shell.css`, `v2-theme.css` e `v2-navigation.css`. Home, Biblioteca, Estudos, PCR e Área 3 incluem estilos próprios conectados às rotas reais.
- `npm run build` confere os cadernos, executa TypeScript e Vite e gera o Service Worker. Vite escreve em `dist/`. Os dois arquivos Wrangler apontam `assets.directory` para esse diretório, com fallback SPA.
- `public/_headers` configura revalidação do HTML, manifesto e Service Worker. Os assets do Vite usam nomes com hash. `scripts/build-sw.mjs` usa o conteúdo do build e dos PDFs para versionar o cache. O HTML é solicitado à rede com fallback offline. A troca do cache aguarda a confirmação na interface. O aviso de atualização fica oculto durante o registro de PCR.
- A `main` e a versão 2.0 anterior são referências distintas. O build automático de `df54506` no Worker `cit-conecta` falhou. O endereço de produção informado no novo pedido é `conhecendo-a-cti.conhecendoa-cti.workers.dev`. O ambiente retornou 403 para esse endereço e para a referência estética `rockpraxedes.github.io`. A reprodução local da `main` foi usada como referência anterior, e o texto do pedido orientou a composição original.
- A configuração versionada de produção tem nome `projeto-cit-conecta`. A configuração separada de teste tem nome `cti-conecta-homologacao`. O vínculo entre o domínio informado e o Worker responsável deve ser conferido no painel antes da aprovação de qualquer implantação.

## Entrega

| Área | Implementação |
| --- | --- |
| Home e cabeçalho | `src/features/v2/V2Home.tsx`, `AppHeader.tsx` e `v2-home.css`. Saudação local, avatar, avisos, tema, busca, oito atalhos, seis destaques, retomada e favoritos reais. O folder Acolher também é cuidar continua na Home. |
| Navegação | `V2Navigation.tsx`, `v2-navigation.css` e `app-shell.css`. Início, Biblioteca, PCR, Estudos e Perfil. Calculadora flutuante fora da sessão de PCR e dos leitores de documentos. |
| Biblioteca e busca | `V2ClinicalLibrary.tsx`, `v2-library.css`, `src/HomeSearch.tsx` e `src/favorites.ts`. Categorias, resultados agrupados, favoritos, acervo de Diluição e links para os PDFs e fontes existentes. A biblioteca pessoal fica acessível por Meus arquivos. |
| Estudos | `V2Studies.tsx` e `v2-study-hub.css`. Progresso por módulo, histórico, retomada e filtros de atividade. Casos, exercícios, CTI Virtual, anotações e checklist reaproveitam as ferramentas existentes. |
| PCR e Área 3 | `EmergencyStudy.tsx`, `emergency-study.css`, `Resuscitation.tsx` e `src/features/area3/`. A consulta reúne diretrizes, ritmos, medicamentos, carrinho e checklist. Área 3 oferece atalhos para as terapias renais, isolamento, rotinas e fichas vasculares. Os dados clínicos, as fórmulas de cálculo e o registro de PCR foram preservados. |
| Conta | O Supabase e IndexedDB da branch 2.0 continuam responsáveis por Auth, biblioteca privada e sincronização. O modo visitante permite usar as ferramentas públicas sem conta. |

## Como validar e homologar

```sh
npm ci
npm test
npm run build
npm run test:e2e
npx wrangler deploy --dry-run --config wrangler.homologacao.jsonc
```

Use Node.js 22.13 ou superior. Se usar o Chromium do sistema, informe o caminho em `PLAYWRIGHT_EXECUTABLE_PATH`. Para revisar localmente, execute `npm run preview -- --port 4175`. Compare as telas no mesmo tamanho de viewport e confira o cache na seção Application do navegador, com o Service Worker `/sw.js`.

Em um Worker de homologação, associe o repositório e a branch `cti-conecta-interface` no Workers Builds. Use `npm run build` como comando de build e `npx wrangler deploy --config wrangler.homologacao.jsonc` como comando de implantação. Confira o commit e a URL de teste no resultado do serviço antes de considerar a publicação concluída. Caso o painel já use um Worker de teste com outro nome, a configuração de homologação deve apontar para o Worker selecionado. A implantação na produção depende de aprovação.

Para homologar a conta, configure a URL e a chave pública do projeto de teste no build e aplique as migrações e funções. Habilite os redirecionamentos do ambiente, envio de e-mail e Google somente se disponível. Os passos e as verificações ponta a ponta estão no [guia de configuração do Supabase](CTI-CONECTA-V2-SUPABASE.md).
