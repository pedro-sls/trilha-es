---
title: "Sistemas de equações lineares"
summary: "Como resolver sistemas por escalonamento e decidir se há uma solução, infinitas ou nenhuma."
estimatedMinutes: 55
requires:
  - algebra-linear/matrizes
references:
  - author: LIPSCHUTZ, S.; LIPSON, M.
    title: Álgebra linear (Coleção Schaum)
    publisher: Bookman
    year: 2011
  - author: POOLE, D.
    title: Álgebra linear
    publisher: Cengage Learning
    year: 2014
  - author: STEINBRUCH, A.; WINTERLE, P.
    title: Álgebra linear
    publisher: Pearson
    year: 1987
---

## Explicação

Uma equipe precisa contratar servidores pequenos, médios e grandes. O número de máquinas, o total de processadores e o custo estão definidos. Quantas de cada tipo? Cada exigência é uma equação do primeiro grau, e todas precisam valer ao mesmo tempo. Com três incógnitas, dá para resolver no papel. Com milhares, é preciso um método que não dependa de sorte nem de criatividade: o escalonamento.

### O que é um sistema linear

Uma **equação linear** soma incógnitas multiplicadas por números, sem potências nem produtos entre elas. Um **sistema linear** reúne várias. Este é o exemplo que vamos resolver:

$$
\begin{cases} x + y + z = 6 \\ 2x + 3y + z = 11 \\ x - y + 2z = 5 \end{cases}
$$

Uma **solução** é um conjunto de valores que satisfaz todas as equações. Todo sistema pode ser escrito como um produto de matrizes, $$AX = B$$, em que $$A$$ é a **matriz dos coeficientes**. Colocando $$B$$ como última coluna, temos a **matriz ampliada**, que guarda tudo o que importa.

Há só três possibilidades:

- **possível e determinado**: uma única solução;
- **possível e indeterminado**: infinitas soluções;
- **impossível**: nenhuma solução.

Não existe sistema linear com exatamente duas soluções. Se houvesse duas, todos os pontos da reta que passa por elas também seriam soluções.

### Operações elementares

Três operações nas linhas da matriz ampliada mudam a aparência do sistema sem alterar as soluções:

1. trocar duas linhas de lugar;
2. multiplicar uma linha por um número **diferente de zero**;
3. somar a uma linha um múltiplo de outra.

### Escalonamento

A matriz está **escalonada** quando o primeiro elemento não nulo de cada linha, o **pivô**, está mais à direita que o da linha de cima, e as linhas nulas estão embaixo. Um sistema nessa forma é resolvido de baixo para cima. Esse procedimento é a **eliminação de Gauss**.

**Exemplo resolvido.** Matriz ampliada do sistema acima:

$$
\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & 3 & 1 & 11 \\ 1 & -1 & 2 & 5 \end{array}\right)
$$

1. Use o 1 do canto para zerar o resto da primeira coluna. Faça $$L_2 \leftarrow L_2 - 2L_1$$ e $$L_3 \leftarrow L_3 - L_1$$:

$$
\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & -1 \\ 0 & -2 & 1 & -1 \end{array}\right)
$$

2. Use o pivô da segunda linha. Faça $$L_3 \leftarrow L_3 + 2L_2$$:

$$
\left(\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & -1 \\ 0 & 0 & -1 & -3 \end{array}\right)
$$

3. Resolva de baixo para cima: $$-z = -3$$ dá $$z = 3$$. Depois, $$y - 3 = -1$$ dá $$y = 2$$. Por fim, $$x + 2 + 3 = 6$$ dá $$x = 1$$.

A solução é $$(1, 2, 3)$$. Confira sempre no sistema **original**: $$1 + 2 + 3 = 6$$, $$2 + 6 + 3 = 11$$ e $$1 - 2 + 6 = 5$$.

### Infinitas soluções e nenhuma

Considere agora

$$
\begin{cases} x + 2y - z = 3 \\ 2x + 5y + z = 8 \\ 3x + 7y = c \end{cases}
$$

Escalonando com $$L_2 - 2L_1$$, $$L_3 - 3L_1$$ e depois $$L_3 - L_2$$:

$$
\left(\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & 2 \\ 0 & 0 & 0 & c - 11 \end{array}\right)
$$

A última linha diz $$0 = c - 11$$.

- Se $$c \neq 11$$, essa igualdade é falsa, e o sistema é **impossível**.
- Se $$c = 11$$, ela não informa nada. Sobram duas equações para três incógnitas. A variável $$z$$, cuja coluna não tem pivô, é **livre**: pode assumir qualquer valor $$t$$.

No segundo caso, $$y = 2 - 3t$$. A primeira equação dá $$x = 3 - 2y + z$$, então $$x = 3 - 2(2 - 3t) + t = -1 + 7t$$. As soluções são $$(-1 + 7t,\ 2 - 3t,\ t)$$, uma para cada $$t$$ real. Geometricamente, é uma reta: a interseção de três planos.

### Classificação pelo posto

O **posto** de uma matriz é o número de linhas não nulas depois do escalonamento, que é igual ao número de pivôs. Sejam $$p$$ o posto de $$A$$, $$q$$ o da matriz ampliada e $$n$$ o número de incógnitas:

| Situação      | Classificação                                      |
| ------------- | -------------------------------------------------- |
| $$p < q$$     | impossível                                         |
| $$p = q = n$$ | uma única solução                                  |
| $$p = q < n$$ | infinitas soluções, com $$n - p$$ variáveis livres |

### Sistemas homogêneos

Um sistema é **homogêneo** quando todos os termos independentes são zero. Ele nunca é impossível, porque a **solução trivial**, com todas as incógnitas iguais a zero, sempre funciona. A pergunta interessante é se existem outras. Se há mais incógnitas do que equações, a resposta é sim. Se $$A$$ é quadrada, existem outras soluções exatamente quando $$\det A = 0$$.

### Inversa por escalonamento

Para inverter $$A$$, escreva a identidade ao lado e aplique operações nas linhas até que a identidade apareça à esquerda. O que estiver à direita é a inversa:

$$
\left(\begin{array}{cc|cc} 2 & 1 & 1 & 0 \\ 5 & 3 & 0 & 1 \end{array}\right) \longrightarrow \left(\begin{array}{cc|cc} 1 & 0 & 3 & -1 \\ 0 & 1 & -5 & 2 \end{array}\right)
$$

Se surgir uma linha de zeros à esquerda, $$A$$ não tem inversa. Quando o objetivo é só resolver $$AX = B$$, escalonar direto dá menos trabalho do que calcular a inversa.

## Erros comuns

### Esquecer o termo independente

Ao fazer $$L_2 - 2L_1$$, a última coluna também muda: $$11 - 2 \cdot 6 = -1$$. Quem opera só nos coeficientes resolve outro sistema. Cada linha da matriz ampliada é uma equação inteira, com os dois lados.

### Fazer várias operações com linhas já alteradas

Se você faz $$L_1 \leftarrow L_1 - L_2$$ e, no mesmo passo, $$L_2 \leftarrow L_2 - L_1$$, a segunda conta precisa usar a **nova** $$L_1$$. Usar a antiga pode transformar duas linhas em múltiplas uma da outra e criar soluções que não existem. Escolha uma linha de pivô e não a modifique naquele passo.

### Confundir 0 = 0 com sistema impossível

A linha $$(0\ 0\ 0 \mid 0)$$ indica uma equação redundante. A linha $$(0\ 0\ 0 \mid 5)$$ indica contradição. A primeira não elimina soluções, e a segunda elimina todas.

### Concluir que uma linha nula significa infinitas soluções

Um sistema com quatro equações e três incógnitas pode terminar com uma linha nula e três pivôs. A solução é única. Compare o número de pivôs com o de **incógnitas**, e não com o de equações.

## No dia a dia das empresas

**Dimensionamento e mistura de recursos.** Totais de máquinas, processadores e custo geram sistemas como o do início. A solução matemática pode dar números negativos ou fracionários, e o programa precisa verificar se ela faz sentido antes de apresentá-la.

**Bibliotecas numéricas.** Em produção, ninguém escreve o próprio escalonamento sem um bom motivo. Bibliotecas testadas oferecem funções como `numpy.linalg.solve`, que escolhem os pivôs de modo a reduzir erros de arredondamento. Entender o método ajuda a interpretar a mensagem de "matriz singular", que indica determinante zero.

**Ajuste de modelos.** Encontrar a reta que melhor se ajusta a um conjunto de pontos leva a um pequeno sistema linear. Se duas colunas de dados forem múltiplas uma da outra, o sistema passa a ter infinitas soluções, e os coeficientes deixam de ter significado.
