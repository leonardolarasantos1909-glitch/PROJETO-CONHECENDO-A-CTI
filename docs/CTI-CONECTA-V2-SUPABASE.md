# Configuração de conta, sincronização e arquivos do CTI Conecta 2.0

## Estado da integração

A aplicação funciona em modo visitante com os conteúdos educacionais, RCP, escalas, pesquisa e calculadoras. Conta, persistência na nuvem e biblioteca privada são ativadas por um projeto Supabase configurado. Use um projeto exclusivo para a homologação. A Cloudflare serve a aplicação estática e o Supabase executa Auth, PostgreSQL, Storage e Edge Functions. As credenciais de homologação pertencem ao responsável pela operação.

## 1. Banco e funções de homologação

Na [plataforma Supabase](https://supabase.com/dashboard), crie ou selecione o projeto de homologação e anote seu identificador. Use a [CLI oficial](https://supabase.com/docs/guides/cli) para inspecionar e aplicar a migração versionada. Execute estes comandos na branch `cti-conecta-v2`, com sua sessão autenticada na CLI e a referência do projeto de homologação disponível em `CTI_SUPABASE_TEST_REF`.

```sh
supabase link --project-ref "$CTI_SUPABASE_TEST_REF"
supabase db push --dry-run
supabase db push
supabase functions deploy upload-file
supabase functions deploy delete-account
```

O arquivo `supabase/config.toml` desativa a validação legada do gateway nestas duas funções. Cada função valida o token de acesso com Supabase Auth e obtém o identificador pela sessão autenticada. O corpo, a URL e os parâmetros enviados pelo cliente não definem o proprietário. A função de exclusão exige autenticação recente e a confirmação `EXCLUIR`.

Em **Edge Functions → Secrets**, configure `CTI_ALLOWED_ORIGINS` com as origens da homologação autorizadas, separadas por vírgula. Escreva origens completas, como `https://seu-worker-de-homologacao.example` e `http://localhost:4175`, sem caminhos ou barras finais. A configuração controla CORS. A autorização permanece vinculada ao token em todas as origens. As funções usam `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY` do ambiente gerenciado. Se o projeto usar apenas as chaves novas, informe a chave pública em `CTI_AUTH_PUBLIC_KEY` e a chave secreta correspondente em `CTI_AUTH_SERVICE_KEY`, somente nos segredos das funções.

A migração configura o bucket privado `cti-private-files`. Confira a visibilidade **Private** em **Storage**. O limite é 10 MiB por upload, 100 MiB reservados por conta, 500 entradas de biblioteca e 250 pastas. Os tipos aceitos são PDF, JPEG, PNG, WebP e TXT UTF-8. Reserve o metadado antes de enviar o arquivo pela função. A verificação do tamanho em bytes e da assinatura do formato permite tratar entradas incompatíveis, com download e visualização por URLs temporárias de 60 segundos. Para inspeção de malware em uma operação institucional, avalie incluir um serviço aprovado de varredura.

## 2. E-mail, redirecionamento e Google

1. Em **Authentication → Providers**, habilite e-mail e senha e mantenha a confirmação de e-mail ativa. A utilização como visitante é local ao app. Deixe a criação de usuários anônimos pelo Supabase Auth desabilitada.
2. Configure a entrega de e-mails conforme as regras do seu projeto, preferencialmente com o SMTP do ambiente de homologação. Nos modelos de confirmação e recuperação, preserve o link ou o token de verificação previsto pelo Supabase. Confira limites de envio e recebimento antes de testar com usuários externos.
3. Em **Authentication → URL Configuration**, coloque a origem HTTPS da homologação em **Site URL**. Em **Redirect URLs**, autorize `https://<origem>/?cti-auth=login`, `https://<origem>/?cti-auth=confirm` e `https://<origem>/?cti-auth=recover`, substituindo `<origem>` pelo domínio correto. Se for testar localmente, adicione as três URLs equivalentes para `http://localhost:4175` ou para a origem Vite usada no teste. O navegador retorna para `#perfil` após a troca do código PKCE.
4. Para Google, crie a configuração OAuth do ambiente de teste no Google Cloud e adicione a URL de callback indicada em **Authentication → Providers → Google**. O callback do Google pertence ao Supabase e normalmente termina em `/auth/v1/callback`. Insira o ID e o segredo do cliente OAuth no Supabase. Habilite o provedor e ajuste os usuários de teste na tela de consentimento do Google. Depois habilite `VITE_SUPABASE_GOOGLE_ENABLED=true` no próximo build da homologação.

Apple Sign-In permanece uma integração futura. Caso seja configurado posteriormente, habilite o provedor e teste condicionalmente o novo fluxo antes de adicioná-lo à interface.

## 3. Build e ambiente Cloudflare

Copie `.env.example` para `.env.local` no desenvolvimento. Para o preview do Worker `app`, configure estas variáveis no build de homologação e verifique o escopo delas no Workers Builds. O build público funciona no modo visitante quando as variáveis de conta estão vazias.

| Variável | Valor |
| --- | --- |
| `VITE_SUPABASE_URL` | URL HTTPS pública do projeto Supabase de homologação |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública `sb_publishable_…` ou chave legada com papel `anon` |
| `VITE_SUPABASE_GOOGLE_ENABLED` | `true` depois de testar a configuração Google, `false` nos demais casos |

O Vite inclui variáveis `VITE_` no JavaScript servido ao navegador. A chave administrativa, o segredo OAuth e chaves pessoais permanecem nos ambientes do Supabase e Google. Use `npm ci`, `npm run build` e `npm run deploy:check` antes de testar a URL de homologação. Mantenha o Worker de produção na `main` até a aprovação. Configure separadamente as URLs, segredos e dados de cada ambiente.

## 4. Regras dos dados pessoais

| Área | Implementação |
| --- | --- |
| Perfil | `profiles` com chave estrangeira para `auth.users`, identificação vinculada à sessão e papel educacional sem privilégios operacionais. A foto opcional referencia uma imagem da própria biblioteca privada e o vínculo é removido se a imagem for excluída |
| Estudos | `learning_records` com chave `(user_id, kind, key)`, revisão e marca de exclusão. Mantém progresso, eventos de estudo, favoritos, anotações, metas, preferências e outros registros educacionais |
| Conflitos | A RPC `put_learning_record` grava com a revisão esperada. O cliente recupera a versão recente e sinaliza divergência. Eventos de aprendizado com IDs distintos permanecem registrados |
| Arquivos | `files` e `folders` com RLS por usuário. As chaves compostas impedem vincular entradas a pastas de outra conta. Validações limitam tipo, tamanho e espaço |
| Avisos | `app_announcements` permite a leitura de publicações liberadas. Operações administrativas permanecem no servidor |
| Sessão e modo local | IndexedDB com escopo de conta e escopo visitante. A adoção de dados do visitante depende da escolha do usuário |
| Avaliações clínicas | Escalas, entradas de calculadoras e registro de RCP permanecem fora dos dados pessoais sincronizados |

A exportação pelo perfil entrega dados estruturados em JSON. Para obter os documentos binários, baixe-os na Biblioteca pessoal. A exclusão da conta remove objetos e aciona as chaves estrangeiras para os registros associados. Após confirmação, o app tenta limpar suas cópias locais e encerrar a sessão. Uma exclusão interrompida permanece em modo de recuperação: entre novamente e repita a confirmação para concluir. Cópias exportadas, backups e dados de outros dispositivos seguem seus respectivos controles de armazenamento e retenção.

Mantenha a Política de privacidade e os Termos alinhados ao responsável pela operação, aos canais para exercício de direitos e aos prazos de backups e logs adotados. Nos ambientes de teste, utilize dados fictícios e materiais educacionais autorizados. Prontuários e registros que identifiquem pacientes ficam fora do aplicativo.

## 5. Verificação antes da aprovação

- Crie duas contas descartáveis de homologação, confirme os e-mails e teste a recuperação, a sessão no navegador e a saída. Teste o Google caso tenha habilitado o provedor.
- Na conta A, grave progresso e favoritos. Abra a mesma conta em um segundo navegador e confira a recuperação, uma alteração offline seguida de reconexão e o resultado de uma edição concorrente.
- Na conta A, crie uma pasta, salve um documento permitido, renomeie, mova, visualize, baixe e remova a entrada. Confirme os limites e o bloqueio de formatos indevidos.
- Na conta B e no modo visitante, verifique que a lista privada e os objetos pertencentes à conta A só aparecem para o proprietário. Confirme que URLs temporárias expiram.
- Exporte e exclua uma das contas descartáveis. Valide a remoção dos documentos e registros e a autonomia da outra conta. Abra a aplicação offline depois de preparado o cache público e acesse RCP, escalas, calculadora e Siglário.

`supabase/tests/row-security.sql` e `supabase/tests/profile-photo.sql` rodam após as migrações em PostgreSQL 16 e revertem os dados de teste ao terminar. Em um Supabase local descartável, inicie os serviços com `supabase start`, aplique as migrações com `supabase db reset` e execute `psql <URL-DO-BANCO-LOCAL> -v ON_ERROR_STOP=1 -f supabase/tests/row-security.sql -f supabase/tests/profile-photo.sql` como proprietário do banco. Os testes foram executados em PostgreSQL 16 isolado, com esquemas de autenticação e Storage mínimos para exercer as políticas SQL. As funções de validação de arquivo e exclusão também têm validações automatizadas. Os fluxos com Auth, SMTP, Google, objetos reais e Edge Functions hospedados permanecem pendentes até a configuração e a homologação descritas neste guia.
