---
title: Vetores
summary: Como guardar vários valores em uma lista, acessá-los por índice e percorrê-los para buscar e resumir dados.
estimatedMinutes: 50
requires:
  - introducao-a-programacao/estruturas-de-repeticao
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: BARRY, Paul
    title: "Use a cabeça: Python"
    publisher: Alta Books
    year: 2012
  - author: CORMEN, Thomas H. et al.
    title: "Algoritmos: teoria e prática"
    publisher: Elsevier
    year: 2012
---

## Explicação

Você anotou a temperatura máxima de cada dia da semana e quer saber quantos dias ficaram acima da média. Com um acumulador, a média sai fácil. O problema vem depois: para comparar cada dia com a média, você precisa das temperaturas de novo, e o laço que as leu guardou só a última. Criar sete variáveis, de `t1` a `t7`, funcionaria mal e não serviria para um mês. Falta uma forma de guardar todos os valores com um único nome.

### Uma sequência com um só nome

Um **vetor** é uma sequência de valores em que cada um ocupa uma posição numerada. Em Python, usamos a **lista** (tipo `list`) para esse papel. Escreva os valores entre colchetes, separados por vírgulas:

```python
temperaturas = [31, 29, 33, 30]
print(temperaturas[0])
print(temperaturas[2])
print(len(temperaturas))
```

Saída:

```text
31
33
4
```

Cada valor é um **elemento**, e o número da posição é o **índice**. A contagem começa em 0:

| Índice   | 0   | 1   | 2   | 3   |
| -------- | --- | --- | --- | --- |
| Elemento | 31  | 29  | 33  | 30  |

`len` devolve a quantidade de elementos. Como o primeiro índice é 0, o último é `len(lista) - 1`. O Python também aceita índices negativos, que contam a partir do fim: `temperaturas[-1]` é o último elemento, 30.

Em várias linguagens, um vetor tem tamanho fixo e elementos de um só tipo. A lista do Python é mais flexível, pois pode crescer e misturar tipos. Mesmo assim, listas com elementos do mesmo tipo são mais fáceis de processar.

### Alterando e aumentando a lista

Um elemento pode ser trocado por atribuição, e o método `append` acrescenta um valor ao final:

```python
temperaturas = [31, 29]
temperaturas[1] = 28
temperaturas.append(33)
print(temperaturas)
```

Saída:

```text
[31, 28, 33]
```

Um **método** é uma função que pertence a um valor e é chamada com um ponto depois dele. `append` altera a própria lista. É comum começar com uma lista vazia, `[]`, e preenchê-la em um laço de leitura:

```python
quantidade = int(input("Quantos dias? "))
temperaturas = []
for i in range(quantidade):
    temperaturas.append(int(input("Temperatura: ")))
print(temperaturas)
```

```text
Quantos dias? 2
Temperatura: 31
Temperatura: 29
[31, 29]
```

O laço usa `i` só para contar as repetições. Os valores lidos continuam disponíveis depois dele, que era o que faltava ao programa do início.

### Percorrendo os elementos

O `for` percorre uma lista do mesmo modo que percorre um `range`, entregando um elemento por vez. Agora dá para resolver o problema inicial, com um laço para a soma e outro para a contagem:

```python
temperaturas = [31, 29, 33, 30]

soma = 0
for temperatura in temperaturas:
    soma += temperatura
media = soma / len(temperaturas)

acima = 0
for temperatura in temperaturas:
    if temperatura > media:
        acima += 1

print(media)
print(acima)
```

Saída:

```text
30.75
2
```

Quando a posição também interessa, percorra os índices com `range(len(lista))`:

```python
temperaturas = [31, 29, 33]
for i in range(len(temperaturas)):
    print(f"Dia {i + 1}: {temperaturas[i]} graus")
```

Saída:

```text
Dia 1: 31 graus
Dia 2: 29 graus
Dia 3: 33 graus
```

Se você não usa o índice para nada além de pegar o elemento, prefira a primeira forma, que é mais simples.

### Buscando o maior valor

Para achar o maior elemento, guarde o melhor candidato até o momento e compare-o com cada valor:

```python
saldos = [-40, -15, -90]
maior = saldos[0]
for saldo in saldos:
    if saldo > maior:
        maior = saldo
print(maior)
```

Saída:

```text
-15
```

O candidato inicial é o primeiro elemento, e não 0. Com 0, a resposta seria 0, um valor que nem está na lista. Atenção ao caso da lista vazia: ela não tem primeiro elemento, e `saldos[0]` causaria um erro. Se isso puder acontecer, verifique antes se `len(saldos)` é maior que 0. O mesmo cuidado vale para a média, que dividiria por zero.

O Python já oferece `sum`, `max` e `min` para listas, e o operador `in`, que verifica se um valor está presente: `29 in temperaturas` resulta em `True` ou `False`. Use-os à vontade, mas saiba escrever os laços equivalentes: muitos problemas reais são variações deles.

### Colocando em ordem

Há duas formas de ordenar. O método `sort` reorganiza a própria lista, e a função `sorted` devolve uma lista nova, sem mexer na original:

```python
pontos = [30, 10, 20]
print(sorted(pontos))
print(pontos)
pontos.sort()
print(pontos)
```

Saída:

```text
[10, 20, 30]
[30, 10, 20]
[10, 20, 30]
```

Prefira `sorted` quando a ordem original ainda tiver utilidade.

### Fatias

Uma **fatia** é uma nova lista com parte dos elementos. Ela segue a mesma regra do `range`: o limite final não entra.

```python
letras = ["a", "b", "c", "d", "e"]
print(letras[1:4])
print(letras[:2])
print(letras[3:])
```

Saída:

```text
['b', 'c', 'd']
['a', 'b']
['d', 'e']
```

### Dois nomes para a mesma lista

Atribuir uma lista a outra variável **não a copia**. As duas variáveis passam a se referir à mesma lista:

```python
original = [1, 2, 3]
apelido = original
copia = original[:]
original.append(4)
print(apelido)
print(copia)
```

Saída:

```text
[1, 2, 3, 4]
[1, 2, 3]
```

A mudança aparece em `apelido`, que é só outro nome. Já a fatia completa `original[:]` cria uma lista nova, que não é afetada. O método `original.copy()` faz o mesmo.

## Erros comuns

### Acessar uma posição que não existe

```python
notas = [7, 8, 9]
print(notas[3])
```

A lista tem três elementos, mas os índices vão de 0 a 2:

```text
IndexError: list index out of range
```

O último elemento é `notas[2]`, ou `notas[-1]`.

### Guardar em uma variável o resultado do append

```python
notas = [7, 8]
notas = notas.append(9)
print(notas)
```

A lista se perde:

```text
None
```

`append` altera a lista e não devolve nada, o que o Python representa com o valor especial `None`. Escreva só `notas.append(9)`.

### Atribuir a uma posição para fazer a lista crescer

```python
notas = []
notas[0] = 7
```

A atribuição por índice troca um elemento existente e não cria uma posição nova:

```text
IndexError: list assignment index out of range
```

Para acrescentar, use `notas.append(7)`.

### Remover elementos da lista enquanto a percorre

```python
numeros = [2, 4, 5, 6]
for n in numeros:
    if n % 2 == 0:
        numeros.remove(n)
print(numeros)
```

O número 4 escapa:

```text
[4, 5]
```

O método `remove` apaga o valor, e os elementos seguintes recuam uma posição. O laço avança assim mesmo e pula o vizinho. Monte outra lista com o que deve ficar:

```python
numeros = [2, 4, 5, 6]
impares = []
for n in numeros:
    if n % 2 != 0:
        impares.append(n)
print(impares)
```

Saída correta:

```text
[5]
```

## No dia a dia das empresas

**Itens de um carrinho.** O servidor recebe os itens de uma compra como uma lista e a percorre para somar os valores, conferir o estoque de cada produto e montar o resumo do pedido. Uma situação que precisa de teste é o carrinho vazio: calcular o preço médio dividindo por `len(itens)` interromperia o programa.

**Lista alterada sem querer.** Uma tela mostra os pedidos na ordem de chegada, mas eles começam a aparecer ordenados por valor. A causa é outro trecho do sistema, que ordenou a mesma lista para gerar um relatório. A correção é ordenar uma cópia. Esse defeito é difícil de achar porque o erro aparece longe do código que o causou.

**Processamento em lotes.** Um serviço de envio de mensagens aceita no máximo 50 destinatários por chamada. O programa usa fatias, como `destinatarios[0:50]` e depois `destinatarios[50:100]`, dentro de um laço cujo passo é o tamanho do lote.
