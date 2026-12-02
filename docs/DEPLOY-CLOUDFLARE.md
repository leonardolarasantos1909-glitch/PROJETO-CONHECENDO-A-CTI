# Publicação automática do CTI Conecta

O Worker existente `projeto-cit-conecta` publica os arquivos estáticos de `dist/`. Alterações na branch `main` disparam o deploy quando o repositório está conectado ao Worker pelo Workers Builds. [CTI Conecta em produção](https://projeto-cit-conecta.leonardolara-santos1909.workers.dev/)

## Configuração do Worker existente

No painel do Cloudflare, abra **Workers e Pages → projeto-cit-conecta → Configurações → Build**. Conecte ou confira a integração do GitHub nesse Worker.

| Configuração | Valor |
| --- | --- |
| Repositório GitHub | `leonardolarasantos1909-glitch/PROJETO-CONHECENDO-A-CTI` |
| Branch de produção | `main` |
| Diretório raiz | Raiz do repositório |
| Node.js | `24` |
| Comando de build no painel | Deixar em branco |
| Comando de deploy | `npm run deploy` |
| Assets | `dist/` (declarado no Wrangler) |

O Workers Builds instala as dependências a partir de `package-lock.json`. Ao executar `npm run deploy`, o Wrangler roda `npm run build` uma vez conforme o `wrangler.jsonc` e envia os arquivos gerados. A autorização do GitHub e o acesso do Workers Builds ao Worker são administrados pelo painel do Cloudflare.

## Validação local

```sh
npm ci
npm run build
npm test
npm run deploy:check
```

## Conferência após publicar

1. Em **Deployments**, confira se o build de produção terminou com sucesso e se o SHA corresponde ao commit em `main`.
2. Abra a URL de produção e teste `/#rcp`, incluindo começo direto, deslocamento, registro de eventos e relatório.
3. Confira a navegação, os PDFs, o manifesto, os ícones e o QR Code na página Projeto. Teste a leitura offline após a ativação do service worker. As apostilas entram no cache sob demanda.
