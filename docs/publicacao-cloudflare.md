# Publicação na Cloudflare

**Para quem:** quem mantém o site no ar.
**Endereço:** <https://trilha-es.pages.dev>

O `npm run build` gera o site inteiro em `out/`. Publicamos essa pasta no
[Cloudflare Pages](https://developers.cloudflare.com/pages/), sem código de servidor. Cada mudança
na `main` publica uma versão nova.

Os cabeçalhos de segurança e de cache vêm de [`public/_headers`](../public/_headers), que o build
copia para `out/`. Um endereço inexistente mostra a página `404.html`.

## Por que Pages

A Cloudflare indica o Workers para sites novos. Ficamos com o Pages porque o site só tem arquivos
estáticos e o endereço sai curto, sem o nome da conta. Se um dia for preciso mudar, a pasta `out/` e
o `_headers` servem para os dois, mas o endereço muda.

## Criar o projeto

1. No painel da Cloudflare, abra **Workers & Pages** e clique em **Create application**. No fim da
   página, escolha continuar para o **Pages** e depois **Import an existing Git repository**.
2. Autorize o acesso **somente a este repositório** e selecione-o.
3. Configure:
   - **Production branch:** `main`
   - **Framework preset:** nenhum
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Em **Environment variables**, cadastre as variáveis abaixo.
5. Salve e publique.

Comece pelo repositório, e não pelo envio manual de arquivos: depois, o Pages não deixa trocar de um
modo para o outro. A versão do Node vem do [`.nvmrc`](../.nvmrc).

### Variáveis de build

O Next.js embute estas variáveis no JavaScript **durante o build**. Mudou um valor, é preciso
publicar de novo.

| Variável                               | Obrigatória | Para que serve                                                                                          |
| -------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | Recomendada | Endereço público, como `https://<projeto>.pages.dev`. Usado no sitemap, no `robots.txt` e nos metadados |
| `NEXT_PUBLIC_SUPABASE_URL`             | Não         | Liga o login. Veja [configuração do Supabase](configuracao-supabase.md)                                 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Não         | Chave publicável. Nunca use a chave secreta nem `service_role`                                          |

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
- [ ] Com o login ligado: no Supabase, o endereço está em **Site URL** e em **Redirect URLs**, e no
      Google, em **Authorized JavaScript origins**. Entrar, marcar um item e sair funciona.

## Conteúdo em avaliação

Enquanto professores não conferem o conteúdo, o site mostra um aviso em todas as páginas e pede aos
buscadores que não o listem. Para encerrar essa fase, remova:

- o componente [`ReviewNotice`](../src/components/layout/review-notice.tsx) e o trecho "Conteúdo em
  avaliação" da página [Sobre](../src/app/sobre/page.tsx);
- a linha `X-Robots-Tag: noindex` de [`public/_headers`](../public/_headers).

O endereço do formulário de avaliação fica em [`site.ts`](../src/components/site.ts).

## Voltar uma versão

No painel, abra o projeto e vá em **Deployments**. No menu de três pontos da versão desejada,
escolha **Rollback to this deployment**.

## Limites do plano gratuito

Acessos a arquivos estáticos são gratuitos e ilimitados. O limite é de 20.000 arquivos por site,
25 MiB por arquivo e 500 publicações por mês. O site tem cerca de 1.400 arquivos, e o maior é o do
Python (`pyodide.asm.wasm`, cerca de 9 MiB).

## Fontes

- [Publicar a partir do Git](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cabeçalhos](https://developers.cloudflare.com/pages/configuration/headers/)
- [Voltar uma versão](https://developers.cloudflare.com/pages/configuration/rollbacks/)
- [Limites](https://developers.cloudflare.com/pages/platform/limits/)
