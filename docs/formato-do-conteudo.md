# Formato do conteúdo

O conteúdo fica em `content/` e é validado em todo build. Um arquivo fora do formato interrompe o
build com uma mensagem que aponta o arquivo e o campo.

```text
content/
  curriculum.json                       matriz curricular (fluxograma oficial)
  disciplines/<matéria>.yaml            plano da matéria
  topics/<matéria>/<NN>-<tópico>/
    topic.md                            texto do tópico
    exercises.yaml                      exercícios
```

`<matéria>` é o `slug` em `curriculum.json`. `NN` é a ordem do tópico, com dois dígitos.

## Plano da matéria

```yaml
syllabus: Texto da ementa oficial.
plannedTopics:
  - Primeiro tópico
basicBibliography:
  - author: MENEZES, Nilo Ney Coutinho
    title: Introdução à programação com Python
    publisher: Novatec
    year: 2010
```

`publisher` e `year` são opcionais.

## Tópico

```markdown
---
title: Estruturas de repetição
summary: Uma frase que diz o que o aluno vai aprender.
estimatedMinutes: 40
requires:
  - introducao-a-programacao/estruturas-de-decisao
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: Introdução à programação com Python
---

## Explicação

## Erros comuns

## No dia a dia das empresas
```

As três seções são obrigatórias, com esses títulos e nessa ordem. Dentro delas, use `###` ou
níveis menores. HTML embutido e imagens são descartados. `requires` recebe `<matéria>/<tópico>`, sem
o número.

## Fórmulas

Use LaTeX (o subconjunto do [KaTeX](https://katex.org/docs/supported)) sempre entre cifrões duplos.
Um cifrão sozinho é texto comum, como em "R$ 10".

- Na linha: `a área é $$A = \pi r^2$$.`
- Em bloco: `$$` sozinho na linha, a fórmula e outro `$$` sozinho na linha.

Valem no `topic.md` e em todos os textos de exercícios, menos títulos e nomes de testes.

- O build converte as fórmulas em MathML e para na primeira inválida, informando arquivo, campo e
  trecho. Também falham cifrões sem fechamento e comandos que criam links, imagens ou atributos,
  como `\href`, `\url`, `\includegraphics` e `\htmlClass`.
- Acentos vão dentro de `\text{}`: `\text{área}`.
- Fórmulas longas devem ir em bloco, que rola na horizontal em telas pequenas.
- Dentro de tabelas, use `\vert` no lugar de `|`.
- No YAML, texto com `\` vai em bloco `>-` ou `|`, ou entre aspas simples, nunca entre aspas duplas.
  O `>-` junta as linhas: para uma fórmula em bloco, use `|`.

## Exercícios

O arquivo tem três listas: `quiz` (obrigatória), `code` (obrigatória, pode ser `[]`) e `practice`
(opcional).

```yaml
quiz:
  - id: vezes-do-laco
    prompt: Quantas vezes `for i in range(3)` executa o bloco?
    options: ["2", "3", "4"]
    answerIndex: 1
    explanation: "`range(3)` produz 0, 1 e 2."
code:
  - id: soma-ate-n
    title: Soma até N
    prompt: Leia um inteiro N e mostre a soma de 1 até N.
    starterCode: |
      n = int(input())
    hints:
      - Você precisa de uma variável que acumule o total.
      - Comece o total em 0 e some cada número dentro do laço.
    solution: |
      n = int(input())
      total = 0
      for numero in range(1, n + 1):
          total += numero
      print(total)
    solutionExplanation: O segundo limite de `range` não entra na contagem, por isso `n + 1`.
    tests:
      - kind: output
        name: soma de 1 até 5
        stdin: ["5"]
        expectedOutput: "15"
      - kind: assertion
        name: guarda o total
        stdin: ["3"]
        code: assert total == 6, "total deveria ser 6"
practice:
  - id: derivada-do-produto
    title: Derivada de um produto
    prompt: |
      Derive $$f(x) = x^2 \sin x$$.
    hints:
      - É um produto de duas funções.
      - A regra é $$(uv)' = u'v + uv'$$.
    solution: |
      1. Faça $$u = x^2$$ e $$v = \sin x$$.
      2. Aplique a regra: $$f'(x) = 2x \sin x + x^2 \cos x$$.
```

### Textos

- Em `quiz` e `code`, os campos `prompt`, `options`, `explanation`, `hints` e `solutionExplanation`
  são texto puro. Só `` `código` `` e `$$fórmulas$$` são interpretados.
- Em `practice`, `prompt` e `solution` são Markdown (listas, tabelas, código e fórmulas). As dicas
  são texto puro.
- Opções de uma questão, dicas e nomes de testes não podem se repetir dentro do mesmo exercício.

### Regras gerais

- `answerIndex` começa em 0.
- Cada `id` é único no arquivo, considerando as três listas, e não deve mudar depois de publicado,
  porque identifica o progresso dos alunos.
- Todo exercício de `code` e de `practice` precisa de ao menos duas dicas; o de `code`, também de um
  teste.

### Exercícios abertos (`practice`)

Sem correção automática, para contas, provas, modelagem, redação ou Java. O aluno compara a própria
resposta com a resolução comentada.

### Linguagens (`code`)

O campo `language` é opcional e vale `python` por padrão.

| `language`   | O que o aluno escreve                             | Testes                 |
| ------------ | ------------------------------------------------- | ---------------------- |
| `python`     | Programa Python                                   | `output` e `assertion` |
| `javascript` | JavaScript puro, sem DOM, rede ou módulos         | `output` e `assertion` |
| `html`       | Página HTML, com `<style>` e `<script>`           | só `assertion`         |
| `sql`        | SQL (SQLite), sobre as tabelas criadas no `setup` | só `output`            |

- **Python:** `stdin` tem uma linha por chamada de `input()` e é opcional; só existe em Python. O
  texto passado a `input("...")` não entra na saída comparada. O `code` de um teste `assertion` é
  Python.
- **JavaScript:** o teste `output` compara o que `console.log` mostrou; mostre só string, número ou
  booleano. O `code` de um teste `assertion` é JavaScript no mesmo escopo do programa e usa
  `check(condicao, "mensagem para o aluno")`. `await` no nível de cima é permitido.
- **HTML:** o `code` do teste usa `document`, `window`, `getComputedStyle` e `check(...)`. Não há
  rede, `localStorage` nem imagens externas. Cores computadas vêm como `rgb(...)`.
- **SQL:** `setup` é obrigatório, cria e preenche as tabelas, e cada teste começa dele limpo. O teste
  compara as linhas do último `SELECT`, uma por linha, com colunas separadas por `|`, sem cabeçalho e
  com `NULL` escrito `NULL`. Para `INSERT`, `UPDATE` ou `CREATE`, informe em `query` o `SELECT` a
  executar depois do código do aluno. Use `ORDER BY` quando a ordem importar.

A comparação de saídas ignora espaços no fim das linhas e linhas vazias no fim. Os testes
automáticos executam cada `solution` contra os próprios `tests` e conferem que o `starterCode` não
passa.
