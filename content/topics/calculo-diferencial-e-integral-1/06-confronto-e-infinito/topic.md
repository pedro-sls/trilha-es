---
title: Teorema do Confronto, limites infinitos e limites no infinito
summary: Como calcular limites por comparação, usar o limite fundamental do seno, achar assíntotas e lidar com o símbolo de infinito.
estimatedMinutes: 65
requires:
  - calculo-diferencial-e-integral-1/nocao-de-limite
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

Dois algoritmos processam $$n$$ registros. Um faz $$n^2 + 50n$$ operações e o outro, $$2n^2$$. Para $$n = 10$$, são 600 contra 200. O primeiro parece pior. E para valores de $$n$$ enormes? A razão entre eles se aproxima de $$\frac{1}{2}$$: o primeiro passa a fazer pouco mais da metade do trabalho do segundo. Para justificar isso, precisamos de limites em que a variável cresce sem parar.

### Teorema do Confronto

Se $$g(x) \le f(x) \le h(x)$$ perto de $$a$$ (exceto talvez em $$a$$), e

$$
\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L,
$$

então $$\lim_{x \to a} f(x) = L$$. A função do meio não tem para onde escapar.

**Exemplo 1.** Calcule $$\lim_{x \to 0} x^2 \operatorname{sen}\frac{1}{x}$$.

Não dá para separar em produto de limites, porque $$\operatorname{sen}\frac{1}{x}$$ oscila sem parar perto de zero e não tem limite. Mas todo seno está entre $$-1$$ e 1. Multiplicando por $$x^2$$, que é positivo para $$x \ne 0$$ e por isso não inverte as desigualdades:

$$
-x^2 \le x^2 \operatorname{sen}\frac{1}{x} \le x^2
$$

As duas pontas tendem a 0. Pelo confronto, o limite é 0.

### O limite fundamental do seno

$$
\lim_{x \to 0} \frac{\operatorname{sen} x}{x} = 1 \qquad (x \text{ em radianos})
$$

A ideia da prova: no círculo de raio 1, comparando as áreas de um triângulo, de um setor e de outro triângulo, obtém-se $$\cos x \le \frac{\operatorname{sen} x}{x} \le 1$$ para $$x$$ perto de zero. Como $$\cos x \to 1$$, o confronto dá o resultado.

O que está dentro do seno precisa tender a zero e ser igual ao denominador. Se não for igual, ajuste.

**Exemplo 2.** $$\lim_{x \to 0} \frac{\operatorname{sen} 5x}{x}$$. Multiplique numerador e denominador por 5:

$$
\frac{\operatorname{sen} 5x}{x} = 5 \cdot \frac{\operatorname{sen} 5x}{5x} \to 5 \cdot 1 = 5
$$

**Exemplo 3.** $$\lim_{x \to 0} \frac{1 - \cos x}{x}$$. Multiplique por $$\frac{1 + \cos x}{1 + \cos x}$$ e use $$1 - \cos^2 x = \operatorname{sen}^2 x$$:

$$
\frac{\operatorname{sen}^2 x}{x(1 + \cos x)} = \frac{\operatorname{sen} x}{x} \cdot \frac{\operatorname{sen} x}{1 + \cos x} \to 1 \cdot \frac{0}{2} = 0
$$

### Limites infinitos

Se $$f(x)$$ cresce além de qualquer número quando $$x \to a$$, escrevemos $$\lim_{x \to a} f(x) = \infty$$. Isso não quer dizer que o limite exista como número. É uma forma de descrever **como** ele deixa de existir.

O caso típico é um quociente em que o numerador tende a um número diferente de zero e o denominador, a zero. O sinal decide entre $$\infty$$ e $$-\infty$$, e por isso cada lado deve ser analisado.

**Exemplo 4.** $$f(x) = \frac{3}{x - 2}$$ perto de 2.

- Pela direita, $$x - 2$$ é positivo e pequeno: $$\lim_{x \to 2^+} f(x) = \infty$$.
- Pela esquerda, $$x - 2$$ é negativo e pequeno: $$\lim_{x \to 2^-} f(x) = -\infty$$.

A reta $$x = 2$$ é uma **assíntota vertical**. Já em $$\frac{1}{x^2}$$, o denominador é positivo dos dois lados de 0, e os dois limites laterais são $$\infty$$.

### Limites no infinito

$$\lim_{x \to \infty} f(x) = L$$ significa que $$f(x)$$ se aproxima de $$L$$ quando $$x$$ cresce sem limite. Quando $$x \to -\infty$$, a ideia é a mesma, com $$x$$ negativo e cada vez mais longe de zero. Nos dois casos, a reta $$y = L$$ é uma **assíntota horizontal**.

As propriedades dos limites e o Teorema do Confronto continuam valendo, com as desigualdades exigidas só a partir de algum valor de $$x$$. O fato básico é

$$
\lim_{x \to \infty} \frac{1}{x^n} = 0 \qquad (n > 0)
$$

Em funções racionais, divida todos os termos pela **maior potência de** $$x$$ **do denominador**.

**Exemplo 5.** Calcule $$\lim_{x \to \infty} \frac{3x^2 - x}{5x^2 + 7}$$. Dividindo tudo por $$x^2$$:

$$
\frac{3 - \frac{1}{x}}{5 + \frac{7}{x^2}} \to \frac{3 - 0}{5 + 0} = \frac{3}{5}
$$

O resultado depende dos graus:

| Graus           | Limite quando $$x \to \infty$$        |
| --------------- | ------------------------------------- |
| Numerador menor | 0                                     |
| Iguais          | quociente dos coeficientes principais |
| Numerador maior | $$\infty$$ ou $$-\infty$$             |

No problema inicial, $$\frac{n^2 + 50n}{2n^2} \to \frac{1}{2}$$.

### Operações com o símbolo de infinito

Algumas combinações têm resposta certa. Outras são **indeterminadas**: dependem das funções envolvidas.

| Determinadas                                 | Indeterminadas                              |
| -------------------------------------------- | ------------------------------------------- |
| $$\infty + \infty \to \infty$$               | $$\infty - \infty$$                         |
| $$\infty \cdot \infty \to \infty$$           | $$0 \cdot \infty$$                          |
| $$c \cdot \infty \to \infty$$, com $$c > 0$$ | $$\frac{\infty}{\infty}$$ e $$\frac{0}{0}$$ |
| $$\frac{c}{\infty} \to 0$$                   | $$1^\infty$$, $$0^0$$ e $$\infty^0$$        |

**Exemplo 6.** $$\lim_{x \to \infty} (\sqrt{x^2 + 4x} - x)$$ tem a forma $$\infty - \infty$$. Pelo conjugado:

$$
\sqrt{x^2 + 4x} - x = \frac{(x^2 + 4x) - x^2}{\sqrt{x^2 + 4x} + x} = \frac{4x}{\sqrt{x^2 + 4x} + x}
$$

Divida numerador e denominador por $$x$$. Como $$x > 0$$, vale $$x = \sqrt{x^2}$$, e então $$\frac{\sqrt{x^2 + 4x}}{x} = \sqrt{\frac{x^2 + 4x}{x^2}} = \sqrt{1 + \frac{4}{x}}$$:

$$
\frac{4}{\sqrt{1 + \frac{4}{x}} + 1} \to \frac{4}{1 + 1} = 2
$$

Outro limite importante tem a forma $$1^\infty$$ e define o número $$e$$:

$$
\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e \approx 2{,}718
$$

## Erros comuns

### Usar o limite do seno fora de zero

$$\frac{\operatorname{sen} x}{x}$$ tende a 1 só quando $$x \to 0$$. Quando $$x \to \infty$$, o seno continua entre $$-1$$ e 1 e o denominador cresce. Pelo confronto, com $$-\frac{1}{x} \le \frac{\operatorname{sen} x}{x} \le \frac{1}{x}$$, o limite é 0. Verifique sempre para onde a variável vai.

### Fazer conta com infinito como se fosse número

"$$\infty - \infty = 0$$" parece natural, mas o Exemplo 6 deu 2. Com $$x^2 - x$$, o limite é $$\infty$$. O símbolo descreve um crescimento, e a diferença entre dois crescimentos depende de quem cresce mais depressa.

### Responder infinito sem verificar o sinal

Em $$\lim_{x \to 2} \frac{3}{x - 2}$$, escrever $$\infty$$ está errado: pela esquerda, o limite é $$-\infty$$. Como os lados discordam, o limite bilateral não existe nem como infinito. Analise os dois lados.

### Declarar assíntota em todo zero do denominador

Em $$\frac{x^2 - 1}{x - 1}$$, o denominador zera em 1, mas o limite ali é 2. Há um furo, e não uma assíntota. A assíntota vertical exige que algum limite lateral seja infinito.

## No dia a dia das empresas

**Notação O grande.** Dizer que um algoritmo é $$O(n^2)$$ usa a ideia de limite no infinito: para entradas grandes, o termo de maior crescimento domina, e $$n^2 + 50n$$ se comporta como $$n^2$$. O exemplo inicial traz também o alerta contrário: para $$n$$ pequeno, os outros termos podem decidir.

**Saturação.** Um cache guarda respostas prontas para não refazer o trabalho. Se as 50 primeiras consultas ainda não estão nele e as demais estão, a taxa de acerto após $$n$$ consultas é $$\frac{n - 50}{n}$$, para $$n \ge 50$$, e tende a 1. A assíntota mostra o melhor caso possível.

**Divisões por valores quase nulos.** Uma variação percentual calculada sobre uma base muito pequena produz números enormes: passar de 2 para 50 vendas é um aumento de 2.400%. É o comportamento de um denominador perto de zero, e por isso convém exigir um volume mínimo antes de mostrar o indicador.
