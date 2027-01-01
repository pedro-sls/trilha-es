---
title: "Cônicas: circunferência, elipse, hipérbole e parábola"
summary: "Como definir cada cônica por distâncias, reconhecer sua equação reduzida e encontrar focos, vértices e assíntotas."
estimatedMinutes: 60
requires:
  - algebra-vetorial/norma-e-angulo
  - algebra-vetorial/distancias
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

Uma antena parabólica concentra em um ponto os sinais que chegam de muito longe. Um planeta gira em torno do Sol em uma órbita levemente achatada. O contorno de um botão redondo na tela é formado pelos pontos a certa distância do centro. Essas três curvas são da mesma família, e todas podem ser descritas com uma única ferramenta que você já tem: a distância entre dois pontos.

O nome **cônicas** vem de outra origem comum: elas aparecem quando um plano que não passa pelo vértice corta um cone duplo. Conforme a inclinação do plano, o corte é uma circunferência, uma elipse, uma parábola ou uma hipérbole. Aqui, vamos defini-las no plano, por distâncias, com os eixos paralelos aos eixos coordenados.

### Circunferência

É o conjunto dos pontos que estão a uma distância fixa $$r$$, o **raio**, de um ponto fixo $$C = (h, k)$$, o **centro**. Elevando a distância ao quadrado:

$$
(x - h)^2 + (y - k)^2 = r^2
$$

Muitas vezes, a equação aparece desenvolvida, e é preciso **completar quadrados**.

**Exemplo resolvido.** Encontre centro e raio de $$x^2 + y^2 - 6x + 4y - 12 = 0$$.

1. Agrupe: $$(x^2 - 6x) + (y^2 + 4y) = 12$$.
2. A metade de $$-6$$ é $$-3$$, cujo quadrado é 9. A metade de 4 é 2, cujo quadrado é 4. Some 9 e 4 aos **dois** lados: $$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 25$$.
3. Fatore: $$(x - 3)^2 + (y + 2)^2 = 25$$.

O centro é $$(3, -2)$$, e o raio é 5.

### Elipse

É o conjunto dos pontos cuja **soma** das distâncias a dois pontos fixos, os **focos**, é constante e igual a $$2a$$, um valor maior que a distância entre os focos. Você pode desenhá-la com um barbante preso em dois pregos: o lápis estica o barbante, e a soma nunca muda.

Com centro na origem e focos em $$(\pm c, 0)$$, a definição leva à equação reduzida

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a^2 = b^2 + c^2, \qquad a > b > 0
$$

- Os **vértices** no eixo maior são $$(\pm a, 0)$$, e no eixo menor, $$(0, \pm b)$$.
- A **excentricidade** é $$e = \frac{c}{a}$$, entre 0 e 1. Perto de 0, a elipse é quase uma circunferência. Perto de 1, é bem alongada.

Se o maior denominador estiver em $$y^2$$, o eixo maior é vertical, e os focos ficam no eixo $$y$$.

**Exemplo resolvido.** Em $$\frac{x^2}{25} + \frac{y^2}{9} = 1$$, temos $$a = 5$$ e $$b = 3$$. Então $$c^2 = 25 - 9 = 16$$ e $$c = 4$$. Os focos são $$(\pm 4, 0)$$, e $$e = \frac{4}{5}$$.

### Hipérbole

É o conjunto dos pontos cuja **diferença** das distâncias a dois focos, em módulo, é constante e igual a $$2a$$, um valor positivo e menor que a distância entre os focos. Ela tem dois ramos separados. Com focos em $$(\pm c, 0)$$:

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 + b^2
$$

- Os vértices são $$(\pm a, 0)$$. O termo **positivo** indica o eixo que a hipérbole corta.
- As **assíntotas** são as retas $$y = \pm\frac{b}{a}x$$, das quais os ramos se aproximam cada vez mais sem tocá-las.
- A excentricidade $$e = \frac{c}{a}$$ é maior que 1.

**Exemplo resolvido.** Em $$\frac{x^2}{9} - \frac{y^2}{16} = 1$$, temos $$a = 3$$, $$b = 4$$ e $$c = \sqrt{9 + 16} = 5$$. Os focos são $$(\pm 5, 0)$$, e as assíntotas, $$y = \pm\frac{4}{3}x$$.

Para achar as assíntotas sem decorar, troque o 1 por 0 e isole $$y$$: $$\frac{x^2}{9} = \frac{y^2}{16}$$ dá $$y = \pm\frac{4}{3}x$$.

### Parábola

É o conjunto dos pontos que estão à **mesma distância** de um ponto fixo, o **foco**, e de uma reta fixa que não passa por ele, a **diretriz**. Com vértice na origem:

| Equação       | Foco       | Diretriz   | Abertura ($$p > 0$$) |
| ------------- | ---------- | ---------- | -------------------- |
| $$x^2 = 4py$$ | $$(0, p)$$ | $$y = -p$$ | para cima            |
| $$y^2 = 4px$$ | $$(p, 0)$$ | $$x = -p$$ | para a direita       |

Se $$p$$ é negativo, a abertura se inverte. Alguns livros escrevem $$y^2 = 2px$$, e nesse caso $$p$$ é a distância do foco à diretriz. Verifique a convenção antes de usar uma fórmula pronta.

**Exemplo resolvido.** Em $$y^2 = 8x$$, temos $$4p = 8$$, então $$p = 2$$. O foco é $$(2, 0)$$, e a diretriz é $$x = -2$$. Teste com o ponto $$(2, 4)$$ da curva: a distância ao foco é 4, e a distância à diretriz é $$2 - (-2) = 4$$.

A parábola tem uma propriedade que explica as antenas: os raios que chegam paralelos ao eixo são refletidos para o foco.

### Como reconhecer

Para equações sem termo $$xy$$, olhe os coeficientes de $$x^2$$ e $$y^2$$:

| Coeficientes de $$x^2$$ e $$y^2$$ | Curva          |
| --------------------------------- | -------------- |
| iguais                            | circunferência |
| diferentes, com o mesmo sinal     | elipse         |
| sinais opostos                    | hipérbole      |
| um deles é zero                   | parábola       |

A tabela supõe que a equação não seja um caso **degenerado**. Por exemplo, $$x^2 + y^2 = 0$$ é só um ponto, $$x^2 + y^2 = -1$$ não tem pontos, $$x^2 - y^2 = 0$$ é um par de retas concorrentes, e $$x^2 = 4$$ é um par de retas paralelas.

## Erros comuns

### Trocar as relações entre a, b e c

Na elipse, $$a$$ é o maior: $$a^2 = b^2 + c^2$$. Na hipérbole, $$c$$ é o maior: $$c^2 = a^2 + b^2$$. A confusão se resolve com o desenho. Na elipse, os focos ficam **dentro**, antes dos vértices. Na hipérbole, ficam **depois** dos vértices.

### Supor que o eixo maior é sempre horizontal

Em $$\frac{x^2}{16} + \frac{y^2}{25} = 1$$, o maior denominador está em $$y^2$$. Logo, $$a = 5$$, e os focos são $$(0, \pm 3)$$. Na hipérbole, a regra é outra: o que decide é o sinal, e não o tamanho do denominador.

### Completar quadrado de um lado só

Ao somar 9 e 4 no lado esquerdo, some-os também no direito. Quem esquece encontra raio $$\sqrt{12}$$ no primeiro exemplo. Para conferir, desenvolva a resposta e compare com a equação dada.

### Ler o centro com o sinal errado

Em $$(x - 3)^2 + (y + 2)^2 = 25$$, o centro é $$(3, -2)$$. Ele é o ponto que zera os dois parênteses.

## No dia a dia das empresas

**Clique em botões redondos.** Para saber se um clique caiu dentro de um botão circular, compara-se $$(x - h)^2 + (y - k)^2$$ com $$r^2$$. Para uma forma elíptica, verifica-se se $$\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} \leq 1$$. Nenhum dos testes precisa de raiz quadrada.

**Desenho de curvas na web.** As instruções de caminhos do SVG incluem arcos de elipse, em que se informam os dois semieixos e a rotação. Entender os parâmetros evita ajustar números por tentativa.

**Localização por diferença de tempo.** Se dois receptores captam o mesmo sinal em instantes diferentes, a diferença entre as distâncias da fonte até eles é conhecida. A fonte está, então, em um ramo de hipérbole com focos nos receptores. Com um terceiro receptor, cruzam-se duas curvas para estimar a posição.
