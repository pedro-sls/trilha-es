---
title: Variáveis, atribuição e expressões
summary: Como guardar valores em variáveis, reconhecer os tipos básicos do Python e montar expressões aritméticas.
estimatedMinutes: 45
requires:
  - introducao-a-programacao/algoritmos
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: BARRY, Paul
    title: "Use a cabeça: Python"
    publisher: Alta Books
    year: 2012
  - author: FORBELLONE, André Luiz Villar; EBERSPÄCHER, Henri Frederico
    title: "Lógica de programação: a construção de algoritmos e estruturas de dados"
    publisher: Makron Books
    year: 2005
---

## Explicação

Um curso em vídeo tem 200 minutos, e você quer mostrar essa duração como horas e minutos. Na mão, você divide 200 por 60, obtém 3 horas inteiras e vê que sobram 20 minutos. Para escrever isso em Python, você precisa de duas ferramentas: um lugar para guardar os números e uma forma de fazer as contas.

### Variáveis e atribuição

Uma **variável** é um nome associado a um valor. Você cria essa associação com o comando de **atribuição**, escrito com `=`:

```python
duracao = 200
print(duracao)
```

Saída:

```text
200
```

Leia `duracao = 200` como "duracao recebe 200". O sinal não afirma uma igualdade, como na matemática: ele dá uma ordem. O Python primeiro calcula o lado direito e depois guarda o resultado com o nome da esquerda. Por isso a linha abaixo, que seria absurda em uma equação, faz sentido:

```python
pontos = 10
pontos = pontos + 5
print(pontos)
```

Saída:

```text
15
```

O valor antigo, 10, é usado na conta, e o resultado passa a ocupar o nome `pontos`. Essa atualização é tão frequente que tem uma forma curta: `pontos += 5`.

Uma atribuição usa os valores daquele momento e não cria um vínculo permanente entre as variáveis:

```python
preco = 100
total = preco + 20
preco = 500
print(total)
```

Saída:

```text
120
```

Mudar `preco` depois não refaz o cálculo de `total`.

### Trocando dois valores

Às vezes você precisa que duas variáveis troquem de conteúdo. Fazer `a = b` e depois `b = a` não funciona, porque a primeira linha já descarta o valor antigo de `a`. Guarde esse valor em uma terceira variável antes de substituí-lo:

```python
a = 1
b = 2
guardado = a
a = b
b = guardado
print(a, b)
```

Saída:

```text
2 1
```

Um teste de mesa com as três variáveis mostra por que cada linha é necessária.

### Nomes de variáveis

Um nome pode ter letras, números e sublinhado, mas não pode começar com número nem conter espaço. Maiúsculas e minúsculas contam: `Total` e `total` são variáveis diferentes. O costume em Python é usar minúsculas e separar palavras com sublinhado, como em `valor_pago`. Prefira nomes que digam o que o valor representa: `minutos_restantes` explica mais do que `m2`.

### Tipos de dados

Todo valor tem um **tipo**, que define o que se pode fazer com ele. Os quatro primeiros que você vai usar são:

| Tipo    | Guarda                          | Exemplos         |
| ------- | ------------------------------- | ---------------- |
| `int`   | números inteiros                | `200`, `-3`      |
| `float` | números com casas decimais      | `4.5`, `10.0`    |
| `str`   | textos, chamados de **strings** | `"Ana"`, `"200"` |
| `bool`  | verdadeiro ou falso             | `True`, `False`  |

As casas decimais são separadas por ponto, e não por vírgula. Note também que `200` é um número e `"200"` é um texto. A função `type` informa o tipo de um valor:

```python
print(type(200))
print(type("200"))
```

Saída:

```text
<class 'int'>
<class 'str'>
```

### Expressões aritméticas

Uma **expressão** é um trecho que o Python calcula até chegar a um valor. As expressões aritméticas usam estes operadores:

| Operador | Operação                 | Exemplo  | Resultado |
| -------- | ------------------------ | -------- | --------- |
| `+`      | soma                     | `7 + 2`  | `9`       |
| `-`      | subtração                | `7 - 2`  | `5`       |
| `*`      | multiplicação            | `7 * 2`  | `14`      |
| `/`      | divisão                  | `7 / 2`  | `3.5`     |
| `//`     | divisão inteira          | `7 // 2` | `3`       |
| `%`      | resto da divisão inteira | `7 % 2`  | `1`       |
| `**`     | potência                 | `7 ** 2` | `49`      |

A divisão com `/` sempre produz um `float`, mesmo quando a conta é exata: `6 / 2` resulta em `3.0`. Nas demais operações, basta que um dos valores seja `float` para o resultado também ser: `2 * 1.5` resulta em `3.0`. Já `//` e `%` formam uma dupla: um diz quantos grupos completos cabem, e o outro diz quanto sobra. É do que o problema dos 200 minutos precisa:

```python
duracao = 200
horas = duracao // 60
minutos = duracao % 60
print(horas)
print(minutos)
```

Saída:

```text
3
20
```

O resto também revela se um número é divisível por outro. Se `n % 2` vale 0, `n` é par.

### Ordem das operações

O Python segue a **precedência** da matemática: primeiro as potências, depois multiplicações e divisões (`*`, `/`, `//` e `%`) e por fim somas e subtrações. Multiplicações e divisões têm a mesma prioridade entre si e são calculadas da esquerda para a direita, assim como somas e subtrações. Parênteses vêm antes de tudo:

```python
print(6 + 8 / 2)
print((6 + 8) / 2)
```

Saída:

```text
10.0
7.0
```

Use parênteses também quando eles não forem obrigatórios, mas deixarem a intenção mais clara.

### Números decimais são aproximados

O computador guarda um `float` em base binária e com espaço limitado. Alguns valores, como 0.1, não cabem exatamente nessa representação:

```python
print(0.1 + 0.2)
```

Saída:

```text
0.30000000000000004
```

Isso não é um defeito do Python; ocorre em muitas linguagens. Na maioria das contas a diferença é irrelevante, mas ela explica resultados estranhos e pede cuidado ao comparar decimais ou lidar com dinheiro.

## Erros comuns

### Inverter os lados da atribuição

```python
200 = duracao
```

O Python recusa a linha com um erro de sintaxe, porque o lado esquerdo precisa ser um nome capaz de receber o valor. O correto é `duracao = 200`.

### Usar vírgula como separador decimal

```python
altura = 1,75
print(altura)
```

Não aparece erro, mas o resultado não é um número:

```text
(1, 75)
```

O Python entendeu dois valores separados, 1 e 75. Escreva `altura = 1.75`.

### Esquecer os parênteses da média

```python
media = 6 + 8 / 2
print(media)
```

O resultado é 10.0, porque só o 8 foi dividido. A soma precisa acontecer antes:

```python
media = (6 + 8) / 2
print(media)
```

Agora a saída está certa:

```text
7.0
```

### Somar texto com número

```python
idade = 18
print("Idade: " + idade)
```

O programa para com esta mensagem:

```text
TypeError: can only concatenate str (not "int") to str
```

Entre textos, `+` significa juntar; entre números, somar. Misturar os dois tipos não tem significado definido. Para mostrar os dois, separe-os por vírgula dentro do `print`:

```python
idade = 18
print("Idade:", idade)
```

### Escrever o nome de formas diferentes

```python
Total = 50
print(total)
```

O Python diferencia maiúsculas de minúsculas e informa que `total` não existe:

```text
NameError: name 'total' is not defined
```

Mantenha a mesma grafia em todo o programa, de preferência só com minúsculas.

## No dia a dia das empresas

**Dinheiro em centavos.** Em sistemas de pagamento, é comum guardar 19,90 como o inteiro `1990`, em uma variável com nome explícito, como `valor_em_centavos`. Isso evita que pequenas diferenças dos `float` se acumulem em somas longas. O valor só volta a ter casas decimais na hora de ser mostrado.

**Paginação de resultados.** Uma tela lista 20 pedidos por página. Para descobrir em que página está o pedido de posição 45, com posições e páginas contadas a partir de 0, o código calcula `45 // 20`; para saber a linha dentro da página, usa `45 % 20`. A mesma dupla distribui tarefas em lotes e converte segundos em minutos.

**Nomes discutidos em revisão.** Antes de o código entrar no sistema, um colega o revisa. Comentários como "troque `x` por `dias_de_atraso`" são rotina, porque quem for corrigir uma cobrança meses depois precisa entender a conta sem perguntar a quem a escreveu.
