---
title: Funções elementares, pares e ímpares, e seus gráficos
summary: As famílias de funções que aparecem em todo o Cálculo, suas propriedades algébricas, simetrias e deslocamentos de gráfico.
estimatedMinutes: 70
requires:
  - calculo-diferencial-e-integral-1/conceito-de-funcao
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

Um aplicativo tem 1.000 usuários. No cenário A, ganha 500 por mês. No cenário B, dobra a cada 3 meses. Em 2 anos, A chega a 13.000 usuários. B dobra 8 vezes e chega a 256.000. Os dois crescem, mas de formas diferentes, e cada forma corresponde a uma família de funções.

### Função afim

É $$f(x) = ax + b$$, e seu gráfico é uma reta. O **coeficiente angular** $$a$$ diz quanto $$y$$ muda quando $$x$$ aumenta 1. O $$b$$ é o valor em $$x = 0$$. Com dois pontos da reta:

$$
a = \frac{y_2 - y_1}{x_2 - x_1}
$$

**Exemplo 1.** Reta por $$(1, 5)$$ e $$(3, 1)$$: $$a = \frac{1 - 5}{3 - 1} = -2$$. Usando o primeiro ponto, $$5 = -2 \cdot 1 + b$$, então $$b = 7$$. A função é $$f(x) = -2x + 7$$.

### Quadrática, polinomial e racional

A **quadrática** $$f(x) = ax^2 + bx + c$$, com $$a \ne 0$$, tem como gráfico uma parábola, aberta para cima se $$a > 0$$ e para baixo se $$a < 0$$. O vértice fica em $$x_v = -\frac{b}{2a}$$. Se $$b^2 - 4ac \ge 0$$, as raízes reais são

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Se $$b^2 - 4ac < 0$$, não há raiz real, e a parábola não corta o eixo $$x$$.

Um **polinômio** soma potências com expoente natural, como $$2x^3 - x + 4$$, e tem domínio $$\mathbb{R}$$. Uma função **racional** é um quociente de polinômios, e seu domínio exclui os zeros do denominador.

### Exponencial e logaritmo

A **exponencial** $$f(x) = a^x$$, com $$a > 0$$ e $$a \ne 1$$, tem a variável no expoente. Ela cresce se $$a > 1$$ e decresce se $$0 < a < 1$$. Seu domínio é $$\mathbb{R}$$, e a imagem é $$(0, \infty)$$. No Cálculo, a base mais usada é $$e \approx 2{,}718$$.

O **logaritmo** responde à pergunta "a que expoente devo elevar $$a$$ para obter $$x$$?":

$$
\log_a x = y \iff a^y = x \qquad (x > 0)
$$

Na base $$e$$, escrevemos $$\ln x$$. As propriedades são as das potências, lidas ao contrário:

| Potências                     | Logaritmos                         |
| ----------------------------- | ---------------------------------- |
| $$a^m \cdot a^n = a^{m+n}$$   | $$\ln(xy) = \ln x + \ln y$$        |
| $$\frac{a^m}{a^n} = a^{m-n}$$ | $$\ln\frac{x}{y} = \ln x - \ln y$$ |
| $$(a^m)^n = a^{mn}$$          | $$\ln(x^r) = r \ln x$$             |
| $$a^{-n} = \frac{1}{a^n}$$    | $$\ln\frac{1}{x} = -\ln x$$        |

Nas regras de $$\ln$$, $$x$$ e $$y$$ são positivos. Elas valem em qualquer base, e a troca de base é $$\log_a x = \frac{\ln x}{\ln a}$$.

**Exemplo 2.** No cenário B, com $$t$$ em meses, $$u(t) = 1000 \cdot 2^{t/3}$$. Quando haverá 8.000 usuários?

- Divida por 1000: $$2^{t/3} = 8$$.
- Escreva 8 como potência de 2: $$2^{t/3} = 2^3$$.
- Bases iguais pedem expoentes iguais: $$\frac{t}{3} = 3$$, logo $$t = 9$$ meses.

Se o número não fosse uma potência de 2, aplicaríamos o logaritmo dos dois lados.

### Funções trigonométricas

No Cálculo, os ângulos são medidos em **radianos**: $$180^\circ = \pi$$. No círculo de raio 1 com centro na origem, o ponto que corresponde ao ângulo $$x$$ tem coordenadas $$(\cos x, \operatorname{sen} x)$$. Quando $$\cos x \ne 0$$, definimos $$\operatorname{tg} x = \frac{\operatorname{sen} x}{\cos x}$$.

| $$x$$                    | 0   | $$\frac{\pi}{6}$$      | $$\frac{\pi}{4}$$      | $$\frac{\pi}{3}$$      | $$\frac{\pi}{2}$$ |
| ------------------------ | --- | ---------------------- | ---------------------- | ---------------------- | ----------------- |
| $$\operatorname{sen} x$$ | 0   | $$\frac{1}{2}$$        | $$\frac{\sqrt{2}}{2}$$ | $$\frac{\sqrt{3}}{2}$$ | 1                 |
| $$\cos x$$               | 1   | $$\frac{\sqrt{3}}{2}$$ | $$\frac{\sqrt{2}}{2}$$ | $$\frac{1}{2}$$        | 0                 |

Os eixos dividem o círculo em quatro **quadrantes**, numerados no sentido anti-horário a partir do ângulo 0. O seno é positivo no primeiro e no segundo, e o cosseno, no primeiro e no quarto. Os pontos de $$x$$ e de $$\pi - x$$ têm a mesma altura e ficam em lados opostos do eixo vertical: $$\operatorname{sen}(\pi - x) = \operatorname{sen} x$$ e $$\cos(\pi - x) = -\cos x$$.

Seno e cosseno repetem seus valores a cada $$2\pi$$ e têm imagem $$[-1, 1]$$. A relação fundamental é o teorema de Pitágoras no círculo de raio 1:

$$
\operatorname{sen}^2 x + \cos^2 x = 1
$$

Estas também serão usadas:

$$
\operatorname{sen}(a + b) = \operatorname{sen} a \cos b + \operatorname{sen} b \cos a
$$

$$
\cos(a + b) = \cos a \cos b - \operatorname{sen} a \operatorname{sen} b
$$

Fazendo $$a = b = x$$, obtemos as fórmulas do ângulo duplo: $$\operatorname{sen}(2x) = 2 \operatorname{sen} x \cos x$$ e $$\cos(2x) = \cos^2 x - \operatorname{sen}^2 x$$.

### Funções pares e ímpares

- $$f$$ é **par** se $$f(-x) = f(x)$$ para todo $$x$$ do domínio. O gráfico é simétrico em relação ao eixo $$y$$. Exemplos: $$x^2$$, $$\lvert x \rvert$$, $$\cos x$$.
- $$f$$ é **ímpar** se $$f(-x) = -f(x)$$. O gráfico é simétrico em relação à origem. Exemplos: $$x^3$$, $$\operatorname{sen} x$$, $$\frac{1}{x}$$.

Nos dois casos, o domínio precisa ser simétrico: se contém $$x$$, contém $$-x$$.

**Exemplo 3.** Classifique três funções calculando $$f(-x)$$.

- $$f(x) = x^3 - x$$: $$f(-x) = -x^3 + x$$, que é $$-(x^3 - x) = -f(x)$$. É ímpar.
- $$g(x) = x^2 + \cos x$$: $$g(-x) = x^2 + \cos x = g(x)$$. É par.
- $$h(x) = x^2 + x$$: $$h(-x) = x^2 - x$$, que não é $$h(x)$$ nem $$-h(x)$$. Não é par nem ímpar. Essa é a situação mais comum.

### Deslocar e esticar gráficos

A partir do gráfico de $$f$$, com $$c > 0$$:

| Nova função      | Efeito no gráfico               |
| ---------------- | ------------------------------- |
| $$f(x) + c$$     | sobe $$c$$                      |
| $$f(x) - c$$     | desce $$c$$                     |
| $$f(x - c)$$     | desloca $$c$$ para a direita    |
| $$f(x + c)$$     | desloca $$c$$ para a esquerda   |
| $$-f(x)$$        | reflete no eixo $$x$$           |
| $$f(-x)$$        | reflete no eixo $$y$$           |
| $$c \cdot f(x)$$ | multiplica as alturas por $$c$$ |

O deslocamento horizontal parece invertido, mas há uma razão: $$(x - 3)^2$$ vale zero em $$x = 3$$, então o vértice que estava em 0 passou para 3, à direita. Assim, $$y = (x - 3)^2 + 2$$ é a parábola $$y = x^2$$ deslocada 3 para a direita e 2 para cima.

## Erros comuns

### Separar o logaritmo de uma soma

$$\ln(x + y)$$ não é $$\ln x + \ln y$$. A regra transforma **produto** em soma. Com $$x = y = 1$$, o primeiro vale $$\ln 2 \approx 0{,}69$$ e o segundo, 0. Não existe regra para simplificar o logaritmo de uma soma.

### Achar que toda função é par ou ímpar

O nome lembra os números inteiros, em que só há duas opções. Com funções, a maioria não é nem uma coisa nem outra, como $$x^2 + x$$. Também não basta olhar o grau: $$x^3 + 1$$ tem grau ímpar e não é uma função ímpar. Calcule $$f(-x)$$ e compare.

### Usar a calculadora em graus

As fórmulas do Cálculo para seno e cosseno valem em radianos. $$\operatorname{sen}(1)$$ em radianos é cerca de $$0{,}841$$. Com a calculadora em graus, aparece $$0{,}017$$. As funções `sin` e `cos` de Python e JavaScript também esperam radianos.

### Confundir potência com exponencial

Em $$x^2$$, a variável está na base. Em $$2^x$$, está no expoente. Para $$x = 20$$, a primeira vale 400 e a segunda, 1.048.576. Elas terão regras de derivação diferentes.

## No dia a dia das empresas

**Estimar o custo de algoritmos.** Uma busca binária descarta metade dos dados a cada passo, e o número de passos cresce como $$\log_2 n$$. Uma comparação de todos os pares cresce como $$n^2$$. Reconhecer a família da função ajuda a prever o que acontece quando os dados aumentam dez vezes.

**Escala logarítmica em gráficos.** Quando uma série vai de 10 a 1.000.000, os valores pequenos somem em um gráfico comum. Na escala logarítmica, multiplicar por 10 ocupa sempre a mesma distância, e um crescimento exponencial aparece como reta.

**Animações e gráficos na tela.** Movimentos de vai e vem usam `Math.sin`. Somar uma constante desloca o elemento, e multiplicar altera a amplitude: são as transformações da última tabela.
