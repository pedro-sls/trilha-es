---
title: "Diagonalização de operadores"
summary: "Como escrever um operador na base de seus autovetores e usar isso para calcular potências e entender matrizes simétricas."
estimatedMinutes: 55
requires:
  - algebra-vetorial/conicas
  - algebra-linear/autovalores-e-autovetores
  - algebra-linear/produto-interno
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

O modelo de migração entre planos aplica a mesma matriz todo mês. Para saber a situação depois de cinco anos, seria preciso multiplicá-la 60 vezes. Com uma matriz diagonal, a potência é imediata: basta elevar cada número da diagonal. A matriz do problema não é diagonal, mas talvez seja só questão de escolher a base certa. Diagonalizar é trocar para a base em que o operador só estica cada eixo.

### A ideia

Seja $$T$$ um operador de $$\mathbb{R}^n$$ com matriz $$A$$. Suponha que exista uma base formada só por autovetores, $$\{v_1, \dots, v_n\}$$, com autovalores $$\lambda_1, \dots, \lambda_n$$. Nessa base, $$T$$ multiplica cada coordenada pelo seu autovalor, e sua matriz é **diagonal**.

Coloque os autovetores nas **colunas** de uma matriz $$P$$ e os autovalores, na mesma ordem, na diagonal de $$D$$. Então

$$
AP = PD, \qquad \text{ou} \qquad A = PDP^{-1}, \qquad \text{ou} \qquad D = P^{-1}AP
$$

A primeira igualdade é a definição de autovetor escrita coluna por coluna: a coluna $$i$$ de $$AP$$ é $$Av_i$$, e a de $$PD$$ é $$\lambda_i v_i$$. A inversa de $$P$$ existe porque as colunas são LI.

Quando isso é possível, dizemos que $$A$$ é **diagonalizável**. Leia $$PDP^{-1}v$$ da direita para a esquerda: $$P^{-1}$$ passa $$v$$ para a base de autovetores, $$D$$ estica cada eixo, e $$P$$ volta para a base original.

### Exemplo resolvido

Para $$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$$, o tópico anterior encontrou os autovalores 5 e 2, com autovetores $$(1, 1)$$ e $$(1, -2)$$. Então

$$
P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \qquad D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}, \qquad P^{-1} = \frac{1}{3}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}
$$

Para conferir sem calcular a inversa, compare $$AP$$ com $$PD$$:

$$
AP = \begin{pmatrix} 5 & 2 \\ 5 & -4 \end{pmatrix} = PD
$$

### Quando é possível

Uma matriz $$n \times n$$ é diagonalizável exatamente quando tem **$$n$$ autovetores linearmente independentes**. Para decidir:

1. **$$n$$ autovalores reais diferentes**: é diagonalizável, porque autovetores de autovalores distintos são LI.
2. **Autovalores repetidos**: compare, para cada um, quantas vezes ele é raiz do polinômio característico (**multiplicidade algébrica**) com a dimensão do autoespaço (**multiplicidade geométrica**). Se forem iguais em todos os casos e todas as raízes forem reais, é diagonalizável.
3. **Raízes não reais**: não é diagonalizável com números reais.

Compare duas matrizes com o autovalor 2 repetido:

- $$\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$$ já é diagonal. Todo vetor não nulo é autovetor.
- $$\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$$ tem autoespaço de dimensão 1. Falta um autovetor, e ela **não** é diagonalizável.

Repetição, portanto, não impede a diagonalização. Ela só obriga a verificar.

### Potências de matrizes

Se $$A = PDP^{-1}$$, então $$A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}$$, e em geral

$$
A^n = PD^nP^{-1}
$$

Para a matriz do exemplo:

$$
A^n = \frac{1}{3}\begin{pmatrix} 2 \cdot 5^n + 2^n & 5^n - 2^n \\ 2 \cdot 5^n - 2 \cdot 2^n & 5^n + 2 \cdot 2^n \end{pmatrix}
$$

Com $$n = 1$$, o primeiro elemento é $$\frac{10 + 2}{3} = 4$$, como deve ser. O autovalor de maior módulo domina quando $$n$$ cresce. Para $$n$$ grande, $$A^n v$$ fica quase alinhado com $$(1, 1)$$, a não ser que $$v$$ seja múltiplo de $$(1, -2)$$.

### Matrizes simétricas

Para matrizes simétricas reais, tudo dá certo. O **teorema espectral** afirma que, se $$A = A^T$$, então:

- todos os autovalores são reais;
- autovetores de autovalores diferentes são **ortogonais**;
- existe uma base **ortonormal** de autovetores.

Com essa base nas colunas de $$P$$, vale $$P^{-1} = P^T$$, e a inversa sai de graça: $$A = PDP^T$$. Uma matriz com $$P^{-1} = P^T$$ é chamada de **ortogonal**.

**Exemplo resolvido.** $$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$ tem traço 4 e determinante 3, então os autovalores são 3 e 1. Os autovetores são $$(1, 1)$$ e $$(1, -1)$$, ortogonais. Dividindo cada um por $$\sqrt{2}$$:

$$
P = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad D = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}
$$

### Uma volta às cônicas

Em Álgebra Vetorial, a equação $$5x^2 - 6xy + 5y^2 = 8$$ foi simplificada girando os eixos. A expressão da esquerda pode ser escrita com uma matriz simétrica, dividindo o coeficiente de $$xy$$ entre as duas posições fora da diagonal:

$$
\begin{pmatrix} x & y \end{pmatrix}\begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = 8
$$

Os autovalores são 2 e 8, com direções $$(1, 1)$$ e $$(-1, 1)$$. Nos eixos dessas direções, a equação é $$2x'^2 + 8y'^2 = 8$$. Eliminar o termo $$xy$$ é diagonalizar uma matriz simétrica.

## Erros comuns

### Usar ordens diferentes em P e em D

A coluna $$i$$ de $$P$$ precisa ser um autovetor do $$i$$-ésimo elemento da diagonal de $$D$$. Se você trocar as colunas de uma, troque a diagonal da outra. As duas ordens são válidas, desde que combinem.

### Concluir que autovalor repetido impede a diagonalização

A matriz identidade tem um só autovalor, repetido, e é diagonal. O que decide é a quantidade de autovetores independentes. Calcule a dimensão do autoespaço antes de responder.

### Confundir diagonalizável com invertível

São propriedades independentes. $$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$$ é diagonal e não tem inversa. $$\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$$ tem inversa e não é diagonalizável. Invertível significa não ter autovalor zero.

### Usar a transposta no lugar da inversa sem normalizar

A igualdade $$P^{-1} = P^T$$ exige colunas ortogonais **e** de norma 1. Com $$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$, $$P^T P = 2I$$, e não $$I$$.

## No dia a dia das empresas

**Análise de componentes principais.** Para resumir uma tabela com muitas colunas numéricas, calcula-se a matriz de covariância, que é simétrica, e seus autovetores. Os de maior autovalor indicam as direções em que os dados mais variam. Manter só algumas delas reduz o tamanho dos dados e permite desenhá-los em um gráfico.

**Projeções de longo prazo.** Em modelos de migração de clientes, a forma $$PD^nP^{-1}$$ separa o que permanece, associado ao autovalor 1, do que desaparece com o tempo. A equipe consegue dizer em quantos meses a base estará perto do equilíbrio sem simular mês a mês.

**Uso de bibliotecas.** O NumPy oferece `numpy.linalg.eig` para matrizes quadradas em geral e `numpy.linalg.eigh` para simétricas. A segunda aproveita a simetria e devolve autovetores ortonormais. Escolher a função certa evita resultados com pequenas partes imaginárias causadas por arredondamento.
