---
title: "Tipos de estruturas de dados: lineares e não lineares"
summary: Como a organização dos dados muda o custo das operações, e o que separa estruturas lineares de não lineares.
estimatedMinutes: 45
requires:
  - introducao-a-programacao/vetores
  - introducao-a-programacao/funcoes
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

Uma loja guarda os códigos dos produtos em uma lista, na ordem em que foram cadastrados. Para saber se um código existe, o programa olha um por um. Com 50 produtos, a resposta é imediata. Com 500 mil produtos e centenas de consultas por segundo, o sistema trava. Os dados são os mesmos e o computador é o mesmo. O que precisa mudar é a **organização** dos dados.

Uma **estrutura de dados** é uma forma de organizar dados na memória junto com as operações que essa organização permite, como inserir, buscar e remover. Toda estrutura facilita algumas operações e encarece outras. Escolher bem significa saber quais operações o seu programa mais faz.

### O que se faz e como se faz

Convém separar duas perguntas:

- **O que a estrutura oferece?** Uma fila, por exemplo, permite entrar no fim e sair pelo começo. Essa descrição, que só fala das operações e do comportamento delas, é um **tipo abstrato de dados**.
- **Como ela é construída?** A mesma fila pode ser feita com um vetor ou com elementos ligados um ao outro. Essa é a **implementação**.

Quem usa a fila depende só da primeira resposta. Assim, você pode trocar a implementação por uma mais rápida sem reescrever o resto do programa.

### Estruturas lineares

Em uma estrutura **linear**, os elementos formam uma sequência: existe um primeiro, existe um último, e cada um dos outros tem um só anterior e um só próximo.

```text
[ana] -> [bia] -> [caio] -> [davi]
primeiro                    último
```

As três estruturas lineares clássicas diferem pelo lugar em que se pode mexer:

| Estrutura | Onde entra          | De onde sai         | Exemplo                   |
| --------- | ------------------- | ------------------- | ------------------------- |
| Lista     | em qualquer posição | de qualquer posição | itens de um carrinho      |
| Pilha     | no topo             | do topo             | ações do comando desfazer |
| Fila      | no fim              | do começo           | documentos para imprimir  |

### Estruturas não lineares

Em uma estrutura **não linear**, um elemento pode se ligar a vários outros, e não há uma sequência única que descreva essas ligações.

Uma **árvore** representa hierarquias. Cada elemento tem um só pai, menos a **raiz**, que não tem nenhum, e pode ter vários filhos:

```text
            documentos
           /          \
       fotos         faculdade
                     /       \
                  prova     trabalho
```

Um **grafo** representa ligações quaisquer. Não há raiz, e pode haver mais de um caminho entre dois elementos:

```text
João Pessoa ---- Campina Grande
     |          /
     |         /
   Recife ----
```

Para decidir se uma situação é linear, pergunte: "depois deste elemento, existe um só próximo?". Nas músicas de uma lista de reprodução, sim. Nas pastas de um computador e nas estradas entre cidades, não.

Linear e não linear dizem respeito à relação entre os dados, e não à forma de guardá-los. Dá para representar a árvore acima com duas listas comuns, em que `pai[i]` guarda a posição do pai do elemento `i`, e -1 marca a raiz:

```python
nomes = ["documentos", "fotos", "faculdade", "prova", "trabalho"]
pai = [-1, 0, 0, 2, 2]

posicao = 3
print(nomes[posicao], "está em", nomes[pai[posicao]])
```

Saída:

```text
prova está em faculdade
```

### Medindo o custo com a notação O

Cronometrar um programa ajuda, mas o resultado muda com a máquina e com os dados. Para comparar estruturas, contamos quantos passos uma operação executa em função do número de elementos, que chamamos de `n`.

```python
def buscar(valores, alvo):
    for posicao in range(len(valores)):
        if valores[posicao] == alvo:
            return posicao
    return -1


print(buscar([40, 10, 30], 30))
print(buscar([40, 10, 30], 99))
```

Saída:

```text
2
-1
```

No **melhor caso**, o alvo é o primeiro, e há uma comparação. No **pior caso**, ele não existe, e há `n` comparações. Costumamos analisar o pior caso porque ele dá uma garantia: nunca será pior do que isso.

A **notação O** descreve como o custo cresce quando `n` cresce. Ela ignora constantes e termos menores. Se uma função executa `3n + 5` passos, dizemos que ela é O(n), porque, para `n` grande, dobrar `n` praticamente dobra o trabalho.

| Notação    | Nome         | Passos para n = 1.000 | Exemplo                              |
| ---------- | ------------ | --------------------- | ------------------------------------ |
| O(1)       | constante    | 1                     | acessar `valores[i]`                 |
| O(log n)   | logarítmica  | cerca de 10           | busca binária em dados ordenados     |
| O(n)       | linear       | 1.000                 | percorrer a lista                    |
| O(n log n) | quase linear | cerca de 10.000       | bons métodos de ordenação            |
| O(n²)      | quadrática   | 1.000.000             | comparar todos os pares de elementos |

A tabela mostra a ordem de grandeza, sem as constantes. Repare no salto da última linha: com o dobro de elementos, um algoritmo O(n²) faz quatro vezes mais trabalho.

### Como descobrir o custo de um trecho

1. Instruções simples, como uma conta ou uma atribuição, custam O(1).
2. Um laço multiplica o custo do bloco pelo número de repetições.
3. Trechos em sequência são somados, e o maior termo domina.

```python
def tem_repetido(valores):
    n = len(valores)
    for i in range(n):
        for j in range(i + 1, n):
            if valores[i] == valores[j]:
                return True
    return False


print(tem_repetido([5, 8, 2, 8]))
```

Saída:

```text
True
```

Com 4 elementos, o pior caso faz 3 + 2 + 1 = 6 comparações. Com `n`, são n(n - 1)/2. O termo que domina é n², então a função é O(n²).

Além do tempo, existe o custo de **memória**. Muitas estruturas ficam mais rápidas porque guardam informação extra. Ao comparar duas opções, olhe os dois lados.

### Escolhendo pela operação mais frequente

Volte à loja do início. Se o programa consulta muito e cadastra pouco, vale gastar mais no cadastro para manter os códigos organizados e acelerar a busca. Se ele só registra eventos no fim de um arquivo e quase nunca os consulta, uma lista simples basta. Não existe estrutura melhor em tudo.

## Erros comuns

### Achar que O(n) é sempre mais lento que O(1)

A notação O fala do crescimento, não do tempo exato. Uma operação O(1) que leva mil passos perde para uma O(n) quando `n` é 20. Para poucos dados, prefira o código mais simples. A diferença aparece quando `n` cresce.

### Contar só os laços visíveis

```python
def comuns(a, b):
    resultado = []
    for valor in a:
        if valor in b:
            resultado.append(valor)
    return resultado
```

Há um só `for`, mas a função não é O(n). Quando `b` é uma lista, `valor in b` percorre os elementos dela por dentro. Se as duas listas têm `n` elementos, o custo é O(n²). Pergunte sempre quanto custa cada operação pronta que você usa.

### Somar quando é para multiplicar

Dois laços **em sequência**, cada um com `n` repetições, custam n + n, que é O(n). Dois laços **aninhados** custam n × n, que é O(n²). O que decide é se um laço está dentro do outro, e não a quantidade de laços no código.

### Confundir a estrutura com a implementação

Dizer que "fila é uma lista do Python" mistura dois níveis. A lista é um dos modos de implementar a fila, e nem é um bom modo. Descreva primeiro as operações de que você precisa e só depois escolha como construí-las.

## No dia a dia das empresas

**Tela que piora com o tempo.** Um cadastro funciona bem no lançamento e fica lento um ano depois, sem que ninguém tenha alterado o código. O motivo costuma ser uma operação O(n) ou O(n²) que só incomoda quando os dados crescem. Por isso, equipes testam com volumes parecidos com os reais.

**Conversa de revisão de código.** Um colega comenta: "isto é quadrático no número de pedidos". A notação O permite apontar o problema em uma frase, sem discutir qual computador é mais rápido.

**Modelagem de menus e permissões.** Categorias com subcategorias, cargos com subordinados e comentários com respostas são árvores. Reconhecer isso cedo ajuda a escolher como guardar os dados e como percorrê-los.
