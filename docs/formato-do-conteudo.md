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
níveis menores. HTML embutido é descartado. `requires` recebe `<matéria>/<tópico>`, sem o número.

## Exercícios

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
```

- `prompt`, `explanation`, `hints` e `solutionExplanation` são texto puro. Só `` `código` `` é
  destacado.
- `answerIndex` começa em 0.
- Cada `id` é único no arquivo e não deve mudar depois de publicado, porque identifica o progresso
  dos alunos.
- `stdin` tem uma linha por chamada de `input()`. O texto passado a `input("...")` não entra na
  saída comparada.
- A comparação ignora espaços no fim das linhas e linhas vazias no fim.
- Opções de uma questão, dicas e nomes de testes não podem se repetir dentro do mesmo exercício.
- `code` pode ser `[]`. Todo exercício de código precisa de ao menos duas dicas e um teste.
- Os testes automáticos executam cada `solution` contra os próprios `tests` e conferem que o
  `starterCode` não passa.
