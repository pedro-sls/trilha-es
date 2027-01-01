---
title: "Autovalores e autovetores"
summary: "Como encontrar as direções que uma transformação linear preserva e o fator pelo qual ela as estica."
estimatedMinutes: 55
requires:
  - algebra-linear/transformacoes-lineares
  - algebra-linear/sistemas-lineares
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

Um serviço tem dois planos, Básico e Completo. Todo mês, uma parte dos clientes muda de plano, sempre nas mesmas proporções. Depois de muito tempo, a divisão entre os planos se estabiliza? Em que valores? A mudança mensal é a multiplicação por uma matriz, e a pergunta é se existe um vetor que essa matriz não altera. Vetores que mantêm a direção ao serem transformados revelam o comportamento de um sistema a longo prazo.

### Definição

Seja $$A$$ uma matriz quadrada. Um vetor **não nulo** $$v$$ é um **autovetor** de $$A$$ quando existe um número $$\lambda$$ tal que

$$
Av = \lambda v
$$

O número $$\lambda$$ (lê-se "lambda") é o **autovalor** associado a $$v$$. A definição vale também para um operador linear $$T$$: $$T(v) = \lambda v$$.

Em geral, multiplicar por $$A$$ muda a direção de um vetor. Os autovetores são as exceções: a transformação só os estica, encolhe ou inverte. Com $$\lambda = 2$$, o comprimento dobra. Com $$\lambda = -1$$, o sentido se inverte. Com $$\lambda = 1$$, o vetor não muda. Com $$\lambda = 0$$, ele vai para o vetor nulo.

Se $$v$$ é autovetor, todo múltiplo não nulo de $$v$$ também é, com o mesmo autovalor. Por isso, falamos em **direções** próprias.

**Testar é fácil.** Para $$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$$ e $$v = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$$, temos $$Av = \begin{pmatrix} 5 \\ 5 \end{pmatrix} = 5v$$. Então $$v$$ é autovetor com autovalor 5. Já $$\begin{pmatrix} 1 \\ 0 \end{pmatrix}$$ vai para $$\begin{pmatrix} 4 \\ 2 \end{pmatrix}$$, que não é múltiplo dele.

### Como encontrar os autovalores

Reescreva $$Av = \lambda v$$ como $$(A - \lambda I)v = 0$$. É um sistema homogêneo, e queremos solução **não nula**. Isso só ocorre quando a matriz do sistema tem determinante zero:

$$
\det(A - \lambda I) = 0
$$

O lado esquerdo é um polinômio em $$\lambda$$, o **polinômio característico**. Suas raízes são os autovalores.

**Exemplo resolvido.** Autovalores da matriz anterior:

$$
\det\begin{pmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{pmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10
$$

As raízes de $$\lambda^2 - 7\lambda + 10 = 0$$ são $$\lambda = 5$$ e $$\lambda = 2$$.

Para uma matriz 2 por 2, o polinômio é sempre $$\lambda^2 - (\operatorname{tr} A)\lambda + \det A$$, em que o **traço** $$\operatorname{tr} A$$ é a soma da diagonal principal. Daí vem uma conferência rápida, válida para qualquer tamanho quando se contam todas as raízes com repetição: **a soma dos autovalores é o traço, e o produto é o determinante**. Aqui, $$5 + 2 = 7$$ e $$5 \cdot 2 = 10$$.

### Como encontrar os autovetores

Para cada autovalor, resolva $$(A - \lambda I)v = 0$$. As soluções formam um subespaço, o **autoespaço** de $$\lambda$$.

- **$$\lambda = 5$$**: $$\begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = 0$$ dá $$y = x$$. Um autovetor é $$(1, 1)$$.
- **$$\lambda = 2$$**: $$\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = 0$$ dá $$y = -2x$$. Um autovetor é $$(1, -2)$$.

As linhas do sistema sempre saem dependentes. Se a única solução for a nula, há erro no autovalor.

### Casos que merecem atenção

**Matriz triangular ou diagonal.** Os autovalores são os elementos da diagonal, porque o determinante de $$A - \lambda I$$ é o produto deles. Em $$\begin{pmatrix} 2 & 7 \\ 0 & 5 \end{pmatrix}$$, são 2 e 5.

**Nenhum autovalor real.** A rotação de $$90°$$, $$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$, tem polinômio $$\lambda^2 + 1$$, sem raízes reais. Faz sentido: um giro de $$90°$$ muda a direção de todos os vetores não nulos.

**Autovalor repetido.** Um autovalor pode ser raiz mais de uma vez, e o autoespaço dele pode ter dimensão menor que esse número de vezes. Para $$\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$$, o 2 é raiz dupla, mas os autovetores são só os múltiplos de $$(1, 0)$$.

**Autovalor zero.** $$\lambda = 0$$ é autovalor exatamente quando $$\det A = 0$$, isto é, quando $$A$$ não é invertível.

Um fato importante para o próximo passo: autovetores de autovalores **diferentes** são sempre linearmente independentes.

### O problema dos planos

Suponha que, a cada mês, 10% dos clientes do Básico passem para o Completo e 20% dos clientes do Completo voltem para o Básico. Com $$x$$ no Básico e $$y$$ no Completo:

$$
\begin{pmatrix} x_{\text{novo}} \\ y_{\text{novo}} \end{pmatrix} = \begin{pmatrix} 0{,}9 & 0{,}2 \\ 0{,}1 & 0{,}8 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}
$$

O traço é 1,7, e o determinante é $$0{,}72 - 0{,}02 = 0{,}7$$. Os autovalores são 1 e 0,7, que têm soma 1,7 e produto 0,7.

A situação estável é um autovetor de $$\lambda = 1$$, pois $$Av = v$$. De $$-0{,}1x + 0{,}2y = 0$$ vem $$x = 2y$$. A proporção é $$(2, 1)$$: a longo prazo, dois terços dos clientes ficam no Básico e um terço, no Completo, qualquer que seja a divisão inicial. O outro autovalor diz a velocidade: a diferença em relação ao equilíbrio é multiplicada por 0,7 a cada mês.

## Erros comuns

### Aceitar o vetor nulo como autovetor

$$A \cdot 0 = \lambda \cdot 0$$ vale para qualquer $$\lambda$$, e por isso o vetor nulo é excluído da definição. O **autovalor** pode ser zero, mas o **autovetor** não.

### Subtrair lambda de todos os elementos

$$A - \lambda I$$ altera só a diagonal principal, porque a identidade tem zeros fora dela. Subtrair $$\lambda$$ da matriz inteira leva a outro polinômio.

### Escalonar a matriz antes de calcular os autovalores

As operações nas linhas preservam as soluções de um sistema, mas, em geral, mudam os autovalores. Calcule $$\det(A - \lambda I)$$ com a matriz original. Só depois, com $$\lambda$$ conhecido, escalone o sistema para achar os autovetores.

### Cancelar um fator com lambda

Em $$\lambda^2 = 3\lambda$$, dividir por $$\lambda$$ elimina a solução $$\lambda = 0$$. Passe tudo para um lado e fatore: $$\lambda(\lambda - 3) = 0$$.

## No dia a dia das empresas

**Ordenar páginas e perfis por importância.** O PageRank, algoritmo publicado pelos criadores do Google, trata a importância das páginas como um autovetor de autovalor 1 de uma matriz construída a partir dos links. Ideias parecidas são usadas para achar pessoas influentes em redes.

**Previsão de migração entre estados.** Clientes ativos, inativos e cancelados mudam de situação a cada mês. Um modelo como o dos planos estima a composição futura da base. A conclusão depende de as proporções continuarem iguais, o que precisa ser verificado com dados novos.

**Estabilidade de cálculos repetidos.** Em simulações e sistemas de controle, a mesma matriz é aplicada milhares de vezes. Se algum autovalor tem módulo maior que 1, pequenos erros podem crescer sem parar. Verificar os autovalores ajuda a explicar por que uma simulação "explode".
