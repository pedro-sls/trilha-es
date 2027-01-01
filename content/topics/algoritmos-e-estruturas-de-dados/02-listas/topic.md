---
title: Listas
summary: Como guardar uma sequência em posições vizinhas ou em nós encadeados, e quanto custa inserir, buscar e remover em cada caso.
estimatedMinutes: 65
requires:
  - algoritmos-e-estruturas-de-dados/tipos-de-estruturas-de-dados
  - introducao-a-programacao/funcoes
references:
  - author: CELES, Waldemar; CERQUEIRA, Renato; RANGEL, José Lucas
    title: "Introdução a estruturas de dados: com técnicas de programação em C"
    publisher: Elsevier
    year: 2004
  - author: LAMBERT, Kenneth A.
    title: "Fundamentos de Python: estrutura de dados"
    publisher: Cengage Learning
    year: 2022
  - author: GOODRICH, Michael; TAMASSIA, Roberto; GOLDWASSER, Michael
    title: Data Structures and Algorithms in Python
    publisher: Wiley
    year: 2013
---

## Explicação

Um tocador de música mantém a sequência das próximas faixas. A pessoa coloca uma música no começo, tira outra do meio e adiciona uma terceira no fim. Uma **lista** é a estrutura linear que permite isso: inserir, buscar e remover em qualquer posição. Há duas formas clássicas de construí-la, e cada uma cobra caro por operações diferentes.

### Lista sequencial: elementos vizinhos

Na **lista sequencial**, os elementos ocupam posições vizinhas da memória, como em um vetor. O computador calcula onde está o elemento `i` com uma conta, sem passar pelos outros. Por isso, acessar `valores[i]` é O(1).

O preço aparece ao inserir no começo. Não há espaço livre antes do primeiro, então todos os elementos precisam andar uma casa:

```text
antes:            [10][20][30][  ]
move o 30:        [10][20][  ][30]
move o 20:        [10][  ][20][30]
move o 10:        [  ][10][20][30]
grava o 5:        [ 5][10][20][30]
```

Em código, com uma lista que tem uma posição livre no fim:

```python
def inserir_no_inicio(vetor, quantidade, valor):
    for i in range(quantidade, 0, -1):
        vetor[i] = vetor[i - 1]
    vetor[0] = valor


vetor = [10, 20, 30, None]
inserir_no_inicio(vetor, 3, 5)
print(vetor)
```

Saída:

```text
[5, 10, 20, 30]
```

Com `n` elementos, são `n` movimentos: O(n). Remover do começo também é O(n), pois os demais voltam uma casa. No fim da lista, nada precisa se mover.

A `list` do Python é uma lista sequencial. Quando o espaço acaba, ela reserva uma área maior e copia os elementos. Como a área cresce em proporção ao tamanho, essas cópias são raras, e `append` custa O(1) **em média** ao longo de muitas inserções. Esse custo médio garantido se chama **custo amortizado**.

### Uma classe para representar um nó

Na segunda forma, cada elemento fica em um **nó**: uma caixinha com o valor e a indicação de qual é o próximo nó. Precisamos de um tipo novo, com esses dois campos. Em Python, criamos tipos com `class`:

```python
class No:
    def __init__(self, valor):
        self.valor = valor
        self.proximo = None


a = No(10)
b = No(20)
a.proximo = b
print(a.valor, a.proximo.valor, b.proximo)
```

Saída:

```text
10 20 None
```

- `class No` descreve o tipo. `No(10)` cria um **objeto** desse tipo.
- `__init__` é a função executada na criação do objeto. `self` é o próprio objeto.
- `self.valor` e `self.proximo` são **atributos**, variáveis que pertencem àquele objeto.

`a.proximo = b` não copia o nó `b`. O atributo passa a guardar uma **referência**, ou seja, a indicação de onde o nó está. `None` marca que não há próximo.

### Lista encadeada

Uma **lista encadeada** guarda só a referência para o primeiro nó. Os outros são alcançados seguindo `proximo`:

```text
inicio
  |
  v
[10 | *]--> [20 | *]--> [30 | None]
```

Para inserir no começo, ninguém precisa se mover. O nó novo aponta para o antigo primeiro, e `inicio` passa a indicar o novo:

```text
1. novo.proximo = inicio      [5 | *]--> [10 | *]--> [20 | *]--> ...
2. inicio = novo              inicio --> [5 | *]--> [10 | *]--> ...
```

Agrupamos os dados e as operações em outra classe. Uma função definida dentro de uma classe se chama **método** e é chamada com ponto, como em `faixas.buscar(20)`:

```python
class ListaEncadeada:
    def __init__(self):
        self.inicio = None

    def inserir_no_inicio(self, valor):
        novo = No(valor)
        novo.proximo = self.inicio
        self.inicio = novo

    def buscar(self, valor):
        atual = self.inicio
        while atual is not None:
            if atual.valor == valor:
                return atual
            atual = atual.proximo
        return None

    def valores(self):
        resultado = []
        atual = self.inicio
        while atual is not None:
            resultado.append(atual.valor)
            atual = atual.proximo
        return resultado


faixas = ListaEncadeada()
for numero in [30, 20, 10]:
    faixas.inserir_no_inicio(numero)
print(faixas.valores())
print(faixas.buscar(20) is not None)
```

Saída:

```text
[10, 20, 30]
True
```

O laço `while atual is not None` com `atual = atual.proximo` é o modo padrão de percorrer uma lista encadeada. Inserir no começo é O(1). Buscar é O(n), e acessar o elemento da posição `i` também, porque é preciso andar nó por nó.

### Removendo um nó

Para remover, o nó anterior deve pular o removido:

```text
antes:   [10 | *]--> [20 | *]--> [30 | None]
depois:  [10 | *]--------------> [30 | None]      (o 20 ficou fora)
```

O percurso precisa lembrar do nó anterior. E há um caso especial: o primeiro nó não tem anterior.

```python
def remover(lista, valor):
    anterior = None
    atual = lista.inicio
    while atual is not None and atual.valor != valor:
        anterior = atual
        atual = atual.proximo
    if atual is None:
        return False
    if anterior is None:
        lista.inicio = atual.proximo
    else:
        anterior.proximo = atual.proximo
    return True


print(remover(faixas, 10), faixas.valores())
print(remover(faixas, 30), faixas.valores())
print(remover(faixas, 99), faixas.valores())
```

Saída:

```text
True [20, 30]
True [20]
False [20]
```

O valor é procurado em O(n), e a religação em si custa O(1). Em Python, um nó que ninguém mais referencia tem a memória liberada automaticamente. Em C, quem programa precisa liberá-la.

### Variações

- **Referência para o fim:** guardar também o último nó torna a inserção no fim O(1).
- **Duplamente encadeada:** cada nó guarda o próximo e o anterior. Dá para andar nos dois sentidos e remover um nó já conhecido em O(1), em troca de uma referência a mais por nó.
- **Circular:** o último nó aponta para o primeiro, o que serve para revezamentos.

### Qual escolher

| Operação                          | Sequencial      | Encadeada simples                       |
| --------------------------------- | --------------- | --------------------------------------- |
| Acessar a posição `i`             | O(1)            | O(n)                                    |
| Buscar um valor sem ordem         | O(n)            | O(n)                                    |
| Inserir ou remover no começo      | O(n)            | O(1)                                    |
| Inserir no fim                    | O(1) amortizado | O(n), ou O(1) com referência para o fim |
| Inserir depois de um nó conhecido | O(n)            | O(1)                                    |

Na maior parte dos programas em Python, a `list` é a escolha certa: acesso rápido e pouca memória extra. A encadeada compensa quando há muitas inserções e remoções no começo ou logo depois de um nó já localizado. Na duplamente encadeada com referência para o fim, dá para remover o último, ou qualquer nó já localizado, sem percorrer a lista. A lista encadeada também é a base de outras estruturas, como pilhas, filas, tabelas hash e árvores.

## Erros comuns

### Perder o resto da lista

```python
lista = ListaEncadeada()
lista.inserir_no_inicio(20)
lista.inserir_no_inicio(10)

novo = No(5)
lista.inicio = novo
novo.proximo = lista.inicio
```

A ordem das duas últimas linhas está trocada. Quando `novo.proximo` é preenchido, `lista.inicio` já é o próprio `novo`. O nó aponta para si mesmo, os antigos ficam inalcançáveis e qualquer percurso vira um laço infinito. Ligue primeiro o nó novo à lista e só depois mude `inicio`.

### Esquecer o caso do primeiro elemento

Uma remoção que sempre executa `anterior.proximo = atual.proximo` falha quando o removido é o primeiro, porque `anterior` é `None`. Teste as operações com lista vazia, com um elemento, no começo, no meio e no fim.

### Andar com o próprio inicio

Percorrer com `self.inicio = self.inicio.proximo` funciona uma vez e esvazia a lista. Use uma variável auxiliar, como `atual`, e deixe `inicio` quieto.

### Usar insert(0, x) em um laço grande

`valores.insert(0, x)` parece uma instrução barata, mas desloca todos os elementos. Repetir isso `n` vezes custa O(n²). Se a ordem permitir, use `append` e inverta a lista uma única vez no final.

## No dia a dia das empresas

**Importação lenta.** Uma rotina lê um arquivo grande e coloca cada linha no começo de uma lista para que as mais novas apareçam primeiro. Com arquivos pequenos, ninguém percebe. Com centenas de milhares de linhas, o tempo dispara. Trocar por `append` seguido de `reverse` resolve.

**Itens usados há pouco tempo.** Sistemas que guardam resultados na memória precisam descartar os menos usados. Uma solução conhecida combina uma lista duplamente encadeada, que move um item para o começo em O(1), com uma tabela hash, que encontra o nó.

**Ler código que usa referências.** Entender que dois nomes podem indicar o mesmo objeto ajuda a explicar defeitos em que alterar um pedido em uma tela muda o mesmo pedido em outra.
