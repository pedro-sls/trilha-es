---
title: "Produto escalar e bases ortonormais"
summary: "Como calcular ângulos e projeções com uma única operação e por que bases ortonormais tornam as contas simples."
estimatedMinutes: 55
requires:
  - algebra-vetorial/norma-e-angulo
  - algebra-vetorial/dependencia-linear-e-bases
  - introducao-a-programacao/vetores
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

Um serviço de filmes guarda, para cada pessoa, quantos filmes de ação, comédia e drama ela viu. Ana viu $$(5, 1, 0)$$, Bia $$(4, 2, 0)$$ e Caio $$(0, 1, 5)$$. De quem é o gosto mais parecido com o de Ana? Uma resposta possível é comparar as direções desses vetores: quanto menor o ângulo, mais parecidas as proporções. A operação que mede isso com poucas contas é o produto escalar.

### Definição geométrica

O **produto escalar** de dois vetores não nulos é o número

$$
\vec{u} \cdot \vec{v} = \lVert \vec{u} \rVert\,\lVert \vec{v} \rVert \cos\theta
$$

em que $$\theta$$ é o ângulo entre eles. Se um dos vetores é nulo, o produto vale 0. O nome avisa: o resultado é um **escalar**, e não um vetor. Ele também é chamado de produto interno.

O sinal vem do cosseno:

| Sinal de $$\vec{u} \cdot \vec{v}$$ | Ângulo            | Leitura                       |
| ---------------------------------- | ----------------- | ----------------------------- |
| positivo                           | menor que $$90°$$ | apontam para lados parecidos  |
| zero                               | $$90°$$           | são ortogonais                |
| negativo                           | maior que $$90°$$ | apontam para lados contrários |

### A fórmula com coordenadas

No tópico anterior, a lei dos cossenos levou a

$$
\lVert \vec{u} \rVert\,\lVert \vec{v} \rVert \cos\theta = \tfrac{1}{2}\left(\lVert \vec{u} \rVert^2 + \lVert \vec{v} \rVert^2 - \lVert \vec{u} - \vec{v} \rVert^2\right)
$$

Com $$\vec{u} = (x_1, y_1, z_1)$$ e $$\vec{v} = (x_2, y_2, z_2)$$, os quadrados se cancelam, e sobra uma soma de produtos:

$$
\vec{u} \cdot \vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2
$$

Temos duas maneiras de obter o mesmo número. Calculamos pela segunda e interpretamos pela primeira. Juntas, elas dão o ângulo:

$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert \vec{u} \rVert\,\lVert \vec{v} \rVert}
$$

**Exemplo resolvido.** Ângulo entre $$\vec{u} = (1, 2, 2)$$ e $$\vec{v} = (4, 0, 3)$$:

1. $$\vec{u} \cdot \vec{v} = 1 \cdot 4 + 2 \cdot 0 + 2 \cdot 3 = 10$$.
2. $$\lVert \vec{u} \rVert = 3$$ e $$\lVert \vec{v} \rVert = 5$$.
3. $$\cos\theta = \frac{10}{15} = \frac{2}{3}$$, então $$\theta \approx 48{,}2°$$.

No serviço de filmes, o cosseno entre Ana e Bia é $$\frac{22}{\sqrt{26}\sqrt{20}} \approx 0{,}96$$. Entre Ana e Caio, é $$\frac{1}{26} \approx 0{,}04$$. O gosto de Bia é o mais próximo. Essa medida se chama **similaridade de cosseno**.

### Propriedades

- $$\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$$
- $$\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$$
- $$(k\vec{u}) \cdot \vec{v} = k(\vec{u} \cdot \vec{v})$$
- $$\vec{u} \cdot \vec{u} = \lVert \vec{u} \rVert^2$$

A última liga o produto à norma. Com ela, $$\lVert \vec{u} + \vec{v} \rVert^2 = \lVert \vec{u} \rVert^2 + 2\,\vec{u} \cdot \vec{v} + \lVert \vec{v} \rVert^2$$. Quando $$\vec{u} \cdot \vec{v} = 0$$, essa igualdade é o teorema de Pitágoras.

### Projeção ortogonal

A **projeção** de $$\vec{v}$$ sobre $$\vec{u} \neq \vec{0}$$ é a parte de $$\vec{v}$$ que está na direção de $$\vec{u}$$, como a sombra de $$\vec{v}$$ na reta de $$\vec{u}$$ sob luz perpendicular a ela:

$$
\operatorname{proj}_{\vec{u}} \vec{v} = \frac{\vec{v} \cdot \vec{u}}{\vec{u} \cdot \vec{u}}\,\vec{u}
$$

O que sobra, $$\vec{v} - \operatorname{proj}_{\vec{u}} \vec{v}$$, é ortogonal a $$\vec{u}$$.

**Exemplo resolvido.** Com $$\vec{u} = (1, 2, 2)$$ e $$\vec{v} = (5, 1, 1)$$, temos $$\vec{v} \cdot \vec{u} = 9$$ e $$\vec{u} \cdot \vec{u} = 9$$. A projeção é $$\frac{9}{9}\vec{u} = (1, 2, 2)$$. A sobra é $$(4, -1, -1)$$, e a conferência dá $$(4, -1, -1) \cdot (1, 2, 2) = 4 - 2 - 2 = 0$$.

### Bases ortogonais e ortonormais

Uma base é **ortogonal** quando seus vetores são ortogonais dois a dois. É **ortonormal** quando, além disso, todos têm norma 1. A base canônica é ortonormal.

Encontrar coordenadas em uma base qualquer exige resolver um sistema. Em uma base ortonormal $$\{\vec{f_1}, \vec{f_2}\}$$, basta um produto escalar por coordenada:

$$
\vec{v} = (\vec{v} \cdot \vec{f_1})\,\vec{f_1} + (\vec{v} \cdot \vec{f_2})\,\vec{f_2}
$$

Para ver o motivo, escreva $$\vec{v} = a\vec{f_1} + b\vec{f_2}$$ e multiplique escalarmente por $$\vec{f_1}$$. Como $$\vec{f_1} \cdot \vec{f_1} = 1$$ e $$\vec{f_2} \cdot \vec{f_1} = 0$$, sobra $$\vec{v} \cdot \vec{f_1} = a$$.

**Exemplo resolvido.** Os vetores $$\vec{f_1} = \left(\frac{3}{5}, \frac{4}{5}\right)$$ e $$\vec{f_2} = \left(-\frac{4}{5}, \frac{3}{5}\right)$$ formam uma base ortonormal. As coordenadas de $$\vec{v} = (2, 11)$$ nela são

$$
\vec{v} \cdot \vec{f_1} = \tfrac{6 + 44}{5} = 10, \qquad \vec{v} \cdot \vec{f_2} = \tfrac{-8 + 33}{5} = 5
$$

De fato, $$10\vec{f_1} + 5\vec{f_2} = (6, 8) + (-4, 3)$$, que é $$(2, 11)$$.

## Erros comuns

### Escrever o resultado como vetor

$$(1, 2) \cdot (3, 4)$$ é $$3 + 8 = 11$$, e não $$(3, 8)$$. Falta somar os produtos. Se a sua resposta tem parênteses e vírgula, a conta parou no meio.

### Cancelar um vetor dos dois lados

De $$\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w}$$ não se conclui que $$\vec{v} = \vec{w}$$. A igualdade diz apenas que $$\vec{u} \cdot (\vec{v} - \vec{w}) = 0$$, isto é, que a diferença é ortogonal a $$\vec{u}$$. Com $$\vec{u} = (1, 0)$$, os vetores $$(2, 5)$$ e $$(2, 9)$$ dão o mesmo produto.

### Dividir pela norma na projeção, e não pelo quadrado dela

O denominador da fórmula é $$\vec{u} \cdot \vec{u} = \lVert \vec{u} \rVert^2$$. Dividir por $$\lVert \vec{u} \rVert$$ só dá certo quando o vetor é unitário. Para conferir, verifique se a sobra é ortogonal a $$\vec{u}$$.

### Usar a fórmula das coordenadas em qualquer base

A soma dos produtos das coordenadas vale em bases ortonormais. Se as coordenadas estiverem em uma base inclinada, como a do tabuleiro isométrico, converta-as antes para a base canônica.

## No dia a dia das empresas

**Busca e recomendação.** Textos, imagens e perfis podem ser convertidos em vetores com centenas de coordenadas, chamados de _embeddings_. A busca devolve os itens com maior similaridade de cosseno em relação à consulta. Quando os vetores já são guardados com norma 1, o cosseno é o próprio produto escalar, o que economiza contas.

**Iluminação em gráficos 3D.** No modelo mais simples de luz difusa, o brilho de uma superfície é $$\max(0,\ \vec{n} \cdot \vec{l})$$, em que $$\vec{n}$$ é o vetor unitário perpendicular a ela, e $$\vec{l}$$ é o vetor unitário que aponta para a luz. O máximo com zero trata as faces viradas para o lado oposto.

**Campo de visão em jogos.** Para saber se um guarda vê o jogador, o código compara o cosseno entre a direção do olhar e a direção até o jogador com um limite. Não é preciso calcular o ângulo em graus.
