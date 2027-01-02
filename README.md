# Trilha ES

[![CI](https://github.com/pedro-sls/trilha-es/actions/workflows/ci.yml/badge.svg)](https://github.com/pedro-sls/trilha-es/actions/workflows/ci.yml)

Guia de estudos de Engenharia de Software do IFPB (João Pessoa), feito por estudantes.

**Acesse:** <https://trilha-es.pages.dev>

> **Projeto independente e não oficial.** Não representa o IFPB. Para decisões de matrícula,
> confirme as informações com a coordenação do curso.

## Para quem é

- **Calouros e veteranos** que querem saber o que cada matéria exige, o que ela libera e como o
  assunto aparece no trabalho.
- **Quem quer contribuir**, inclusive pela primeira vez: dá para corrigir um texto pelo próprio
  GitHub, sem instalar nada. Veja o [guia de contribuição](CONTRIBUTING.md).

## Estado atual

| O quê                                     | Situação                                                   |
| ----------------------------------------- | ---------------------------------------------------------- |
| Mapa do curso, com pré-requisitos         | 49 matérias, 8 períodos                                    |
| Ementa e bibliografia                     | 26 matérias, do 1º ao 4º período                           |
| Tópicos escritos, com exercícios          | 285, em todas essas 26 matérias                            |
| Exercícios que rodam no navegador         | Python, JavaScript, HTML e SQL                             |
| Busca e progresso salvo no navegador      | Implementados                                              |
| Login com Google e progresso sincronizado | Implementado; depende de [configurar o Supabase][supabase] |

As matérias do 5º período em diante ainda não têm texto, e ajuda para escrevê-las é muito
bem-vinda. O conteúdo ainda não foi conferido por professores das matérias: se achar um erro, use
**Avaliar este tópico** ou **Sugerir correção no GitHub**, no fim da página do tópico.

## Como rodar

Você precisa do [Git](https://git-scm.com/) e do [Node.js](https://nodejs.org/) 24 ou mais novo
(a versão está em [`.nvmrc`](.nvmrc)).

```bash
git clone https://github.com/pedro-sls/trilha-es.git
cd trilha-es
npm ci
npm run dev
```

Abra <http://localhost:3000>. Não é preciso configurar nada: sem Supabase, o site funciona sem
login e o progresso fica no navegador. Para ativar o login, siga
[docs/configuracao-supabase.md][supabase].

## Scripts

| Comando                | O que faz                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                                                                 |
| `npm run build`        | Gera o site estático em `out/`                                                              |
| `npm test`             | Testes (unidade, conteúdo, banco e soluções dos exercícios)                                 |
| `npm run test:e2e`     | Testes de ponta a ponta e soluções em HTML; exige `npm run build` antes                     |
| `npm run lint`         | ESLint                                                                                      |
| `npm run lint:layers`  | Confere as dependências entre as camadas                                                    |
| `npm run typecheck`    | Checagem de tipos                                                                           |
| `npm run format`       | Formata os arquivos com Prettier                                                            |
| `npm run format:check` | Só confere a formatação                                                                     |
| `npm run assets`       | Copia os ambientes de Python e SQL e gera o índice de busca (`dev` e `build` já fazem isso) |

Antes da primeira execução de `npm run test:e2e`, instale os navegadores com
`npx playwright install`. Para testar em um só, use `npm run test:e2e -- --project=chromium` (ou
`firefox`, ou `webkit`, o motor do Safari).

No Windows, o `out/` gerado localmente grava com nome errado alguns arquivos `__next.*.txt`, e o
pré-carregamento de páginas responde 404. No Linux, usado na integração contínua, isso não
acontece.

## Estrutura

```text
content/             matriz, planos das matérias e tópicos
docs/                documentação
public/sandbox/      página isolada que roda os exercícios de JavaScript e HTML
scripts/             preparação de arquivos gerados antes de dev e build
src/domain/          regras puras, sem framework
src/application/     casos de uso e contratos (ports.ts)
src/infrastructure/  arquivos, Supabase, localStorage e execução de código
src/composition/     liga os contratos às implementações
src/app/             páginas (Next.js)
src/components/      componentes de tela
supabase/migrations/ tabela de progresso e regras de acesso
tests/               testes de conteúdo, banco e ponta a ponta
```

As dependências apontam para dentro: `domain` não importa nada, `application` importa apenas
`domain` (com a busca como exceção, que usa MiniSearch) e as telas nunca importam
`infrastructure`. `npm run lint:layers` verifica essas regras. Detalhes em
[docs/design.md](docs/design.md).

## Documentação

- [Design do projeto](docs/design.md)
- [Formato do conteúdo](docs/formato-do-conteudo.md)
- [Configuração do Supabase](docs/configuracao-supabase.md)
- [Publicação na Cloudflare](docs/publicacao-cloudflare.md)
- [Decisões de arquitetura](docs/adr/)
- [Segurança](SECURITY.md) e [código de conduta](CODE_OF_CONDUCT.md)

## Licenças

- **Código:** [MIT](LICENSE).
- **Textos e exercícios em `content/`:** [CC BY-SA 4.0](content/LICENSE).
- **Programas que o site distribui:** [Pyodide](https://github.com/pyodide/pyodide), sob MPL 2.0, e
  [sql.js](https://github.com/sql-js/sql.js), sob MIT. Os links levam ao código-fonte.
- **Ementas e matriz curricular:** vêm de documentos públicos do IFPB e não são de autoria deste
  projeto.

[supabase]: docs/configuracao-supabase.md
