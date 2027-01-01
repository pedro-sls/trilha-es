---
title: Números reais, intervalos, valor absoluto e desigualdades
summary: Como descrever conjuntos de números com intervalos e resolver desigualdades, inclusive com módulo, produto e quociente.
estimatedMinutes: 50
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

Um sistema deve responder em cerca de 200 milissegundos, com tolerância de 30 para mais ou para menos. Quais tempos são aceitáveis? Todos os números de 170 a 230, inclusive 187,5 e 203,27. São infinitos valores, então não dá para listá-los. Este tópico mostra como descrever conjuntos assim e como chegar a eles a partir de uma condição.

### Os conjuntos numéricos

| Conjunto  | Símbolo        | Exemplos                                    |
| --------- | -------------- | ------------------------------------------- |
| Naturais  | $$\mathbb{N}$$ | 0, 1, 2, 3                                  |
| Inteiros  | $$\mathbb{Z}$$ | -2, -1, 0, 1                                |
| Racionais | $$\mathbb{Q}$$ | $$\frac{3}{4}$$, $$-2$$, $$0{,}333\ldots$$  |
| Reais     | $$\mathbb{R}$$ | todos os anteriores, $$\sqrt{2}$$ e $$\pi$$ |

Cada conjunto contém o anterior. Alguns livros começam os naturais em 1; confira a convenção usada na sua turma. **Racional** é o número que pode ser escrito como fração de inteiros, com denominador diferente de zero. Os reais que não são racionais, como $$\sqrt{2}$$ e $$\pi$$, são os **irracionais**. Podemos imaginar os reais como todos os pontos de uma reta, sem buracos. O Cálculo trabalha com eles.

### Intervalos

Um **intervalo** é um trecho da reta. O colchete inclui a extremidade, e o parêntese a exclui.

| Notação          | Significado       |
| ---------------- | ----------------- |
| $$[a, b]$$       | $$a \le x \le b$$ |
| $$(a, b)$$       | $$a < x < b$$     |
| $$[a, b)$$       | $$a \le x < b$$   |
| $$[a, \infty)$$  | $$x \ge a$$       |
| $$(-\infty, b)$$ | $$x < b$$         |

O símbolo $$\infty$$ não é um número: indica que o intervalo não tem fim. Por isso ele sempre aparece com parêntese. Alguns livros escrevem $$]a, b[$$ no lugar de $$(a, b)$$. A **união** $$A \cup B$$ reúne os elementos que estão em pelo menos um dos conjuntos.

### Desigualdades: o que pode ser feito

Resolver uma desigualdade é achar todos os valores de $$x$$ que a tornam verdadeira. Você pode:

1. somar ou subtrair o mesmo número dos dois lados;
2. multiplicar ou dividir os dois lados por um número **positivo**;
3. multiplicar ou dividir por um número **negativo**, desde que **inverta o sinal** da desigualdade.

A inversão tem um motivo simples. Sabemos que $$2 < 5$$. Multiplicando por $$-1$$, temos $$-2$$ e $$-5$$, e na reta o $$-2$$ fica à direita: $$-2 > -5$$.

**Exemplo 1.** Resolva $$-3x + 5 \le 11$$.

- Subtraia 5 dos dois lados, para isolar o termo com $$x$$: $$-3x \le 6$$.
- Divida por $$-3$$ e inverta o sinal, porque $$-3$$ é negativo: $$x \ge -2$$.

A solução é $$[-2, \infty)$$. Teste um valor: com $$x = 0$$, temos $$5 \le 11$$, verdadeiro.

### Produtos e quocientes: estudo de sinal

**Exemplo 2.** Resolva $$x^2 - 5x + 6 < 0$$.

Primeiro, fatore. Em $$x^2 - Sx + P$$, as raízes têm soma $$S$$ e produto $$P$$, e cada raiz $$r$$ dá um fator $$x - r$$. Com soma 5 e produto 6, elas são 2 e 3. Logo, a desigualdade equivale a

$$
(x - 2)(x - 3) < 0
$$

Um produto é negativo quando os fatores têm sinais opostos. Cada fator só muda de sinal na sua raiz, então basta observar os três trechos separados por 2 e 3:

| Trecho        | $$x - 2$$ | $$x - 3$$ | Produto |
| ------------- | --------- | --------- | ------- |
| $$x < 2$$     | -         | -         | +       |
| $$2 < x < 3$$ | +         | -         | -       |
| $$x > 3$$     | +         | +         | +       |

A solução é $$(2, 3)$$.

**Exemplo 3.** Resolva $$\frac{2x + 1}{x - 1} \le 1$$.

A tentação é multiplicar os dois lados por $$x - 1$$, mas não sabemos se ele é positivo ou negativo. O caminho seguro é deixar zero de um lado e juntar tudo em uma fração:

$$
\frac{2x + 1}{x - 1} - 1 \le 0
\quad\Longrightarrow\quad
\frac{2x + 1 - (x - 1)}{x - 1} \le 0
\quad\Longrightarrow\quad
\frac{x + 2}{x - 1} \le 0
$$

Observe os parênteses em $$-(x - 1)$$: o sinal de menos vale para os dois termos. O numerador muda de sinal em $$-2$$ e o denominador, em 1. Entre eles, o numerador é positivo e o denominador, negativo, então o quociente é negativo. Fora desse trecho, os sinais são iguais e o quociente é positivo. O $$-2$$ entra, pois zera a fração. O 1 não entra, pois zeraria o denominador. Solução: $$[-2, 1)$$.

### Valor absoluto é distância

O **valor absoluto**, ou **módulo**, de $$x$$ é a distância de $$x$$ até zero:

$$
\lvert x \rvert =
\begin{cases}
x, & \text{se } x \ge 0 \\
-x, & \text{se } x < 0
\end{cases}
$$

O $$-x$$ da segunda linha não é negativo: se $$x = -4$$, então $$-x = 4$$. Do mesmo modo, $$\lvert x - c \rvert$$ é a distância entre $$x$$ e $$c$$. Daí saem duas regras, para $$a > 0$$:

- $$\lvert x \rvert < a$$ equivale a $$-a < x < a$$ (perto de zero);
- $$\lvert x \rvert > a$$ equivale a $$x < -a$$ ou $$x > a$$ (longe de zero).

Elas também valem com $$\le$$ e $$\ge$$. O problema do início fica $$\lvert t - 200 \rvert \le 30$$, ou seja, $$170 \le t \le 230$$.

**Exemplo 4.** Resolva $$\lvert 2x - 3 \rvert \le 5$$.

- Pela primeira regra, $$-5 \le 2x - 3 \le 5$$.
- Some 3 nas três partes: $$-2 \le 2x \le 8$$.
- Divida as três partes por 2: $$-1 \le x \le 4$$, isto é, $$[-1, 4]$$.

**Exemplo 5.** Resolva $$\lvert x + 1 \rvert > 3$$.

Pela segunda regra, $$x + 1 < -3$$ ou $$x + 1 > 3$$. Logo, $$x < -4$$ ou $$x > 2$$, e a solução é $$(-\infty, -4) \cup (2, \infty)$$.

Duas propriedades aparecem com frequência:

- $$\sqrt{x^2} = \lvert x \rvert$$, porque a raiz quadrada nunca é negativa;
- $$\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert$$, a **desigualdade triangular**.

## Erros comuns

### Não inverter o sinal ao dividir por negativo

De $$-2x < 6$$, muita gente conclui $$x < -3$$. Teste $$x = 0$$: ele satisfaz a desigualdade original, pois $$0 < 6$$, mas ficaria fora da resposta. O correto é $$x > -3$$. Testar um número é uma verificação rápida para qualquer desigualdade.

### Multiplicar por uma expressão de sinal desconhecido

De $$\frac{1}{x} < 2$$, multiplicar por $$x$$ e concluir só que $$x > \frac{1}{2}$$ perde todos os negativos, que também servem. O sinal de $$x$$ não é conhecido, logo não se sabe se a desigualdade inverte. Passe tudo para um lado e estude o sinal da fração.

### Tirar a raiz dos dois lados sem o módulo

De $$x^2 < 9$$ não se conclui apenas $$x < 3$$, porque $$x = -10$$ satisfaria a resposta e não a desigualdade. Como $$\sqrt{x^2} = \lvert x \rvert$$, o certo é $$\lvert x \rvert < 3$$, isto é, $$-3 < x < 3$$.

### Juntar "longe de zero" em uma desigualdade dupla

Escrever $$-3 > x > 3$$ para $$\lvert x \rvert > 3$$ pede um número menor que $$-3$$ e, ao mesmo tempo, maior que 3. Nenhum serve. São dois trechos separados, ligados por "ou".

## No dia a dia das empresas

**Validação de limites.** A regra "desconto de 5% até menos de 30%" é o intervalo $$[5, 30)$$. Saber se cada extremidade entra define se o código usa `<` ou `<=`, e os testes automatizados costumam verificar justamente esses valores de fronteira.

**Comparação de números decimais.** No computador, `0.1 + 0.2` não dá exatamente `0.3`, por causa do arredondamento binário. Por isso se testa se a distância entre dois valores é pequena, como em `abs(a - b) < 1e-9`. É uma desigualdade com módulo.

**Alertas de monitoramento.** Um alerta que dispara quando a medida se afasta mais de 30 unidades do valor esperado usa $$\lvert x - c \rvert > 30$$. Uma única condição cobre o desvio para cima e o desvio para baixo.
