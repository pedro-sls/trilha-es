# Publicação na Cloudflare

**Para quem:** quem mantém o site no ar.
**Conferido em:** 2026-12-31, contra o código e a documentação oficial. Nenhuma publicação foi
feita ainda a partir deste guia; `wrangler deploy --dry-run` foi executado.

O `npm run build` gera o site inteiro em `out/`. Publicamos essa pasta como
[arquivos estáticos em um Worker](https://developers.cloudflare.com/workers/static-assets/),
sem código de servidor. A configuração está em [`wrangler.jsonc`](../wrangler.jsonc):

- `assets.directory`: a pasta `out`.
- `not_found_handling: "404-page"`: endereços inexistentes mostram a página `404.html`.

Os cabeçalhos de segurança e de cache vêm de [`public/_headers`](../public/_headers), que o build
copia para `out/`.

## Variáveis de build

O Next.js embute estas variáveis no JavaScript **durante o build**. Mudou um valor, precisa
publicar de novo. Variáveis de runtime do Worker não têm efeito aqui.

| Variável                               | Obrigatória | Para que serve                                                                                                    |
| -------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | Recomendada | Endereço público, como `https://trilha-es.exemplo.workers.dev`. Usado no sitemap, no `robots.txt` e nos metadados |
| `NEXT_PUBLIC_SUPABASE_URL`             | Não         | Liga o login. Veja [configuração do Supabase](configuracao-supabase.md)                                           |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Não         | Chave publicável. Nunca use a chave secreta nem `service_role`                                                    |

## Opção 1: publicação automática pelo GitHub (recomendada)

1. No painel da Cloudflare, abra **Workers & Pages**, clique em **Create application** e escolha
   **GitHub**. Autorize o acesso ao repositório.
2. Use o nome `trilha-es`, igual ao `name` do `wrangler.jsonc`; com nomes diferentes, o build
   falha.
3. Configure:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (padrão)
4. Cadastre as variáveis em **Settings > Build > Build variables and secrets**.
5. Salve e publique. Depois do primeiro deploy, se o endereço só ficou conhecido agora, preencha
   `NEXT_PUBLIC_SITE_URL` e rode o build de novo.

A versão do Node vem do [`.nvmrc`](../.nvmrc). Para instalar dependências, a Cloudflare usa o
`package-lock.json`.

## Opção 2: publicação manual

Use Linux, macOS ou WSL. No Windows, o build do Next.js grava com nome errado alguns arquivos
`__next.*.txt`, e o pré-carregamento de páginas responderia 404 no site publicado.

```bash
npm ci
NEXT_PUBLIC_SITE_URL="https://<seu-endereco>" npm run build
npx wrangler login
npx wrangler deploy
```

Se houver um `.env.local`, o build usa os valores dele. Confira antes de publicar.

Para conferir a configuração sem publicar nada: `npx wrangler deploy --dry-run`.

## Depois de publicar

### Conferir as políticas de segurança

É a regra que impede o código de um exercício de enviar dados para fora do site. Descubra um
arquivo de `/_next/static/` e peça os cabeçalhos dele:

```bash
curl -s https://<seu-endereco>/ | grep -o '/_next/static/[^"]*\.js' | head -1
curl -I https://<seu-endereco><caminho-encontrado>
```

Em `content-security-policy` precisam aparecer **as duas** políticas: a geral, que começa com
`default-src 'self'`, e `connect-src 'self'`. A Cloudflare pode juntá-las na mesma linha,
separadas por vírgula. Se faltar uma delas, não divulgue o site e revise
[`public/_headers`](../public/_headers).

Confira também a página isolada, onde rodam os exercícios de JavaScript e HTML. O endereço vai sem
`.html`, porque a Cloudflare redireciona:

```bash
curl -I https://<seu-endereco>/sandbox/runner
```

Ela precisa trazer **uma única** política, que começa com `default-src 'none'` e termina com
`sandbox allow-scripts`.

### Conferir o site

- [ ] A página inicial e um tópico abrem, e um endereço inexistente mostra a página 404.
- [ ] A busca encontra um tópico e um exercício de código executa.
- [ ] `/sitemap.xml` usa o endereço público.
- [ ] No Supabase, o endereço está em **Site URL** e em **Redirect URLs**, e no Google em
      **Authorized JavaScript origins**.
- [ ] Entrar, marcar um item e sair funciona.

## Voltar uma versão

No painel, abra o Worker, vá em **Deployments** e reverta para a versão anterior. Pela linha de
comando: `npx wrangler rollback`.

## Limites do plano gratuito

Requisições a arquivos estáticos são gratuitas e ilimitadas. Há limite de 20.000 arquivos por
versão e 25 MiB por arquivo. O maior arquivo do site é o do Python (`pyodide.asm.wasm`, cerca de
9 MiB). O Workers Builds inclui 3.000 minutos de build por mês.

## Fontes

- [Site estático e página 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
- [Configuração do build](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Imagem de build e versão do Node](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/)
- [Limites](https://developers.cloudflare.com/workers/platform/limits/#static-assets)
