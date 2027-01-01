---
title: Técnicas de integração
summary: Como escolher entre substituição, integração por partes, identidades trigonométricas e frações parciais.
estimatedMinutes: 70
requires:
  - calculo-diferencial-e-integral-1/integral-e-teorema-fundamental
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

Derivar é seguir regras: qualquer combinação de funções elementares deriváveis tem um caminho certo. Integrar é diferente. Não há regra direta para a integral de um produto, e $$\int 2x(x^2 + 1)^4\,dx$$ exige perceber uma estrutura. As técnicas deste tópico transformam uma integral desconhecida em uma da tabela. Em todas, a conferência é a mesma: derive a resposta.

### Substituição: a regra da cadeia ao contrário

Seja $$F$$ uma primitiva de $$f$$, isto é, $$F' = f$$. A regra da cadeia diz que $$\big(F(g(x))\big)' = F'(g(x)) \cdot g'(x)$$. Lendo da direita para a esquerda, com $$u = g(x)$$ e $$du = g'(x)\,dx$$:

$$
\int f(g(x))\,g'(x)\,dx = \int f(u)\,du
$$

Procure uma função de dentro cuja derivada também apareça, a menos de uma constante.

**Exemplo 1.** $$\int 2x(x^2 + 1)^4\,dx$$. Seja $$u = x^2 + 1$$. Então $$du = 2x\,dx$$, que está presente:

$$
\int u^4\,du = \frac{u^5}{5} + C = \frac{(x^2 + 1)^5}{5} + C
$$

**Exemplo 2: ajustar a constante.** $$\int x e^{x^2}\,dx$$. Com $$u = x^2$$, $$du = 2x\,dx$$, logo $$x\,dx = \frac{1}{2}du$$:

$$
\frac{1}{2}\int e^u\,du = \frac{1}{2}e^{x^2} + C
$$

Constantes podem entrar e sair da integral. Variáveis, não.

**Exemplo 3: integral definida.** $$\int_0^2 \frac{x}{x^2 + 1}\,dx$$. Com $$u = x^2 + 1$$ e $$x\,dx = \frac{1}{2}du$$, os limites também mudam: em $$x = 0$$, $$u = 1$$; em $$x = 2$$, $$u = 5$$.

$$
\frac{1}{2}\int_1^5 \frac{1}{u}\,du = \frac{1}{2}\Big[\ln\lvert u \rvert\Big]_1^5 = \frac{\ln 5}{2} \approx 0{,}80
$$

Depois de trocar os limites, não é preciso voltar para $$x$$.

Um caso rápido: $$\int f(ax + b)\,dx = \frac{1}{a}F(ax + b) + C$$, com $$a \ne 0$$. Assim, $$\int \cos 3x\,dx = \frac{\operatorname{sen} 3x}{3} + C$$.

### Integração por partes: a regra do produto ao contrário

Integrando os dois lados de $$(uv)' = u'v + uv'$$, com $$du = u'\,dx$$ e $$dv = v'\,dx$$, vem

$$
\int u\,dv = uv - \int v\,du
$$

Trocamos uma integral por outra, na esperança de que a nova seja mais simples. Escolha para $$u$$ algo que **simplifique ao derivar** e para $$dv$$ algo que você **saiba integrar**. Uma ordem que costuma funcionar para escolher $$u$$: logaritmos e trigonométricas inversas, depois potências de $$x$$, e por último exponenciais e trigonométricas.

**Exemplo 4.** $$\int x e^x\,dx$$. Escolha $$u = x$$ e $$dv = e^x\,dx$$. Então $$du = dx$$ e $$v = e^x$$:

$$
\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C = (x - 1)e^x + C
$$

**Exemplo 5.** $$\int \ln x\,dx$$. Parece não haver produto, mas existe um fator 1. Com $$u = \ln x$$ e $$dv = dx$$, temos $$du = \frac{1}{x}\,dx$$ e $$v = x$$:

$$
\int \ln x\,dx = x \ln x - \int x \cdot \frac{1}{x}\,dx = x \ln x - x + C
$$

Em integrais definidas, o termo $$uv$$ também é avaliado nos limites: $$\int_a^b u\,dv = \Big[uv\Big]_a^b - \int_a^b v\,du$$.

### Identidades trigonométricas

**Exemplo 6.** $$\int \operatorname{sen}^2 x\,dx$$. Não há um $$\cos x$$ para a substituição $$u = \operatorname{sen} x$$. Como $$\cos 2x = \cos^2 x - \operatorname{sen}^2 x = 1 - 2\operatorname{sen}^2 x$$, vale $$\operatorname{sen}^2 x = \frac{1 - \cos 2x}{2}$$, que elimina o quadrado:

$$
\int \frac{1 - \cos 2x}{2}\,dx = \frac{x}{2} - \frac{\operatorname{sen} 2x}{4} + C
$$

**Exemplo 7.** $$\int \operatorname{tg} x\,dx = \int \frac{\operatorname{sen} x}{\cos x}\,dx$$. Com $$u = \cos x$$, $$du = -\operatorname{sen} x\,dx$$, e o resultado é $$-\ln\lvert \cos x \rvert + C$$.

### Frações parciais

Serve para quocientes de polinômios com o denominador fatorado. A ideia é desfazer a soma de frações.

**Exemplo 8.** $$\int \frac{5x + 1}{(x - 1)(x + 2)}\,dx$$. Procuramos $$A$$ e $$B$$ tais que

$$
\frac{5x + 1}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}
$$

Multiplicando pelo denominador comum, $$5x + 1 = A(x + 2) + B(x - 1)$$. Sem denominadores, a igualdade vale para todo $$x$$, inclusive 1 e $$-2$$. Escolhemos então valores que anulam um termo:

- com $$x = 1$$: $$6 = 3A$$, logo $$A = 2$$;
- com $$x = -2$$: $$-9 = -3B$$, logo $$B = 3$$.

$$
\int \left(\frac{2}{x - 1} + \frac{3}{x + 2}\right)dx = 2\ln\lvert x - 1 \rvert + 3\ln\lvert x + 2 \rvert + C
$$

O método exige que o grau do numerador seja menor que o do denominador. Se não for, faça antes a divisão de polinômios. Fatores repetidos ou quadráticos sem raízes reais pedem outras formas de decomposição.

### Como escolher

| O que você vê                                    | Tente                            |
| ------------------------------------------------ | -------------------------------- |
| Está na tabela ou basta expandir                 | integrar direto                  |
| Uma função de dentro e a derivada dela           | substituição                     |
| Produto de tipos diferentes, como $$x \cos x$$   | partes                           |
| $$\ln x$$ ou $$\operatorname{arctg} x$$ sozinhos | partes, com $$dv = dx$$          |
| $$\operatorname{sen}^2 x$$ ou $$\cos^2 x$$       | fórmulas do ângulo duplo         |
| Quociente de polinômios                          | substituição ou frações parciais |

Algumas funções, como $$e^{-x^2}$$, têm primitiva, mas ela não pode ser escrita com funções elementares. Nesses casos, calcula-se a integral definida por aproximação numérica.

## Erros comuns

### Trocar x por u e esquecer o dx

Em $$\int (3x + 1)^5\,dx$$ com $$u = 3x + 1$$, escrever $$\int u^5\,du = \frac{u^6}{6}$$ perde um fator. Como $$du = 3\,dx$$, o certo é $$\frac{1}{3}\int u^5\,du = \frac{(3x + 1)^6}{18} + C$$.

### Manter os limites antigos depois da substituição

No Exemplo 3, usar 0 e 2 como limites de $$u$$ levaria a $$\ln 0$$, que não existe. Os limites são valores da variável de integração. Mude-os junto com ela, ou volte para $$x$$ antes de substituir.

### Integrar um produto fator por fator

$$\int x \cdot x\,dx = \frac{x^3}{3} + C$$, enquanto o produto das integrais daria $$\frac{x^2}{2} \cdot \frac{x^2}{2} = \frac{x^4}{4}$$. Não existe regra do produto para integrais. Expanda, substitua ou use partes.

### Escolher mal o u nas partes

Em $$\int x e^x\,dx$$, tomar $$u = e^x$$ e $$dv = x\,dx$$ leva a $$\frac{x^2}{2}e^x - \int \frac{x^2}{2}e^x\,dx$$. A igualdade é correta, mas a nova integral é pior. Se a integral complicou, inverta a escolha.

## No dia a dia das empresas

**Cálculo simbólico e numérico.** Bibliotecas como SymPy procuram a primitiva exata. Outras, como a SciPy, aproximam o valor da integral definida. Saber que certas primitivas não têm fórmula elementar explica por que a primeira abordagem às vezes devolve a integral sem resolver.

**Distribuição normal.** A curva em forma de sino, usada em estatística e em testes A/B (comparação de duas versões de um produto), envolve $$e^{-x^2/2}$$, que não tem primitiva elementar. Por isso as probabilidades vêm de tabelas ou funções prontas, calculadas por aproximação.

**Uso indireto.** Uma equipe de software quase nunca integra à mão. O treino ajuda em outra habilidade: reconhecer a estrutura de um problema e transformá-lo em outro já resolvido. Nas áreas de simulação, gráficos e aprendizado de máquina, a teoria aparece diretamente nos textos técnicos.
