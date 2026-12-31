# Configuração do Supabase (login e progresso)

**Para quem:** quem vai ligar o login com Google, no próprio computador ou no site publicado.
**Conferido em:** 2026-12-31, contra o código do repositório e a documentação oficial. O passo a
passo nos painéis ainda não foi executado em um projeto real; se um menu tiver mudado de nome,
corrija este arquivo.

Sem esta configuração o site funciona, apenas sem contas.

Você precisa de uma conta no [Supabase](https://supabase.com/), uma conta Google, Node.js 24 e o
repositório clonado.

## Antes de ligar o login no site publicado

Com o login, o projeto passa a guardar dados pessoais. Resolva antes:

- [ ] Definir um **canal privado de contato** para pedidos sobre dados. Issues do GitHub são
      públicas e não servem para isso.
- [ ] Escolher a **região do banco** (ela não pode ser trocada depois).
- [ ] Completar a [página de privacidade](../src/app/privacidade/page.tsx) com o canal de contato
      e a região.

## 1. Criar o projeto

1. Acesse o [painel do Supabase](https://supabase.com/dashboard) e crie um projeto no plano
   gratuito.
2. Escolha a região. São Paulo (`sa-east-1`) é a mais próxima dos estudantes. Não dá para trocar
   depois.
3. Gere uma senha forte para o banco e guarde-a em um gerenciador de senhas. Nunca a coloque no
   repositório.
4. Anote o identificador do projeto (_project ref_): é o trecho antes de `.supabase.co` no
   endereço do projeto.

## 2. Criar a tabela e as regras de acesso

As migrações em [`supabase/migrations/`](../supabase/migrations/) criam a tabela `progress`, as
políticas de RLS (cada pessoa só alcança as próprias linhas) e a função que apaga a conta.

Na raiz do repositório:

```bash
npx supabase login
npx supabase init
npx supabase link --project-ref <project-ref>
npx supabase db push --remote --dry-run
npx supabase db push --remote
```

- `init` cria o arquivo de configuração local da CLI em `supabase/`. Ele não faz parte do
  projeto: não o inclua em commits.
- O `--dry-run` mostra o que será aplicado. Sem `--remote`, a CLI age sobre o banco local, não
  sobre o projeto na nuvem.

Alternativa sem a CLI: cole o conteúdo do arquivo de migração no **SQL Editor** do painel e
execute. A documentação do Supabase desaconselha alterar o banco remoto assim: o histórico de
migrações não é registrado, e um `db push` posterior falha. Prefira a CLI.

## 3. Criar a credencial no Google

1. No [Google Cloud Console](https://console.cloud.google.com/), crie um projeto (ou escolha um)
   e abra o [Google Auth Platform](https://console.cloud.google.com/auth/overview).
2. Em **Branding**, informe o nome do aplicativo e o e-mail de suporte. Esses dados aparecem na
   tela de consentimento; use um e-mail que possa ser público.
3. Em **Audience**, escolha o público externo. Enquanto o app estiver em teste, só os usuários de
   teste cadastrados ali conseguem entrar; publique-o quando o site for aberto a todos.
4. Em **Data Access**, mantenha apenas `openid` (adicione manualmente),
   `.../auth/userinfo.email` e `.../auth/userinfo.profile`. Escopos a mais podem exigir
   verificação do Google.
5. No Supabase, abra **Authentication > Providers > Google** (na documentação:
   [página do provedor](https://supabase.com/dashboard/project/_/auth/providers?provider=Google))
   e copie a **Callback URL**, no formato `https://<project-ref>.supabase.co/auth/v1/callback`.
6. No Google, em **Clients**, crie um **OAuth client ID** do tipo **Web application**:
   - **Authorized JavaScript origins:** o endereço de produção, sem caminho (no projeto de
     desenvolvimento, `http://localhost:3000`).
   - **Authorized redirect URIs:** a Callback URL copiada.
7. Volte à página do provedor no Supabase, ative o Google, cole o **Client ID** e o
   **Client Secret** e salve.

O _Client Secret_ fica somente no painel do Supabase.

## 4. Permitir os endereços de retorno

Em [**Authentication > URL Configuration**](https://supabase.com/dashboard/project/_/auth/url-configuration):

- **Site URL:** o endereço de produção do site.
- **Redirect URLs:** somente `https://<dominio-de-producao>/**`.

O `/**` é necessário porque, depois do login, o site volta para a página em que a pessoa estava,
e o caminho varia. **Não use curinga no domínio**, nem libere domínios de prévia: qualquer
endereço aceito aqui pode receber o retorno do login.

Para desenvolver, use um projeto Supabase separado, com **Site URL** `http://localhost:3000` e
**Redirect URLs** `http://localhost:3000/**`. Não deixe `localhost` no projeto de produção.

## 5. Configurar as variáveis

Copie [`.env.example`](../.env.example) para `.env.local` (esse arquivo é ignorado pelo Git):

| Variável                               | Onde encontrar                                                  |
| -------------------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Botão **Connect** do projeto                                    |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **Connect** ou **Settings > API Keys**, chave `sb_publishable_` |

> **Só a chave publicável vai para o site.** Tudo que começa com `NEXT_PUBLIC_` é embutido no
> JavaScript e qualquer visitante pode ler. Nunca use a chave secreta (`sb_secret_`) nem a
> antiga `service_role`: elas ignoram as regras de acesso e expõem os dados de todo mundo. Se uma
> delas vazar, substitua-a no painel imediatamente.

Reinicie o `npm run dev`. O botão **Entrar com Google** deve aparecer. No site publicado, as
mesmas variáveis são [variáveis de build](publicacao-cloudflare.md).

Antes de publicar, edite [`public/_headers`](../public/_headers): no `connect-src` da regra `/*`,
troque `https://*.supabase.co` pelo endereço exato do seu projeto,
`https://<project-ref>.supabase.co`. Assim o navegador não aceita conexões com projetos de
terceiros. Não altere a regra `connect-src 'self'` de `/_next/static/*`.

## 6. Testar o isolamento entre contas

Faça este teste antes de divulgar o site e sempre que mudar uma migração. Os testes automáticos
([`tests/database/progress.test.ts`](../tests/database/progress.test.ts)) cobrem as regras em um
banco local; aqui você confere o projeto real.

**Visitante sem login.** Com a URL e a chave publicável:

```bash
curl -i "https://<project-ref>.supabase.co/rest/v1/progress?select=*" \
  -H "apikey: <chave-publicavel>"
```

A resposta deve ser um erro de permissão (`permission denied`), nunca uma lista de linhas.

**Uma conta não vê a outra.**

1. Entre com uma conta Google, marque um tópico como estudado e saia. Repita com outra conta,
   marcando um tópico diferente.
2. No **SQL Editor**, anote o identificador das duas contas:

   ```sql
   select user_id, item_id from public.progress order by user_id;
   ```

3. Simule a primeira conta:

   ```sql
   begin;
   set local role authenticated;
   select set_config('request.jwt.claim.sub', '<user_id-da-primeira>', true);
   select user_id, item_id from public.progress;
   rollback;
   ```

O resultado deve ter apenas as linhas da primeira conta. Se aparecer qualquer linha da outra, não
publique: confira se a migração foi aplicada por inteiro.

## Pausa do plano gratuito

O Supabase pausa projetos gratuitos com pouca atividade no banco durante 7 dias e avisa o dono
por e-mail antes e depois. Com o projeto pausado, o conteúdo do site continua funcionando, mas
login e sincronização falham.

Para reativar, abra o projeto no painel e clique em **Resume project**. A restauração é possível
por até 1 ano depois da pausa.

## Fontes

- [Login com Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
- [URLs de redirecionamento](https://supabase.com/docs/guides/auth/redirect-urls)
- [Chaves de API](https://supabase.com/docs/guides/api/api-keys)
- [Migrações](https://supabase.com/docs/guides/deployment/database-migrations)
- [Pausa de projetos gratuitos](https://supabase.com/docs/guides/platform/free-project-pausing)
