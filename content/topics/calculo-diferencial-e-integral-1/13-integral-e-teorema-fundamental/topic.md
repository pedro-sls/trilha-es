---
title: Primitivas, conceito de integral e Teorema Fundamental do Cálculo
summary: Como recuperar uma função a partir da derivada, o que a integral definida mede e por que as duas ideias se conectam.
estimatedMinutes: 70
requires:
  - calculo-diferencial-e-integral-1/maximos-minimos-e-valor-medio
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

Um servidor recebe requisições a uma taxa que muda ao longo do tempo. Você conhece a taxa em cada instante e quer o **total** de requisições em 10 minutos. Se a taxa fosse constante, bastaria multiplicar: taxa vezes tempo. Como ela varia, precisamos somar muitos pedacinhos. A integral faz isso, e o cálculo exato usa o caminho inverso da derivada.

### Primitivas

$$F$$ é uma **primitiva** de $$f$$ em um intervalo se $$F'(x) = f(x)$$ nesse intervalo. Por exemplo, $$x^2$$ é primitiva de $$2x$$. Mas $$x^2 + 5$$ também é, porque a constante some na derivação. Pela consequência do Teorema do Valor Médio, duas primitivas da mesma função em um intervalo diferem por uma constante. A família inteira é a **integral indefinida**:

$$
\int f(x)\,dx = F(x) + C
$$

| Integral                           | Resultado                      |
| ---------------------------------- | ------------------------------ |
| $$\int x^n\,dx$$, com $$n \ne -1$$ | $$\frac{x^{n+1}}{n+1} + C$$    |
| $$\int \frac{1}{x}\,dx$$           | $$\ln\lvert x \rvert + C$$     |
| $$\int e^x\,dx$$                   | $$e^x + C$$                    |
| $$\int \cos x\,dx$$                | $$\operatorname{sen} x + C$$   |
| $$\int \operatorname{sen} x\,dx$$  | $$-\cos x + C$$                |
| $$\int \sec^2 x\,dx$$              | $$\operatorname{tg} x + C$$    |
| $$\int \frac{1}{1 + x^2}\,dx$$     | $$\operatorname{arctg} x + C$$ |

A integral da soma é a soma das integrais, e constantes que multiplicam podem sair. Para conferir uma primitiva, **derive o resultado**.

**Exemplo 1.** Ache $$F$$ com $$F'(x) = 6x^2 - 4$$ e $$F(1) = 5$$.

- Primitivas: $$F(x) = 6 \cdot \frac{x^3}{3} - 4x + C = 2x^3 - 4x + C$$.
- A condição determina $$C$$: $$F(1) = 2 - 4 + C = 5$$, logo $$C = 7$$.
- Resposta: $$F(x) = 2x^3 - 4x + 7$$.

### A integral definida

Seja $$f$$ contínua em $$[a, b]$$. Divida o intervalo em $$n$$ partes de largura $$\Delta x = \frac{b - a}{n}$$, escolha um ponto $$x_i$$ em cada parte e some as áreas dos retângulos:

$$
\sum_{i=1}^{n} f(x_i)\,\Delta x
$$

O símbolo $$\sum$$ indica a soma dos termos obtidos com $$i = 1, 2, \ldots, n$$. Essa é uma **soma de Riemann**. Com mais retângulos, mais estreitos, a soma se aproxima de um número, a **integral definida**:

$$
\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i)\,\Delta x
$$

O $$dx$$ lembra a largura dos retângulos, e o símbolo $$\int$$, um S de soma.

**Exemplo 2.** $$\int_0^1 x^2\,dx$$ pela definição. Com $$\Delta x = \frac{1}{n}$$ e os extremos direitos $$x_i = \frac{i}{n}$$, usamos $$1^2 + 2^2 + \cdots + n^2 = \frac{n(n+1)(2n+1)}{6}$$:

$$
\sum_{i=1}^{n} \frac{i^2}{n^2} \cdot \frac{1}{n}
= \frac{1}{n^3} \cdot \frac{n(n+1)(2n+1)}{6}
= \frac{2n^2 + 3n + 1}{6n^2} \to \frac{2}{6} = \frac{1}{3}
$$

Se $$f \ge 0$$, a integral é a área entre o gráfico e o eixo $$x$$. Se $$f$$ fica negativa, os retângulos contam com sinal negativo, e a integral é um **saldo**: área acima menos área abaixo. Por isso $$\int_{-1}^{1} x^3\,dx = 0$$, embora haja área dos dois lados.

Propriedades úteis:

$$
\int_a^a f(x)\,dx = 0, \qquad
\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx
$$

$$
\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx
$$

### Teorema Fundamental do Cálculo

**Parte 1.** Se $$f$$ é contínua em $$[a, b]$$, a função $$G(x) = \int_a^x f(t)\,dt$$ é derivável em $$(a, b)$$, e

$$
G'(x) = f(x)
$$

A ideia: $$G(x)$$ é a área acumulada até $$x$$. Avançar um pouco, $$h$$, acrescenta uma faixa de largura $$h$$ e altura próxima de $$f(x)$$. A taxa de crescimento da área é a altura do gráfico. Portanto, toda função contínua tem primitiva.

**Parte 2.** Se $$f$$ é contínua em $$[a, b]$$ e $$F$$ é uma primitiva qualquer de $$f$$ nesse intervalo, então

$$
\int_a^b f(x)\,dx = F(b) - F(a)
$$

Essa igualdade vem da Parte 1: $$F$$ e $$G$$ têm a mesma derivada, logo diferem por uma constante, e $$F(b) - F(a) = G(b) - G(a)$$. Como $$G(a) = 0$$, sobra $$G(b)$$, que é a integral em $$[a, b]$$.

A diferença costuma ser escrita $$\Big[F(x)\Big]_a^b$$. O resultado impressiona: um limite de somas vira duas substituições.

**Exemplo 3.**

$$
\int_1^3 (2x + 1)\,dx = \Big[x^2 + x\Big]_1^3 = (9 + 3) - (1 + 1) = 10
$$

Confira pela geometria: é um trapézio de alturas 3 e 7 e largura 2, com área $$\frac{(3 + 7) \cdot 2}{2} = 10$$.

**Exemplo 4.**

$$
\int_0^{\pi} \operatorname{sen} x\,dx = \Big[-\cos x\Big]_0^{\pi} = -\cos \pi - (-\cos 0) = 1 + 1 = 2
$$

A constante $$C$$ não aparece na integral definida, pois se cancelaria na subtração.

**Exemplo 5: Parte 1 com cadeia.** Se $$H(x) = \int_0^{x^2} \cos t\,dt$$, então $$H(x) = G(x^2)$$, com $$G'(u) = \cos u$$. Pela regra da cadeia, $$H'(x) = \cos(x^2) \cdot 2x$$.

### Integral de uma taxa é variação total

Lida ao contrário, a Parte 2 diz que $$\int_a^b F'(x)\,dx = F(b) - F(a)$$. A integral de uma taxa dá a variação acumulada. No problema inicial, se a taxa é $$r(t) = 20 + 6t$$ requisições por minuto, o total em 10 minutos é

$$
\int_0^{10} (20 + 6t)\,dt = \Big[20t + 3t^2\Big]_0^{10} = 200 + 300 = 500
$$

As unidades confirmam: requisições por minuto vezes minutos dá requisições. O **valor médio** de $$f$$ em $$[a, b]$$ é a integral dividida por $$b - a$$. Aqui, $$\frac{500}{10} = 50$$ requisições por minuto.

## Erros comuns

### Usar a regra da potência em 1/x

Com $$n = -1$$, a fórmula daria $$\frac{x^0}{0}$$, que não existe. A primitiva de $$\frac{1}{x}$$ é $$\ln\lvert x \rvert + C$$. O módulo permite tratar também intervalos em que $$x$$ é negativo.

### Trocar o sinal de seno e cosseno

A **derivada** do cosseno é $$-\operatorname{sen} x$$, mas a **integral** do cosseno é $$+\operatorname{sen} x$$. Na dúvida, derive a resposta: $$(-\cos x)' = \operatorname{sen} x$$ confirma a integral do seno.

### Chamar toda integral de área

$$\int_0^{2\pi} \operatorname{sen} x\,dx = 0$$, e a região entre a curva e o eixo não tem área zero. A integral desconta o que está abaixo do eixo. Para a área, é preciso separar os trechos pelo sinal.

### Aplicar o teorema através de uma descontinuidade

Escrever $$\int_{-1}^{1} \frac{1}{x^2}\,dx = \Big[-\frac{1}{x}\Big]_{-1}^{1} = -2$$ é absurdo: a função é positiva. Ela não é contínua em 0, então o teorema não se aplica. Verifique a continuidade em todo o intervalo.

## No dia a dia das empresas

**Do ritmo ao total.** Uma ferramenta de monitoramento registra a potência de um servidor a cada segundo, em watts. A energia consumida é a integral da potência no tempo. Na prática, soma-se cada leitura multiplicada pelo intervalo: uma soma de Riemann, já que não há fórmula para a curva.

**Cobrança por uso.** Serviços na nuvem podem cobrar armazenamento em gigabytes vezes horas. Quem guarda 10 GB por 3 horas e 20 GB por 2 horas usa $$30 + 40 = 70$$ GB-hora, a área sob um gráfico em degraus.

**Probabilidade em dados.** Quando uma medida contínua, como o tempo de resposta, é descrita por uma curva de densidade, a probabilidade de cair em uma faixa é a área sob a curva nela. As bibliotecas calculam, mas é a integral que dá sentido ao número.
