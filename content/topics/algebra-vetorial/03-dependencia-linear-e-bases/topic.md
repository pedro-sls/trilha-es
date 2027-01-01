---
title: "Dependência linear, bases e coordenadas"
summary: "Como saber se um vetor pode ser obtido a partir de outros e como trocar o sistema de coordenadas que descreve o mesmo ponto."
estimatedMinutes: 50
requires:
  - algebra-vetorial/vetores
references:
  - author: SANTOS, N. M.
    title: Vetores e matrizes
    publisher: LTC
  - author: STEINBRUCH, Alfredo; WINTERLE, Paulo
    title: Geometria analítica
    publisher: Pearson Makron Books
    year: 1987
---

## Explicação

Em um jogo com vista isométrica, o chão é feito de losangos. Andar uma casa em um dos eixos do tabuleiro move o personagem na diagonal da tela. O jogador clica em um ponto da tela, e o programa precisa descobrir a casa correspondente. É o mesmo ponto descrito em dois sistemas: pixels e casas. Para passar de um ao outro, precisamos escrever um vetor como combinação de outros.

### Combinação linear

Uma **combinação linear** de $$\vec{u}$$ e $$\vec{v}$$ é qualquer vetor da forma $$a\vec{u} + b\vec{v}$$, em que $$a$$ e $$b$$ são números reais. Com três ou mais vetores, a ideia é a mesma: multiplique cada um por um escalar e some.

Suponha que uma casa para a direita no tabuleiro corresponda a $$\vec{f_1} = (2, 1)$$ na tela, e uma casa no outro eixo, a $$\vec{f_2} = (-2, 1)$$. A casa $$(3, 2)$$ fica em

$$
3\vec{f_1} + 2\vec{f_2} = (6, 3) + (-4, 2) = (2, 5)
$$

### Dependência linear

Um conjunto de vetores é **linearmente dependente** (LD) quando pelo menos um deles é combinação linear dos demais. Caso contrário, é **linearmente independente** (LI). Em um conjunto LD, algum vetor é redundante: não acrescenta nenhum deslocamento novo.

A definição mais usada nas contas é equivalente e serve também para um vetor só. Os vetores $$\vec{u}, \vec{v}, \vec{w}$$ são LI quando a equação

$$
a\vec{u} + b\vec{v} + c\vec{w} = \vec{0}
$$

só tem a solução $$a = b = c = 0$$. Se existir outra solução, eles são LD. Todo conjunto que contém o vetor nulo é LD, porque o coeficiente do vetor nulo pode ser qualquer número.

O significado geométrico depende da quantidade de vetores:

| Vetores                  | São LD quando                                      |
| ------------------------ | -------------------------------------------------- |
| Um                       | ele é o vetor nulo                                 |
| Dois                     | são paralelos, isto é, um é múltiplo do outro      |
| Três no espaço           | cabem todos em um mesmo plano (são **coplanares**) |
| Três ou mais no plano    | sempre                                             |
| Quatro ou mais no espaço | sempre                                             |

### Testes com coordenadas

Para **dois vetores**, compare as coordenadas. Os vetores $$(2, -4)$$ e $$(-3, 6)$$ são LD, pois o segundo é o primeiro multiplicado por $$-\frac{3}{2}$$. No plano, $$(a, b)$$ e $$(c, d)$$ são LD exatamente quando $$ad - bc = 0$$.

Para **três vetores do espaço**, coloque as coordenadas nas linhas de um determinante. Eles são LD exatamente quando o determinante é zero.

**Exemplo resolvido.** Os vetores $$\vec{u} = (1, 2, 1)$$, $$\vec{v} = (0, 1, 3)$$ e $$\vec{w} = (2, 5, 5)$$ são LI?

$$
\begin{vmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 2 & 5 & 5 \end{vmatrix} = 1(1 \cdot 5 - 3 \cdot 5) - 2(0 \cdot 5 - 3 \cdot 2) + 1(0 \cdot 5 - 1 \cdot 2) = -10 + 12 - 2 = 0
$$

O determinante é zero, então são LD. De fato, $$\vec{w} = 2\vec{u} + \vec{v}$$. Nenhum par deles é paralelo, e mesmo assim os três estão em um mesmo plano.

### Base

Uma **base** do plano é um conjunto de dois vetores LI. Uma base do espaço é um conjunto de três vetores LI. Toda base tem uma qualidade decisiva: cada vetor pode ser escrito como combinação linear dela de **uma única** maneira. Os coeficientes dessa combinação são as **coordenadas** do vetor naquela base.

A **base canônica** do espaço é formada por $$\vec{i} = (1, 0, 0)$$, $$\vec{j} = (0, 1, 0)$$ e $$\vec{k} = (0, 0, 1)$$. Quando escrevemos $$(3, 4, 5)$$ sem dizer mais nada, estamos falando de $$3\vec{i} + 4\vec{j} + 5\vec{k}$$.

Por que as coordenadas são únicas? Suponha que $$a\vec{u} + b\vec{v} = a'\vec{u} + b'\vec{v}$$. Então $$(a - a')\vec{u} + (b - b')\vec{v} = \vec{0}$$. Como $$\vec{u}$$ e $$\vec{v}$$ são LI, os dois coeficientes são zero, e portanto $$a = a'$$ e $$b = b'$$.

### Encontrar coordenadas em outra base

O método é sempre igual: escreva a combinação com coeficientes desconhecidos, iguale cada coordenada e resolva o sistema.

**No plano.** Em qual casa está o ponto $$(2, 5)$$ da tela? Queremos $$a(2, 1) + b(-2, 1) = (2, 5)$$:

$$
\begin{cases} 2a - 2b = 2 \\ a + b = 5 \end{cases}
$$

A primeira equação dá $$a - b = 1$$. Somando com a segunda, $$2a = 6$$, então $$a = 3$$ e $$b = 2$$. É a casa $$(3, 2)$$, como esperado.

**No espaço.** Escreva $$\vec{x} = (3, 4, 5)$$ na base $$\vec{f_1} = (1, 1, 0)$$, $$\vec{f_2} = (0, 1, 1)$$, $$\vec{f_3} = (1, 0, 1)$$. O determinante desses vetores vale 2, diferente de zero, então eles formam mesmo uma base. Igualando as coordenadas:

$$
\begin{cases} a + c = 3 \\ a + b = 4 \\ b + c = 5 \end{cases}
$$

Somando as três, $$2(a + b + c) = 12$$, logo $$a + b + c = 6$$. Subtraindo cada equação dessa soma, obtemos $$b = 3$$, $$c = 2$$ e $$a = 1$$. As coordenadas na nova base são $$(1, 3, 2)$$. Conferindo: $$(1, 1, 0) + (0, 3, 3) + (2, 0, 2) = (3, 4, 5)$$.

O vetor é o mesmo nos dois casos. O que mudou foi a régua usada para descrevê-lo.

## Erros comuns

### Testar três vetores só aos pares

No exemplo resolvido, nenhum vetor é múltiplo de outro, e mesmo assim os três são LD. Verificar os pares só descarta vetores paralelos. Para três vetores do espaço, use o determinante ou resolva $$a\vec{u} + b\vec{v} + c\vec{w} = \vec{0}$$.

### Concluir que são LI porque zeros resolvem a equação

Trocar $$a$$, $$b$$ e $$c$$ por zero **sempre** satisfaz a equação, com quaisquer vetores. O que caracteriza a independência é essa ser a **única** solução. A pergunta certa é se existe outra.

### Achar que em um conjunto LD todo vetor é combinação dos outros

A definição exige que **pelo menos um** seja. Em $$\{(1, 0), (2, 0), (0, 1)\}$$, o conjunto é LD porque $$(2, 0) = 2(1, 0)$$, mas $$(0, 1)$$ não é combinação dos outros dois.

### Esquecer a ordem da base

As coordenadas dependem da ordem dos vetores da base. Se você trocar $$\vec{f_1}$$ com $$\vec{f_2}$$, a casa $$(3, 2)$$ passa a se chamar $$(2, 3)$$, embora o ponto seja o mesmo. Fixe uma ordem e a mantenha do começo ao fim.

## No dia a dia das empresas

**Clique em mapa isométrico.** O programa converte a posição do cursor em coordenadas do tabuleiro resolvendo o sistema mostrado aqui e arredondando para baixo. Um teste automatizado costuma fazer o caminho de ida e volta: converte uma casa em pixels, converte de volta e confere se chegou à mesma casa.

**Posição relativa em interfaces e cenas.** Um botão dentro de um painel tem coordenadas em relação ao painel e em relação à tela. Se o painel gira ou muda de escala, os eixos dele formam outra base. Bibliotecas gráficas fazem essas conversões o tempo todo, e erros de posicionamento muitas vezes vêm de misturar valores de dois sistemas.

**Colunas redundantes em dados.** Uma tabela traz o preço sem imposto, o imposto e o preço final. A terceira coluna é a soma das outras duas, portanto as três são linearmente dependentes. Alguns modelos estatísticos têm problemas com essa redundância, e quem prepara os dados remove a coluna excedente.
