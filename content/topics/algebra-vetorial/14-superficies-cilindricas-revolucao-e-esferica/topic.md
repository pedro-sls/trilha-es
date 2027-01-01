---
title: "Superfícies cilíndricas, de revolução e esférica"
summary: "Como reconhecer e escrever equações de cilindros, de superfícies geradas por rotação e de esferas."
estimatedMinutes: 50
requires:
  - algebra-vetorial/planos
  - algebra-vetorial/distancias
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

Um copo, um cano e uma bola podem ser modelados com milhares de triângulos ou com uma única equação curta. A equação ocupa pouca memória e permite calcular com exatidão onde um raio de luz toca o objeto. Vamos ver três maneiras de criar superfícies: arrastar uma curva, girar uma curva e fixar a distância a um ponto.

Uma **superfície** é, em geral, o conjunto dos pontos $$(x, y, z)$$ que satisfazem uma equação. O plano é o caso mais simples, com uma equação do primeiro grau.

### Superfícies cilíndricas

Uma **superfície cilíndrica** é gerada por uma reta que se move paralela a uma direção fixa, sempre tocando uma curva. A curva é a **diretriz**, e cada posição da reta é uma **geratriz**. O cano é o exemplo mais conhecido, com uma circunferência como diretriz, mas qualquer curva plana serve, desde que a reta não seja paralela ao plano da curva.

Quando as geratrizes são paralelas a um eixo coordenado, a equação tem uma marca visível: **a variável desse eixo não aparece**. Se um ponto satisfaz a equação, todos os que estão acima e abaixo dele nessa direção também satisfazem.

| Equação no espaço                     | Superfície                  | Geratrizes paralelas a |
| ------------------------------------- | --------------------------- | ---------------------- |
| $$x^2 + y^2 = 4$$                     | cilindro circular de raio 2 | eixo $$z$$             |
| $$\frac{x^2}{9} + \frac{z^2}{4} = 1$$ | cilindro elíptico           | eixo $$y$$             |
| $$z = y^2$$                           | cilindro parabólico         | eixo $$x$$             |

As geratrizes também podem ser inclinadas. **Exemplo resolvido.** A diretriz é a circunferência $$x^2 + y^2 = 4$$ no plano $$z = 0$$, e as geratrizes têm a direção $$\vec{v} = (1, 0, 1)$$. Qual é a equação?

1. Tome um ponto $$P = (x, y, z)$$ da superfície. Volte pela geratriz até o plano $$z = 0$$: $$P - z\vec{v} = (x - z,\ y,\ 0)$$.
2. Esse ponto está na diretriz, então $$(x - z)^2 + y^2 = 4$$.

### Superfícies de revolução

Uma **superfície de revolução** é gerada pela rotação de uma curva plana em torno de uma reta do mesmo plano, o **eixo**. Um torno de oleiro produz superfícies desse tipo.

Ao girar em torno do eixo $$z$$, cada ponto descreve uma circunferência horizontal. O que se conserva é a altura $$z$$ e a distância até o eixo, que é $$\sqrt{x^2 + y^2}$$. Daí vem a regra: se a curva está no plano $$yz$$, com equação em $$y$$ e $$z$$, troque $$y$$ por $$\pm\sqrt{x^2 + y^2}$$, isto é, $$y^2$$ por $$x^2 + y^2$$. **A variável do eixo de rotação não muda.**

**Exemplo resolvido.** Gire a parábola $$z = y^2$$ em torno do eixo $$z$$. Trocando $$y^2$$ por $$x^2 + y^2$$:

$$
z = x^2 + y^2
$$

É um **paraboloide circular**, a forma das antenas parabólicas.

**Exemplo resolvido.** Gire a reta $$z = 2y$$ em torno do eixo $$z$$. Eleve ao quadrado antes de trocar: $$z^2 = 4y^2$$ vira

$$
z^2 = 4(x^2 + y^2)
$$

É um **cone** circular duplo, com vértice na origem.

O eixo faz diferença. Se a parábola $$z = y^2$$ girar em torno do eixo $$y$$, a variável preservada é $$y$$, e a trocada é $$z$$. A equação $$z = y^2$$ vira $$z^2 = y^4$$ e, com $$z^2$$ trocado por $$x^2 + z^2$$, chegamos a $$x^2 + z^2 = y^4$$. É outra superfície.

### Superfície esférica

A **superfície esférica** de centro $$C = (x_0, y_0, z_0)$$ e raio $$r$$ é o conjunto dos pontos à distância $$r$$ de $$C$$:

$$
(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2 = r^2
$$

Ela também é uma superfície de revolução: basta girar uma circunferência em torno de um diâmetro.

**Exemplo resolvido.** Centro e raio de $$x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$$:

1. Complete os três quadrados, somando $$1 + 4 + 9$$ aos dois lados.
2. Como $$2 + 14 = 16$$, a equação fica:

   $$
   (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16
   $$

O centro é $$(1, -2, 3)$$, e o raio é 4. Se o lado direito fosse zero, a equação representaria só um ponto. Se fosse negativo, nenhum ponto.

### Esfera e plano

Compare a distância $$d$$ do centro ao plano com o raio $$r$$:

- $$d > r$$: não há ponto comum;
- $$d = r$$: o plano é **tangente** e toca a esfera em um ponto;
- $$d < r$$: a interseção é uma circunferência de raio $$\sqrt{r^2 - d^2}$$.

**Exemplo resolvido.** Para a esfera anterior e o plano $$2x - 2y + z - 3 = 0$$:

$$
d = \frac{\lvert 2 + 4 + 3 - 3 \rvert}{\sqrt{4 + 4 + 1}} = \frac{6}{3} = 2 < 4
$$

A interseção é uma circunferência de raio $$\sqrt{16 - 4} = 2\sqrt{3}$$.

No ponto de tangência, o raio é perpendicular ao plano. Por isso, o vetor do centro até o ponto $$A$$ é uma normal do plano tangente à esfera em $$A$$.

## Erros comuns

### Ver uma curva onde há uma superfície

No plano, $$x^2 + y^2 = 4$$ é uma circunferência. No espaço, é um cilindro que se estende sem fim nos dois sentidos do eixo $$z$$. Para descrever só a circunferência no espaço, é preciso acrescentar outra equação, como $$z = 0$$.

### Trocar a variável do eixo de rotação

Girando em torno do eixo $$z$$, a altura $$z$$ fica como está, e quem muda é a outra variável. Antes de substituir, pergunte: o que cada ponto conserva enquanto gira?

### Substituir sem elevar ao quadrado

Em $$z = 2y$$, trocar $$y$$ por $$\sqrt{x^2 + y^2}$$ dá $$z = 2\sqrt{x^2 + y^2}$$, que é só a metade de cima do cone. A reta tem pontos com $$y$$ negativo, que geram a metade de baixo. Eleve ao quadrado para obter as duas.

### Confundir raio com raio ao quadrado

Em $$(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16$$, o raio é 4. O lado direito é $$r^2$$.

## No dia a dia das empresas

**Volumes de colisão.** Jogos envolvem personagens e objetos em esferas ou cilindros invisíveis. Duas esferas se tocam quando a distância entre os centros é menor ou igual à soma dos raios. É um teste muito mais barato que comparar todos os triângulos dos dois modelos.

**Modelagem por revolução.** Programas de modelagem 3D têm uma ferramenta que gira um perfil em torno de um eixo. A pessoa desenha metade do contorno de uma garrafa, e o programa gera a malha calculando, para cada ângulo, os pontos da circunferência com raio igual à distância até o eixo.

**Traçado de raios em esferas.** Substituir as equações paramétricas de um raio na equação da esfera leva a uma equação do segundo grau em $$t$$. Sem raiz real, o raio não acerta a esfera. Com duas raízes positivas, a menor é o ponto de entrada.
