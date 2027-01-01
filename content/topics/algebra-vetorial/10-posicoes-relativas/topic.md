---
title: "Posições relativas, interseções e ângulos"
summary: "Como descobrir se retas e planos são paralelos, se cortam ou são reversos e calcular o ponto de encontro e o ângulo."
estimatedMinutes: 60
requires:
  - algebra-vetorial/planos
  - algebra-vetorial/retas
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

Dois drones seguem rotas retas. As rotas se cruzam? Vistas de cima, talvez pareçam se cruzar, mas um pode passar bem acima do outro. No espaço, "não são paralelas" e "se encontram" não são a mesma coisa. Vamos montar um roteiro para cada combinação de reta e plano. As perguntas são sempre duas: o que as **direções** dizem, e se há **ponto em comum**.

### Duas retas

Sejam $$r: P = A + t\vec{v}$$ e $$s: P = B + h\vec{w}$$. Há quatro possibilidades:

| $$\vec{v}$$ e $$\vec{w}$$ | Condição extra                                     | Posição                           |
| ------------------------- | -------------------------------------------------- | --------------------------------- |
| paralelos                 | $$A$$ pertence a $$s$$                             | **coincidentes** (a mesma reta)   |
| paralelos                 | $$A$$ não pertence a $$s$$                         | **paralelas distintas**           |
| não paralelos             | $$[\overrightarrow{AB}, \vec{v}, \vec{w}] = 0$$    | **concorrentes** (um ponto comum) |
| não paralelos             | $$[\overrightarrow{AB}, \vec{v}, \vec{w}] \neq 0$$ | **reversas**                      |

Retas **reversas** não estão em um mesmo plano: não se encontram nem são paralelas. O produto misto detecta isso porque retas concorrentes cabem em um plano, e então $$\overrightarrow{AB}$$, $$\vec{v}$$ e $$\vec{w}$$ são coplanares.

**Exemplo resolvido.** $$r: P = (1, 2, 0) + t(1, -1, 2)$$ e $$s: P = (0, 1, 1) + h(2, 0, 1)$$.

1. Os diretores não são múltiplos um do outro, então as retas são concorrentes ou reversas.
2. Iguale as coordenadas, com parâmetros diferentes:

$$
\begin{cases} 1 + t = 2h \\ 2 - t = 1 \\ 2t = 1 + h \end{cases}
$$

3. A segunda equação dá $$t = 1$$, e a primeira, $$h = 1$$. A terceira serve de teste: $$2 = 2$$. Ela é satisfeita, então as retas são concorrentes.
4. O ponto comum é $$(1, 2, 0) + (1, -1, 2) = (2, 1, 2)$$.

Se a terceira equação falhasse, elas seriam reversas.

**Ângulo entre retas.** Uma reta não tem sentido preferido, então tomamos o ângulo entre $$0°$$ e $$90°$$. O módulo garante isso:

$$
\cos\theta = \frac{\lvert \vec{v} \cdot \vec{w} \rvert}{\lVert \vec{v} \rVert\,\lVert \vec{w} \rVert}
$$

No exemplo, $$\cos\theta = \frac{\lvert 2 + 0 + 2 \rvert}{\sqrt{6}\sqrt{5}} = \frac{4}{\sqrt{30}}$$, e $$\theta \approx 43{,}1°$$. A fórmula também define o ângulo entre retas reversas.

### Dois planos

Tudo se decide pelas normais $$\vec{n_1}$$ e $$\vec{n_2}$$:

- **normais paralelas**: os planos são paralelos distintos ou coincidentes. São coincidentes quando a equação inteira de um é múltipla da do outro, inclusive o termo independente.
- **normais não paralelas**: os planos se cortam em uma reta, com direção $$\vec{n_1} \times \vec{n_2}$$.

O ângulo entre os planos é o ângulo, entre $$0°$$ e $$90°$$, formado pelas normais. Para $$x + y = 1$$ e $$y + z = 2$$, as normais são $$(1, 1, 0)$$ e $$(0, 1, 1)$$:

$$
\cos\theta = \frac{\lvert 0 + 1 + 0 \rvert}{\sqrt{2}\sqrt{2}} = \frac{1}{2} \quad\Rightarrow\quad \theta = 60°
$$

### Uma reta e um plano

Compare o diretor $$\vec{v}$$ da reta com a normal $$\vec{n}$$ do plano:

- $$\vec{n} \cdot \vec{v} \neq 0$$: a reta **fura** o plano em um único ponto;
- $$\vec{n} \cdot \vec{v} = 0$$: a reta é paralela ao plano. Se um ponto dela está no plano, ela está **contida** nele. Senão, não há ponto comum.

Cuidado: produto escalar zero entre $$\vec{v}$$ e a **normal** significa reta **paralela** ao plano, e não perpendicular. A reta é perpendicular ao plano quando $$\vec{v}$$ é paralelo a $$\vec{n}$$.

**Exemplo resolvido.** Reta $$P = (1, 2, 0) + t(1, -1, 2)$$ e plano $$2x + y + z = 7$$.

1. $$\vec{n} \cdot \vec{v} = 2 - 1 + 2 = 3 \neq 0$$, então há um ponto comum.
2. Substitua as paramétricas no plano: $$2(1 + t) + (2 - t) + 2t = 7$$, ou $$4 + 3t = 7$$, então $$t = 1$$.
3. O ponto é $$(2, 1, 2)$$. Conferindo no plano: $$4 + 1 + 2 = 7$$.

**Ângulo entre reta e plano.** O cosseno entre $$\vec{v}$$ e $$\vec{n}$$ mede o ângulo com a normal, que é o complemento do que queremos. Por isso, a fórmula usa o **seno**:

$$
\operatorname{sen}\theta = \frac{\lvert \vec{n} \cdot \vec{v} \rvert}{\lVert \vec{n} \rVert\,\lVert \vec{v} \rVert}
$$

No exemplo, $$\operatorname{sen}\theta = \frac{3}{\sqrt{6}\sqrt{6}} = \frac{1}{2}$$, e o ângulo é $$30°$$.

### Três planos

Três planos formam um sistema de três equações com três incógnitas. A interseção pode ser:

- **um ponto**, quando as três normais são LI, isto é, $$[\vec{n_1}, \vec{n_2}, \vec{n_3}] \neq 0$$;
- **uma reta**, como as páginas de um livro aberto que se encontram na lombada;
- **um plano**, quando os três coincidem;
- **vazia**, quando há planos paralelos distintos ou quando eles se cortam dois a dois em retas paralelas, como as faces de uma barraca comprida.

**Exemplo resolvido.** $$x + y + z = 6$$, $$x - y + z = 2$$ e $$2x + y - z = 1$$.

1. Subtraindo a segunda da primeira, $$2y = 4$$, então $$y = 2$$.
2. Sobram $$x + z = 4$$ e $$2x - z = -1$$. Somando, $$3x = 3$$, então $$x = 1$$ e $$z = 3$$.

Os planos se encontram em $$(1, 2, 3)$$.

## Erros comuns

### Concluir que retas não paralelas se cortam

Isso só vale no plano. No espaço, elas podem ser reversas. Depois de achar os dois parâmetros com duas das equações, teste sempre a terceira.

### Trocar paralelismo por perpendicularidade na reta com o plano

$$\vec{n} \cdot \vec{v} = 0$$ quer dizer que a reta é perpendicular à normal e, portanto, paralela ao plano ou contida nele. Lembre que a normal aponta para fora do plano.

### Usar cosseno no ângulo entre reta e plano

Quem usa $$\cos$$ encontra o ângulo com a normal. No exemplo, daria $$60°$$ em vez de $$30°$$. Entre duas retas ou dois planos, é cosseno. Entre reta e plano, é seno.

### Dizer que os planos coincidem olhando só as normais

Os planos $$2x - y + 3z = 1$$ e $$4x - 2y + 6z = 5$$ têm normais paralelas, mas dobrar a primeira equação dá $$4x - 2y + 6z = 2$$. Os termos independentes não combinam, então os planos são paralelos e distintos.

## No dia a dia das empresas

**Traçado de raios.** Para saber onde um raio atinge uma parede, o programa resolve a equação de $$t$$ do exemplo. Antes de dividir por $$\vec{n} \cdot \vec{v}$$, ele verifica se esse valor está muito perto de zero, o que indica um raio paralelo à parede. Sem o teste, o resultado seria um número enorme ou inválido.

**Ferramentas de projeto e construção.** Um programa de projeto de edifícios verifica se um cano, tratado como reta, cruza uma laje, tratada como plano, e informa a posição do furo. Os eixos de dois canos podem ser retas reversas, sem ponto em comum, e mesmo assim os canos passarem perto demais ou se tocarem. Aí o sistema precisa da distância entre os eixos.

**Comparações com tolerância.** Números de ponto flutuante são aproximados, e comparar um produto misto com zero exato não é confiável. As equipes definem uma tolerância e a testam com casos conhecidos, como retas que se cruzam por construção.
