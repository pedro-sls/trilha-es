---
title: "Espaços vetoriais"
summary: "Como reconhecer espaços e subespaços vetoriais, encontrar bases e calcular dimensões."
estimatedMinutes: 60
requires:
  - algebra-vetorial/dependencia-linear-e-bases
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

Setas no plano podem ser somadas e multiplicadas por números. Polinômios também. Matrizes, listas de mil medições e sinais de áudio, idem. Em todos esses casos, as contas seguem as mesmas regras. Então, em vez de estudar cada conjunto separadamente, podemos estudar as regras. O que for provado a partir delas vale para todos de uma vez. Quem programa conhece a ideia: é como escrever código para uma interface, e não para uma classe específica.

### Definição

Um **espaço vetorial** real é um conjunto $$V$$, não vazio, com duas operações: somar dois elementos e multiplicar um elemento por um número real. Os resultados precisam continuar em $$V$$. Além disso, para quaisquer $$u, v, w$$ em $$V$$ e números $$k, m$$, valem oito regras:

| Soma                                   | Produto por escalar    |
| -------------------------------------- | ---------------------- |
| $$u + v = v + u$$                      | $$k(u + v) = ku + kv$$ |
| $$(u + v) + w = u + (v + w)$$          | $$(k + m)u = ku + mu$$ |
| existe $$0$$ tal que $$u + 0 = u$$     | $$k(mu) = (km)u$$      |
| existe $$-u$$ tal que $$u + (-u) = 0$$ | $$1u = u$$             |

Os elementos de $$V$$ são chamados de **vetores**, mesmo que não sejam setas. Exemplos importantes:

- $$\mathbb{R}^n$$: listas de $$n$$ números reais;
- $$P_n$$: polinômios de grau no máximo $$n$$, junto com o polinômio nulo;
- $$M_{m \times n}$$: matrizes $$m \times n$$;
- as funções reais definidas em um intervalo.

### Subespaços

Um **subespaço** de $$V$$ é um subconjunto $$W$$ que, com as mesmas operações, também é um espaço vetorial. As oito regras são herdadas, então basta verificar três condições:

1. o vetor nulo pertence a $$W$$;
2. se $$u$$ e $$v$$ estão em $$W$$, então $$u + v$$ está em $$W$$;
3. se $$u$$ está em $$W$$, então $$ku$$ está em $$W$$ para todo real $$k$$.

**Exemplo resolvido.** $$W = \{(x, y, z) : x + y - 2z = 0\}$$ é subespaço de $$\mathbb{R}^3$$?

1. $$0 + 0 - 0 = 0$$, então o vetor nulo está em $$W$$.
2. Se $$x_1 + y_1 - 2z_1 = 0$$ e $$x_2 + y_2 - 2z_2 = 0$$, somando as igualdades obtemos

   $$
   (x_1 + x_2) + (y_1 + y_2) - 2(z_1 + z_2) = 0
   $$

3. Multiplicando a igualdade por $$k$$, $$kx + ky - 2kz = 0$$.

As três valem, então é um subespaço: um plano que passa pela origem. Já $$\{(x, y) : x + y = 1\}$$ não é, porque o vetor nulo não satisfaz a condição.

Em geral, as soluções de um sistema **homogêneo** $$AX = 0$$ formam um subespaço. Em $$\mathbb{R}^3$$, os subespaços são só estes: a origem, as retas pela origem, os planos pela origem e o espaço todo.

### Subespaço gerado e independência

O **subespaço gerado** por um conjunto de vetores é o conjunto de todas as combinações lineares deles. Um vetor não nulo gera uma reta. Dois vetores não paralelos geram um plano.

Os vetores são **linearmente independentes** (LI) quando a única combinação que resulta em $$0$$ é a de coeficientes todos nulos. É a mesma definição que você viu em Álgebra Vetorial, agora em qualquer espaço.

### Base e dimensão

Uma **base** de $$V$$ é um conjunto de vetores que

- **gera** $$V$$, ou seja, tem vetores suficientes; e
- é **LI**, ou seja, não tem vetores sobrando.

Todas as bases de um mesmo espaço têm a mesma quantidade de vetores. Esse número é a **dimensão** do espaço:

| Espaço             | Uma base                       | Dimensão |
| ------------------ | ------------------------------ | -------- |
| $$\mathbb{R}^n$$   | base canônica                  | $$n$$    |
| $$P_2$$            | $$1, t, t^2$$                  | 3        |
| $$M_{2 \times 2}$$ | matrizes com um 1 e três zeros | 4        |

Em um espaço de dimensão $$n$$, mais de $$n$$ vetores são sempre LD, e menos de $$n$$ nunca geram o espaço. Se você tem exatamente $$n$$ vetores, basta verificar uma das duas condições. A outra vem de graça.

**Exemplo resolvido.** Encontre uma base do plano $$W$$, dado por $$x + y - 2z = 0$$.

1. Isole uma variável: $$x = -y + 2z$$. As outras duas são livres.
2. Escreva o vetor genérico e separe as variáveis livres:

$$
(-y + 2z,\ y,\ z) = y(-1, 1, 0) + z(2, 0, 1)
$$

3. Os vetores $$(-1, 1, 0)$$ e $$(2, 0, 1)$$ geram $$W$$ e não são paralelos. Formam uma base, e $$\dim W = 2$$.

**Exemplo resolvido.** Qual é a dimensão do subespaço gerado por $$(1, 1, 2)$$, $$(2, 1, 3)$$ e $$(3, 2, 5)$$?

Coloque os vetores nas linhas de uma matriz e escalone. As operações nas linhas não alteram o subespaço gerado:

$$
\begin{pmatrix} 1 & 1 & 2 \\ 2 & 1 & 3 \\ 3 & 2 & 5 \end{pmatrix} \to \begin{pmatrix} 1 & 1 & 2 \\ 0 & -1 & -1 \\ 0 & -1 & -1 \end{pmatrix} \to \begin{pmatrix} 1 & 1 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & 0 \end{pmatrix}
$$

Sobraram duas linhas não nulas, então a dimensão é 2. De fato, o terceiro vetor é a soma dos dois primeiros.

### Coordenadas

Fixada uma base e a ordem de seus vetores, cada vetor se escreve de uma única maneira como combinação dela. Os coeficientes são as **coordenadas** do vetor na base.

**Exemplo resolvido.** Coordenadas de $$p(t) = 4 + 3t + 2t^2$$ na base $$\{1,\ 1 + t,\ 1 + t + t^2\}$$ de $$P_2$$:

1. Agrupe a combinação $$a \cdot 1 + b(1 + t) + c(1 + t + t^2)$$ por potências de $$t$$. Ela vira $$(a + b + c) + (b + c)t + ct^2$$.
2. Comparando os coeficientes: $$c = 2$$, $$b + c = 3$$ e $$a + b + c = 4$$.
3. Logo, $$c = 2$$, $$b = 1$$ e $$a = 1$$. As coordenadas são $$(1, 1, 2)$$.

Com coordenadas, um polinômio de $$P_2$$ vira um vetor de $$\mathbb{R}^3$$, e todas as técnicas com matrizes passam a servir para polinômios.

## Erros comuns

### Testar só o vetor nulo

Conter o vetor nulo é necessário, mas não basta. O conjunto $$\{(x, y) : y = x^2\}$$ contém $$(0, 0)$$ e não é subespaço: $$(1, 1)$$ está nele, e $$2(1, 1) = (2, 2)$$ não está. O teste do nulo serve para descartar rapidamente, e não para aprovar.

### Verificar o fechamento com um exemplo que dá certo

Para provar que é subespaço, use vetores genéricos. Para provar que não é, um único contraexemplo com números é suficiente.

### Confundir dimensão com o número de coordenadas

O plano $$x + y - 2z = 0$$ tem vetores com três coordenadas e dimensão 2. A dimensão conta quantos parâmetros são livres, e não o tamanho da lista.

### Contar os coeficientes errados em um polinômio

$$P_2$$ tem dimensão 3, e não 2, porque há três coeficientes: o de $$1$$, o de $$t$$ e o de $$t^2$$. O termo constante também conta.

## No dia a dia das empresas

**Representar itens por vetores.** Em sistemas de busca e recomendação, cada item vira um vetor de $$\mathbb{R}^n$$, com $$n$$ na casa das centenas ou milhares. Bancos de dados vetoriais costumam pedir a dimensão ao criar a tabela ou coleção e só comparam vetores de mesma dimensão. Garantir que eles vieram do mesmo modelo cabe à equipe, porque o banco não confere isso.

**Dados com informação repetida.** Uma tabela com 20 colunas numéricas pode ter posto menor que 20, porque algumas são combinações de outras. A dimensão do subespaço gerado indica quanta informação independente existe e orienta quais colunas eliminar.

**Abstração por interface.** A definição por regras se parece com um contrato de código: quem implementa soma e produto por escalar, respeitando as oito regras, pode usar algoritmos genéricos. Bibliotecas de animação interpolam números, posições e cores com a mesma função por esse motivo.
