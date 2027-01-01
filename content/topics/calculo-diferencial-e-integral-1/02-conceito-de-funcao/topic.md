---
title: "Funções: conceito, domínio, contradomínio e imagem"
summary: O que é uma função, como achar seu domínio e sua imagem, e como compor funções.
estimatedMinutes: 50
requires:
  - calculo-diferencial-e-integral-1/numeros-reais-e-desigualdades
references:
  - author: FLEMMING, Diva Marília; GONÇALVES, Mirian Buss
    title: "Cálculo A: funções, limite, derivação e integração"
    publisher: Pearson Prentice Hall
    year: 2006
  - author: ANTON, Howard; BIVENS, Irl; DAVIS, Stephen
    title: Cálculo, v. 1
    publisher: Bookman
    year: 2014
  - author: STEWART, James
    title: Cálculo, v. 1
    publisher: Cengage Learning
    year: 2015
---

## Explicação

Uma entregadora cobra R$ 8,00 fixos mais R$ 1,50 por quilômetro e atende até 20 km. Informada a distância, o preço fica determinado, sem ambiguidade. Essa dependência é uma **função**.

### A definição

Uma função $$f$$ de um conjunto $$A$$ em um conjunto $$B$$ é uma regra que associa a **cada** elemento de $$A$$ **um único** elemento de $$B$$. Escrevemos $$f: A \to B$$.

- **Domínio**: o conjunto $$A$$, das entradas permitidas.
- **Contradomínio**: o conjunto $$B$$, onde as saídas devem estar.
- **Imagem**: o conjunto das saídas que realmente ocorrem. Ela está contida no contradomínio, mas pode ser menor.

No problema da entrega, $$p(d) = 8 + 1{,}5d$$, com domínio $$[0, 20]$$. Como o preço cresce com a distância, a imagem vai de $$p(0) = 8$$ a $$p(20) = 38$$, isto é, $$[8, 38]$$. O contradomínio pode ser $$\mathbb{R}$$.

A letra entre parênteses é só um espaço reservado. Se $$f(x) = x^2 - 3x$$, para calcular $$f(2 + h)$$ troque **cada** $$x$$ por $$(2 + h)$$, com parênteses:

$$
f(2 + h) = (2 + h)^2 - 3(2 + h) = 4 + 4h + h^2 - 6 - 3h = h^2 + h - 2
$$

Usamos o quadrado da soma, $$(a + b)^2 = a^2 + 2ab + b^2$$, e distribuímos o $$-3$$. Essa conta será repetida muitas vezes quando chegarmos à derivada.

### Domínio natural

Quando só a fórmula é dada, o domínio é o maior conjunto de números reais em que ela faz sentido. Procure três problemas:

| A fórmula tem      | Exigência                    |
| ------------------ | ---------------------------- |
| Denominador        | denominador diferente de 0   |
| Raiz de índice par | radicando maior ou igual a 0 |
| Logaritmo          | logaritmando maior que 0     |

O logaritmo será revisto no próximo tópico.

**Exemplo 1.** Domínio de $$f(x) = \frac{\sqrt{x - 1}}{x - 3}$$.

- A raiz exige $$x - 1 \ge 0$$, ou seja, $$x \ge 1$$.
- O denominador exige $$x - 3 \ne 0$$, ou seja, $$x \ne 3$$.
- As duas condições devem valer ao mesmo tempo: $$[1, 3) \cup (3, \infty)$$.

**Exemplo 2.** Domínio de $$g(x) = \frac{1}{\sqrt{x - 2}}$$. A raiz está no denominador, então não pode ser zero. As duas exigências se juntam em $$x - 2 > 0$$, e o domínio é $$(2, \infty)$$.

### Como achar a imagem

A pergunta é: para quais valores de $$y$$ a equação $$f(x) = y$$ tem solução no domínio?

**Exemplo 3.** Imagem de $$f(x) = x^2 - 4x + 7$$, com domínio $$\mathbb{R}$$.

Complete o quadrado. Metade de 4 é 2, e $$(x - 2)^2 = x^2 - 4x + 4$$. Faltam 3 para chegar a 7:

$$
f(x) = (x - 2)^2 + 3
$$

Um quadrado nunca é negativo, e vale zero quando $$x = 2$$. Logo $$f(x) \ge 3$$. Todo $$y \ge 3$$ é atingido, pois $$(x - 2)^2 = y - 3$$ tem solução. A imagem é $$[3, \infty)$$.

### Funções definidas por partes e gráficos

A regra pode mudar conforme a entrada:

$$
f(x) =
\begin{cases}
x^2, & \text{se } x < 1 \\
3 - x, & \text{se } x \ge 1
\end{cases}
$$

Para calcular, veja primeiro em que trecho a entrada está: $$f(-2) = 4$$, $$f(1) = 2$$ e $$f(5) = -2$$. É uma só função, com duas fórmulas.

O **gráfico** de $$f$$ é o conjunto dos pontos $$(x, f(x))$$. Uma curva é gráfico de uma função de $$x$$ quando toda reta vertical a corta em no máximo um ponto. A circunferência $$x^2 + y^2 = 4$$ não passa nesse teste: em $$x = 0$$ há $$y = 2$$ e $$y = -2$$.

No gráfico, o domínio é lido no eixo horizontal e a imagem, no vertical.

### Composição

**Compor** é usar a saída de uma função como entrada de outra:

$$
(f \circ g)(x) = f(g(x))
$$

Primeiro age a de dentro, $$g$$. Com $$f(x) = 2x + 1$$ e $$g(x) = x^2$$:

- $$(f \circ g)(3) = f(9) = 19$$;
- $$(g \circ f)(3) = g(7) = 49$$.

A ordem importa. O domínio de $$f \circ g$$ reúne os $$x$$ do domínio de $$g$$ para os quais $$g(x)$$ está no domínio de $$f$$. Com $$f(x) = \sqrt{x}$$ e $$g(x) = x - 5$$, temos $$f(g(x)) = \sqrt{x - 5}$$, definida só para $$x \ge 5$$.

### Quando duas funções são iguais

Elas precisam ter o mesmo domínio, o mesmo contradomínio e o mesmo valor em cada ponto. Compare $$f(x) = \frac{x^2 - 1}{x - 1}$$ com $$g(x) = x + 1$$. Como $$x^2 - 1 = (x - 1)(x + 1)$$, as duas coincidem quando $$x \ne 1$$. Mas $$f$$ não está definida em 1, e $$g$$ está. São funções diferentes. Essa distinção será a base do estudo de limites.

## Erros comuns

### Distribuir a função sobre a soma

Escrever $$f(a + h) = f(a) + f(h)$$ ou $$f(a + h) = f(a) + h$$ é falso em geral. Com $$f(x) = x^2$$, $$f(2 + 1) = 9$$, mas $$f(2) + f(1) = 5$$. Substitua a entrada inteira, entre parênteses, na fórmula.

### Simplificar antes de achar o domínio

Em $$\frac{x^2 - 1}{x - 1}$$, quem simplifica primeiro conclui que o domínio é $$\mathbb{R}$$. O domínio pertence à expressão original, que não aceita $$x = 1$$. Ache o domínio e só depois simplifique.

### Confundir contradomínio com imagem

Para $$f: \mathbb{R} \to \mathbb{R}$$ com $$f(x) = x^2$$, o contradomínio é $$\mathbb{R}$$, porque foi declarado assim. A imagem é $$[0, \infty)$$, porque nenhum quadrado é negativo. O contradomínio faz parte da definição; a imagem precisa ser descoberta.

### Trocar a ordem da composição

Em $$f(g(x))$$, a leitura da esquerda para a direita faz parecer que $$f$$ age primeiro. Comece pelos parênteses internos: calcule $$g(x)$$ e aplique $$f$$ ao resultado.

## No dia a dia das empresas

**Assinatura de funções no código.** Em `function frete(distancia: number): number`, os tipos lembram domínio e contradomínio. Mas `number` também aceita -5, que não é uma distância. O domínio real é menor que o tipo, e essa diferença vira validação de entrada. Vale a ressalva: uma função de código pode depender da hora ou de um banco de dados, e nesse caso não é função no sentido matemático.

**Tabelas de preço.** Planos com franquia e excedente são funções por partes. Escrever a regra com os trechos e suas fronteiras, antes de programar, revela dúvidas como "quem usa exatamente 10 GB paga excedente?".

**Encadeamento de etapas.** Um processamento que limpa um texto, depois o separa em palavras e depois as conta é uma composição. A saída de cada etapa precisa pertencer ao domínio da seguinte.
