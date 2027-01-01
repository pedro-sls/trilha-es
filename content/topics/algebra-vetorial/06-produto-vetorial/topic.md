---
title: "Produto vetorial"
summary: "Como obter um vetor perpendicular a outros dois e usar sua norma para calcular áreas."
estimatedMinutes: 45
requires:
  - algebra-vetorial/produto-escalar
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

Modelos 3D são feitos de triângulos. Para iluminar um triângulo, o programa precisa saber para que lado ele está virado, ou seja, precisa de um vetor perpendicular aos seus lados. Conhecemos três vértices e queremos esse vetor. O produto escalar testa se dois vetores são perpendiculares, mas não constrói um. Quem constrói é o produto vetorial.

### Definição geométrica

O **produto vetorial** de $$\vec{u}$$ e $$\vec{v}$$, vetores do espaço, é um **vetor**, escrito $$\vec{u} \times \vec{v}$$. Se $$\vec{u}$$ e $$\vec{v}$$ são não nulos e não paralelos, ele fica determinado por três condições:

- **Direção**: é ortogonal a $$\vec{u}$$ e também a $$\vec{v}$$.
- **Sentido**: segue a regra da mão direita. Aponte os dedos da mão direita na direção de $$\vec{u}$$ e feche-os na direção de $$\vec{v}$$, pelo menor ângulo. O polegar indica $$\vec{u} \times \vec{v}$$.
- **Norma**: $$\lVert \vec{u} \times \vec{v} \rVert = \lVert \vec{u} \rVert\,\lVert \vec{v} \rVert \operatorname{sen}\theta$$.

Se os vetores são paralelos ou se um deles é nulo, $$\vec{u} \times \vec{v} = \vec{0}$$.

### Área

A norma tem uma leitura geométrica direta. No paralelogramo formado por $$\vec{u}$$ e $$\vec{v}$$, a base mede $$\lVert \vec{u} \rVert$$, e a altura mede $$\lVert \vec{v} \rVert \operatorname{sen}\theta$$. Portanto:

$$
\text{área do paralelogramo} = \lVert \vec{u} \times \vec{v} \rVert, \qquad \text{área do triângulo} = \tfrac{1}{2}\lVert \vec{u} \times \vec{v} \rVert
$$

### Cálculo com coordenadas

Para $$\vec{u} = (x_1, y_1, z_1)$$ e $$\vec{v} = (x_2, y_2, z_2)$$:

$$
\vec{u} \times \vec{v} = (y_1 z_2 - z_1 y_2,\ \ z_1 x_2 - x_1 z_2,\ \ x_1 y_2 - y_1 x_2)
$$

Ninguém precisa decorar isso solto. A fórmula é o desenvolvimento, pela primeira linha, do determinante simbólico

$$
\vec{u} \times \vec{v} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \end{vmatrix}
$$

Para cada coordenada, tampe a coluna correspondente e calcule o determinante 2 por 2 que sobra. Na coordenada do meio, troque o sinal.

**Exemplo resolvido.** Com $$\vec{u} = (1, 2, 1)$$ e $$\vec{v} = (3, 1, -1)$$:

1. Primeira coordenada, sem a coluna 1: $$2 \cdot (-1) - 1 \cdot 1 = -3$$.
2. Segunda, sem a coluna 2: $$1 \cdot (-1) - 1 \cdot 3 = -4$$. Com o sinal trocado, 4.
3. Terceira, sem a coluna 3: $$1 \cdot 1 - 2 \cdot 3 = -5$$.

Assim, $$\vec{u} \times \vec{v} = (-3, 4, -5)$$. Sempre confira com o produto escalar, que deve dar zero nos dois casos:

- com $$\vec{u} = (1, 2, 1)$$, temos $$-3 + 8 - 5 = 0$$;
- com $$\vec{v} = (3, 1, -1)$$, temos $$-9 + 4 + 5 = 0$$.

A área do paralelogramo é $$\sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}$$.

### Propriedades

- **Troca o sinal quando a ordem muda**: $$\vec{v} \times \vec{u} = -(\vec{u} \times \vec{v})$$.
- **Distributiva**: $$\vec{u} \times (\vec{v} + \vec{w}) = \vec{u} \times \vec{v} + \vec{u} \times \vec{w}$$.
- **Escalares saem**: $$(k\vec{u}) \times \vec{v} = k(\vec{u} \times \vec{v})$$.
- **Paralelismo**: $$\vec{u} \times \vec{v} = \vec{0}$$ se, e somente se, $$\vec{u}$$ e $$\vec{v}$$ são LD.

Na base canônica, $$\vec{i} \times \vec{j} = \vec{k}$$, $$\vec{j} \times \vec{k} = \vec{i}$$ e $$\vec{k} \times \vec{i} = \vec{j}$$. Invertendo a ordem, o sinal muda: $$\vec{i} \times \vec{k} = -\vec{j}$$.

O produto vetorial **não é associativo**. Por exemplo, $$(\vec{i} \times \vec{i}) \times \vec{j} = \vec{0}$$, mas $$\vec{i} \times (\vec{i} \times \vec{j}) = \vec{i} \times \vec{k} = -\vec{j}$$. Os parênteses são obrigatórios.

### Normal e área de um triângulo

Um vetor perpendicular ao plano de um triângulo é chamado de **vetor normal**.

**Exemplo resolvido.** Para o triângulo de vértices $$A = (1, 0, 0)$$, $$B = (0, 2, 0)$$ e $$C = (0, 0, 3)$$:

1. Dois lados com a mesma origem: $$\overrightarrow{AB} = (-1, 2, 0)$$ e $$\overrightarrow{AC} = (-1, 0, 3)$$.
2. As coordenadas de $$\overrightarrow{AB} \times \overrightarrow{AC}$$: $$2 \cdot 3 - 0 \cdot 0 = 6$$, depois $$0 \cdot (-1) - (-1) \cdot 3 = 3$$ e, por fim, $$(-1) \cdot 0 - 2 \cdot (-1) = 2$$.
3. A norma: $$\sqrt{36 + 9 + 4} = 7$$.

O vetor normal é $$(6, 3, 2)$$, e sua versão unitária é $$\left(\frac{6}{7}, \frac{3}{7}, \frac{2}{7}\right)$$. A área do triângulo é $$\frac{7}{2}$$.

### E no plano?

Vetores do plano podem ser vistos no espaço com terceira coordenada zero. Nesse caso, o produto vetorial de $$(x_1, y_1, 0)$$ por $$(x_2, y_2, 0)$$ é $$(0, 0, x_1 y_2 - y_1 x_2)$$. O número $$x_1 y_2 - y_1 x_2$$ diz para que lado se vira ao passar de $$\vec{u}$$ para $$\vec{v}$$: positivo indica sentido anti-horário, com os eixos na posição usual. Seu módulo é a área do paralelogramo.

## Erros comuns

### Esquecer o sinal da coordenada do meio

No desenvolvimento do determinante, o termo de $$\vec{j}$$ entra com sinal negativo. No primeiro exemplo, sem a troca, o resultado seria $$(-3, -4, -5)$$, e o produto escalar com $$\vec{u}$$ daria $$-16$$. A conferência com o produto escalar leva poucos segundos e detecta esse erro.

### Tratar a ordem como indiferente

$$\vec{u} \times \vec{v}$$ e $$\vec{v} \times \vec{u}$$ têm a mesma norma e sentidos opostos. Para áreas, tanto faz. Para normais e orientação, a troca vira a face do avesso.

### Esquecer a metade no triângulo

A norma do produto vetorial é a área do **paralelogramo**. O triângulo é metade dele.

### Usar vértices no lugar de lados

Calcular $$A \times B$$ com as coordenadas dos vértices não dá a normal do triângulo $$ABC$$, porque ignora $$C$$. É preciso usar dois vetores que sejam lados com a mesma origem, como $$\overrightarrow{AB}$$ e $$\overrightarrow{AC}$$.

## No dia a dia das empresas

**Normais de malhas 3D.** Ferramentas de modelagem e motores de jogo calculam a normal de cada triângulo com o produto vetorial de dois lados. A ordem dos vértices define a frente. Quando um modelo importado aparece com partes invisíveis ou escuras, uma causa possível é a ordem dos vértices ter sido invertida.

**Orientação em mapas e desenhos.** O sinal de $$x_1 y_2 - y_1 x_2$$ informa se um caminho virou à esquerda ou à direita. Algoritmos geométricos usam esse teste para descobrir se dois segmentos se cruzam e para calcular a área de terrenos dados por uma lista de vértices.

**Triângulos degenerados.** Em um arquivo com defeito, três vértices podem estar alinhados. O produto vetorial é nulo, e normalizá-lo provoca divisão por zero. Um validador pode descartar esses triângulos verificando se a norma está muito perto de zero.
