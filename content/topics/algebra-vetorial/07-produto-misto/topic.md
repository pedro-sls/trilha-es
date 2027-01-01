---
title: "Produto misto"
summary: "Como combinar os produtos escalar e vetorial em um só número para calcular volumes e testar se pontos estão no mesmo plano."
estimatedMinutes: 35
requires:
  - algebra-vetorial/produto-escalar
  - algebra-vetorial/produto-vetorial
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

Um programa de impressão 3D recebe um modelo fechado, formado por triângulos, e precisa estimar quanto material será usado. É necessário um volume, mas o arquivo só traz pontos. Se soubermos calcular o volume de uma pirâmide de base triangular a partir dos vértices, o problema se reduz a uma soma. Um único determinante faz isso.

### Definição

O **produto misto** dos vetores $$\vec{u}$$, $$\vec{v}$$ e $$\vec{w}$$, nessa ordem, é o número

$$
[\vec{u}, \vec{v}, \vec{w}] = \vec{u} \cdot (\vec{v} \times \vec{w})
$$

O nome vem da mistura das duas operações. O produto vetorial é feito primeiro e dá um vetor. O produto escalar vem depois e dá um número. Os parênteses nem fariam falta, porque a outra ordem não tem sentido: $$\vec{u} \cdot \vec{v}$$ é um número, e não existe produto vetorial de número por vetor.

### Cálculo por determinante

Juntando as fórmulas dos dois produtos, chega-se a

$$
[\vec{u}, \vec{v}, \vec{w}] = \begin{vmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{vmatrix}
$$

com as coordenadas de cada vetor em uma linha.

**Exemplo resolvido.** Para $$\vec{u} = (1, 2, 0)$$, $$\vec{v} = (0, 1, 3)$$ e $$\vec{w} = (2, 0, 1)$$:

$$
\begin{vmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{vmatrix} = 1(1 \cdot 1 - 3 \cdot 0) - 2(0 \cdot 1 - 3 \cdot 2) + 0 = 1 + 12 = 13
$$

Pelo outro caminho, $$\vec{v} \times \vec{w} = (1, 6, -2)$$ e $$\vec{u} \cdot (1, 6, -2) = 1 + 12 + 0 = 13$$.

### Volume do paralelepípedo

Três vetores não coplanares, desenhados com a mesma origem, formam um **paralelepípedo**, uma caixa com faces que são paralelogramos. O volume é a área da base vezes a altura:

- a base formada por $$\vec{v}$$ e $$\vec{w}$$ tem área $$\lVert \vec{v} \times \vec{w} \rVert$$;
- a altura é o comprimento da projeção de $$\vec{u}$$ na direção perpendicular à base, que é a direção de $$\vec{v} \times \vec{w}$$. Ela vale $$\lVert \vec{u} \rVert\,\lvert\cos\theta\rvert$$, em que $$\theta$$ é o ângulo entre $$\vec{u}$$ e $$\vec{v} \times \vec{w}$$.

Multiplicando, obtemos o módulo do produto misto:

$$
\text{volume do paralelepípedo} = \lvert [\vec{u}, \vec{v}, \vec{w}] \rvert
$$

No exemplo, o volume é 13 unidades cúbicas.

### Volume do tetraedro

Um **tetraedro** é uma pirâmide de base triangular, com quatro vértices $$A$$, $$B$$, $$C$$ e $$D$$. Sua base é metade de um paralelogramo, e o volume de uma pirâmide é um terço da base vezes a altura. Por isso, ele ocupa $$\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6}$$ do paralelepípedo:

$$
\text{volume do tetraedro} = \tfrac{1}{6}\,\lvert [\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}] \rvert
$$

### Vetores coplanares e pontos coplanares

Se os três vetores estão no mesmo plano, a caixa é achatada e tem volume zero. O contrário também vale:

$$
[\vec{u}, \vec{v}, \vec{w}] = 0 \iff \vec{u}, \vec{v}, \vec{w} \text{ são coplanares (LD)}
$$

É o mesmo determinante que você usou para testar dependência linear. Agora ele tem um significado: mede um volume.

**Exemplo resolvido.** Os pontos $$A = (1, 0, 0)$$, $$B = (0, 1, 0)$$, $$C = (0, 0, 1)$$ e $$D = (1, 1, -1)$$ estão no mesmo plano?

1. Escolha um ponto como origem dos três vetores: $$\overrightarrow{AB} = (-1, 1, 0)$$, $$\overrightarrow{AC} = (-1, 0, 1)$$ e $$\overrightarrow{AD} = (0, 1, -1)$$.
2. Calcule o produto misto:

   $$
   -1(0 \cdot (-1) - 1 \cdot 1) - 1((-1)(-1) - 1 \cdot 0) + 0 = 1 - 1 = 0
   $$

O volume é zero, portanto os quatro pontos são coplanares.

### Propriedades e sinal

- Trocar dois vetores de lugar **muda o sinal**: $$[\vec{v}, \vec{u}, \vec{w}] = -[\vec{u}, \vec{v}, \vec{w}]$$.
- A troca circular **mantém o valor**: $$[\vec{u}, \vec{v}, \vec{w}] = [\vec{v}, \vec{w}, \vec{u}] = [\vec{w}, \vec{u}, \vec{v}]$$.
- Escalares saem: $$[k\vec{u}, \vec{v}, \vec{w}] = k[\vec{u}, \vec{v}, \vec{w}]$$. O mesmo vale nas outras posições.
- Se dois vetores são iguais ou paralelos, o produto misto é zero.
- Somar a um dos vetores uma combinação dos outros dois não altera o resultado.

O volume usa o módulo, mas o sinal também informa algo. Positivo quer dizer que os três vetores, na ordem dada, seguem a regra da mão direita, como $$\vec{i}, \vec{j}, \vec{k}$$. Negativo indica a orientação contrária. Com isso, dá para saber de que lado de um plano está um ponto: para um triângulo $$ABC$$ e um ponto $$P$$ fora do plano dele, o sinal de $$[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AP}]$$ é um em um dos lados e o contrário no outro.

## Erros comuns

### Informar volume negativo

O produto misto pode ser negativo, mas um volume não. Use o módulo ao responder sobre volume e guarde o sinal quando a pergunta for sobre orientação.

### Esquecer a fração do tetraedro

O determinante dá o volume do paralelepípedo. Para o tetraedro, divida por 6, e não por 2 ou por 3. O 2 vem de a base ser um triângulo, e o 3, de o sólido ser uma pirâmide.

### Testar pontos coplanares com as coordenadas dos pontos

Montar o determinante com $$A$$, $$B$$ e $$C$$ direto nas linhas testa outra coisa: se esses três pontos e a **origem** estão no mesmo plano. Para quatro pontos, calcule antes os três vetores que saem de um deles.

### Trocar linhas sem cuidado

Reordenar as linhas do determinante para facilitar a conta muda o sinal a cada troca. No volume, isso não aparece, mas em um teste de lado do plano a resposta sai invertida.

## No dia a dia das empresas

**Volume de modelos 3D.** O volume de uma malha fechada pode ser calculado somando, para cada triângulo, um sexto do produto misto dos seus três vértices, vistos como vetores que saem da origem. Aqui o sinal é necessário: as partes contadas a mais são descontadas pelos triângulos virados para o outro lado. A conta só dá certo se todos os triângulos tiverem a mesma orientação.

**Validação de geometria.** Um arquivo que diz ter faces planas de quatro vértices pode trazer um vértice um pouco fora do plano. O produto misto detecta o problema. Como coordenadas têm erros de arredondamento, o código compara o valor absoluto com uma tolerância, e não com zero exato.

**Dentro ou fora.** Em simulações, para saber se um ponto está dentro de um tetraedro, compara-se o sinal do produto misto em cada uma das quatro faces. O ponto está dentro quando fica do lado interno de todas elas.
