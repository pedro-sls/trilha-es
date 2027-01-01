---
title: Derivadas das funções elementares, composta, inversa e trigonométricas inversas
summary: A tabela de derivadas, a regra da cadeia, a derivada da função inversa e a derivação implícita.
estimatedMinutes: 70
requires:
  - calculo-diferencial-e-integral-1/conceito-de-derivada
  - calculo-diferencial-e-integral-1/funcoes-invertiveis
  - calculo-diferencial-e-integral-1/confronto-e-infinito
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

O consumo de um servidor depende do número de acessos, e o número de acessos depende da hora. Se o consumo sobe 2 watts por acesso e há 30 acessos a mais por minuto, o consumo sobe $$2 \cdot 30 = 60$$ watts por minuto. As taxas se multiplicaram. Essa é a **regra da cadeia**, a principal regra deste tópico. Antes, precisamos da tabela básica.

### Derivadas das funções elementares

| Função       | Derivada              | Função                   | Derivada                       |
| ------------ | --------------------- | ------------------------ | ------------------------------ |
| $$e^x$$      | $$e^x$$               | $$\operatorname{sen} x$$ | $$\cos x$$                     |
| $$a^x$$      | $$a^x \ln a$$         | $$\cos x$$               | $$-\operatorname{sen} x$$      |
| $$\ln x$$    | $$\frac{1}{x}$$       | $$\operatorname{tg} x$$  | $$\sec^2 x$$                   |
| $$\log_a x$$ | $$\frac{1}{x \ln a}$$ | $$\sec x$$               | $$\sec x \operatorname{tg} x$$ |

Aqui, $$\sec x = \frac{1}{\cos x}$$. A exponencial de base $$e$$ é igual à própria derivada, e por isso essa base é a preferida no Cálculo.

De onde vem a derivada do seno? Da definição e da fórmula de $$\operatorname{sen}(x + h)$$:

$$
\frac{\operatorname{sen}(x + h) - \operatorname{sen} x}{h}
= \frac{\operatorname{sen} x \cos h + \operatorname{sen} h \cos x - \operatorname{sen} x}{h}
= \operatorname{sen} x \cdot \frac{\cos h - 1}{h} + \cos x \cdot \frac{\operatorname{sen} h}{h}
$$

Quando $$h \to 0$$, a primeira fração tende a 0 e a segunda, a 1. Sobra $$\cos x$$. A derivada da tangente sai da regra do quociente aplicada a $$\frac{\operatorname{sen} x}{\cos x}$$.

### Regra da cadeia

Se $$g$$ é derivável em $$x$$ e $$f$$ é derivável em $$g(x)$$, a derivada de $$y = f(g(x))$$ é

$$
y' = f'(g(x)) \cdot g'(x)
$$

Em palavras: derive a função de fora **mantendo a de dentro intacta** e multiplique pela derivada da de dentro. Com $$u = g(x)$$, a regra se escreve $$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$$.

**Exemplo 1.** $$y = (3x^2 + 1)^5$$. Fora: $$u^5$$. Dentro: $$u = 3x^2 + 1$$.

$$
y' = 5(3x^2 + 1)^4 \cdot 6x = 30x(3x^2 + 1)^4
$$

**Exemplo 2.** Compare quatro casos:

| Função                      | De dentro                | Derivada                          |
| --------------------------- | ------------------------ | --------------------------------- |
| $$e^{-x^2}$$                | $$-x^2$$                 | $$-2x e^{-x^2}$$                  |
| $$\ln(x^2 + 1)$$            | $$x^2 + 1$$              | $$\frac{2x}{x^2 + 1}$$            |
| $$\operatorname{sen}(x^2)$$ | $$x^2$$                  | $$2x \cos(x^2)$$                  |
| $$\operatorname{sen}^2 x$$  | $$\operatorname{sen} x$$ | $$2 \operatorname{sen} x \cos x$$ |

As duas últimas são parecidas, mas a ordem da composição é diferente: $$\operatorname{sen}^2 x$$ significa $$(\operatorname{sen} x)^2$$, em que o quadrado está por fora.

**Exemplo 3: cadeia com produto.** $$y = x^2 e^{-3x}$$. É um produto, e o segundo fator é uma composta com derivada $$-3e^{-3x}$$:

$$
y' = 2x e^{-3x} + x^2 \cdot (-3e^{-3x}) = x e^{-3x}(2 - 3x)
$$

### Derivada da função inversa

Se $$f$$ é derivável e invertível em um intervalo, com $$f(a) = b$$ e $$f'(a) \ne 0$$, então

$$
(f^{-1})'(b) = \frac{1}{f'(a)}
$$

A razão é geométrica: refletir na reta $$y = x$$ troca a variação vertical pela horizontal, e a inclinação vira sua inversa. Algebricamente, derivando $$f(f^{-1}(x)) = x$$ com a regra da cadeia, vem $$f'(f^{-1}(x)) \cdot (f^{-1})'(x) = 1$$. Em $$x = b$$, temos $$f^{-1}(b) = a$$, e basta isolar.

**Exemplo 4.** $$f(x) = x^3 + x$$ é estritamente crescente. Quanto vale $$(f^{-1})'(2)$$? Procure a entrada com saída 2: $$f(1) = 2$$, então $$a = 1$$. Como $$f'(x) = 3x^2 + 1$$, $$f'(1) = 4$$. A resposta é $$\frac{1}{4}$$. Nem foi preciso achar a fórmula da inversa.

**Exemplo 5.** Derivada de $$y = \ln x$$. Por definição, $$e^y = x$$. Derivando os dois lados em relação a $$x$$, $$e^y \cdot y' = 1$$. Logo $$y' = \frac{1}{e^y} = \frac{1}{x}$$.

### Trigonométricas inversas

Seja $$y = \operatorname{arcsen} x$$. Então $$\operatorname{sen} y = x$$, com $$y$$ entre $$-\frac{\pi}{2}$$ e $$\frac{\pi}{2}$$. Derivando, $$\cos y \cdot y' = 1$$. Nesse intervalo o cosseno não é negativo, então $$\cos y = \sqrt{1 - \operatorname{sen}^2 y} = \sqrt{1 - x^2}$$. Do mesmo modo se obtêm as outras; para o arco tangente, usa-se $$1 + \operatorname{tg}^2 y = \sec^2 y$$:

$$
(\operatorname{arcsen} x)' = \frac{1}{\sqrt{1 - x^2}}
\qquad
(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}
\qquad
(\operatorname{arctg} x)' = \frac{1}{1 + x^2}
$$

As duas primeiras valem para $$-1 < x < 1$$. Com a cadeia, $$(\operatorname{arctg} 2x)' = \frac{2}{1 + 4x^2}$$, pois $$(2x)^2 = 4x^2$$.

### Derivação implícita

A equação $$x^2 + y^2 = 25$$ não está na forma $$y = f(x)$$, mas perto de cada ponto com $$y \ne 0$$ ela define $$y$$ como função de $$x$$. Derivamos os dois lados lembrando que $$y$$ depende de $$x$$. Pela cadeia, $$(y^2)' = 2y \cdot y'$$:

$$
2x + 2y \cdot y' = 0
\quad\Longrightarrow\quad
y' = -\frac{x}{y}
$$

No ponto $$(3, 4)$$, a inclinação é $$-\frac{3}{4}$$, e a tangente é $$y = 4 - \frac{3}{4}(x - 3)$$. O resultado confere com a geometria: o raio até $$(3, 4)$$ tem inclinação $$\frac{4}{3}$$, e a tangente é perpendicular a ele.

## Erros comuns

### Esquecer a derivada de dentro

Escrever $$(\cos 3x)' = -\operatorname{sen} 3x$$ perde o fator 3. O correto é $$-3 \operatorname{sen} 3x$$. Intuição: $$\cos 3x$$ oscila três vezes mais depressa, então sua taxa é três vezes maior. Sempre que o argumento não for só $$x$$, pergunte qual é a derivada dele.

### Derivar as duas funções ao mesmo tempo

Em $$(3x^2 + 1)^5$$, escrever $$5(6x)^4$$ troca o interior pela derivada dele. O interior fica como está dentro da potência, e a derivada dele entra como fator separado.

### Usar a regra da potência na exponencial

$$(2^x)'$$ não é $$x \cdot 2^{x-1}$$. Essa regra exige expoente constante. Aqui o expoente é a variável, e a derivada é $$2^x \ln 2$$.

### Inverter no ponto errado

Em $$(f^{-1})'(2)$$, calcular $$\frac{1}{f'(2)}$$ está errado. O 2 é uma **saída** de $$f$$. Encontre antes a entrada que o produz, como no Exemplo 4.

## No dia a dia das empresas

**Retropropagação em redes neurais.** Uma rede é uma composição de muitas funções. Para saber como cada parâmetro afeta o erro final, o treino aplica a regra da cadeia camada por camada, do fim para o começo. Bibliotecas como PyTorch fazem isso de forma automática.

**A função sigmoide.** $$\sigma(x) = \frac{1}{1 + e^{-x}}$$ leva qualquer número ao intervalo $$(0, 1)$$ e é usada para representar probabilidades. Sua derivada é $$\sigma(x)(1 - \sigma(x))$$, com máximo $$\frac{1}{4}$$. Em redes profundas, multiplicar muitos fatores assim deixa o produto quase nulo, um motivo conhecido para se preferirem outras funções nas camadas internas.

**Animações.** Funções de suavização controlam a posição de um elemento ao longo do tempo. Se a duração cai pela metade, a posição passa a ser $$f(2t)$$, e a velocidade, $$2f'(2t)$$: o dobro, pela regra da cadeia.
