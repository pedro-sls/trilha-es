---
title: Árvores AVL
summary: Como uma árvore de busca se mantém baixa usando fatores de balanceamento e rotações, qualquer que seja a ordem das inserções.
estimatedMinutes: 65
requires:
  - algoritmos-e-estruturas-de-dados/arvores-binarias
references:
  - author: CORMEN, T. H.; LEISERSON, C.
    title: "Algoritmos: teoria e prática"
    publisher: Elsevier
    year: 2002
  - author: TENENBAUM, Aaron M.; LANGSAM, Yedidyah; AUGENSTEIN, Moshe J.
    title: Estruturas de dados usando C
    publisher: Makron Books
    year: 1995
  - author: GOODRICH, Michael; TAMASSIA, Roberto; GOLDWASSER, Michael
    title: Data Structures and Algorithms in Python
    publisher: Wiley
    year: 2013
---

## Explicação

Um sistema cadastra pedidos com códigos sequenciais e os guarda em uma árvore binária de busca. Como cada código é maior que o anterior, todos vão para a direita. Depois de cem mil pedidos, a árvore é uma linha, e cada busca percorre dezenas de milhares de nós. A estrutura estava certa, mas a ordem de chegada a estragou.

Seria possível reconstruir a árvore de tempos em tempos, mas isso custa O(n). A **árvore AVL** prefere corrigir pequenos desvios logo que aparecem. O nome vem das iniciais dos autores, Adelson-Velsky e Landis, que a publicaram em 1962.

### O fator de balanceamento

Uma AVL é uma árvore binária de busca com uma exigência a mais: em **todo** nó, as alturas das duas subárvores diferem em no máximo 1.

O **fator de balanceamento** de um nó é a altura da subárvore esquerda menos a da direita. A árvore vazia tem altura -1, e uma folha tem altura 0.

```text
        50 (fator 1)                    50 (fator 2)
       /  \                            /
     30    70 (0)                    30 (fator 1)
    /  \                            /
  20    40                        20 (0)
  (0)   (0)
     é AVL                         não é AVL
```

Na primeira árvore, a esquerda do 50 tem altura 1 e a direita tem altura 0: fator 1 - 0 = 1. Na segunda, a esquerda tem altura 1 e a direita, vazia, tem -1: fator 1 - (-1) = 2. Os fatores permitidos são -1, 0 e 1.

Fator positivo indica o lado esquerdo mais alto, e negativo, o direito. Alguns livros fazem a subtração ao contrário, então confira a convenção.

Essa regra local limita a altura total. Com um milhão de chaves, uma AVL tem altura entre 19 e 27. Uma árvore de busca sem controle pode chegar a 999.999. Assim, busca, inserção e remoção custam O(log n) **no pior caso**.

### Guardando a altura no nó

Recalcular a altura a cada consulta exigiria percorrer a subárvore. Cada nó passa a guardar a própria altura:

```python
class No:
    def __init__(self, valor):
        self.valor = valor
        self.esquerda = None
        self.direita = None
        self.altura = 0


def altura(no):
    return -1 if no is None else no.altura


def atualizar_altura(no):
    no.altura = 1 + max(altura(no.esquerda), altura(no.direita))


def fator(no):
    return altura(no.esquerda) - altura(no.direita)
```

### Rotação simples

Quando um nó fica com fator 2 ou -2, uma **rotação** reorganiza as ligações. Na **rotação à direita**, o filho esquerdo sobe e o nó desce para a direita dele:

```text
          y                         x
        /   \                     /   \
       x     C        ->         A     y
     /   \                           /   \
    A     B                         B     C
```

A, B e C são subárvores, que podem estar vazias. Note o destino de B: suas chaves são maiores que x e menores que y, então ela cabe como filha esquerda de y. A ordem A, x, B, y, C é a mesma antes e depois, e a árvore continua sendo de busca.

```python
def rotacao_direita(y):
    x = y.esquerda
    y.esquerda = x.direita
    x.direita = y
    atualizar_altura(y)
    atualizar_altura(x)
    return x
```

São poucas atribuições, sem laço: O(1). A altura de `y` é atualizada primeiro, porque agora ele está abaixo de `x`. A função devolve a nova raiz da subárvore.

A **rotação à esquerda** é o espelho: o filho direito sobe. Você vai escrevê-la nos exercícios.

### Os quatro casos

O desequilíbrio aparece de quatro formas, conforme o lado mais alto do nó e o lado mais alto do filho.

| Nome              | Fator do nó | Fator do filho      | Correção                                    |
| ----------------- | ----------- | ------------------- | ------------------------------------------- |
| Esquerda-esquerda | 2           | esquerdo com 0 ou 1 | rotação à direita no nó                     |
| Direita-direita   | -2          | direito com 0 ou -1 | rotação à esquerda no nó                    |
| Esquerda-direita  | 2           | esquerdo com -1     | à esquerda no filho, depois à direita no nó |
| Direita-esquerda  | -2          | direito com 1       | à direita no filho, depois à esquerda no nó |

Os dois primeiros são as **rotações simples**. Exemplo com 30, 20 e 10:

```text
      30 (2)
     /                          20
   20 (1)        ->            /  \
  /                          10    30
10
```

Os dois últimos são as **rotações duplas**. Com 30, 10 e 20, a linha tem um "joelho". A primeira rotação o desfaz, e a segunda equilibra:

```text
   30 (2)              30 (2)
  /                   /                 20
10 (-1)      ->     20          ->     /  \
  \                /                 10    30
   20            10
```

Uma rotação simples não resolveria este caso. Girando o 30 à direita, o 10 subiria com o 30 à direita dele e o 20 embaixo do 30. O desequilíbrio só trocaria de lado.

### Inserção completa

A inserção é a da árvore de busca, com um acréscimo na volta da recursão: atualizar a altura e corrigir o nó, se preciso.

```python
def balancear(no):
    atualizar_altura(no)
    if fator(no) == 2:
        if fator(no.esquerda) == -1:
            no.esquerda = rotacao_esquerda(no.esquerda)
        return rotacao_direita(no)
    if fator(no) == -2:
        if fator(no.direita) == 1:
            no.direita = rotacao_direita(no.direita)
        return rotacao_esquerda(no)
    return no


def inserir(no, valor):
    if no is None:
        return No(valor)
    if valor < no.valor:
        no.esquerda = inserir(no.esquerda, valor)
    elif valor > no.valor:
        no.direita = inserir(no.direita, valor)
    return balancear(no)
```

Para executar, falta só a sua `rotacao_esquerda`. Acompanhe a inserção de 10, 20, 30, 40 e 50, a sequência que degeneraria a árvore comum:

```text
10, 20, 30: o 10 fica com fator -2      40: nenhum fator     50: o 30 fica com
e gira à esquerda                       passa do limite      fator -2 e gira

      20                                     20                    20
     /  \                                   /  \                  /  \
   10    30                               10    30              10    40
                                                  \                  /  \
                                                   40              30    50
```

A descida visita O(log n) nós, e cada correção custa O(1). Em uma inserção, basta corrigir um lugar, com uma rotação simples ou dupla. Na remoção, a correção pode ser necessária em vários nós do caminho até a raiz, mas o total continua O(log n).

### Vale sempre a pena?

O balanceamento cobra memória para a altura e trabalho extra ao modificar. Outra estrutura conhecida, a **árvore rubro-negra**, aceita uma altura um pouco maior em troca de menos ajustes, e é comum em bibliotecas. Se você não precisa das chaves em ordem nem de buscas por faixa, uma tabela hash costuma ser mais simples e mais rápida.

## Erros comuns

### Atualizar as alturas na ordem errada

Depois da rotação à direita, `x` está acima de `y`. Atualizar `x` primeiro usa a altura antiga de `y`, e o erro se espalha para os nós de cima. A regra é atualizar de baixo para cima.

### Esquecer de religar a subárvore

`rotacao_direita(no.esquerda)` sozinha gira os nós, mas `no.esquerda` continua apontando para o antigo topo. Parte da árvore fica inalcançável. Use sempre o retorno: `no.esquerda = rotacao_direita(no.esquerda)`.

### Olhar apenas a raiz

A raiz pode ter fator 0 com um problema mais abaixo: duas linhas de três nós, uma de cada lado, têm a mesma altura. Para ser AVL, a condição precisa valer em todos os nós.

### Tratar todo caso com uma rotação simples

Se o nó e o filho pendem para lados opostos, uma só rotação produz outra árvore desequilibrada. Antes de girar, confira o fator do filho.

## No dia a dia das empresas

**Usar o que já vem pronto.** Dificilmente você escreverá uma AVL no trabalho. Bibliotecas de várias linguagens oferecem mapas ordenados, muitas vezes feitos com árvores balanceadas. Conhecer o mecanismo ajuda a escolher entre o mapa ordenado e o mapa baseado em hash.

**Desempenho previsível.** Em um sistema que precisa responder dentro de um prazo, importa o pior caso, e não só a média. Uma garantia de O(log n) evita que uma sequência infeliz de cadastros torne a operação lenta de repente.

**Manutenção gradual.** A ideia da AVL, de pequenas correções a cada mudança em vez de uma grande reforma, também aparece em bancos de dados, cujos índices se reorganizam aos poucos conforme os registros entram.
