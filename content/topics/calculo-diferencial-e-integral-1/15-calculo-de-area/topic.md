---
title: Cálculo de área
summary: Como usar integrais para medir regiões entre curvas, inclusive quando elas se cruzam ou são descritas em função de y.
estimatedMinutes: 55
requires:
  - calculo-diferencial-e-integral-1/tecnicas-de-integracao
references:
  - author: FLEMMING, Diva Marília; GONÇALVES, Mirian Buss
    title: "Cálculo A: funções, limite, derivação e integração"
    publisher: Pearson Prentice Hall
    year: 2006
  - author: ANTON, Howard; BIVENS, Irl; DAVIS, Stephen
    title: Cálculo, v. 1
    publisher: Bookman
    year: 2014
  - author: STEWART, James
    title: Cálculo, v. 1
    publisher: Cengage Learning
    year: 2015
---

## Explicação

As fórmulas da escola medem retângulos, triângulos e círculos. Como medir a região entre a reta $$y = x$$ e a parábola $$y = x^2$$? Ela tem um lado curvo, e nenhuma dessas fórmulas serve. A saída é fatiar a região em retângulos muito finos e somar, ou seja, integrar.

### Área entre duas curvas

Suponha $$f(x) \ge g(x)$$ em $$[a, b]$$, ambas contínuas. Uma fatia vertical na posição $$x$$ tem altura $$f(x) - g(x)$$ e largura $$dx$$. Somando todas:

$$
A = \int_a^b \big(f(x) - g(x)\big)\,dx
$$

Em palavras: **a de cima menos a de baixo**. A fórmula vale mesmo se as curvas estiverem abaixo do eixo $$x$$, porque só a diferença entre elas importa. A área entre um gráfico positivo e o eixo é o caso em que $$g(x) = 0$$.

Roteiro:

1. Esboce as curvas.
2. Ache as interseções, resolvendo $$f(x) = g(x)$$.
3. Em cada trecho, descubra qual está em cima. Testar um ponto basta.
4. Monte e calcule a integral.
5. Verifique se o resultado é positivo e razoável.

**Exemplo 1.** Região entre $$y = x$$ e $$y = x^2$$.

- Interseções: $$x^2 = x$$, ou $$x(x - 1) = 0$$, com $$x = 0$$ e $$x = 1$$.
- Teste em $$x = \frac{1}{2}$$: a reta vale $$\frac{1}{2}$$ e a parábola, $$\frac{1}{4}$$. A reta está em cima.

$$
A = \int_0^1 (x - x^2)\,dx = \Big[\frac{x^2}{2} - \frac{x^3}{3}\Big]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}
$$

É razoável: a região cabe no triângulo de vértices $$(0, 0)$$, $$(1, 0)$$ e $$(1, 1)$$, que tem área $$\frac{1}{2}$$.

**Exemplo 2.** Região entre $$y = x + 2$$ e $$y = x^2$$.

As interseções vêm de $$x^2 - x - 2 = 0$$, ou $$(x - 2)(x + 1) = 0$$: $$-1$$ e 2. Em $$x = 0$$, a reta vale 2 e a parábola, 0.

$$
A = \int_{-1}^{2} (x + 2 - x^2)\,dx = \Big[\frac{x^2}{2} + 2x - \frac{x^3}{3}\Big]_{-1}^{2}
$$

No limite superior, $$2 + 4 - \frac{8}{3} = \frac{10}{3}$$. No inferior, $$\frac{1}{2} - 2 + \frac{1}{3} = -\frac{7}{6}$$. A área é

$$
\frac{10}{3} + \frac{7}{6} = \frac{27}{6} = \frac{9}{2}
$$

### Quando a posição se inverte

Se as curvas se cruzam no meio do intervalo, a de cima muda. É preciso dividir a integral:

$$
A = \int_a^b \lvert f(x) - g(x) \rvert\,dx
$$

O módulo não é integrado diretamente. Ele indica que cada trecho deve ser calculado com o sinal correto.

**Exemplo 3.** Região entre $$y = x^3$$ e $$y = x$$.

As interseções são as soluções de $$x^3 - x = x(x - 1)(x + 1) = 0$$: $$-1$$, 0 e 1. Entre $$-1$$ e 0, testando $$-\frac{1}{2}$$, temos $$x^3 = -\frac{1}{8}$$, que é maior que $$-\frac{1}{2}$$: a cúbica está em cima. Entre 0 e 1, a reta está em cima.

$$
A = \int_{-1}^{0} (x^3 - x)\,dx + \int_0^1 (x - x^3)\,dx
= \Big[\frac{x^4}{4} - \frac{x^2}{2}\Big]_{-1}^{0} + \Big[\frac{x^2}{2} - \frac{x^4}{4}\Big]_0^1
$$

A primeira parte vale $$0 - \left(\frac{1}{4} - \frac{1}{2}\right) = \frac{1}{4}$$, e a segunda, $$\frac{1}{2} - \frac{1}{4} = \frac{1}{4}$$. A área é $$\frac{1}{2}$$.

Uma só integral de $$-1$$ a 1 daria 0, pois os dois pedaços se cancelariam.

### Área entre o gráfico e o eixo x

É o mesmo raciocínio com $$g(x) = 0$$. Onde a função é negativa, a área é o oposto da integral.

**Exemplo 4.** Área entre $$f(x) = x^2 - 1$$ e o eixo $$x$$, de 0 a 2.

$$f$$ é negativa em $$(0, 1)$$ e positiva em $$(1, 2)$$. Com a primitiva $$F(x) = \frac{x^3}{3} - x$$:

- $$\int_0^1 f(x)\,dx = -\frac{2}{3}$$, que contribui com área $$\frac{2}{3}$$;
- $$\int_1^2 f(x)\,dx = \frac{2}{3} - \left(-\frac{2}{3}\right) = \frac{4}{3}$$.

A área é $$\frac{2}{3} + \frac{4}{3} = 2$$. A integral de 0 a 2 seria $$\frac{2}{3}$$, o saldo.

### Fatiar na horizontal

Às vezes é melhor descrever as curvas como $$x$$ em função de $$y$$. As fatias são horizontais, e a área é

$$
A = \int_c^d \big(x_{\text{direita}}(y) - x_{\text{esquerda}}(y)\big)\,dy
$$

**Exemplo 5.** Região entre $$x = y^2$$ e $$x = y + 2$$.

A parábola está deitada. Com fatias verticais, seria preciso dividir a região, porque a curva de baixo muda no meio. Com fatias horizontais, a reta está sempre à direita. As interseções vêm de $$y^2 = y + 2$$: $$y = -1$$ e $$y = 2$$.

$$
A = \int_{-1}^{2} (y + 2 - y^2)\,dy = \frac{9}{2}
$$

É a mesma conta do Exemplo 2, com outro nome para a variável. Faz sentido: trocar $$x$$ por $$y$$ reflete a figura, e a reflexão conserva áreas.

### Quando só há pontos, e não uma fórmula

Com dados medidos, aproxima-se a curva por segmentos de reta. Cada trecho vira um trapézio, de área igual à média das alturas vezes a largura. É a **regra dos trapézios**.

**Exemplo 6.** Uma curva passa por $$(0, 0)$$, $$(2, 6)$$ e $$(5, 8)$$. A área aproximada sob ela é

$$
\frac{0 + 6}{2} \cdot 2 + \frac{6 + 8}{2} \cdot 3 = 6 + 21 = 27
$$

## Erros comuns

### Subtrair na ordem errada

No Exemplo 1, integrar $$x^2 - x$$ daria $$-\frac{1}{6}$$. Área nunca é negativa. O sinal de menos avisa que a ordem foi trocada. Antes de só apagar o sinal, verifique também se as curvas não se cruzam dentro do intervalo.

### Ignorar cruzamentos no meio do intervalo

Na região entre $$x^3$$ e $$x$$, usar só os extremos $$-1$$ e 1 dá zero. Resolva a equação das interseções por completo, e use todas as soluções que estiverem no intervalo.

### Perder soluções ao dividir por x

De $$x^3 = x$$, dividir por $$x$$ leva a $$x^2 = 1$$ e perde a solução $$x = 0$$. A divisão supõe $$x \ne 0$$. Passe tudo para um lado e fatore.

### Misturar as variáveis

Em uma integral em $$dy$$, os limites são valores de $$y$$ e o integrando só contém $$y$$. Usar as abscissas das interseções como limites dá outro número. Confira a variável de cada parte antes de calcular.

## No dia a dia das empresas

**Área sob a curva ROC.** Um modelo que separa mensagens legítimas de spam pode ser avaliado pela AUC, a área sob a curva que relaciona acertos e alarmes falsos em vários limiares. Um classificador perfeito tem área 1, e um que decide ao acaso, cerca de $$0{,}5$$. O cálculo usa pontos medidos, e a regra dos trapézios é uma forma comum de fazê-lo.

**Previsto contra realizado.** Em um gráfico de custo por dia, a região entre a curva prevista e a realizada representa a diferença acumulada em reais. Se elas se cruzam, é preciso decidir: interessa o saldo ou o total dos desvios? São a integral com sinal e a área.

**Formas na tela.** Um editor de imagens que mede uma região de contorno curvo costuma aproximar o contorno por segmentos curtos e somar áreas de figuras simples. É a mesma ideia de fatiar, feita por um programa.
