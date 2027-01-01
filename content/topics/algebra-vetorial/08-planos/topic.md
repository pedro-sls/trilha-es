---
title: "Planos: formas de determinação"
summary: "Como escrever a equação de um plano a partir de um ponto e uma normal, de um ponto e dois vetores ou de três pontos."
estimatedMinutes: 45
requires:
  - algebra-vetorial/dependencia-linear-e-bases
  - algebra-vetorial/produto-escalar
  - algebra-vetorial/produto-vetorial
references:
  - author: SANTOS, N. M.
    title: Vetores e matrizes
    publisher: LTC
  - author: STEINBRUCH, Alfredo; WINTERLE, Paulo
    title: Geometria analítica
    publisher: Pearson Makron Books
    year: 1987
  - author: SIMMONS
    title: Cálculo com geometria analítica, v. 2
    publisher: Pearson Makron Books
    year: 2005
---

## Explicação

Em um jogo 3D, desenhar o que está fora da tela é desperdício. A região visível da câmera é limitada por seis planos, e o programa testa de que lado de cada um está o objeto. Para isso, cada plano precisa virar uma equação que o computador avalie depressa. Quantas informações bastam para determinar um plano? E como passar delas à equação?

### Um ponto e um vetor ortogonal

Um vetor $$\vec{n} \neq \vec{0}$$ ortogonal ao plano é chamado de **vetor normal**. Ele fixa a inclinação do plano. Infinitos planos paralelos têm a mesma normal, e um ponto $$A$$ escolhe um deles.

Um ponto $$P = (x, y, z)$$ está no plano exatamente quando o vetor $$\overrightarrow{AP}$$ é ortogonal a $$\vec{n}$$:

$$
\vec{n} \cdot \overrightarrow{AP} = 0
$$

Com $$\vec{n} = (a, b, c)$$ e $$A = (x_0, y_0, z_0)$$, isso vira $$a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$$. Desenvolvendo, chegamos à **equação geral** do plano:

$$
ax + by + cz + d = 0
$$

Os coeficientes de $$x$$, $$y$$ e $$z$$ são as coordenadas de um vetor normal. Você lê a normal direto na equação.

**Exemplo resolvido.** Plano por $$A = (1, -1, 2)$$ com normal $$\vec{n} = (2, 3, -1)$$.

1. A equação começa com $$2x + 3y - z + d = 0$$.
2. O ponto $$A$$ precisa satisfazê-la: $$2 \cdot 1 + 3 \cdot (-1) - 2 + d = 0$$, então $$d = 3$$.
3. O plano é $$2x + 3y - z + 3 = 0$$.

A equação não é única: multiplicar tudo por um número diferente de zero descreve o mesmo plano.

### Um ponto e dois vetores

Se $$\vec{u}$$ e $$\vec{v}$$ são LI e paralelos ao plano, todo ponto do plano é alcançado a partir de $$A$$ por uma combinação deles:

$$
P = A + s\vec{u} + t\vec{v}, \qquad s, t \in \mathbb{R}
$$

Essa é a **equação vetorial** do plano. Separando as coordenadas, obtemos as **equações paramétricas**. Os números $$s$$ e $$t$$ são os **parâmetros**, e cada par deles corresponde a um ponto.

Para passar à equação geral, encontre uma normal: $$\vec{n} = \vec{u} \times \vec{v}$$.

**Exemplo resolvido.** Plano por $$A = (1, 0, 2)$$, paralelo a $$\vec{u} = (1, 1, 0)$$ e $$\vec{v} = (0, 1, 1)$$.

As equações paramétricas são

$$
\begin{cases} x = 1 + s \\ y = s + t \\ z = 2 + t \end{cases}
$$

A normal é $$\vec{u} \times \vec{v} = (1, -1, 1)$$. A equação tem a forma $$x - y + z + d = 0$$, e o ponto $$A$$ dá $$1 - 0 + 2 + d = 0$$, então $$d = -3$$. O plano é $$x - y + z - 3 = 0$$.

Para conferir, substitua as paramétricas na geral: $$(1 + s) - (s + t) + (2 + t) - 3 = 0$$ para quaisquer $$s$$ e $$t$$.

### Três pontos

Três pontos **não alinhados** determinam um único plano. O problema se reduz ao anterior: use $$\vec{u} = \overrightarrow{AB}$$ e $$\vec{v} = \overrightarrow{AC}$$.

**Exemplo resolvido.** Plano por $$A = (1, 0, 0)$$, $$B = (0, 2, 0)$$ e $$C = (0, 0, 3)$$.

1. $$\overrightarrow{AB} = (-1, 2, 0)$$ e $$\overrightarrow{AC} = (-1, 0, 3)$$.
2. $$\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} = (6, 3, 2)$$.
3. $$6x + 3y + 2z + d = 0$$ com $$A$$ dá $$d = -6$$.

O plano é $$6x + 3y + 2z - 6 = 0$$. Conferindo com os outros dois pontos: $$3 \cdot 2 - 6 = 0$$ e $$2 \cdot 3 - 6 = 0$$. Dividindo por 6, a equação fica $$\frac{x}{1} + \frac{y}{2} + \frac{z}{3} = 1$$, que mostra nos denominadores onde o plano corta cada eixo.

### Casos particulares

Coeficientes nulos têm significado:

| Equação              | O que descreve                                     |
| -------------------- | -------------------------------------------------- |
| $$z = 0$$            | plano horizontal que contém os eixos $$x$$ e $$y$$ |
| $$z = 4$$            | plano paralelo ao anterior, 4 unidades acima       |
| $$2x + 3y = 6$$      | plano paralelo ao eixo $$z$$, pois $$z$$ é livre   |
| $$ax + by + cz = 0$$ | plano que passa pela origem                        |

### De que lado está um ponto?

Um plano divide o espaço em duas partes. Substitua as coordenadas do ponto em $$f(x, y, z) = ax + by + cz + d$$. Se o resultado for zero, o ponto está no plano. Se for positivo, ele está do lado para o qual a normal aponta. Se for negativo, está do outro lado.

Para o plano $$2x + 3y - z + 3 = 0$$, a origem dá $$f = 3 > 0$$, e o ponto $$(0, 0, 5)$$ dá $$f = -2 < 0$$. Eles estão em lados opostos. Esse é o teste usado para a câmera do começo do tópico.

## Erros comuns

### Confundir a normal com um vetor do plano

Os coeficientes $$(a, b, c)$$ são de um vetor **perpendicular** ao plano. Quem usa $$(2, 3, -1)$$ como direção dentro do plano $$2x + 3y - z + 3 = 0$$ sai dele. Os vetores do plano são os que têm produto escalar zero com a normal.

### Não verificar se os três pontos estão alinhados

Se $$\overrightarrow{AB}$$ e $$\overrightarrow{AC}$$ são paralelos, o produto vetorial é nulo, e a equação vira $$0 = 0$$. Não é um erro de conta: por três pontos alinhados passam infinitos planos, e falta informação.

### Ler 2x + 3y = 6 como uma reta

No plano, essa equação é uma reta. No espaço, é um plano, porque $$z$$ pode ter qualquer valor. O número de dimensões do problema precisa estar claro antes de interpretar a equação.

### Conferir com um só ponto

Verificar apenas o ponto usado para calcular $$d$$ não detecta erro na normal, porque ele sempre dará certo. No caso de três pontos, teste os **outros dois**.

## No dia a dia das empresas

**Descarte do que não aparece.** Motores gráficos guardam cada plano que limita a visão como quatro números, $$a$$, $$b$$, $$c$$ e $$d$$. Para uma esfera que envolve um objeto, algumas multiplicações dizem se ela está inteira do lado de fora. Se estiver, o objeto não é enviado para desenho.

**Pisos e paredes em realidade aumentada.** O aplicativo estima, a partir de pontos captados pela câmera, o plano da mesa ou do chão, e coloca o objeto virtual sobre ele. Três pontos bastariam, mas as medições têm erro. Por isso, os programas usam muitos pontos e procuram o plano que melhor se ajusta a eles.

**Separação de categorias.** Um classificador linear, em aprendizado de máquina, decide entre duas categorias pelo sinal de uma expressão como $$ax + by + cz + d$$. Com três características, a fronteira entre as categorias é um plano. Com mais características, a conta é a mesma, em mais dimensões.
