---
title: "Translação e rotação de eixos"
summary: "Como mudar o sistema de coordenadas para simplificar a equação de uma cônica deslocada ou inclinada."
estimatedMinutes: 50
requires:
  - algebra-vetorial/dependencia-linear-e-bases
  - algebra-vetorial/conicas
references:
  - author: STEINBRUCH, Alfredo; WINTERLE, Paulo
    title: Geometria analítica
    publisher: Pearson Makron Books
    year: 1987
  - author: SIMMONS
    title: Cálculo com geometria analítica, v. 2
    publisher: Pearson Makron Books
    year: 2005
---

## Explicação

A equação $$4x^2 + 9y^2 - 16x + 18y - 11 = 0$$ não se parece com nenhuma das formas reduzidas do tópico anterior. Mas a curva é uma elipse comum, que só não está centrada na origem. Em vez de mover a curva, podemos mover os eixos: escolher um sistema de coordenadas em que ela fique simples. A curva é a mesma, e só a descrição muda.

### Translação de eixos

Coloque uma nova origem no ponto $$O' = (h, k)$$, mantendo as direções dos eixos. Se um ponto tem coordenadas $$(x, y)$$ no sistema antigo e $$(x', y')$$ no novo, então

$$
x = x' + h, \qquad y = y' + k
$$

ou, isolando as novas, $$x' = x - h$$ e $$y' = y - k$$. Por exemplo, com a nova origem em $$(3, -1)$$, o ponto $$(5, 2)$$ passa a ter coordenadas $$(5 - 3,\ 2 + 1) = (2, 3)$$.

Na elipse e na hipérbole, a translação elimina os termos de primeiro grau, aqueles com $$x$$ e $$y$$ sem expoente. Na parábola, um deles permanece, como o $$y'$$ de $$y' = x'^2$$. Completar quadrados mostra qual é a nova origem.

**Exemplo resolvido.** Simplifique $$4x^2 + 9y^2 - 16x + 18y - 11 = 0$$.

1. Agrupe e coloque em evidência os coeficientes dos quadrados: $$4(x^2 - 4x) + 9(y^2 + 2y) = 11$$.
2. Complete quadrados. Dentro do primeiro parêntese, some 4, o que acrescenta $$4 \cdot 4 = 16$$. Dentro do segundo, some 1, o que acrescenta $$9 \cdot 1 = 9$$:

$$
4(x - 2)^2 + 9(y + 1)^2 = 11 + 16 + 9 = 36
$$

3. Com $$x' = x - 2$$ e $$y' = y + 1$$, divida por 36:

$$
\frac{x'^2}{9} + \frac{y'^2}{4} = 1
$$

É uma elipse com centro em $$(2, -1)$$ e semieixos 3 e 2. Como $$c^2 = 9 - 4 = 5$$, os focos no sistema novo são $$(\pm\sqrt{5}, 0)$$. De volta ao sistema original, são $$(2 \pm \sqrt{5}, -1)$$.

### Rotação de eixos

Agora mantenha a origem e gire os eixos de um ângulo $$\theta$$ no sentido anti-horário. Os novos eixos têm as direções dos vetores unitários $$(\cos\theta, \operatorname{sen}\theta)$$ e $$(-\operatorname{sen}\theta, \cos\theta)$$, que formam uma base ortonormal. As coordenadas se relacionam por

$$
\begin{cases} x = x'\cos\theta - y'\operatorname{sen}\theta \\ y = x'\operatorname{sen}\theta + y'\cos\theta \end{cases}
\qquad
\begin{cases} x' = x\cos\theta + y\operatorname{sen}\theta \\ y' = -x\operatorname{sen}\theta + y\cos\theta \end{cases}
$$

O segundo sistema é o produto escalar do ponto por cada novo vetor unitário, como em toda base ortonormal.

A rotação serve para eliminar o termo $$xy$$, que indica uma cônica inclinada em relação aos eixos.

**Exemplo resolvido.** Que curva é $$xy = 2$$?

Gire os eixos de $$45°$$, com $$\cos\theta = \operatorname{sen}\theta = \frac{1}{\sqrt{2}}$$:

$$
xy = \frac{x' - y'}{\sqrt{2}} \cdot \frac{x' + y'}{\sqrt{2}} = \frac{x'^2 - y'^2}{2}
$$

A equação fica $$x'^2 - y'^2 = 4$$, ou $$\frac{x'^2}{4} - \frac{y'^2}{4} = 1$$. É uma hipérbole com vértices a distância 2 da origem, sobre a reta $$y = x$$. O gráfico de $$y = \frac{2}{x}$$, que você conhece da escola, é uma hipérbole girada.

### Qual ângulo usar

Na equação geral $$Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$$, com $$B \neq 0$$, o termo $$x'y'$$ desaparece quando

$$
\cot 2\theta = \frac{A - C}{B}
$$

Se $$A = C$$, a cotangente é zero e $$\theta = 45°$$. Sempre dá para escolher $$\theta$$ entre $$0°$$ e $$90°$$.

**Exemplo resolvido.** Simplifique $$5x^2 - 6xy + 5y^2 = 8$$.

1. Como $$A = C = 5$$, $$\theta = 45°$$.
2. Pela substituição, $$xy = \frac{x'^2 - y'^2}{2}$$ e $$x^2 + y^2 = x'^2 + y'^2$$, porque a rotação não altera a distância até a origem.
3. Substituindo:

$$
5(x'^2 + y'^2) - 3(x'^2 - y'^2) = 2x'^2 + 8y'^2 = 8
$$

4. Dividindo por 8, $$\frac{x'^2}{4} + y'^2 = 1$$: uma elipse com semieixos 2 e 1, com o eixo maior sobre a reta $$y = x$$.

### Reconhecer sem girar

O número $$B^2 - 4AC$$ não muda quando os eixos giram. Por isso, ele identifica o tipo da curva já na equação original, salvo casos degenerados:

| $$B^2 - 4AC$$ | Tipo                                                 |
| ------------- | ---------------------------------------------------- |
| negativo      | elipse (ou circunferência, se $$A = C$$ e $$B = 0$$) |
| zero          | parábola                                             |
| positivo      | hipérbole                                            |

No último exemplo, $$36 - 100 = -64 < 0$$, uma elipse. Na forma girada, $$0 - 4 \cdot 2 \cdot 8 = -64$$, o mesmo valor. A soma $$A + C$$ também se conserva: $$5 + 5 = 2 + 8$$. Esses dois números servem para conferir suas contas.

Quando a equação tem termo $$xy$$ e termos de primeiro grau, gire primeiro para eliminar $$xy$$ e depois translade completando quadrados.

## Erros comuns

### Esquecer o coeficiente ao completar o quadrado

Em $$4(x^2 - 4x)$$, somar 4 dentro do parêntese acrescenta 16 à equação, porque tudo está multiplicado por 4. Somar só 4 do outro lado é um erro comum nessas contas.

### Inverter o sinal da nova origem

De $$(x - 2)^2$$ e $$(y + 1)^2$$, a nova origem é $$(2, -1)$$. As fórmulas são $$x' = x - h$$ e $$y' = y - k$$, então $$y + 1$$ corresponde a $$k = -1$$.

### Misturar girar os eixos com girar o ponto

Girar os eixos de $$90°$$ no sentido anti-horário leva as coordenadas de $$(3, 4)$$ a $$(4, -3)$$. Girar o **ponto** do mesmo ângulo, com eixos fixos, leva a $$(-4, 3)$$. São operações inversas. Antes de escolher a fórmula, decida quem se move.

### Dar a resposta no sistema errado

Focos e vértices calculados na equação simplificada estão nas coordenadas novas. Se a pergunta é sobre a curva original, converta de volta com as fórmulas de $$x$$ e $$y$$.

## No dia a dia das empresas

**Girar em torno de um ponto.** Ferramentas de desenho giram uma figura em torno do centro dela, e não da origem da tela. O código translada para que o centro vire a origem, gira e desfaz a translação. Em CSS, a propriedade `transform-origin` define esse ponto.

**Coordenadas locais.** Para saber se um clique caiu dentro de um retângulo inclinado, é mais simples converter o clique para o sistema do retângulo. Nesse sistema, os lados são paralelos aos eixos, e o teste se resume a duas comparações por coordenada.

**Eixos que explicam os dados.** Uma nuvem de pontos com duas medidas relacionadas costuma ter formato alongado e inclinado. A análise de componentes principais gira os eixos para alinhá-los com esse alongamento. É a mesma ideia usada para eliminar o termo $$xy$$, e você a reencontrará em Álgebra Linear.
