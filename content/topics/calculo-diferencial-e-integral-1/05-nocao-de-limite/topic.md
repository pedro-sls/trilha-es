---
title: "Limites: noção intuitiva, propriedades básicas e limites laterais"
summary: O que significa aproximar-se de um valor, como calcular limites por fatoração e conjugado, e como decidir se uma função é contínua.
estimatedMinutes: 65
requires:
  - calculo-diferencial-e-integral-1/funcoes-elementares-e-graficos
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

Um download registra $$s(t) = t^2$$ megabytes após $$t$$ segundos. Qual é a velocidade exatamente em $$t = 2$$? A velocidade média entre 2 e $$t$$ é

$$
\frac{s(t) - s(2)}{t - 2} = \frac{t^2 - 4}{t - 2}
$$

Em $$t = 2$$, a conta vira $$\frac{0}{0}$$, que não tem valor. Mas nada impede de usar instantes cada vez mais próximos de 2:

| $$t$$     | 1,9 | 1,99 | 1,999 | 2,001 | 2,01 | 2,1 |
| --------- | --- | ---- | ----- | ----- | ---- | --- |
| Quociente | 3,9 | 3,99 | 3,999 | 4,001 | 4,01 | 4,1 |

Os valores se aproximam de 4. Esse número é o **limite**.

### A ideia de limite

Escrevemos

$$
\lim_{x \to a} f(x) = L
$$

quando $$f(x)$$ fica tão perto de $$L$$ quanto quisermos, desde que $$x$$ esteja suficientemente perto de $$a$$, **sem ser igual a** $$a$$. O valor $$f(a)$$ não interfere: ele pode ser diferente de $$L$$ ou nem existir.

Por exemplo, seja $$f(x) = x + 1$$ para $$x \ne 2$$, com $$f(2) = 10$$. Então $$\lim_{x \to 2} f(x) = 3$$, embora $$f(2) = 10$$.

### Propriedades básicas

Se os limites de $$f$$ e $$g$$ em $$a$$ existem e são números reais, então o limite da soma é a soma dos limites, e o mesmo vale para a diferença, o produto e a multiplicação por constante. Para o quociente, exige-se também que o limite do denominador não seja zero.

Consequência: para polinômios, e para funções racionais cujo denominador não zera em $$a$$, basta **substituir**:

$$
\lim_{x \to 2} (3x^2 - x + 1) = 3 \cdot 4 - 2 + 1 = 11
$$

### Quando a substituição dá 0/0

O resultado $$\frac{0}{0}$$ é uma **indeterminação**: ele não informa o limite, apenas avisa que é preciso reescrever a expressão. Se numerador e denominador são polinômios que zeram em $$a$$, ambos têm o fator $$(x - a)$$.

**Exemplo 1: fatorar.** Calcule $$\lim_{x \to 3} \frac{x^2 - x - 6}{x - 3}$$.

- Substituindo 3: $$\frac{9 - 3 - 6}{0} = \frac{0}{0}$$.
- Fatore. As raízes do numerador têm soma 1 e produto $$-6$$: são 3 e $$-2$$. Logo, $$x^2 - x - 6 = (x - 3)(x + 2)$$.
- Cancele $$x - 3$$. Isso é permitido porque, no limite, $$x \ne 3$$, e portanto $$x - 3 \ne 0$$.

$$
\lim_{x \to 3} \frac{(x - 3)(x + 2)}{x - 3} = \lim_{x \to 3} (x + 2) = 5
$$

**Exemplo 2: conjugado.** Calcule $$\lim_{x \to 0} \frac{\sqrt{x + 9} - 3}{x}$$.

A substituição dá $$\frac{0}{0}$$. Para retirar a raiz do numerador, usamos $$(A - B)(A + B) = A^2 - B^2$$. Multiplicamos numerador e denominador por $$\sqrt{x + 9} + 3$$, o que equivale a multiplicar por 1:

$$
\frac{(\sqrt{x + 9} - 3)(\sqrt{x + 9} + 3)}{x(\sqrt{x + 9} + 3)}
= \frac{(x + 9) - 9}{x(\sqrt{x + 9} + 3)}
= \frac{1}{\sqrt{x + 9} + 3}
$$

No numerador sobra $$x$$, que se cancela com o do denominador porque $$x \ne 0$$. Agora a substituição funciona: o limite é $$\frac{1}{3 + 3} = \frac{1}{6}$$.

**Exemplo 3: expandir.** Calcule $$\lim_{h \to 0} \frac{(2 + h)^3 - 8}{h}$$.

O cubo da soma é $$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$. Logo, $$(2 + h)^3 = 8 + 12h + 6h^2 + h^3$$, e os 8 se cancelam. Dividindo cada termo restante por $$h$$, ficamos com $$12 + 6h + h^2$$, cujo limite é 12.

### Limites laterais

Às vezes o comportamento muda conforme o lado:

- $$\lim_{x \to a^-} f(x)$$ usa só valores menores que $$a$$ (pela esquerda);
- $$\lim_{x \to a^+} f(x)$$ usa só valores maiores que $$a$$ (pela direita).

O limite existe quando os dois laterais existem **e são iguais**.

**Exemplo 4.** Seja $$f(x) = \frac{\lvert x \rvert}{x}$$. Para $$x > 0$$, $$f(x) = \frac{x}{x} = 1$$. Para $$x < 0$$, $$f(x) = \frac{-x}{x} = -1$$. Os laterais em zero são 1 e $$-1$$. Como são diferentes, $$\lim_{x \to 0} f(x)$$ não existe.

### Continuidade

$$f$$ é **contínua** em $$a$$ quando $$\lim_{x \to a} f(x) = f(a)$$. Isso reúne três exigências: $$f(a)$$ existe, o limite existe, e os dois são iguais. Intuitivamente, o gráfico não tem furo nem salto em $$a$$.

Polinômios são contínuos em $$\mathbb{R}$$. Funções racionais, raízes, exponenciais, logaritmos e trigonométricas são contínuas em seus domínios, e a composta de funções contínuas também é contínua. Por isso bastou substituir no fim do Exemplo 2.

Nas extremidades do domínio, como 0 em $$\sqrt{x}$$ ou $$a$$ e $$b$$ em $$[a, b]$$, usa-se só o limite lateral possível.

**Exemplo 5.** Que valor de $$k$$ torna contínua em 3 a função com $$f(x) = \frac{x^2 - 9}{x - 3}$$ para $$x \ne 3$$ e $$f(3) = k$$? O limite é $$\lim_{x \to 3} (x + 3) = 6$$. Então $$k = 6$$.

O **Teorema do Valor Intermediário** diz que, se $$f$$ é contínua em $$[a, b]$$, ela assume todos os valores entre $$f(a)$$ e $$f(b)$$. Aplicação: $$f(x) = x^3 + x - 1$$ é contínua, $$f(0) = -1$$ e $$f(1) = 1$$. Logo, existe uma raiz entre 0 e 1.

### A definição formal

"Tão perto quanto quisermos" tem uma versão exata. Para $$f$$ definida perto de $$a$$ (exceto talvez em $$a$$), $$\lim_{x \to a} f(x) = L$$ significa: para todo $$\varepsilon > 0$$, existe $$\delta > 0$$ tal que

$$
0 < \lvert x - a \rvert < \delta \implies \lvert f(x) - L \rvert < \varepsilon
$$

O $$\varepsilon$$ é a tolerância na saída, escolhida por quem desafia. O $$\delta$$ é a tolerância na entrada, que você precisa oferecer.

**Exemplo 6.** Prove que $$\lim_{x \to 3} (2x + 1) = 7$$. Temos

$$
\lvert (2x + 1) - 7 \rvert = \lvert 2x - 6 \rvert = 2\lvert x - 3 \rvert
$$

Para que isso seja menor que $$\varepsilon$$, basta $$\lvert x - 3 \rvert < \frac{\varepsilon}{2}$$. Escolhemos $$\delta = \frac{\varepsilon}{2}$$, e a prova está feita.

## Erros comuns

### Concluir que 0/0 é 0, 1 ou "não existe"

Os três primeiros exemplos deste texto davam $$\frac{0}{0}$$ na substituição, e os limites foram 5, $$\frac{1}{6}$$ e 12. A indeterminação só diz que falta trabalho algébrico. Fatore, expanda ou use o conjugado.

### Confundir o limite com o valor da função

Encontrar $$f(2) = 10$$ não prova que o limite em 2 é 10. O limite depende da vizinhança, e não do ponto. Os dois só coincidem com garantia quando a função é contínua ali.

### Cancelar termos de uma soma

Em $$\frac{x^2 - 9}{x - 3}$$, riscar o $$x$$ de cima com o de baixo e o 9 com o 3 é errado. Só se cancelam **fatores**, isto é, expressões que multiplicam todo o numerador e todo o denominador. Fatore antes: $$\frac{(x - 3)(x + 3)}{x - 3}$$.

### Abandonar o símbolo de limite cedo demais

Escrever $$\frac{x^2 - 9}{x - 3} = 6$$ é falso, pois a fração vale $$x + 3$$ e muda com $$x$$. O que vale 6 é o limite. Mantenha $$\lim$$ até a linha em que você substitui.

## No dia a dia das empresas

**Busca de raízes por bisseção.** O Teorema do Valor Intermediário justifica um algoritmo simples: se uma função contínua troca de sinal entre dois pontos, há uma raiz ali. O programa corta o intervalo ao meio, fica com a metade em que o sinal troca e repete.

**Saltos em regras de negócio.** Se uma comissão é de 5% até R$ 10.000,00 e, acima disso, de 7% sobre o valor inteiro, o pagamento salta na fronteira de R$ 500,00 para cerca de R$ 700,00. É uma descontinuidade. Perceber isso permite perguntar ao cliente se o salto é mesmo desejado.

**Uso indireto.** Pouca gente calcula limites à mão no trabalho com software. O valor deste tópico está em sustentar o que vem depois, como derivadas e otimização, e em treinar a atenção aos casos de fronteira.
