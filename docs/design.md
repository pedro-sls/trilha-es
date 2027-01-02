# Trilha ES: documento de design

## Por quê

Calouros e veteranos de Engenharia de Software do IFPB (João Pessoa) precisam descobrir o que
vão estudar em cada matéria, entender o assunto, praticar e saber onde aquilo aparece no
trabalho. Hoje essa informação está espalhada em PDFs.

Este é um projeto independente de estudantes. Não é um canal oficial do IFPB.

## Primeira versão

- Mapa do curso inteiro, com pré-requisitos e o que cada matéria libera.
- Página de cada matéria. Do 1º ao 4º semestre, inclui ementa, tópicos e bibliografia.
- Tópicos do 1º ao 4º semestre: explicação, erros comuns, uso em empresas e exercícios de fixação.
  Conforme a matéria, há também exercícios de código, que rodam na página, ou abertos. Os dois têm
  dicas graduais e solução comentada.
- Indicação dos tópicos que convém rever antes de cada assunto.
- Busca por matérias e tópicos.
- Progresso salvo no navegador e, com login opcional, sincronizado entre aparelhos.
- Em cada tópico, um formulário de avaliação sem login e um link que abre o arquivo no GitHub.

## Fora do escopo

Ranking, comentários, chat com IA, provas antigas, painel de edição, login com senha e execução de
Java no navegador.

## Restrições

- Custo zero: Cloudflare (arquivos estáticos) e Supabase (login e progresso), planos gratuitos.
- O conteúdo precisa funcionar sem login e com o Supabase fora do ar. Projetos gratuitos pausam
  após uma semana sem uso.
- Livros são citados como referência. Textos e exercícios são originais.
- Coleta mínima de dados: só a conta de login e os itens concluídos.
- Acessibilidade WCAG 2.2 AA.

## Abordagens consideradas

| Abordagem                                | A favor                                                         | Contra                                                               |
| ---------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Site estático + Supabase (escolhida)** | Sem servidor próprio; login pronto; conteúdo independe do banco | Dois fornecedores                                                    |
| Tudo na Cloudflare (Workers + D1)        | Um fornecedor                                                   | Login mantido por nós; 10 ms de CPU por requisição no plano gratuito |
| Conteúdo no banco, com painel            | Edição sem GitHub                                               | Mais custo, mais superfície de ataque, sem revisão por pull request  |

## Camadas

As dependências apontam sempre para dentro:

```text
app, components  ->  application  ->  domain
infrastructure   ->  application  ->  domain
```

- `domain`: regras puras, sem framework.
- `application`: casos de uso e contratos (`ports.ts`).
- `infrastructure`: arquivos, Supabase, `localStorage` e executores de código implementam os
  contratos.
- `app` e `components`: telas. A ligação entre contratos e implementações fica em
  `src/composition`.

## Progresso

- Sem login, fica em `localStorage`.
- Ao entrar, o progresso do navegador é unido ao da conta e a cópia local é apagada depois que o
  envio dá certo. A partir daí, a conta é a fonte da verdade.
- Ao sair, nenhum progresso da conta permanece no aparelho, que pode ser compartilhado.

## Execução de código

O código roda no navegador do aluno, com arquivos servidos pelo próprio site. Nada é enviado a
servidores.

| Linguagem  | Onde roda                           | O que interrompe um laço infinito                 |
| ---------- | ----------------------------------- | ------------------------------------------------- |
| Python     | Pyodide, em um Web Worker           | O worker é encerrado                              |
| SQL        | SQLite (sql.js), em um Web Worker   | O worker é encerrado                              |
| JavaScript | Worker dentro de uma página isolada | A página isolada é removida                       |
| HTML       | Página isolada                      | Uma verificação de tempo em cada laço dos scripts |

A página isolada não alcança a sessão, o armazenamento nem a rede. As decisões estão na
[0004](adr/0004-python-no-navegador.md) e na [0006](adr/0006-javascript-html-e-sql-no-navegador.md).

## Fórmulas

São escritas em LaTeX, entre `$$`, e convertidas em MathML durante o build. O navegador não baixa
biblioteca nem fonte para mostrá-las. Veja a [0007](adr/0007-formulas-em-mathml-no-build.md).
