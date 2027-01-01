---
title: "Distâncias entre pontos, retas e planos"
summary: "Como calcular a menor distância entre pontos, retas e planos usando projeções, áreas e volumes."
estimatedMinutes: 50
requires:
  - algebra-vetorial/posicoes-relativas
  - algebra-vetorial/produto-misto
references:
  - author: SANTOS, N. M.
    title: Vetores e matrizes
    publisher: LTC
  - author: STEINBRUCH, Alfredo; WINTERLE, Paulo
    title: Geometria analítica
    publisher: Pearson Makron Books
    year: 1987
---

## Explicação

Um mapa digital precisa grudar a posição do celular na rua mais próxima, porque o sinal de localização tem erro. Para cada rua, é preciso responder: a que distância o ponto está dela? A distância entre duas figuras é sempre o comprimento do **menor** segmento que as liga, e o menor segmento é perpendicular a retas e planos. Todas as fórmulas deste tópico nascem dessa ideia. Se você entender de onde cada uma vem, não vai precisar decorá-las.

### Entre dois pontos

É a norma do vetor que os liga:

$$
d(A, B) = \lVert B - A \rVert
$$

### Entre um ponto e um plano

Seja $$P = (x_0, y_0, z_0)$$ e o plano $$ax + by + cz + d = 0$$. Ligue um ponto $$A$$ do plano a $$P$$. A distância é o comprimento da projeção de $$\overrightarrow{AP}$$ na direção da normal $$\vec{n} = (a, b, c)$$, isto é, $$\frac{\lvert \overrightarrow{AP} \cdot \vec{n} \rvert}{\lVert \vec{n} \rVert}$$. Como $$A$$ satisfaz a equação do plano, o numerador se simplifica:

$$
d(P, \pi) = \frac{\lvert ax_0 + by_0 + cz_0 + d \rvert}{\sqrt{a^2 + b^2 + c^2}}
$$

Na prática: substitua o ponto na equação, tome o módulo e divida pela norma da normal.

**Exemplo resolvido.** $$P = (1, 3, 5)$$ e plano $$2x - y + 2z - 4 = 0$$:

$$
d = \frac{\lvert 2 - 3 + 10 - 4 \rvert}{\sqrt{4 + 1 + 4}} = \frac{5}{3}
$$

No plano, a distância de um ponto à reta $$ax + by + c = 0$$ segue o mesmo raciocínio: $$\frac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2 + b^2}}$$.

### Entre um ponto e uma reta

Seja a reta $$A + t\vec{v}$$. O paralelogramo formado por $$\overrightarrow{AP}$$ e $$\vec{v}$$ tem base $$\lVert \vec{v} \rVert$$, e sua altura é a distância procurada. Área dividida pela base:

$$
d(P, r) = \frac{\lVert \overrightarrow{AP} \times \vec{v} \rVert}{\lVert \vec{v} \rVert}
$$

**Exemplo resolvido.** $$P = (6, 1, 2)$$ e a reta por $$A = (1, 0, 1)$$ com $$\vec{v} = (1, 2, 2)$$.

1. $$\overrightarrow{AP} = (5, 1, 1)$$.
2. $$\overrightarrow{AP} \times \vec{v} = (0, -9, 9)$$, com norma $$9\sqrt{2}$$.
3. $$\lVert \vec{v} \rVert = 3$$, então $$d = \frac{9\sqrt{2}}{3} = 3\sqrt{2}$$.

Se você também precisa do **ponto da reta mais próximo** de $$P$$, use a projeção. O valor do parâmetro é

$$
t = \frac{\overrightarrow{AP} \cdot \vec{v}}{\vec{v} \cdot \vec{v}}
$$

No exemplo, $$t = \frac{5 + 2 + 2}{9} = 1$$, e o ponto é $$A + \vec{v} = (2, 2, 3)$$. A distância dele até $$P$$ é $$\lVert (4, -1, -1) \rVert = \sqrt{18} = 3\sqrt{2}$$, como antes.

### Entre duas retas

Depende da posição relativa:

- **concorrentes ou coincidentes**: a distância é zero;
- **paralelas**: escolha um ponto de uma delas e calcule a distância até a outra;
- **reversas**: use a altura de um paralelepípedo.

No caso das reversas, com $$A + t\vec{v}$$ e $$B + h\vec{w}$$, os vetores $$\overrightarrow{AB}$$, $$\vec{v}$$ e $$\vec{w}$$ formam uma caixa. A base, com lados $$\vec{v}$$ e $$\vec{w}$$, é paralela às duas retas. A altura é a distância entre elas, e altura é volume dividido por área da base:

$$
d(r, s) = \frac{\lvert [\overrightarrow{AB}, \vec{v}, \vec{w}] \rvert}{\lVert \vec{v} \times \vec{w} \rVert}
$$

**Exemplo resolvido.** $$r: (1, 0, 0) + t(1, 1, 0)$$ e $$s: (0, 1, 5) + h(0, 1, 1)$$.

1. $$\overrightarrow{AB} = (-1, 1, 5)$$.
2. $$\vec{v} \times \vec{w} = (1, -1, 1)$$, com norma $$\sqrt{3}$$.
3. O produto misto é $$(-1, 1, 5) \cdot (1, -1, 1)$$, que dá $$-1 - 1 + 5 = 3$$.
4. $$d = \frac{3}{\sqrt{3}} = \sqrt{3}$$.

Se o produto misto fosse zero, a distância seria zero, o que combina com o teste de retas concorrentes.

### Entre planos e entre reta e plano

Se há ponto comum, a distância é zero. Se são paralelos, todos os pontos da reta estão à mesma distância do plano, e o mesmo vale para os pontos de um plano em relação ao outro. Então escolha um desses pontos e use a fórmula do ponto ao plano.

Para dois planos paralelos escritos com a **mesma normal**, $$ax + by + cz = k_1$$ e $$ax + by + cz = k_2$$, a conta se resume a

$$
d = \frac{\lvert k_1 - k_2 \rvert}{\sqrt{a^2 + b^2 + c^2}}
$$

Por exemplo, entre $$x + 2y - 2z = 3$$ e $$x + 2y - 2z = -6$$, a distância é $$\frac{9}{3} = 3$$.

### Distância a um segmento

Ruas têm começo e fim, então o mapa precisa da distância a um **segmento** $$AB$$, e não à reta inteira. Calcule $$t = \frac{\overrightarrow{AP} \cdot \overrightarrow{AB}}{\overrightarrow{AB} \cdot \overrightarrow{AB}}$$. Se $$t < 0$$, use $$t = 0$$. Se $$t > 1$$, use $$t = 1$$. O ponto do segmento mais próximo de $$P$$ é $$A + t\,\overrightarrow{AB}$$.

### Resumo

| Distância entre | Ideia                     | Fórmula                                                                                                |
| --------------- | ------------------------- | ------------------------------------------------------------------------------------------------------ |
| ponto e plano   | projeção na normal        | $$\frac{\lvert ax_0 + by_0 + cz_0 + d \rvert}{\lVert \vec{n} \rVert}$$                                 |
| ponto e reta    | área dividida pela base   | $$\frac{\lVert \overrightarrow{AP} \times \vec{v} \rVert}{\lVert \vec{v} \rVert}$$                     |
| retas reversas  | volume dividido pela área | $$\frac{\lvert [\overrightarrow{AB}, \vec{v}, \vec{w}] \rvert}{\lVert \vec{v} \times \vec{w} \rVert}$$ |

## Erros comuns

### Aplicar a fórmula sem verificar a posição relativa

A distância entre uma reta que fura um plano e esse plano é zero. Se você pegar um ponto qualquer da reta e aplicar a fórmula do ponto ao plano, obterá um número que não responde à pergunta. Primeiro verifique se são paralelos.

### Comparar termos independentes com normais diferentes

Para $$x + 2y + 2z = 1$$ e $$2x + 4y + 4z = 14$$, a diferença $$14 - 1 = 13$$ não serve. Divida a segunda equação por 2 para obter $$x + 2y + 2z = 7$$. Agora sim, a distância é $$\frac{6}{3} = 2$$.

### Trocar o sinal do termo independente

A fórmula do ponto ao plano usa a equação com zero do lado direito. Em $$2x - 3y + 6z = 14$$, o termo é $$d = -14$$. Passe tudo para um lado antes de substituir.

### Usar a fórmula das reversas em retas paralelas

Se $$\vec{v}$$ e $$\vec{w}$$ são paralelos, $$\vec{v} \times \vec{w} = \vec{0}$$, e a fórmula vira uma divisão por zero. Nesse caso, use a distância de um ponto a uma reta.

## No dia a dia das empresas

**Ajuste de posição ao mapa.** O sistema calcula a distância do ponto medido a cada trecho de rua próximo e escolhe a menor. Usar a reta em vez do segmento faria o veículo grudar em uma rua que termina quarteirões antes. O sentido do movimento ajuda a desempatar pistas paralelas de mãos opostas.

**Colisão entre formas.** Um círculo toca um segmento quando a distância do centro ao segmento é menor ou igual ao raio. Com esse teste, jogos tratam paredes, e interfaces detectam cliques perto de uma linha fina, dando alguns pixels de tolerância a quem clica.

**Distância mínima entre peças.** Em projetos mecânicos ou de tubulação, o programa mede a distância entre os eixos de dois tubos, em geral retas reversas, e desconta os raios. Se o resultado for menor que a folga exigida, ele gera um aviso.
