---
title: "Retas: equações vetorial, paramétricas e simétricas"
summary: "Como descrever uma reta do espaço por um ponto e uma direção, por dois pontos ou pela interseção de dois planos."
estimatedMinutes: 45
requires:
  - algebra-vetorial/vetores
  - algebra-vetorial/planos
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

Você clica em um objeto de uma cena 3D. A tela é plana, mas o objeto está em alguma profundidade. O programa imagina uma linha reta que sai da câmera, passa pelo ponto clicado e segue cena adentro, e procura o primeiro objeto que ela encontra. Como escrever essa reta? No plano, você usaria $$y = ax + b$$. No espaço, uma única equação do primeiro grau descreve um plano, e não uma reta. A saída é descrever o caminho de um ponto que anda.

### Um ponto e uma direção

Uma reta fica determinada por um ponto $$A$$ e um vetor não nulo $$\vec{v}$$ paralelo a ela, chamado **vetor diretor**. Para chegar a qualquer ponto da reta, parta de $$A$$ e ande um múltiplo de $$\vec{v}$$. Essa é a **equação vetorial**:

$$
P = A + t\vec{v}, \qquad t \in \mathbb{R}
$$

O número $$t$$ é o **parâmetro**. Pense nele como o tempo: em $$t = 0$$ você está em $$A$$, em $$t = 1$$ andou um vetor $$\vec{v}$$, e valores negativos levam para trás. Cada valor de $$t$$ dá um ponto, e cada ponto da reta corresponde a um único $$t$$.

Com $$A = (x_0, y_0, z_0)$$ e $$\vec{v} = (a, b, c)$$, separamos as coordenadas e temos as **equações paramétricas**:

$$
\begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \end{cases}
$$

Se $$a$$, $$b$$ e $$c$$ são todos diferentes de zero, isolamos $$t$$ em cada linha e igualamos. São as **equações simétricas**:

$$
\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}
$$

As três formas descrevem a mesma reta. Nas paramétricas, os coeficientes de $$t$$ formam o vetor diretor. Nas simétricas, ele está nos denominadores.

**Exemplo resolvido.** Reta por $$A = (1, -2, 3)$$ com vetor diretor $$\vec{v} = (2, 1, -1)$$.

- Vetorial: $$P = (1, -2, 3) + t(2, 1, -1)$$.
- Paramétricas: $$x = 1 + 2t$$, $$y = -2 + t$$, $$z = 3 - t$$.
- Simétricas: $$\dfrac{x - 1}{2} = \dfrac{y + 2}{1} = \dfrac{z - 3}{-1}$$.

O ponto $$(5, 0, 1)$$ está na reta? Pela primeira equação, $$1 + 2t = 5$$ dá $$t = 2$$. Esse mesmo valor precisa servir nas outras: $$-2 + 2 = 0$$ e $$3 - 2 = 1$$. Serve, então o ponto está na reta.

### Dois pontos

Por dois pontos distintos passa uma única reta. O vetor diretor é a diferença entre eles.

**Exemplo resolvido.** Reta por $$A = (2, 1, 0)$$ e $$B = (4, 0, 3)$$: $$\vec{v} = \overrightarrow{AB} = (2, -1, 3)$$, e a reta é

$$
P = (2, 1, 0) + t(2, -1, 3)
$$

Com essa escolha, $$t = 0$$ dá $$A$$ e $$t = 1$$ dá $$B$$. O **segmento** $$AB$$ é a parte com $$0 \leq t \leq 1$$. Se $$t \geq 0$$, temos a **semirreta** que sai de $$A$$ e passa por $$B$$. É essa a linha que sai da câmera, chamada de **raio** em computação gráfica.

### Interseção de dois planos

Dois planos não paralelos se cortam em uma reta. Os pontos dela satisfazem as duas equações ao mesmo tempo:

$$
\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \end{cases}
$$

Para passar à forma paramétrica, precisamos de um ponto e de uma direção.

**Exemplo resolvido.**

1. **Direção.** A reta está nos dois planos, então é ortogonal às duas normais. O produto vetorial $$(1, 1, -1) \times (2, -1, 1)$$ tem essa propriedade e vale $$(0, -3, -3)$$. Podemos usar o múltiplo mais simples $$\vec{v} = (0, 1, 1)$$.
2. **Um ponto.** Escolha um valor para uma variável e resolva o sistema. Com $$z = 0$$, sobra $$x + y = 2$$ e $$2x - y = 1$$. Somando, $$3x = 3$$, então $$x = 1$$ e $$y = 1$$. O ponto é $$(1, 1, 0)$$. Nem toda escolha serve: com $$x = 0$$, o sistema não teria solução, pois toda a reta tem $$x = 1$$. Se isso acontecer, fixe outra variável.
3. **Equações.** $$x = 1$$, $$y = 1 + t$$, $$z = t$$.

Para conferir, substitua nos dois planos: $$1 + (1 + t) - t = 2$$ e $$2 - (1 + t) + t = 1$$, para todo $$t$$.

### Quando uma componente do diretor é zero

Na reta anterior, $$\vec{v} = (0, 1, 1)$$, e a forma simétrica teria uma divisão por zero. Nesse caso, escreva a coordenada constante à parte:

$$
x = 1, \qquad \frac{y - 1}{1} = \frac{z}{1}
$$

As equações paramétricas não têm esse problema, e por isso são as preferidas nos programas.

### A mesma reta com muitas caras

Qualquer ponto da reta serve como ponto inicial, e qualquer múltiplo não nulo de $$\vec{v}$$ serve como diretor. As equações $$P = (1, 0, 2) + t(1, 2, -1)$$ e $$P = (2, 2, 1) + s(-2, -4, 2)$$ descrevem a mesma reta, porque os diretores são paralelos e $$(2, 2, 1)$$ é o ponto de $$t = 1$$ da primeira. Para comparar duas retas, verifique essas duas condições em vez de comparar os números.

## Erros comuns

### Ler o ponto com o sinal trocado nas simétricas

Em $$\frac{x - 2}{3} = \frac{y + 1}{-2} = \frac{z}{5}$$, o ponto é $$(2, -1, 0)$$, e não $$(-2, 1, 0)$$. A forma padrão é $$y - y_0$$, e $$y + 1 = y - (-1)$$.

### Achar um t diferente em cada coordenada

Para um ponto pertencer à reta, **um único** valor de $$t$$ precisa satisfazer as três equações. Testar só a primeira coordenada não prova nada.

### Usar um ponto no lugar do vetor diretor

A reta que passa por $$A = (2, 1, 0)$$ e $$B = (4, 0, 3)$$ não tem direção $$(4, 0, 3)$$. Esse seria o diretor da reta que liga a origem a $$B$$. A direção é a diferença $$B - A$$.

### Repetir a letra do parâmetro em duas retas

Ao procurar o encontro de duas retas, use $$t$$ em uma e $$s$$ na outra. Com a mesma letra, você exigiria que os dois pontos chegassem lá ao mesmo tempo, o que é outra pergunta.

## No dia a dia das empresas

**Seleção com o mouse em 3D.** O clique gera um raio $$P = A + t\vec{v}$$. Para cada objeto candidato, o programa calcula o valor de $$t$$ do encontro. O menor $$t$$ positivo indica o objeto da frente. Valores negativos ficam atrás da câmera e são descartados.

**Colisão de objetos rápidos.** Um projétil pode atravessar uma parede fina entre um quadro e outro sem nunca estar dentro dela. A solução é testar o segmento que liga a posição anterior à atual, com $$t$$ entre 0 e 1, em vez de testar só a posição final.

**Extrapolação de tendências.** Dado o consumo de disco em dois momentos, a reta que passa pelos dois pontos estima quando o limite será atingido, com $$t > 1$$. A conta é simples. A fragilidade está em supor que o crescimento continuará igual.
