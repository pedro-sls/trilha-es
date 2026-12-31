---
title: Algoritmos e programação
summary: O que é um algoritmo, como ele vira um programa em Python e como conferir se ele está certo.
estimatedMinutes: 35
requires: []
references:
  - author: FORBELLONE, André Luiz Villar; EBERSPÄCHER, Henri Frederico
    title: "Lógica de programação: a construção de algoritmos e estruturas de dados"
    publisher: Makron Books
    year: 2005
  - author: MANZANO, José Augusto N. G.; OLIVEIRA, Jayr Figueiredo de
    title: "Algoritmos: lógica para desenvolvimento de programação de computadores"
    publisher: Érica
    year: 2014
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
---

## Explicação

Você compra um lanche de 18 reais, paga com uma nota de 50 e espera 32 de troco. A conta sai quase sem pensar. Agora imagine que precisa ensinar esse cálculo a alguém que obedece a cada palavra, mas não adivinha nada: não sabe o que é troco, não percebe que falta uma informação e não corrige uma ordem absurda. É assim que o computador trabalha. Programar é escrever instruções que funcionem mesmo para esse leitor literal.

### O que é um algoritmo

Um **algoritmo** é uma sequência finita de passos, sem ambiguidade, que resolve um problema. Para o troco:

1. Obtenha o preço do lanche.
2. Obtenha o valor pago.
3. Subtraia o preço do valor pago.
4. Informe o resultado.

Repare em três propriedades:

- **Finito**: em algum momento ele termina.
- **Sem ambiguidade**: cada passo só pode ser entendido de um jeito. "Calcule o troco" não serve como passo, porque é justamente o que você precisa explicar.
- **Geral**: funciona para qualquer preço e qualquer valor pago, e não só para 18 e 50.

Quase todo algoritmo que você vai escrever neste começo se divide em três partes:

| Parte             | Pergunta que ela responde      | No troco               |
| ----------------- | ------------------------------ | ---------------------- |
| **Entrada**       | De quais dados eu preciso?     | preço e valor pago     |
| **Processamento** | O que faço com eles?           | valor pago menos preço |
| **Saída**         | Que resultado devo apresentar? | o troco                |

Diante de um enunciado novo, responda a essas três perguntas antes de escrever código.

### Do português para o Python

Um algoritmo pode ser descrito de várias formas. Em **pseudocódigo**, você usa português com uma estrutura parecida com a de um programa:

```text
preco recebe 18
pago recebe 50
troco recebe pago menos preco
mostre troco
```

Outra forma é o **fluxograma**, um desenho em que caixas representam passos e setas indicam a ordem. As duas formas servem para pessoas pensarem.

Para o computador executar, o algoritmo precisa ser escrito em uma **linguagem de programação**, que tem regras rígidas de escrita. O resultado é um **programa**. O mesmo algoritmo em Python fica assim:

```python
preco = 18
pago = 50
troco = pago - preco
print(troco)
```

Saída:

```text
32
```

As três primeiras linhas guardam valores com um nome: em Python, `=` significa "guarde o que está à direita com o nome da esquerda". A última usa `print`, que mostra um valor na tela. O próximo tópico trata desses nomes com calma.

Quem executa o programa é o **interpretador** Python, outro programa, que lê as suas instruções e as realiza.

### A ordem faz parte da solução

O interpretador executa as linhas de cima para baixo, uma por vez. Isso se chama **estrutura sequencial**. Trocar a ordem muda o resultado ou impede a execução. Veja o que acontece quando o cálculo aparece antes de um dos dados:

```python
preco = 18
troco = pago - preco
pago = 50
print(troco)
```

Saída:

```text
NameError: name 'pago' is not defined
```

Na segunda linha, `pago` ainda não existe. O fato de ele ser criado logo abaixo não ajuda, porque o interpretador ainda não chegou lá. Aqui mostramos só a última linha da mensagem de erro; na sua tela aparecem também o arquivo e o número da linha em que o programa parou.

### Conferindo com o teste de mesa

Um programa que roda sem erro ainda pode dar a resposta errada. Para conferir a lógica, faça um **teste de mesa**: execute o algoritmo você mesmo, no papel, anotando o valor de cada nome depois de cada linha.

| Linha executada        | `preco` | `pago` | `troco` |
| ---------------------- | ------- | ------ | ------- |
| `preco = 18`           | 18      |        |         |
| `pago = 50`            | 18      | 50     |         |
| `troco = pago - preco` | 18      | 50     | 32      |

Compare o final com uma resposta que você calculou sem o programa. Repita com outros valores, inclusive os extremos: e se a pessoa pagar exatamente o preço? O troco deve ser 0.

### Três tipos de erro

Procurar e corrigir a causa de um defeito é **depurar** o programa. Ajuda saber com que tipo de erro você está lidando:

- **Erro de sintaxe**: o texto desrespeita as regras da linguagem, como um parêntese que não foi fechado. O programa nem começa.
- **Erro de execução**: o programa começa e para no meio, como no caso do `NameError` acima.
- **Erro de lógica**: o programa vai até o fim, mas o resultado está errado, como se você escrevesse `preco - pago`. O Python não avisa. Só a comparação com o resultado esperado revela o problema.

### Problemas maiores

Quando o problema é grande, divida-o em partes menores até que cada uma pareça simples. "Fechar a conta da mesa" vira somar os pedidos, calcular a taxa de serviço, somar as duas coisas e dividir pelo número de pessoas. Cada parte tem a própria entrada, o próprio processamento e a própria saída, e pode ser conferida em separado.

## Erros comuns

### Usar um resultado antes de calculá-lo

```python
print(area)
area = 5 * 3
```

O programa para com:

```text
NameError: name 'area' is not defined
```

Calcule primeiro e mostre depois:

```python
area = 5 * 3
print(area)
```

### Esquecer as aspas em um texto

```python
print(Bom dia)
```

Esse é um erro de sintaxe, e nada é executado. Sem aspas, o Python tenta entender `Bom` e `dia` como nomes do programa. Textos ficam entre aspas:

```python
print("Bom dia")
```

### Colocar aspas em uma conta

```python
print("50 - 18")
```

O programa roda, mas mostra o texto em vez do resultado:

```text
50 - 18
```

Entre aspas, tudo é texto e nada é calculado. Para fazer a conta, retire as aspas: `print(50 - 18)`.

### Testar com um único caso

```python
preco = 25
pago = 50
troco = preco
print(troco)
```

A saída é 25, exatamente o troco certo, embora nenhuma subtração tenha sido feita. O valor de teste escondeu o erro. Teste com pelo menos dois ou três conjuntos de valores diferentes e corrija a linha para `troco = pago - preco`.

## No dia a dia das empresas

**Detalhar a regra antes de programar.** A tarefa diz "dar desconto para cliente antigo". Antes de escrever código, alguém do time precisa perguntar o que é cliente antigo, qual é o percentual e se ele se soma a outras promoções. As respostas viram passos sem ambiguidade na descrição da tarefa, e o código segue esses passos. É o mesmo trabalho de trocar "calcule o troco" por instruções precisas.

**Investigar um valor errado.** O suporte informa que um pedido foi cobrado a mais. Quem investiga pega os dados daquele pedido e refaz o cálculo linha por linha, comparando cada valor intermediário com o esperado. É um teste de mesa feito com a ajuda de uma ferramenta, o depurador, que pausa o programa e mostra o conteúdo dos nomes.

**Ordem de operações em uma compra.** Em uma loja virtual, o código confere o estoque, cobra o pagamento e só então confirma o pedido. Se a confirmação viesse antes da cobrança, um cartão recusado deixaria um pedido confirmado e não pago. Quem revisa esse código verifica justamente a sequência das chamadas.
