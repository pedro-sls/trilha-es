---
title: "Vetores: definição, adição e multiplicação por escalar"
summary: "Como somar deslocamentos, mudar seu tamanho e seu sentido e fazer essas contas com coordenadas no plano e no espaço."
estimatedMinutes: 45
requires:
  - algebra-vetorial/segmentos-orientados
references:
  - author: SANTOS, N. M.
    title: Vetores e matrizes
    publisher: LTC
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

Um barco avança em uma direção enquanto a correnteza o empurra em outra. Para onde ele vai de fato? E se o motor dobrar a velocidade? As duas perguntas pedem contas com grandezas que têm tamanho, direção e sentido. Um número só não basta para representá-las. O objeto que faz esse trabalho é o vetor.

### O que é um vetor

Um **vetor** é o conjunto de todos os segmentos orientados equipolentes a um segmento dado. Se $$AB$$ é um desses segmentos, escrevemos $$\overrightarrow{AB}$$ ou damos um nome ao vetor, como $$\vec{u}$$. Cada seta da família é um **representante** do vetor, e podemos desenhar o representante que for mais conveniente, com origem em qualquer ponto.

O **vetor nulo**, $$\vec{0}$$, é representado pelos segmentos nulos. O **oposto** de $$\vec{u}$$, escrito $$-\vec{u}$$, tem o mesmo comprimento e a mesma direção, com sentido contrário. Assim, $$\overrightarrow{BA} = -\overrightarrow{AB}$$.

Um número real, quando aparece ao lado de vetores, é chamado de **escalar**.

### Coordenadas

Em um sistema de eixos perpendiculares, o vetor $$\overrightarrow{AB}$$ é descrito pelo deslocamento em cada eixo:

$$
\overrightarrow{AB} = B - A = (x_B - x_A,\ y_B - y_A)
$$

No espaço, acrescentamos o eixo $$z$$, e os vetores têm três coordenadas. Chamamos de $$\mathbb{R}^2$$ o conjunto dos pares e de $$\mathbb{R}^3$$ o conjunto dos ternos de números reais.

Ponto e vetor podem ser escritos com a mesma notação, $$(3, 1)$$, mas têm papéis diferentes. O ponto diz **onde**, e o vetor diz **quanto e para que lado**. Somar um vetor a um ponto dá outro ponto: $$B = A + \overrightarrow{AB}$$.

### Adição

Somar vetores é fazer um deslocamento depois do outro. Desenhe $$\vec{u}$$ e, a partir da extremidade dele, desenhe $$\vec{v}$$. A soma $$\vec{u} + \vec{v}$$ vai da origem do primeiro até a extremidade do segundo. Com letras:

$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}
$$

Se os dois forem desenhados com a mesma origem, a soma é a diagonal do paralelogramo formado por eles que parte dessa origem. As duas construções dão o mesmo resultado.

Em coordenadas, some componente a componente. Se o barco tem velocidade $$\vec{u} = (3, 1)$$ e a correnteza contribui com $$\vec{v} = (-1, 2)$$, a velocidade resultante é

$$
\vec{u} + \vec{v} = (3 + (-1),\ 1 + 2) = (2, 3)
$$

A **diferença** é a soma com o oposto: $$\vec{u} - \vec{v} = \vec{u} + (-\vec{v})$$. Com os dois vetores desenhados na mesma origem, $$\vec{u} - \vec{v}$$ vai da extremidade de $$\vec{v}$$ até a extremidade de $$\vec{u}$$.

### Multiplicação por escalar

O vetor $$k\vec{u}$$ tem comprimento igual a $$\lvert k \rvert$$ vezes o de $$\vec{u}$$ e a mesma direção. O sentido se mantém se $$k > 0$$ e se inverte se $$k < 0$$. Se $$k = 0$$, o resultado é $$\vec{0}$$. Em coordenadas, multiplique todas elas por $$k$$:

$$
k(x, y) = (kx, ky)
$$

Com $$\vec{u} = (3, 1)$$ e $$\vec{v} = (-1, 2)$$:

$$
2\vec{u} - \vec{v} = (6, 2) - (-1, 2) = (7, 0)
$$

### As regras de cálculo

Para quaisquer vetores e escalares, valem as propriedades abaixo. Elas permitem manipular expressões com vetores de forma parecida com a álgebra que você já conhece.

| Propriedade                | Igualdade                                                         |
| -------------------------- | ----------------------------------------------------------------- |
| Comutativa                 | $$\vec{u} + \vec{v} = \vec{v} + \vec{u}$$                         |
| Associativa                | $$(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$$ |
| Elemento neutro            | $$\vec{u} + \vec{0} = \vec{u}$$                                   |
| Oposto                     | $$\vec{u} + (-\vec{u}) = \vec{0}$$                                |
| Distributiva nos vetores   | $$k(\vec{u} + \vec{v}) = k\vec{u} + k\vec{v}$$                    |
| Distributiva nos escalares | $$(k + m)\vec{u} = k\vec{u} + m\vec{u}$$                          |
| Associativa dos escalares  | $$k(m\vec{u}) = (km)\vec{u}$$                                     |

**Exemplo resolvido.** Com os mesmos $$\vec{u}$$ e $$\vec{v}$$, encontre $$\vec{x}$$ tal que $$2(\vec{x} - \vec{u}) = \vec{x} + 3\vec{v}$$.

1. Distribua: $$2\vec{x} - 2\vec{u} = \vec{x} + 3\vec{v}$$.
2. Isole $$\vec{x}$$: $$\vec{x} = 2\vec{u} + 3\vec{v}$$.
3. Só agora use as coordenadas: $$\vec{x} = (6, 2) + (-3, 6) = (3, 8)$$.

Conferindo, o lado esquerdo é $$2\big((3, 8) - (3, 1)\big) = (0, 14)$$, e o direito é $$(3, 8) + (-3, 6) = (0, 14)$$.

### Dividir um segmento

Para chegar a um ponto que está a uma fração $$t$$ do caminho de $$A$$ até $$B$$, ande essa fração do vetor $$\overrightarrow{AB}$$:

$$
P = A + t(B - A)
$$

Com $$t = 0$$, você está em $$A$$; com $$t = 1$$, em $$B$$; com $$t = \frac{1}{2}$$, no ponto médio, que é $$\frac{A + B}{2}$$.

**Exemplo resolvido.** Se $$A = (2, 1)$$ e $$B = (10, 5)$$, o ponto a um quarto do caminho é

$$
P = (2, 1) + \tfrac{1}{4}(8, 4) = (2, 1) + (2, 1) = (4, 2)
$$

Essa conta se chama **interpolação linear** e move objetos suavemente em animações: a cada quadro, $$t$$ cresce um pouco.

## Erros comuns

### Somar comprimentos em vez de vetores

Andar 3 para leste e 4 para norte deixa você a 5 do ponto de partida, e não a 7. O comprimento da soma só é a soma dos comprimentos quando os vetores têm a mesma direção e o mesmo sentido, ou quando um deles é nulo. Some as coordenadas primeiro e só depois calcule o comprimento.

### Trocar a ordem em AB

O vetor $$\overrightarrow{AB}$$ é $$B - A$$. Com $$A = (3, 1)$$ e $$B = (5, 0)$$, o correto é $$(2, -1)$$. Escrever $$(-2, 1)$$ é calcular $$\overrightarrow{BA}$$. Uma conferência rápida: $$A$$ mais o vetor encontrado precisa dar $$B$$.

### Distribuir o sinal só na primeira coordenada

Em $$(8, 1) - (3, -4)$$, a segunda coordenada é $$1 - (-4) = 5$$, e não $$-3$$. O sinal de menos vale para o vetor inteiro. Coloque parênteses ao redor de cada número negativo.

### Misturar escalar e vetor

A expressão $$\vec{u} + 2$$ não está definida: não há como somar um número a um deslocamento. Já $$\vec{u} + 2\vec{v}$$ está. Se a conta pede para somar um número a um vetor, alguma etapa anterior foi copiada errado. Pelo mesmo motivo, o resultado de $$0\vec{u}$$ é $$\vec{0}$$, e não o número 0.

## No dia a dia das empresas

**Movimento em jogos e animações.** A cada quadro, o código soma a velocidade à posição: `x += vx` e `y += vy`. Isso é a soma de um ponto com um vetor. Para que o movimento não dependa da velocidade do computador, a equipe multiplica o vetor velocidade pelo tempo decorrido desde o último quadro, ou seja, por um escalar.

**Transições de interface.** Quando um cartão desliza de um lugar a outro, a biblioteca de animação calcula posições intermediárias com $$A + t(B - A)$$. Curvas de aceleração mudam apenas a forma como $$t$$ cresce, e a fórmula continua igual.

**Mapas e rotas.** Em regiões pequenas, um sistema de entregas pode estimar onde um veículo está entre dois registros de localização interpolando as posições. Em distâncias grandes, a curvatura da Terra impede tratar latitude e longitude como um plano, e a conta precisa mudar.
