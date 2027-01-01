---
title: Regra de L'Hôpital no cálculo de limites
summary: Como usar derivadas para resolver limites indeterminados, quando a regra não pode ser aplicada e como comparar a velocidade de crescimento de funções.
estimatedMinutes: 50
requires:
  - calculo-diferencial-e-integral-1/confronto-e-infinito
  - calculo-diferencial-e-integral-1/derivadas-composta-e-inversa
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

Qual cresce mais depressa, $$\ln x$$ ou $$\sqrt{x}$$? Para comparar, olhamos o quociente $$\frac{\ln x}{\sqrt{x}}$$ quando $$x \to \infty$$. Ele tem a forma $$\frac{\infty}{\infty}$$, e não há o que fatorar nem um conjugado que ajude. A regra de L'Hôpital troca o quociente das funções pelo quociente das derivadas.

### A regra

Suponha que $$f$$ e $$g$$ sejam deriváveis perto de $$a$$, com $$g'(x) \ne 0$$ perto de $$a$$ (exceto talvez em $$a$$). Se

1. $$\frac{f(x)}{g(x)}$$ tem a forma $$\frac{0}{0}$$ ou $$\frac{\pm\infty}{\pm\infty}$$ quando $$x \to a$$; e
2. $$\lim_{x \to a} \frac{f'(x)}{g'(x)}$$ existe ou é $$\infty$$ ou $$-\infty$$,

então

$$
\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}
$$

Vale também para limites laterais e para $$x \to \pm\infty$$.

Por que funciona no caso $$\frac{0}{0}$$? Perto de $$a$$, cada função é quase igual à sua tangente. Se $$f(a) = g(a) = 0$$, então $$f(x) \approx f'(a)(x - a)$$ e $$g(x) \approx g'(a)(x - a)$$. No quociente, $$(x - a)$$ se cancela, e resta a razão entre as inclinações. Essa é a ideia, e não a prova completa.

### Os casos diretos

**Exemplo 1.** $$\lim_{x \to 0} \frac{e^x - 1}{x}$$. A substituição dá $$\frac{0}{0}$$, então a regra pode ser usada. Derivando em cima e embaixo, **separadamente**:

$$
\lim_{x \to 0} \frac{e^x}{1} = 1
$$

**Exemplo 2.** Voltemos ao problema inicial, com a forma $$\frac{\infty}{\infty}$$:

$$
\lim_{x \to \infty} \frac{\ln x}{\sqrt{x}}
= \lim_{x \to \infty} \frac{\frac{1}{x}}{\frac{1}{2\sqrt{x}}}
= \lim_{x \to \infty} \frac{2\sqrt{x}}{x}
= \lim_{x \to \infty} \frac{2}{\sqrt{x}} = 0
$$

A raiz cresce mais depressa. Simplificar antes de continuar evita contas inúteis.

**Exemplo 3: usar mais de uma vez.** $$\lim_{x \to 0} \frac{1 - \cos x}{x^2}$$ tem a forma $$\frac{0}{0}$$. A regra leva a $$\frac{\operatorname{sen} x}{2x}$$, que ainda é $$\frac{0}{0}$$. Aplicando de novo:

$$
\lim_{x \to 0} \frac{\cos x}{2} = \frac{1}{2}
$$

**Verifique a forma antes de cada aplicação.** Quando a indeterminação some, pare e substitua.

### Transformar outras indeterminações

A regra só aceita quocientes. As outras formas precisam ser reescritas.

**Produto,** $$0 \cdot \infty$$. Passe um dos fatores para o denominador.

**Exemplo 4.** $$\lim_{x \to 0^+} x \ln x$$. Como $$x = \frac{1}{1/x}$$:

$$
\lim_{x \to 0^+} \frac{\ln x}{\frac{1}{x}}
= \lim_{x \to 0^+} \frac{\frac{1}{x}}{-\frac{1}{x^2}}
= \lim_{x \to 0^+} (-x) = 0
$$

**Diferença,** $$\infty - \infty$$. Reduza ao mesmo denominador.

**Exemplo 5.** $$\lim_{x \to 0^+} \left(\frac{1}{x} - \frac{1}{\operatorname{sen} x}\right) = \lim_{x \to 0^+} \frac{\operatorname{sen} x - x}{x \operatorname{sen} x}$$, agora com a forma $$\frac{0}{0}$$. Uma aplicação dá

$$
\frac{\cos x - 1}{\operatorname{sen} x + x \cos x},
$$

ainda $$\frac{0}{0}$$. Outra aplicação dá

$$
\frac{-\operatorname{sen} x}{2\cos x - x \operatorname{sen} x} \to \frac{0}{2} = 0
$$

**Potência,** $$1^\infty$$, $$0^0$$ ou $$\infty^0$$. Use $$\ln$$ para trazer o expoente para baixo.

**Exemplo 6.** $$\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x$$. Seja $$y$$ a expressão. Então $$\ln y = x \ln\left(1 + \frac{1}{x}\right)$$, da forma $$\infty \cdot 0$$. Com $$u = \frac{1}{x} \to 0^+$$, isso é

$$
\lim_{u \to 0^+} \frac{\ln(1 + u)}{u} = \lim_{u \to 0^+} \frac{\frac{1}{1 + u}}{1} = 1
$$

Logo $$\ln y \to 1$$ e $$y \to e^1 = e$$. Não se esqueça de voltar do logaritmo no fim.

### Hierarquia de crescimento

Aplicando a regra duas vezes:

$$
\lim_{x \to \infty} \frac{x^2}{e^x} = \lim_{x \to \infty} \frac{2x}{e^x} = \lim_{x \to \infty} \frac{2}{e^x} = 0
$$

O mesmo ocorre com qualquer potência no lugar do 2. Para valores grandes, cada função desta lista fica desprezível perto da seguinte:

$$
\ln n, \quad \sqrt{n}, \quad n, \quad n \ln n, \quad n^2, \quad n^3, \quad 2^n
$$

"Grandes" é a palavra importante: $$n^{100}$$ supera $$2^n$$ para $$n = 100$$, mas acaba perdendo.

### Quando a regra não ajuda

Se o quociente das derivadas não tem limite, nem finito nem infinito, a regra **não conclui nada**. Em $$\lim_{x \to \infty} \frac{x + \operatorname{sen} x}{x}$$, ela leva a $$1 + \cos x$$, que oscila. Mas o limite original existe: é $$1 + \frac{\operatorname{sen} x}{x} \to 1$$.

Além disso, em $$\frac{\sqrt{x^2 + 1}}{x}$$, com $$x \to \infty$$, a regra troca a fração por sua inversa, e depois a traz de volta. Dividir por $$x$$ dentro da raiz resolve em uma linha: $$\sqrt{1 + \frac{1}{x^2}} \to 1$$.

## Erros comuns

### Aplicar sem haver indeterminação

$$\lim_{x \to 1} \frac{x^2 + 1}{x + 1} = \frac{2}{2} = 1$$, por substituição. Quem deriva sem verificar encontra $$\frac{2x}{1} \to 2$$, um valor errado. Substitua sempre primeiro.

### Usar a regra do quociente

L'Hôpital deriva o numerador e o denominador em separado: $$\frac{f'}{g'}$$. A regra do quociente serve para achar a derivada de $$\frac{f}{g}$$, que é outra pergunta.

### Derivar um produto como se fosse quociente

Em $$x \ln x$$, derivar cada fator e obter $$1 \cdot \frac{1}{x}$$ não tem justificativa. Transforme em fração antes. E escolha bem o fator que desce: com $$\frac{x}{1/\ln x}$$, a derivada fica pior.

### Parar no logaritmo

No Exemplo 6, responder 1 é dar o limite de $$\ln y$$. O pedido era o de $$y$$, que é $$e^1$$.

## No dia a dia das empresas

**Comparar algoritmos.** Para saber se $$n \ln n$$ ou $$n^2$$ é melhor em grande escala, calcula-se o limite do quociente: $$\frac{\ln n}{n} \to 0$$. É a justificativa de se preferir uma ordenação $$O(n \log n)$$ para listas grandes. O limite nada diz sobre listas pequenas, em que constantes e memória pesam mais.

**Força bruta em senhas.** O número de senhas possíveis cresce de forma exponencial com o comprimento. Aumentar em um caractere multiplica o trabalho do atacante, enquanto um computador duas vezes mais rápido só o divide por 2.

**Uso indireto.** Quase ninguém aplica L'Hôpital em uma tarefa comum de programação. O que fica é a noção de quem domina quem no longo prazo, útil para ler análises de desempenho e para desconfiar de testes feitos só com poucos dados.
