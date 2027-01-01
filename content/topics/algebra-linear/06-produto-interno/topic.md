---
title: "Produto interno"
summary: "Como medir comprimentos e ângulos em espaços vetoriais, ortogonalizar uma base e encontrar a melhor aproximação."
estimatedMinutes: 60
requires:
  - algebra-vetorial/produto-escalar
  - calculo-diferencial-e-integral-1/integral-e-teorema-fundamental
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

Você mediu o tempo de uma consulta para vários tamanhos de tabela. Os pontos quase formam uma reta, mas nenhuma reta passa por todos. Qual é a melhor? "Melhor" significa mais próxima, e proximidade exige uma noção de distância, agora em um espaço com tantas dimensões quantas forem as medições. O produto interno generaliza o produto escalar e leva distância, ângulo e projeção a qualquer espaço vetorial.

### Definição

Um **produto interno** em um espaço vetorial real $$V$$ associa a cada par de vetores um número $$\langle u, v \rangle$$, respeitando, para quaisquer vetores e qualquer real $$k$$:

1. **simetria**: $$\langle u, v \rangle = \langle v, u \rangle$$;
2. **linearidade**: $$\langle u + w, v \rangle = \langle u, v \rangle + \langle w, v \rangle$$ e $$\langle ku, v \rangle = k\langle u, v \rangle$$;
3. **positividade**: $$\langle v, v \rangle > 0$$ para todo $$v \neq 0$$.

Exemplos:

- o **produto usual** de $$\mathbb{R}^n$$: $$\langle u, v \rangle = u_1 v_1 + \dots + u_n v_n$$, o produto escalar;
- um **produto ponderado** em $$\mathbb{R}^2$$: $$\langle (x_1, y_1), (x_2, y_2) \rangle = 2x_1 x_2 + 3y_1 y_2$$, útil quando uma coordenada pesa mais que a outra;
- nas funções contínuas em $$[0, 1]$$: $$\langle f, g \rangle = \int_0^1 f(t)g(t)\,dt$$.

Já $$x_1 x_2 - y_1 y_2$$ não é produto interno: para $$v = (0, 1)$$, o resultado de $$\langle v, v \rangle$$ seria $$-1$$.

### Norma, distância e ângulo

A partir do produto interno, definimos

$$
\lVert v \rVert = \sqrt{\langle v, v \rangle}, \qquad d(u, v) = \lVert u - v \rVert, \qquad \cos\theta = \frac{\langle u, v \rangle}{\lVert u \rVert\,\lVert v \rVert}
$$

O ângulo, definido para vetores não nulos, só faz sentido porque a fração fica sempre entre $$-1$$ e 1. É o que garante a **desigualdade de Cauchy-Schwarz**:

$$
\lvert \langle u, v \rangle \rvert \leq \lVert u \rVert\,\lVert v \rVert
$$

Dois vetores são **ortogonais** quando $$\langle u, v \rangle = 0$$. Isso depende do produto interno escolhido. No produto ponderado acima, $$(1, 1)$$ e $$(3, -2)$$ são ortogonais, pois $$2 \cdot 3 + 3 \cdot (-2) = 0$$. No produto usual, não são: $$3 - 2 = 1$$.

### Bases ortogonais e projeções

Vetores não nulos e ortogonais dois a dois são sempre LI. Se $$\{w_1, \dots, w_k\}$$ é uma base ortogonal de um subespaço $$W$$, a **projeção ortogonal** de $$v$$ sobre $$W$$ é

$$
\operatorname{proj}_W v = \frac{\langle v, w_1 \rangle}{\langle w_1, w_1 \rangle}w_1 + \dots + \frac{\langle v, w_k \rangle}{\langle w_k, w_k \rangle}w_k
$$

A projeção é o vetor de $$W$$ **mais próximo** de $$v$$. O erro $$v - \operatorname{proj}_W v$$ é ortogonal a todos os vetores de $$W$$. A fórmula exige base ortogonal. E se a base que temos não for?

### Processo de Gram-Schmidt

O **processo de Gram-Schmidt** transforma uma base qualquer em uma base ortogonal do mesmo subespaço. A ideia: de cada vetor novo, retire as projeções sobre os que já estão prontos.

**Exemplo resolvido.** Ortogonalize $$v_1 = (1, 1, 0)$$, $$v_2 = (1, 0, 1)$$, $$v_3 = (0, 1, 1)$$ com o produto usual.

1. $$w_1 = v_1 = (1, 1, 0)$$.
2. $$\langle v_2, w_1 \rangle = 1$$ e $$\langle w_1, w_1 \rangle = 2$$. Então

$$
v_2 - \tfrac{1}{2}w_1 = \left(\tfrac{1}{2}, -\tfrac{1}{2}, 1\right)
$$

Para evitar frações, multiplique por 2: $$w_2 = (1, -1, 2)$$. Um múltiplo não nulo continua ortogonal a $$w_1$$.

3. $$\langle v_3, w_1 \rangle = 1$$, $$\langle v_3, w_2 \rangle = -1 + 2 = 1$$ e $$\langle w_2, w_2 \rangle = 6$$. Então

$$
v_3 - \tfrac{1}{2}w_1 - \tfrac{1}{6}w_2 = \left(-\tfrac{2}{3}, \tfrac{2}{3}, \tfrac{2}{3}\right)
$$

Multiplicando por $$\frac{3}{2}$$, $$w_3 = (-1, 1, 1)$$.

A base $$\{(1, 1, 0), (1, -1, 2), (-1, 1, 1)\}$$ é ortogonal. Para obter uma base **ortonormal**, divida cada vetor por sua norma: $$\sqrt{2}$$, $$\sqrt{6}$$ e $$\sqrt{3}$$.

### Mínimos quadrados

Voltemos ao ajuste da reta $$y = a + bx$$ aos pontos $$(0, 1)$$, $$(1, 1)$$ e $$(2, 4)$$. Passar por todos exigiria $$X\beta = Y$$, com

$$
X = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}, \qquad \beta = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad Y = \begin{pmatrix} 1 \\ 1 \\ 4 \end{pmatrix}
$$

O sistema é impossível: $$Y$$ não está no subespaço gerado pelas colunas de $$X$$. A melhor saída é trocar $$Y$$ pela sua projeção nesse subespaço. Como o erro $$Y - X\beta$$ deve ser ortogonal às colunas, $$X^T(Y - X\beta) = 0$$, o que leva às **equações normais**:

$$
X^T X \beta = X^T Y
$$

**Exemplo resolvido.**

1. $$X^T X = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}$$ e $$X^T Y = \begin{pmatrix} 6 \\ 9 \end{pmatrix}$$.
2. O sistema é $$3a + 3b = 6$$ e $$3a + 5b = 9$$. Subtraindo, $$2b = 3$$, então $$b = \frac{3}{2}$$ e $$a = \frac{1}{2}$$.
3. A reta é $$y = \frac{1}{2} + \frac{3}{2}x$$.

Os valores previstos são $$\frac{1}{2}$$, 2 e $$\frac{7}{2}$$, e os erros são $$\left(\frac{1}{2}, -1, \frac{1}{2}\right)$$. O vetor de erros é ortogonal às duas colunas: $$\frac{1}{2} - 1 + \frac{1}{2} = 0$$ e $$0 - 1 + 1 = 0$$. Nenhuma outra reta tem soma dos quadrados dos erros menor que a dela, $$\frac{3}{2}$$. Daí o nome **mínimos quadrados**.

## Erros comuns

### Usar a fórmula da projeção com base não ortogonal

Somar as projeções sobre $$(1, 1, 0)$$ e $$(1, 0, 1)$$, em geral, não dá a projeção no plano gerado por eles, porque a parte comum às duas direções é contada duas vezes. Ortogonalize antes ou use as equações normais.

### Projetar sobre os vetores originais no Gram-Schmidt

No terceiro passo, as projeções são sobre $$w_1$$ e $$w_2$$, já ortogonalizados, e não sobre $$v_1$$ e $$v_2$$. Confira cada vetor novo com **todos** os anteriores antes de seguir.

### Supor que ortogonal é sempre ângulo reto no desenho

Com um produto interno diferente do usual, vetores ortogonais podem não parecer perpendiculares no papel. A palavra só tem significado depois que o produto interno foi fixado.

### Esquecer de verificar a positividade

Simetria e linearidade costumam ser fáceis de conferir, e muita gente para aí. Verifique também se $$\langle v, v \rangle$$ é positivo para **todo** vetor não nulo. O produto $$x_1 x_2$$ em $$\mathbb{R}^2$$ falha, porque $$(0, 1)$$ teria norma zero.

## No dia a dia das empresas

**Regressão linear.** Estimar tempo de resposta pelo tamanho dos dados ou custo pelo número de usuários é um ajuste de mínimos quadrados. As bibliotecas costumam resolvê-lo com uma base ortonormal das colunas, próxima da ideia de Gram-Schmidt, porque isso reduz erros de arredondamento.

**Similaridade entre documentos.** Dois textos representados por vetores são comparados pelo cosseno do ângulo entre eles. A desigualdade de Cauchy-Schwarz garante que o resultado fique entre $$-1$$ e 1. Se um teste encontrar 1,3, há erro na conta.

**Compressão de áudio e imagem.** Formatos como o JPEG escrevem blocos de pixels em uma base ortogonal de padrões simples. Cada coeficiente é calculado por um produto interno, e os menos importantes são arredondados ou descartados para economizar espaço.
