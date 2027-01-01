---
title: Grafos
summary: Como representar redes de ligações e percorrê-las em largura e em profundidade para achar caminhos e grupos.
estimatedMinutes: 65
requires:
  - algoritmos-e-estruturas-de-dados/filas
  - algoritmos-e-estruturas-de-dados/recursividade
  - algoritmos-e-estruturas-de-dados/hashing
references:
  - author: CORMEN, T. H.; LEISERSON, C.
    title: "Algoritmos: teoria e prática"
    publisher: Elsevier
    year: 2002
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

Um aplicativo de transporte precisa dizer qual trajeto entre duas estações tem menos paradas. Uma estação pode se ligar a várias outras, e há mais de um caminho entre elas, inclusive voltas. Não existe uma raiz nem uma sequência única. Listas e árvores não bastam: precisamos de um grafo.

### Vocabulário

Um **grafo** é formado por **vértices**, os elementos, e **arestas**, as ligações entre pares deles.

```text
    A ------ B
    |        |
    |        |
    C ------ D ------ E        F ------ G
```

- **Adjacentes** ou vizinhos: vértices ligados por uma aresta. Os vizinhos de D são B, C e E.
- **Grau:** quantidade de arestas de um vértice. O grau de D é 3.
- **Caminho:** sequência de vértices em que cada um é vizinho do próximo, como A, C, D, E.
- **Ciclo:** caminho que volta ao início sem repetir arestas, como A, B, D, C, A.
- **Componente conexo:** grupo de vértices alcançáveis entre si. O exemplo tem dois: {A, B, C, D, E} e {F, G}.

Em um grafo **dirigido**, as arestas têm sentido. "A segue B" em uma rede social não implica que B siga A. Em um grafo **ponderado**, cada aresta tem um **peso**, como a distância entre duas cidades. Uma árvore é um caso particular de grafo: conexo e sem ciclos.

### Representação

Seja V o número de vértices e E o de arestas. Há duas representações usuais.

A **matriz de adjacência** é uma tabela V × V em que a posição `[i][j]` vale 1 se houver aresta de i para j:

```text
      A  B  C  D  E
  A   0  1  1  0  0
  B   1  0  0  1  0
  C   1  0  0  1  0
  D   0  1  1  0  1
  E   0  0  0  1  0
```

A **lista de adjacência** guarda, para cada vértice, só os vizinhos dele. Em Python, um dicionário serve bem:

```python
grafo = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C", "E"],
    "E": ["D"],
    "F": ["G"],
    "G": ["F"],
}
print(grafo["D"], len(grafo["D"]))
print("B" in grafo["A"], "E" in grafo["A"])
```

Saída:

```text
['B', 'C', 'E'] 3
True False
```

Como o grafo não é dirigido, cada aresta aparece duas vezes: B está na lista de A, e A está na de B.

| Critério                    | Matriz de adjacência | Lista de adjacência |
| --------------------------- | -------------------- | ------------------- |
| Memória                     | O(V²)                | O(V + E)            |
| Saber se i e j são vizinhos | O(1)                 | O(grau de i)        |
| Percorrer os vizinhos de i  | O(V)                 | O(grau de i)        |

A maioria das redes reais tem poucas arestas por vértice. Uma rede com 100 mil pessoas e 200 contatos cada precisaria de uma matriz de 10 bilhões de posições, quase todas com zero. Na lista, são 20 milhões de entradas. Por isso, a lista é a escolha mais comum, e a matriz fica para grafos pequenos ou densos.

### Busca em largura

A **busca em largura** (BFS, _breadth-first search_) visita primeiro os vizinhos da origem, depois os vizinhos deles, e assim por diante, em camadas. A fila garante essa ordem: quem foi descoberto antes é explorado antes.

Como há ciclos, é indispensável lembrar quem já foi descoberto. Sem isso, a busca iria de A para B e de B para A sem parar.

```python
from collections import deque


def distancias(grafo, origem):
    distancia = {origem: 0}
    fila = deque([origem])
    while fila:
        atual = fila.popleft()
        for vizinho in grafo[atual]:
            if vizinho not in distancia:
                distancia[vizinho] = distancia[atual] + 1
                fila.append(vizinho)
    return distancia


print(distancias(grafo, "A"))
```

Saída:

```text
{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 3}
```

O dicionário `distancia` tem dois papéis: guarda a resposta e marca os descobertos. Veja os passos:

| Sai da fila | Vizinhos novos | Fila depois |
| ----------- | -------------- | ----------- |
| A           | B, C           | B, C        |
| B           | D              | C, D        |
| C           | nenhum         | D           |
| D           | E              | E           |
| E           | nenhum         | vazia       |

F e G não aparecem porque são inalcançáveis a partir de A. Como as camadas são exploradas em ordem, a primeira vez que se chega a um vértice é pelo caminho com **menos arestas**. Cada vértice entra na fila uma vez, e cada lista de vizinhos é lida uma vez: O(V + E).

### Busca em profundidade

A **busca em profundidade** (DFS, _depth-first search_) segue um caminho até onde der e só então volta para tentar outra opção, como quem explora um labirinto. A pilha de chamadas da recursão lembra os pontos de retorno:

```python
def visitar(grafo, vertice, visitados):
    visitados.append(vertice)
    for vizinho in grafo[vertice]:
        if vizinho not in visitados:
            visitar(grafo, vizinho, visitados)


ordem = []
visitar(grafo, "A", ordem)
print(ordem)
```

Saída:

```text
['A', 'B', 'D', 'C', 'E']
```

De A ela foi a B, de B a D, de D a C. Em C não havia novidade, então voltou a D e foi a E. Uma lista guarda os visitados aqui para mostrar a ordem, mas `in` em lista custa O(n). Em grafos grandes, use um `set`, e a busca custa O(V + E).

A DFS serve para descobrir se há ciclos, separar componentes e ordenar tarefas com dependências. Ela **não** garante o caminho mais curto: aqui, chegou a C passando por B e D, embora C seja vizinho de A.

| Pergunta                          | Busca indicada |
| --------------------------------- | -------------- |
| Qual caminho tem menos paradas?   | largura        |
| Dá para ir de X a Y?              | qualquer uma   |
| Quantos grupos separados existem? | qualquer uma   |
| Existe dependência circular?      | profundidade   |

### E quando as arestas têm peso?

Se cada trecho tem um tempo em minutos, menos paradas pode não ser o mais rápido. Um caminho de dois trechos de 5 minutos ganha de um trecho direto de 30. A BFS ignora os pesos. Para pesos não negativos, o **algoritmo de Dijkstra** explora sempre o vértice com a menor distância acumulada, com a ajuda de uma fila de prioridade. Na representação, a lista de vizinhos passa a guardar pares: `"A": [("B", 5), ("C", 30)]`.

## Erros comuns

### Não marcar os vértices visitados

Em uma árvore, a recursão termina sozinha nas folhas. Em um grafo com ciclo, não. Sem a marcação, a busca em largura nunca esvazia a fila, e a recursiva termina em `RecursionError`.

### Marcar só ao retirar da fila

Se o vértice é marcado apenas quando sai da fila, ele pode entrar várias vezes, uma por vizinho que o alcança. No exemplo, D entraria por B e por C. O resultado ainda pode sair certo, mas com trabalho e memória desperdiçados. Marque no momento em que o coloca na fila.

### Registrar a aresta em um só sentido

Ao montar um grafo não dirigido, é fácil escrever `grafo[a].append(b)` e esquecer `grafo[b].append(a)`. A busca a partir de A funciona, e a partir de B não. Teste o caminho de volta.

### Esquecer os vértices sem arestas

Se o dicionário é montado só a partir das arestas, um vértice isolado nem aparece, e a contagem de componentes sai errada. Crie primeiro todas as chaves, com listas vazias, e só depois acrescente as ligações.

## No dia a dia das empresas

**Dependências entre pacotes.** Um projeto usa bibliotecas que usam outras. O gerenciador de pacotes trata isso como um grafo dirigido para decidir a ordem de instalação. Quando dois módulos dependem um do outro, a ferramenta aponta um ciclo.

**Impacto de uma mudança.** Antes de alterar um serviço, a equipe quer saber quem depende dele, direta ou indiretamente. É uma busca a partir do serviço, seguindo as dependências ao contrário.

**Sugestões de contatos.** "Pessoas que você talvez conheça" pode começar pelos vértices a distância 2: amigos de amigos que ainda não são seus amigos. É uma busca em largura interrompida na segunda camada.
