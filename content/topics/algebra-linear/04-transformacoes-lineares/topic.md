---
title: "Transformações lineares"
summary: "Como reconhecer uma transformação linear, montar sua matriz e encontrar seu núcleo e sua imagem."
estimatedMinutes: 60
requires:
  - algebra-vetorial/vetores
  - algebra-linear/matrizes
  - algebra-linear/espacos-vetoriais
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

Um editor de imagens oferece girar, ampliar e inclinar. A foto pode ter milhões de pontos, mas o programa não precisa de uma regra para cada um. Basta saber para onde vão dois vetores: o que aponta para a direita e o que aponta para cima. O destino de todos os outros fica determinado. As funções com essa propriedade são as transformações lineares.

### Definição

Uma função $$T: V \to W$$ entre espaços vetoriais é uma **transformação linear** quando, para quaisquer vetores $$u, v$$ e qualquer número $$k$$:

1. $$T(u + v) = T(u) + T(v)$$;
2. $$T(ku) = kT(u)$$.

Em palavras: tanto faz combinar os vetores antes ou depois de aplicar $$T$$. Se $$V = W$$, a transformação também é chamada de **operador linear**.

Uma consequência imediata é $$T(0) = 0$$. Se o vetor nulo não vai para o vetor nulo, a função não é linear.

- $$T(x, y) = (x + 2y,\ 3x - y)$$ é linear.
- $$T(x, y) = (x + 1,\ y)$$ não é, pois $$T(0, 0) = (1, 0)$$.
- $$T(x, y) = (xy,\ x)$$ não é: $$T(1, 1) = (1, 1)$$, mas $$T(2, 2) = (4, 2) \neq 2T(1, 1)$$.

Entre $$\mathbb{R}^n$$ e $$\mathbb{R}^m$$, são lineares exatamente as funções em que cada coordenada do resultado é uma soma de variáveis multiplicadas por números, sem termo constante.

### A matriz de uma transformação

Toda transformação linear de $$\mathbb{R}^n$$ em $$\mathbb{R}^m$$ é a multiplicação por uma matriz $$m \times n$$. **As colunas da matriz são as imagens dos vetores da base canônica.**

O motivo está na definição. Como $$(x, y) = x e_1 + y e_2$$, temos $$T(x, y) = xT(e_1) + yT(e_2)$$, que é o produto da matriz de colunas $$T(e_1)$$ e $$T(e_2)$$ por $$(x, y)$$.

Para $$T(x, y) = (x + 2y,\ 3x - y)$$, $$T(1, 0) = (1, 3)$$ e $$T(0, 1) = (2, -1)$$:

$$
[T] = \begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}
$$

Algumas transformações do plano:

| Transformação                                     | Matriz                                                                                                            |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Escala de $$a$$ na horizontal e $$b$$ na vertical | $$\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$$                                                                  |
| Rotação de $$\theta$$ no sentido anti-horário     | $$\begin{pmatrix} \cos\theta & -\operatorname{sen}\theta \\ \operatorname{sen}\theta & \cos\theta \end{pmatrix}$$ |
| Reflexão no eixo $$x$$                            | $$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$$                                                                 |
| Cisalhamento horizontal (inclinar)                | $$\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$$                                                                  |
| Projeção no eixo $$x$$                            | $$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$$                                                                  |

### Valores em uma base determinam tudo

**Exemplo resolvido.** $$T: \mathbb{R}^2 \to \mathbb{R}^2$$ é linear, com $$T(1, 1) = (3, 1)$$ e $$T(1, -1) = (1, 5)$$. Encontre $$T(x, y)$$.

1. Escreva os vetores canônicos com os vetores conhecidos: $$e_1 = \frac{1}{2}\big[(1, 1) + (1, -1)\big]$$ e $$e_2 = \frac{1}{2}\big[(1, 1) - (1, -1)\big]$$.
2. Aplique $$T$$: $$T(e_1) = \frac{1}{2}\big[(3, 1) + (1, 5)\big] = (2, 3)$$ e $$T(e_2) = \frac{1}{2}\big[(3, 1) - (1, 5)\big] = (1, -2)$$.
3. Portanto, $$T(x, y) = x(2, 3) + y(1, -2)$$, isto é, $$T(x, y) = (2x + y,\ 3x - 2y)$$.

### Núcleo e imagem

O **núcleo** de $$T$$, $$N(T)$$, é o conjunto dos vetores que vão para zero. Ele é um subespaço do domínio. A **imagem**, $$\operatorname{Im}(T)$$, é o conjunto dos resultados possíveis, um subespaço do contradomínio gerado pelas colunas da matriz.

- $$T$$ é **injetora** (vetores diferentes têm imagens diferentes) se, e somente se, $$N(T) = \{0\}$$.
- $$T$$ é **sobrejetora** quando a imagem é todo o contradomínio.

As dimensões se relacionam pelo **teorema do núcleo e da imagem**:

$$
\dim N(T) + \dim \operatorname{Im}(T) = \dim V
$$

A soma é a dimensão do **domínio**. O que se perde no núcleo não aparece na imagem.

**Exemplo resolvido.** $$T: \mathbb{R}^3 \to \mathbb{R}^2$$, $$T(x, y, z) = (x + y - z,\ x + 2y + z)$$.

1. O núcleo é a solução de $$x + y - z = 0$$ e $$x + 2y + z = 0$$. Subtraindo, $$y + 2z = 0$$, então $$y = -2z$$ e $$x = 3z$$.
2. $$N(T)$$ é gerado por $$(3, -2, 1)$$ e tem dimensão 1.
3. Pelo teorema, $$\dim \operatorname{Im}(T) = 3 - 1 = 2$$. A imagem é todo o $$\mathbb{R}^2$$, e $$T$$ é sobrejetora, mas não injetora.

### Composição e inversa

Aplicar $$T$$ e depois $$S$$ corresponde ao produto $$[S][T]$$. A transformação aplicada **primeiro** fica à **direita**, junto do vetor: $$S(T(v)) = [S]\,[T]\,v$$.

**Exemplo resolvido.** Seja $$R$$ a rotação de $$90°$$ e $$S$$ a escala que dobra a horizontal:

$$
\underbrace{SR = \begin{pmatrix} 0 & -2 \\ 1 & 0 \end{pmatrix}}_{\text{gira e depois amplia}} \qquad \underbrace{RS = \begin{pmatrix} 0 & -1 \\ 2 & 0 \end{pmatrix}}_{\text{amplia e depois gira}}
$$

São transformações diferentes, porque o produto de matrizes não é comutativo.

Um operador é **invertível** quando sua matriz é, e a matriz da transformação inversa é a matriz inversa. A projeção no eixo $$x$$ tem determinante zero e não pode ser desfeita: a altura do ponto se perdeu. No plano, $$\lvert \det [T] \rvert$$ é o fator pelo qual $$T$$ multiplica as áreas.

### E a translação?

Deslocar todos os pontos, $$T(x, y) = (x + a, y + b)$$, não é linear, porque move a origem. Em computação gráfica, contorna-se isso com **coordenadas homogêneas**: acrescenta-se um 1 ao ponto e usa-se uma matriz 3 por 3.

$$
\begin{pmatrix} 1 & 0 & a \\ 0 & 1 & b \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = \begin{pmatrix} x + a \\ y + b \\ 1 \end{pmatrix}
$$

Assim, rotações, escalas e translações podem ser combinadas em um único produto.

## Erros comuns

### Achar que função do primeiro grau é linear

$$f(x) = 2x + 1$$ tem gráfico em linha reta, mas não é uma transformação linear: $$f(0) = 1$$. O termo constante quebra a definição. Funções desse tipo são chamadas de **afins**.

### Testar só com o vetor nulo

$$T(x, y) = (x^2, y)$$ leva $$(0, 0)$$ em $$(0, 0)$$ e não é linear, porque $$T(2, 0) = (4, 0)$$, e $$2T(1, 0) = (2, 0)$$. O teste do vetor nulo só serve para descartar.

### Colocar as imagens nas linhas

As imagens de $$e_1$$ e $$e_2$$ são as **colunas**. Quem as escreve nas linhas obtém a matriz transposta. Confira multiplicando a matriz por $$(1, 0)$$: deve sair $$T(1, 0)$$.

### Ler a composição da esquerda para a direita

Em $$[S][T]v$$, quem age primeiro é $$T$$. É como na chamada `s(t(v))`: a função de dentro executa antes.

## No dia a dia das empresas

**CSS e Canvas.** A função `matrix(a, b, c, d, e, f)` do CSS recebe as duas colunas da parte linear e o deslocamento. Em `transform: translate(...) rotate(...)`, a ordem escrita muda o resultado, pelo mesmo motivo que muda no produto de matrizes.

**Posição de objetos em cenas.** Cada objeto de um jogo guarda uma matriz em relação ao seu pai. A mão de um personagem é desenhada com o produto das matrizes do corpo, do braço e da mão. Para saber onde está um clique em relação ao objeto, usa-se a inversa.

**Redução de dimensão.** Uma transformação de $$\mathbb{R}^{300}$$ em $$\mathbb{R}^{50}$$ compacta vetores para economizar memória. Pelo teorema do núcleo e da imagem, o núcleo tem dimensão de pelo menos 250. Em geral, alguma informação é perdida, e a escolha da transformação busca perder a menos importante.
