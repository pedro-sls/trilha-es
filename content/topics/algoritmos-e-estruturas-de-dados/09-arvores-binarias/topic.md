---
title: Árvores binárias
summary: Como representar hierarquias com nós de até dois filhos, percorrê-las e usar a ordem das chaves para buscar, inserir e remover.
estimatedMinutes: 65
requires:
  - algoritmos-e-estruturas-de-dados/listas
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

Um sistema de estoque busca produtos pelo código o tempo todo e também cadastra produtos novos a cada minuto. O vetor ordenado permite busca binária em O(log n), mas cada inserção desloca elementos. A lista encadeada insere sem deslocar, mas só permite busca sequencial. A **árvore binária de busca** junta as duas vantagens: descarta partes inteiras na busca e insere mudando uma única referência.

### Vocabulário

Em uma **árvore binária**, cada nó tem no máximo dois filhos, chamados de esquerdo e direito.

```text
              50              <- raiz, nível 0
            /    \
          30      70          <- nível 1
         /  \       \
       20    40      90       <- nível 2
```

- **Raiz:** o nó sem pai. Aqui, 50.
- **Folha:** nó sem filhos. Aqui, 20, 40 e 90.
- **Subárvore:** um nó com todos os seus descendentes. O 30, com 20 e 40, é a subárvore esquerda do 50.
- **Altura:** número de ligações no caminho mais longo da raiz até uma folha. Aqui, 2. Uma árvore de um só nó tem altura 0, e convencionamos que a vazia tem altura -1.

Alguns livros contam nós em vez de ligações, e a altura aumenta em 1. Confira a convenção usada antes de comparar resultados.

Cada subárvore é, ela mesma, uma árvore binária. Por isso, quase todo algoritmo de árvore é recursivo: resolva para a esquerda, resolva para a direita e combine com o nó.

### Representação e percursos

```python
class No:
    def __init__(self, valor, esquerda=None, direita=None):
        self.valor = valor
        self.esquerda = esquerda
        self.direita = direita


raiz = No(50, No(30, No(20), No(40)), No(70, None, No(90)))


def em_ordem(no):
    if no is None:
        return []
    return em_ordem(no.esquerda) + [no.valor] + em_ordem(no.direita)


print(em_ordem(raiz))
```

Saída:

```text
[20, 30, 40, 50, 70, 90]
```

O caso base é a árvore vazia, `None`. Percorrer uma árvore é visitar todos os nós uma vez, e o momento em que se visita o próprio nó dá nome ao percurso:

| Percurso  | Ordem da visita       | Resultado no exemplo   | Uso típico                           |
| --------- | --------------------- | ---------------------- | ------------------------------------ |
| Pré-ordem | nó, esquerda, direita | 50, 30, 20, 40, 70, 90 | copiar ou mostrar uma hierarquia     |
| Em ordem  | esquerda, nó, direita | 20, 30, 40, 50, 70, 90 | listar chaves em ordem crescente     |
| Pós-ordem | esquerda, direita, nó | 20, 40, 30, 90, 70, 50 | calcular algo que depende dos filhos |
| Por nível | de cima para baixo    | 50, 30, 70, 20, 40, 90 | mostrar por camadas, com uma fila    |

### Árvore binária de busca

A árvore do exemplo tem uma propriedade especial. Para **todo** nó, as chaves da subárvore esquerda são menores que a dele, e as da direita são maiores. Uma árvore assim é uma **árvore binária de busca**. Foi essa propriedade que fez o percurso em ordem sair crescente.

A busca compara e desce por um lado só:

```python
def buscar(no, valor):
    while no is not None and no.valor != valor:
        if valor < no.valor:
            no = no.esquerda
        else:
            no = no.direita
    return no


print(buscar(raiz, 40) is not None, buscar(raiz, 60) is not None)
```

Saída:

```text
True False
```

Para achar 40: é menor que 50, vá à esquerda; é maior que 30, vá à direita; achou. Para 60: é maior que 50, vá à direita; é menor que 70, vá à esquerda, onde não há nada. Se ele existisse, só poderia estar ali.

### Inserção

O novo valor entra exatamente no lugar vazio em que a busca terminaria. A função recursiva devolve a raiz da subárvore, já com o valor incluído:

```python
def inserir(no, valor):
    if no is None:
        return No(valor)
    if valor < no.valor:
        no.esquerda = inserir(no.esquerda, valor)
    elif valor > no.valor:
        no.direita = inserir(no.direita, valor)
    return no


raiz = inserir(raiz, 60)
print(em_ordem(raiz))
```

Saída:

```text
[20, 30, 40, 50, 60, 70, 90]
```

O 60 virou filho esquerdo do 70. Valores repetidos são ignorados, porque nenhum dos dois `if` se aplica.

### Remoção

Há três situações:

1. **Folha:** basta retirá-la.
2. **Um filho:** o filho ocupa o lugar do removido.
3. **Dois filhos:** copie para o nó o menor valor da subárvore direita, chamado **sucessor**, e remova o sucessor de lá. Ele é maior que tudo à esquerda e menor que o resto da direita, então a propriedade se mantém.

```text
remover 50:       50                      60
                /    \                  /    \
              30      70      ->      30      70
             /  \    /  \            /  \       \
           20   40  60   90        20    40      90
```

```python
def remover(no, valor):
    if no is None:
        return None
    if valor < no.valor:
        no.esquerda = remover(no.esquerda, valor)
    elif valor > no.valor:
        no.direita = remover(no.direita, valor)
    elif no.esquerda is None:
        return no.direita
    elif no.direita is None:
        return no.esquerda
    else:
        sucessor = no.direita
        while sucessor.esquerda is not None:
            sucessor = sucessor.esquerda
        no.valor = sucessor.valor
        no.direita = remover(no.direita, sucessor.valor)
    return no


raiz = remover(raiz, 50)
print(raiz.valor, em_ordem(raiz))
```

Saída:

```text
60 [20, 30, 40, 60, 70, 90]
```

O sucessor nunca tem filho esquerdo, senão esse filho seria menor que ele. Por isso, removê-lo sempre cai em um dos casos simples.

### Quanto custa

Buscar, inserir e remover descem um caminho a partir da raiz. O custo é O(h), em que `h` é a altura. Tudo depende da forma da árvore:

```text
inserindo 40, 20, 60, 10, 30:      inserindo 10, 20, 30, 40:

          40                       10
        /    \                       \
      20      60                      20
     /  \                               \
   10    30                              30
                                           \
                                            40
```

- **Bem distribuída:** a altura é próxima de log₂ n, e as operações custam O(log n). Com um milhão de chaves, cerca de 20 níveis.
- **Degenerada:** se as chaves chegam em ordem, a árvore vira uma lista encadeada, e o custo é O(n).

Chaves em ordem são comuns na prática, como códigos sequenciais e datas. As árvores **balanceadas**, como a AVL, reorganizam os nós para impedir a degeneração.

## Erros comuns

### Verificar a propriedade só entre pai e filhos

```text
        50
       /  \
     30    70
       \
        60
```

Cada filho está do lado certo do pai: 30 < 50, 70 > 50, 60 > 30. Mesmo assim, ela não é de busca, porque o 60 está à esquerda do 50. Quem procurar 60 irá para a direita e não o achará. A regra vale para toda a subárvore, e não só para os filhos diretos.

### Ignorar o valor devolvido pela inserção

Escrever `inserir(raiz, 60)` sem `raiz = ...` funciona quase sempre, menos quando a árvore está vazia. Nesse caso, o nó novo é criado e perdido. Guarde sempre o retorno.

### Testar o caso base tarde demais

```python
def soma(no):
    total = no.valor
    if no is None:
        return 0
    return total + soma(no.esquerda) + soma(no.direita)
```

Ao chegar a um lado vazio, `no.valor` é lido antes do teste, e ocorre `AttributeError`. O teste de `None` deve ser a primeira linha.

### Testar só com chaves embaralhadas

A árvore parece rápida nos testes e se arrasta em produção, onde os códigos chegam em sequência. Inclua sempre um teste com entradas em ordem crescente e observe a altura.

## No dia a dia das empresas

**Menus, categorias e telas.** A estrutura de uma página web é uma árvore de elementos, embora cada um possa ter mais de dois filhos. Os percursos são os mesmos: visite o nó, depois visite cada filho.

**Índices de banco de dados.** Muitos bancos usam árvores B e variações, em que cada nó guarda várias chaves e tem muitos filhos. A ideia de comparar e descer por um só caminho é a mesma, com menos níveis e, portanto, menos leituras no disco. Ela também atende consultas por faixa, algo que uma tabela hash não faz.

**Regras em forma de árvore.** Um fluxo de aprovação de crédito pergunta sobre renda, depois sobre histórico, e cada resposta leva a outra pergunta. Representar isso como árvore permite alterar o fluxo sem reescrever dezenas de `if` aninhados.
