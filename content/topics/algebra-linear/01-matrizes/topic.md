---
title: "Matrizes"
summary: "Como operar com matrizes, entender por que o produto é feito de linha por coluna e calcular determinantes e inversas."
estimatedMinutes: 55
requires:
  - introducao-a-programacao/matrizes
references:
  - author: LIPSCHUTZ, S.; LIPSON, M.
    title: Álgebra linear (Coleção Schaum)
    publisher: Bookman
    year: 2011
  - author: POOLE, D.
    title: Álgebra linear
    publisher: Cengage Learning
    year: 2014
  - author: STEINBRUCH, A.; WINTERLE, P.
    title: Álgebra linear
    publisher: Pearson
    year: 1987
---

## Explicação

Duas lojas vendem três produtos. Uma tabela mostra quantas unidades cada loja vendeu, e outra traz o preço e o peso de cada produto. Você quer o faturamento e o peso transportado de cada loja. Dá para fazer conta por conta, mas todas seguem o mesmo padrão: quantidade vezes valor unitário, somando os produtos. O produto de matrizes é esse padrão transformado em operação.

### Definição e notação

Uma **matriz** $$m \times n$$ é uma tabela de números com $$m$$ linhas e $$n$$ colunas. O elemento da linha $$i$$ e da coluna $$j$$ é $$a_{ij}$$. Em matemática, a contagem começa em 1, e não em 0 como nas listas do Python.

$$
A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}, \qquad a_{12} = 1, \quad a_{21} = 0
$$

Alguns nomes que aparecerão sempre:

- **Quadrada**: tem o mesmo número de linhas e colunas. A **diagonal principal** reúne os elementos $$a_{11}, a_{22}, \dots$$
- **Identidade** $$I$$: quadrada, com 1 na diagonal e 0 no resto.
- **Diagonal**: quadrada, com zeros fora da diagonal principal.
- **Triangular**: quadrada, com zeros de um dos lados da diagonal.
- **Transposta** $$A^T$$: troca linhas por colunas. Se $$A = A^T$$, a matriz é **simétrica**.

### Soma e produto por escalar

As duas operações são feitas elemento a elemento. Só é possível somar matrizes de mesmo tamanho.

$$
\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} + 2\begin{pmatrix} 1 & 4 \\ 2 & 5 \end{pmatrix} = \begin{pmatrix} 4 & 9 \\ 4 & 13 \end{pmatrix}
$$

### Produto de matrizes

O elemento da linha $$i$$ e da coluna $$j$$ de $$AB$$ é o produto escalar da linha $$i$$ de $$A$$ pela coluna $$j$$ de $$B$$:

$$
(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}
$$

Para isso, o número de colunas de $$A$$ precisa ser igual ao número de linhas de $$B$$. Escreva os tamanhos lado a lado: $$(m \times n)(n \times p)$$. Os números de dentro devem coincidir, e os de fora dão o tamanho do resultado, $$m \times p$$.

**Exemplo resolvido.** Com $$A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$$ e $$B = \begin{pmatrix} 1 & 4 \\ 2 & 5 \end{pmatrix}$$:

$$
AB = \begin{pmatrix} 2 \cdot 1 + 1 \cdot 2 & 2 \cdot 4 + 1 \cdot 5 \\ 0 \cdot 1 + 3 \cdot 2 & 0 \cdot 4 + 3 \cdot 5 \end{pmatrix} = \begin{pmatrix} 4 & 13 \\ 6 & 15 \end{pmatrix}
$$

Na ordem inversa, o resultado é outro:

$$
BA = \begin{pmatrix} 1 \cdot 2 + 4 \cdot 0 & 1 \cdot 1 + 4 \cdot 3 \\ 2 \cdot 2 + 5 \cdot 0 & 2 \cdot 1 + 5 \cdot 3 \end{pmatrix} = \begin{pmatrix} 2 & 13 \\ 4 & 17 \end{pmatrix}
$$

O produto de matrizes **não é comutativo**. As outras regras são familiares: $$A(BC) = (AB)C$$, $$A(B + C) = AB + AC$$ e $$AI = IA = A$$. Na transposta, a ordem se inverte: $$(AB)^T = B^T A^T$$.

Em Python, o cálculo usa três laços: um para as linhas de $$A$$, um para as colunas de $$B$$ e um para a soma.

```python
def multiplicar(a, b):
    resultado = []
    for linha in a:
        nova = []
        for j in range(len(b[0])):
            nova.append(sum(linha[k] * b[k][j] for k in range(len(b))))
        resultado.append(nova)
    return resultado


print(multiplicar([[2, 1], [0, 3]], [[1, 4], [2, 5]]))
```

Saída:

```text
[[4, 13], [6, 15]]
```

### Determinante

O **determinante** é um número associado a cada matriz quadrada. Para matrizes 2 por 2:

$$
\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc
$$

Para tamanhos maiores, desenvolva por uma linha ou coluna. Cada elemento multiplica o determinante da matriz que sobra ao apagar sua linha e sua coluna, com sinais alternados a partir de $$+$$ no canto superior esquerdo.

$$
\det\begin{pmatrix} 2 & 0 & 1 \\ 1 & 3 & 2 \\ 0 & 1 & 1 \end{pmatrix} = 2(3 - 2) - 0 + 1(1 - 0) = 3
$$

Propriedades úteis, para matrizes $$n \times n$$:

- $$\det(AB) = \det A \cdot \det B$$ e $$\det A^T = \det A$$.
- $$\det(kA) = k^n \det A$$, porque cada uma das $$n$$ linhas contribui com um fator $$k$$.
- Trocar duas linhas inverte o sinal.
- O determinante de uma matriz triangular é o produto da diagonal.

### Matriz inversa

A **inversa** de $$A$$ é a matriz $$A^{-1}$$ tal que $$AA^{-1} = A^{-1}A = I$$. Ela desfaz o efeito de multiplicar por $$A$$. Só existe para matrizes quadradas com $$\det A \neq 0$$, chamadas de **invertíveis**.

No caso 2 por 2, troque os elementos da diagonal principal, mude o sinal dos outros dois e divida pelo determinante:

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
$$

**Exemplo resolvido.** Para $$A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$$, $$\det A = 6 - 5 = 1$$. Logo

$$
A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}
$$

Conferindo a primeira linha de $$AA^{-1}$$: $$2 \cdot 3 + 1 \cdot (-5) = 1$$ e $$2 \cdot (-1) + 1 \cdot 2 = 0$$.

Para matrizes maiores, a inversa é calculada com operações nas linhas, assunto do próximo tópico. Vale também $$(AB)^{-1} = B^{-1}A^{-1}$$: para desfazer duas etapas, comece pela última.

## Erros comuns

### Multiplicar elemento por elemento

O produto $$AB$$ não é a tabela dos produtos $$a_{ij}b_{ij}$$. Essa operação existe em bibliotecas numéricas, mas tem outro nome e outro uso. No NumPy, por exemplo, `A * B` faz a conta elemento a elemento, e `A @ B` faz o produto de matrizes.

### Trocar a ordem dos fatores

Multiplicar os dois lados de uma equação por $$C$$ exige escolher um lado: $$CA = CB$$ ou $$AC = BC$$. Pelo mesmo motivo, $$(A + B)^2 = A^2 + AB + BA + B^2$$, e os termos do meio não se juntam em $$2AB$$.

### Cancelar matrizes como se fossem números

De $$AB = AC$$ não se conclui que $$B = C$$, a menos que $$A$$ seja invertível. E $$AB = 0$$ não obriga nenhum dos fatores a ser nulo:

$$
\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
$$

### Tirar o escalar do determinante sem elevar

Se $$A$$ é 3 por 3 e $$\det A = 5$$, então $$\det(2A) = 2^3 \cdot 5 = 40$$, e não 10. O fator multiplica todas as três linhas.

## No dia a dia das empresas

**Transformações em gráficos.** Girar e ampliar um objeto são multiplicações por matrizes. Deslocar também pode ser, com um recurso que você verá em Transformações lineares. O programa multiplica as matrizes uma única vez e aplica o resultado a todos os vértices. Como a ordem importa, girar e depois deslocar dá um resultado diferente de deslocar e depois girar.

**Redes neurais.** Uma camada básica de rede neural multiplica o vetor de entrada por uma matriz de pesos, soma um vetor e aplica uma função simples. Erros de tamanho incompatível são comuns para quem começa, e anotar as dimensões de cada matriz ajuda a encontrá-los.

**Relatórios com somas ponderadas.** Quantidades por loja vezes valores por produto é um produto de matrizes. Em SQL, a mesma conta aparece como uma junção seguida de `SUM(quantidade * valor)` com `GROUP BY`.
