---
title: Entrada e saída de dados
summary: Como receber dados do usuário com input, converter tipos e apresentar resultados bem formatados.
estimatedMinutes: 40
requires:
  - introducao-a-programacao/variaveis-e-expressoes
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: MANZANO, José Augusto N. G.; OLIVEIRA, Jayr Figueiredo de
    title: "Algoritmos: lógica para desenvolvimento de programação de computadores"
    publisher: Érica
    year: 2014
  - author: BARRY, Paul
    title: "Use a cabeça: Python"
    publisher: Alta Books
    year: 2012
---

## Explicação

Um amigo vende doces e quer um programa que calcule o total de cada venda. Se você escrever `preco = 4.5` e `quantidade = 3`, o programa só serve para essa venda. A cada cliente, alguém teria de abrir o código e trocar os números. O programa precisa perguntar os dados a quem o usa e mostrar a resposta de um jeito fácil de ler.

### Lendo dados com input

A função `input` pausa o programa, espera a pessoa digitar algo e apertar Enter, e devolve o que foi digitado. O texto entre parênteses é a mensagem exibida antes da digitação:

```python
nome = input("Seu nome: ")
print("Olá,", nome)
```

Se a pessoa digitar Marina, a tela fica assim:

```text
Seu nome: Marina
Olá, Marina
```

Uma **função** é um comando com nome que você aciona usando parênteses. **Devolver** um valor significa que a chamada é substituída por ele: `input(...)` vira o texto digitado, e a atribuição guarda esse texto em `nome`. Sem a atribuição, o texto se perderia.

O teclado é a **entrada padrão** do programa, e a tela é a **saída padrão**. Os exercícios deste site preenchem a entrada padrão automaticamente, uma linha para cada `input`.

### O que input devolve é sempre texto

Mesmo que a pessoa digite 3, `input` devolve a string `"3"`. Veja o efeito em uma multiplicação:

```python
quantidade = input("Quantidade: ")
print(quantidade * 2)
```

Digitando 3:

```text
Quantidade: 3
33
```

Com textos, `* 2` significa repetir duas vezes. Para calcular, você precisa fazer uma **conversão de tipo**: `int` transforma o texto em inteiro, e `float` o transforma em número decimal.

```python
quantidade = int(input("Quantidade: "))
print(quantidade * 2)
```

```text
Quantidade: 3
6
```

A leitura acontece de dentro para fora: `input` devolve o texto, `int` recebe esse texto e devolve o número, e o número é guardado.

Escolha o tipo pelo significado do dado. Quantidade de itens é `int`; preço, peso e altura são `float`. Telefone e CEP ficam melhor como texto, porque você não faz contas com eles e um zero no início se perderia na conversão.

### Mostrando resultados com print

`print` aceita vários valores separados por vírgula e coloca um espaço entre eles. Ao final, pula para a linha seguinte. Dois parâmetros mudam esse comportamento: `sep` define o que fica entre os valores, e `end` define o que vem no final.

```python
print(10, 20, 30, sep=" | ")
print("Carregando", end="...")
print("pronto")
```

Saída:

```text
10 | 20 | 30
Carregando...pronto
```

Dentro de um texto, a sequência `\n` representa uma **quebra de linha**. Ela permite mostrar várias linhas com um só `print`:

```python
print("Pedido recebido\nObrigado pela compra")
```

Saída:

```text
Pedido recebido
Obrigado pela compra
```

Também é possível chamar `print()` sem nenhum valor, o que produz uma linha vazia. Esse recurso separa blocos de informação e facilita a leitura quando o programa mostra vários resultados.

### Montando textos com f-strings

Para encaixar valores no meio de uma frase, a forma mais legível é a **f-string**: um texto com a letra `f` antes das aspas. O que estiver entre chaves é calculado e colocado naquele ponto.

```python
produto = "brigadeiro"
quantidade = 3
print(f"Você pediu {quantidade} unidades de {produto}.")
```

Saída:

```text
Você pediu 3 unidades de brigadeiro.
```

Depois do valor, dois-pontos introduzem uma instrução de formato:

| Formato | Significado                                            | Exemplo        | Resultado |
| ------- | ------------------------------------------------------ | -------------- | --------- |
| `:.2f`  | duas casas decimais                                    | `f"{4.5:.2f}"` | `4.50`    |
| `:02d`  | inteiro com ao menos dois dígitos, completado com zero | `f"{7:02d}"`   | `07`      |

O formato muda só o texto exibido. A variável continua com o valor original, o que permite calcular com precisão e arredondar apenas na apresentação. Para mostrar outra quantidade de casas, troque o 2 pelo número desejado.

### O programa completo

Juntando tudo, a venda de doces tem entrada, processamento e saída bem separados:

```python
preco = float(input("Preço unitário: "))
quantidade = int(input("Quantidade: "))

total = preco * quantidade

print(f"Total: R$ {total:.2f}")
```

Com preço 4.5 e quantidade 3:

```text
Preço unitário: 4.5
Quantidade: 3
Total: R$ 13.50
```

As linhas em branco entre as três partes não alteram a execução. Elas só ajudam quem lê o código a perceber onde termina a leitura dos dados e onde começa o cálculo.

O preço deve ser digitado com ponto. O texto `"4,5"`, com vírgula, não pode ser convertido por `float`.

Se a pessoa digitar algo que não representa um número, como `três`, a conversão interrompe o programa. Por enquanto, considere que a entrada vem no formato pedido. Ainda assim, ajude quem usa: uma mensagem como `"Peso em kg: "` evita mais enganos do que `"Valor: "`.

## Erros comuns

### Calcular com o texto digitado

```python
idade = input("Idade: ")
print(idade + 1)
```

Ao digitar 18, o programa para:

```text
Idade: 18
TypeError: can only concatenate str (not "int") to str
```

`idade` é uma string. Converta na leitura: `idade = int(input("Idade: "))`.

### Somar dois números sem converter

```python
a = input("Primeiro: ")
b = input("Segundo: ")
print(a + b)
```

Este caso é mais traiçoeiro, porque não há mensagem de erro:

```text
Primeiro: 10
Segundo: 5
105
```

Os textos foram colados. Converta os dois valores com `int` ou `float` antes de somar.

### Usar int para um valor decimal

```python
peso = int(input("Peso: "))
```

Digitando 62.5:

```text
Peso: 62.5
ValueError: invalid literal for int() with base 10: '62.5'
```

`int` só converte textos que representam inteiros. Use `float` quando o dado puder ter casas decimais.

### Esquecer o f da f-string

```python
total = 13.5
print("Total: {total}")
```

As chaves aparecem literalmente:

```text
Total: {total}
```

Sem o `f`, o texto é comum e nada é substituído. Escreva `print(f"Total: {total}")`.

## No dia a dia das empresas

**Conversão na fronteira do sistema.** Dados de formulários web também chegam ao servidor como texto. O código converte e confere cada campo logo na chegada, para que o restante do sistema trabalhe com números de verdade. Um campo de quantidade que escapa dessa etapa pode produzir "105" onde se esperava 15.

**Registros de execução.** Um programa que roda de madrugada, sem ninguém olhando, escreve linhas como `Pedido 8812 processado em 0.42 s`. Essas mensagens, chamadas de logs, são montadas com f-strings e lidas por quem investiga uma falha no dia seguinte. Incluir o número do pedido na mensagem é o que permite encontrar o caso certo.

**Scripts internos.** Uma pessoa do time escreve um pequeno programa de terminal que pergunta o código de um cliente e mostra a situação do cadastro. Antes de compartilhar com os colegas, ela melhora os textos de `input` e alinha os valores na saída, porque quem vai usar não conhece o código.
