# Publicação automática do CTI Conecta

O Worker existente `app` publica os arquivos estáticos de `dist/` no subdomínio de conta `cticonecta`. Alterações na branch `main` disparam o deploy quando o repositório está conectado a esse Worker pelo Workers Builds. [CTI Conecta em produção](https://app.cticonecta.workers.dev/)

## Configuração do Worker existente

No painel da Cloudflare, abra **Workers e Pages → app → Configurações → Build**. Confira a integração do GitHub nesse Worker e use os valores abaixo.

| Configuração | Valor |
| --- | --- |
| Repositório GitHub | `leonardolarasantos1909-glitch/PROJETO-CONHECENDO-A-CTI` |
| Worker | `app` |
| Subdomínio da conta | `cticonecta` |
| Branch de produção | `main` |
| Diretório raiz | Raiz do repositório |
| Node.js | `24` |
| Comando de build no painel | Deixar em branco |
| Comando de deploy | `npm run deploy` |
| Comando de preview | `npm run deploy:preview` |
| Assets | `dist/` (declarado no Wrangler) |

O Workers Builds instala as dependências a partir de `package-lock.json`. `npm run deploy` seleciona `wrangler.jsonc`, que executa `npm run build` e aponta para o Worker `app`. O subdomínio `cticonecta` é definido na conta da Cloudflare. O painel administra a autorização do GitHub e o acesso do Workers Builds ao Worker.

Ao revisar as configurações do painel, confira se comandos personalizados com `--name` e eventuais sobrescritas manuais de `WRANGLER_CI_OVERRIDE_NAME` apontam para `app`. O Workers Builds pode ajustar o nome ao Worker conectado durante o build. [Requisito de nome do Worker](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/#workers-name-requirement)

## Validação local

```sh
npm ci
npm run build
npm test
npm run deploy:check
npm run deploy:preview -- --dry-run
```

## Conferência após publicar

1. Em **Deployments**, confira se o build de produção terminou com sucesso e se o SHA corresponde ao commit em `main`.
2. Abra a URL de produção e teste `/#rcp`, incluindo começo direto, deslocamento, registro de eventos e relatório.
3. Confira a navegação, os PDFs, o manifesto, os ícones e o QR Code na página Projeto. Teste a leitura offline após a ativação do service worker. As apostilas entram no cache sob demanda.
