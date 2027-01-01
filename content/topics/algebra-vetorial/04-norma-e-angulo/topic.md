---
title: "Norma de um vetor e ângulo entre vetores"
summary: "Como medir o comprimento de um vetor, obter um vetor de comprimento 1 na mesma direção e definir o ângulo entre dois vetores."
estimatedMinutes: 40
requires:
  - algebra-vetorial/vetores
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

Em um jogo visto de cima, a tecla para a direita soma $$(1, 0)$$ à posição, e a tecla para baixo soma $$(0, 1)$$. Um jogador descobre que, apertando as duas juntas, o personagem anda mais depressa. O deslocamento passa a ser $$(1, 1)$$, cujo comprimento é cerca de 1,41. Para corrigir isso, precisamos medir vetores e mudar seu tamanho sem mudar a direção.

### Norma

A **norma** (ou módulo) de um vetor é o seu comprimento, escrito $$\lVert \vec{u} \rVert$$. No plano, as coordenadas do vetor são os catetos de um triângulo retângulo, e a norma é a hipotenusa. Pelo teorema de Pitágoras:

$$
\lVert (x, y) \rVert = \sqrt{x^2 + y^2}
$$

No espaço, aplicamos Pitágoras duas vezes: primeiro no plano horizontal, depois com a altura. O resultado é

$$
\lVert (x, y, z) \rVert = \sqrt{x^2 + y^2 + z^2}
$$

Por exemplo, $$\lVert (2, -1, 2) \rVert = \sqrt{4 + 1 + 4} = 3$$. Essas fórmulas valem quando as coordenadas são dadas em eixos perpendiculares com a mesma unidade, que é o caso da base canônica.

A **distância** entre os pontos $$A$$ e $$B$$ é a norma do vetor que os liga: $$d(A, B) = \lVert B - A \rVert$$.

### Propriedades

- $$\lVert \vec{u} \rVert \geq 0$$, e só o vetor nulo tem norma zero.
- $$\lVert k\vec{u} \rVert = \lvert k \rvert \, \lVert \vec{u} \rVert$$. Se $$\lVert \vec{u} \rVert = 2$$, então $$\lVert -3\vec{u} \rVert = 6$$.
- $$\lVert \vec{u} + \vec{v} \rVert \leq \lVert \vec{u} \rVert + \lVert \vec{v} \rVert$$. É a **desigualdade triangular**: ir direto nunca é mais longo do que fazer um desvio.

### Versor: só a direção e o sentido

Um vetor de norma 1 é um **vetor unitário**. Dado $$\vec{u} \neq \vec{0}$$, o vetor unitário com a mesma direção e o mesmo sentido é o **versor** de $$\vec{u}$$:

$$
\hat{u} = \frac{\vec{u}}{\lVert \vec{u} \rVert}
$$

Calcular o versor é **normalizar** o vetor. Funciona porque multiplicar por $$\frac{1}{\lVert \vec{u} \rVert}$$ divide o comprimento por ele mesmo. O vetor nulo não pode ser normalizado: a conta seria uma divisão por zero, e ele não aponta para lugar algum.

**Exemplo resolvido.** Encontre o vetor de norma 6 com a direção e o sentido de $$\vec{u} = (2, -1, 2)$$.

1. A norma é $$\lVert \vec{u} \rVert = 3$$.
2. O versor é $$\hat{u} = \left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)$$.
3. Multiplique pelo tamanho desejado: $$6\hat{u} = (4, -2, 4)$$.

No problema do jogo, a solução é a mesma: normalize o vetor formado pelas teclas e multiplique-o pela velocidade. Na diagonal, $$(1, 1)$$ vira $$\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$$, com comprimento 1, igual ao das outras direções.

### Ângulo entre dois vetores

Desenhe $$\vec{u}$$ e $$\vec{v}$$, não nulos, com a mesma origem. O **ângulo** entre eles é o menor ângulo formado pelas duas setas. Ele fica sempre entre $$0°$$ e $$180°$$:

- $$0°$$: mesma direção e mesmo sentido;
- $$90°$$: vetores **ortogonais**, isto é, perpendiculares;
- $$180°$$: mesma direção e sentidos opostos.

Para calculá-lo, observe o triângulo cujos lados são $$\vec{u}$$, $$\vec{v}$$ e $$\vec{u} - \vec{v}$$. A lei dos cossenos diz que

$$
\lVert \vec{u} - \vec{v} \rVert^2 = \lVert \vec{u} \rVert^2 + \lVert \vec{v} \rVert^2 - 2\,\lVert \vec{u} \rVert\,\lVert \vec{v} \rVert \cos\theta
$$

Isolando o cosseno:

$$
\cos\theta = \frac{\lVert \vec{u} \rVert^2 + \lVert \vec{v} \rVert^2 - \lVert \vec{u} - \vec{v} \rVert^2}{2\,\lVert \vec{u} \rVert\,\lVert \vec{v} \rVert}
$$

**Exemplo resolvido.** Qual é o ângulo entre $$\vec{u} = (1, 1, 0)$$ e $$\vec{v} = (0, 1, 1)$$?

1. $$\lVert \vec{u} \rVert^2 = 2$$ e $$\lVert \vec{v} \rVert^2 = 2$$.
2. $$\vec{u} - \vec{v} = (1, 0, -1)$$, com $$\lVert \vec{u} - \vec{v} \rVert^2 = 2$$.
3. $$\cos\theta = \dfrac{2 + 2 - 2}{2 \cdot \sqrt{2} \cdot \sqrt{2}} = \dfrac{2}{4} = \dfrac{1}{2}$$, então $$\theta = 60°$$.

Faz sentido: os três lados do triângulo medem $$\sqrt{2}$$, e ele é equilátero.

O sinal do cosseno já traz informação. Com $$\vec{u} = (3, 1)$$ e $$\vec{v} = (-1, 2)$$, temos $$\vec{u} - \vec{v} = (4, -1)$$ e

$$
\cos\theta = \frac{10 + 5 - 17}{2\sqrt{10}\sqrt{5}} = \frac{-2}{2\sqrt{50}} \approx -0{,}141
$$

O cosseno negativo indica um ângulo maior que $$90°$$. Neste caso, $$\theta \approx 98{,}1°$$. O próximo tópico mostra que o numerador dessa fórmula esconde uma conta muito mais curta, o produto escalar.

## Erros comuns

### Somar as coordenadas em vez de usar Pitágoras

A norma de $$(3, 4)$$ é 5, e não 7. Também não vale $$\sqrt{x^2 + y^2} = x + y$$: a raiz de uma soma não é a soma das raízes. O valor 7 responde a outra pergunta, a de quanto se anda quando só é possível seguir na horizontal e na vertical.

### Perder o sinal ao elevar ao quadrado

Em $$\lVert (2, -3, 6) \rVert$$, o termo $$(-3)^2$$ vale 9. Digitar `-3 ** 2` em Python dá -9, porque a potência é calculada antes do sinal. Use parênteses. Se a soma dentro da raiz ficar negativa, há erro de sinal, pois quadrados nunca são negativos.

### Escrever a norma de k vezes u com k negativo

De $$\lVert k\vec{u} \rVert = \lvert k \rvert \, \lVert \vec{u} \rVert$$, o módulo de $$k$$ não pode ser esquecido. Com $$k = -3$$ e $$\lVert \vec{u} \rVert = 2$$, o resultado é 6. O valor $$-6$$ seria um comprimento negativo, que não existe.

### Medir o ângulo com as setas em sequência

Se a origem de $$\vec{v}$$ está na extremidade de $$\vec{u}$$, o ângulo que se vê no desenho é o suplementar do correto. Leve os dois vetores para a mesma origem antes de medir.

## No dia a dia das empresas

**Velocidade constante em qualquer direção.** Em jogos e simulações, normalizar a direção do movimento é parte do código básico do personagem. O caso das teclas soltas precisa de cuidado: o vetor é nulo, e a divisão pela norma daria erro ou `NaN`. Verificar se a norma é zero antes de dividir evita esse defeito.

**Buscar o mais próximo.** Para achar o ponto mais próximo entre milhares, comparar $$\lVert B - A \rVert^2$$ leva ao mesmo resultado que comparar as distâncias, porque a raiz quadrada preserva a ordem. Deixar a raiz de fora economiza uma operação por ponto.

**Dados com escalas diferentes.** Ao medir a distância entre clientes por idade e renda, a renda domina a conta porque seus números são muito maiores. As equipes costumam colocar as colunas em escalas comparáveis antes de calcular normas e distâncias.
