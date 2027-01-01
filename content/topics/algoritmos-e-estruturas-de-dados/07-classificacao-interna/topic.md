---
title: Classificação interna de dados
summary: Como ordenar dados na memória com inserção, seleção, merge sort e quicksort, e como comparar custo, memória e estabilidade.
estimatedMinutes: 70
requires:
  - algoritmos-e-estruturas-de-dados/recursividade
  - algoritmos-e-estruturas-de-dados/metodos-de-pesquisa
references:
  - author: CELES, Waldemar; CERQUEIRA, Renato; RANGEL, José Lucas
    title: "Introdução a estruturas de dados: com técnicas de programação em C"
    publisher: Elsevier
    year: 2004
  - author: CORMEN, T. H.; LEISERSON, C.
    title: "Algoritmos: teoria e prática"
    publisher: Elsevier
    year: 2002
  - author: LAMBERT, Kenneth A.
    title: "Fundamentos de Python: estrutura de dados"
    publisher: Cengage Learning
    year: 2022
---

## Explicação

Uma planilha de vendas precisa aparecer da maior para a menor. Um relatório agrupa clientes por cidade. Uma busca binária só funciona com os dados em ordem. As três tarefas dependem da mesma operação: ordenar. Nos livros, ela também se chama **classificação**.

A classificação é **interna** quando todos os dados cabem na memória principal, e **externa** quando é preciso ordenar por partes, em disco. Aqui tratamos da interna.

Python já tem `sort` e `sorted`. Estudar os métodos ajuda a entender o custo dessas funções, e as ideias, sobretudo a de dividir o problema, aparecem em muitos outros algoritmos.

### Ordenação por inserção

É o jeito de organizar cartas na mão. A parte esquerda está sempre em ordem, e cada elemento novo é encaixado nela:

```text
[7 | 3  5  2]     o 7 sozinho já está em ordem
[3  7 | 5  2]     o 3 passa pelo 7
[3  5  7 | 2]     o 5 passa pelo 7
[2  3  5  7 |]    o 2 passa por todos
```

```python
def ordenar_por_insercao(valores):
    for i in range(1, len(valores)):
        atual = valores[i]
        j = i - 1
        while j >= 0 and valores[j] > atual:
            valores[j + 1] = valores[j]
            j -= 1
        valores[j + 1] = atual


dados = [7, 3, 5, 2]
ordenar_por_insercao(dados)
print(dados)
```

Saída:

```text
[2, 3, 5, 7]
```

O `while` desloca os maiores para a direita até abrir o lugar certo. No pior caso, com os dados em ordem inversa, há 1 + 2 + ... + (n - 1) deslocamentos: O(n²). No melhor caso, com os dados já ordenados, o `while` nunca executa, e o custo é O(n). Por isso a inserção é boa para listas pequenas ou quase ordenadas.

### Ordenação por seleção

Procure o menor elemento e troque-o com o primeiro. Procure o menor do restante e troque-o com o segundo. Continue até o fim:

```text
[7  3  5  2]   menor: 2, troca com o 7
[2 | 3  5  7]  menor do resto: 3, já está no lugar
[2  3 | 5  7]  menor do resto: 5, já está no lugar
```

Ela sempre faz n(n - 1)/2 comparações, mesmo com os dados ordenados: O(n²) em todos os casos. Em compensação, faz no máximo n - 1 trocas. Você vai implementá-la nos exercícios.

O **bubble sort**, ou método da bolha, compara vizinhos e troca os que estão fora de ordem, repetindo as passadas. Também é O(n²) e, na prática, costuma perder para a inserção.

### Merge sort: dividir e intercalar

Para passar de O(n²), usamos **divisão e conquista**: dividir o problema, resolver as partes e combinar os resultados. O **merge sort** divide a lista ao meio, ordena cada metade com recursão e intercala as duas:

```text
          [7 3 5 2]
          /       \
      [7 3]       [5 2]        divide até sobrar um elemento
      /   \       /   \
    [7]   [3]   [5]   [2]
      \   /       \   /
      [3 7]       [2 5]        intercala na volta
          \       /
          [2 3 5 7]
```

Intercalar é fácil porque as metades já estão em ordem: o menor de todos só pode ser o primeiro de uma delas.

```python
def intercalar(a, b):
    resultado = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            resultado.append(a[i])
            i += 1
        else:
            resultado.append(b[j])
            j += 1
    return resultado + a[i:] + b[j:]


def merge_sort(valores):
    if len(valores) <= 1:
        return valores
    meio = len(valores) // 2
    return intercalar(merge_sort(valores[:meio]), merge_sort(valores[meio:]))


print(merge_sort([7, 3, 5, 2, 9, 1]))
```

Saída:

```text
[1, 2, 3, 5, 7, 9]
```

Quando uma das partes acaba, o que sobrou da outra vai inteiro para o fim. Cada nível da divisão processa os `n` elementos uma vez, e há cerca de log₂ n níveis. O custo é O(n log n) em todos os casos. O preço é a memória extra, O(n), para montar as listas intercaladas.

### Quicksort: particionar

O **quicksort** escolhe um elemento, o **pivô**, e reorganiza a lista: os menores ou iguais à esquerda dele, os maiores à direita. O pivô fica na posição definitiva, e o processo se repete nos dois lados.

```python
def particionar(v, inicio, fim):
    pivo = v[fim]
    fronteira = inicio
    for i in range(inicio, fim):
        if v[i] <= pivo:
            v[i], v[fronteira] = v[fronteira], v[i]
            fronteira += 1
    v[fronteira], v[fim] = v[fim], v[fronteira]
    return fronteira


def quicksort(v, inicio, fim):
    if inicio < fim:
        p = particionar(v, inicio, fim)
        quicksort(v, inicio, p - 1)
        quicksort(v, p + 1, fim)


dados = [7, 3, 9, 2, 5]
print(particionar(dados, 0, 4), dados)
quicksort(dados, 0, 4)
print(dados)
```

Saída:

```text
2 [3, 2, 5, 7, 9]
[2, 3, 5, 7, 9]
```

O pivô 5 foi parar na posição 2, com 3 e 2 antes dele. A `fronteira` marca onde começa a parte dos maiores.

Quando o pivô divide a lista em partes parecidas, o custo é O(n log n), e esse também é o custo médio. Se ele for sempre o menor ou o maior elemento, um dos lados fica vazio, e o custo sobe para O(n²). Usando o último como pivô, isso ocorre justamente com dados já ordenados. Sortear o pivô torna esse azar muito improvável quando os valores são diferentes. Com muitos repetidos, esta partição continua desequilibrada, porque todos os iguais ao pivô vão para o mesmo lado. A vantagem do quicksort é trabalhar na própria lista, sem uma cópia.

### Estabilidade

Uma ordenação é **estável** quando elementos com a mesma chave mantêm a ordem em que estavam. Imagine pedidos já ordenados por data que serão ordenados por cidade. Com um método estável, dentro de cada cidade eles continuam por data.

### Comparação

| Método   | Melhor     | Médio      | Pior       | Memória extra                 | Estável |
| -------- | ---------- | ---------- | ---------- | ----------------------------- | ------- |
| Inserção | O(n)       | O(n²)      | O(n²)      | O(1)                          | sim     |
| Seleção  | O(n²)      | O(n²)      | O(n²)      | O(1)                          | não     |
| Merge    | O(n log n) | O(n log n) | O(n log n) | O(n)                          | sim     |
| Quick    | O(n log n) | O(n log n) | O(n²)      | O(log n) em média, pela pilha | não     |

A tabela vale para as versões usuais. Existe um limite conhecido: nenhum método que ordena **só comparando** elementos consegue ser melhor que O(n log n) no pior caso.

### No Python

`sorted(lista)` devolve uma lista nova, e `lista.sort()` altera a própria lista. As duas são estáveis e têm custo O(n log n) no pior caso. O parâmetro `key` recebe uma função que extrai a chave:

```python
def preco(produto):
    return produto[1]


produtos = [("caneta", 3), ("caderno", 20), ("lápis", 3)]
print(sorted(produtos, key=preco))
print(sorted(produtos, key=preco, reverse=True))
```

Saída:

```text
[('caneta', 3), ('lápis', 3), ('caderno', 20)]
[('caderno', 20), ('caneta', 3), ('lápis', 3)]
```

Repare que a caneta continua antes do lápis nos dois resultados.

## Erros comuns

### Guardar o resultado de sort

`dados = dados.sort()` deixa `dados` valendo `None`, porque `sort` altera a lista e não devolve nada. Escreva só `dados.sort()` ou use `dados = sorted(dados)`.

### Trocar <= por < na intercalação

Com `a[i] < b[j]`, em caso de empate o elemento da direita passa na frente. Os números saem em ordem, então os testes com inteiros passam, mas o merge sort deixa de ser estável. O defeito só aparece com registros que têm chaves iguais.

### Sair do vetor na inserção

A condição `j >= 0` precisa vir **antes** de `valores[j] > atual`. Na ordem inversa, quando `j` é -1, o Python lê `valores[-1]`, que é o último elemento, sem mensagem de erro. Em outras linguagens, seria um acesso inválido.

### Ordenar números guardados como texto

```python
print(sorted(["10", "9", "2"]))
```

Textos são comparados caractere por caractere:

```text
['10', '2', '9']
```

Converta para número ou use `key=int`.

## No dia a dia das empresas

**Usar a função pronta.** Em um projeto real, você chama a ordenação da linguagem, que é testada e rápida. O conhecimento dos métodos aparece na escolha da chave, na necessidade de estabilidade e na conversa sobre desempenho.

**Ordenar no banco ou no programa.** Para mostrar os 20 pedidos mais recentes entre milhões, trazer todos para ordenar na aplicação gasta rede e memória. A equipe pede ao banco de dados que ordene e devolva só os 20.

**Relatórios com vários critérios.** O cliente quer ordem por filial e, dentro dela, por valor. Uma chave com dois campos resolve, e uma ordenação estável feita em duas etapas também. Sem essa noção, a ordem dentro de cada filial parece aleatória.
