---
title: Funções injetoras, sobrejetoras, bijetoras e invertíveis
summary: Quando uma função pode ser desfeita e como obter a fórmula, o domínio e o gráfico da inversa.
estimatedMinutes: 50
requires:
  - calculo-diferencial-e-integral-1/funcoes-elementares-e-graficos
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

Você converte uma temperatura de Celsius para Fahrenheit com $$F = 1{,}8C + 32$$. Depois quer voltar: dado o valor em Fahrenheit, qual era o Celsius? Dá para desfazer a conta. Agora imagine que só lhe contam que o quadrado de um número é 9. Não dá para saber se era 3 ou $$-3$$. Algumas funções podem ser desfeitas, e outras não. O que as distingue?

### Injetora: entradas diferentes, saídas diferentes

$$f$$ é **injetora** quando duas entradas diferentes nunca têm a mesma saída. Na prática, prova-se a forma equivalente:

$$
f(a) = f(b) \implies a = b
$$

**Exemplo 1.** $$f(x) = 3x - 5$$ é injetora. Se $$3a - 5 = 3b - 5$$, somamos 5 e dividimos por 3: $$a = b$$.

Para mostrar que uma função **não** é injetora, basta um contraexemplo. Com $$g(x) = x^2$$ em $$\mathbb{R}$$, $$g(-3) = g(3) = 9$$.

No gráfico, $$f$$ é injetora quando toda reta **horizontal** o corta em no máximo um ponto. Uma função **estritamente crescente** (quando $$a < b$$, sempre $$f(a) < f(b)$$) é injetora, e o mesmo vale para as estritamente decrescentes.

### Sobrejetora: nada sobra no contradomínio

$$f: A \to B$$ é **sobrejetora** quando a imagem é todo o contradomínio: para cada $$y$$ em $$B$$, existe algum $$x$$ em $$A$$ com $$f(x) = y$$.

$$g: \mathbb{R} \to \mathbb{R}$$ com $$g(x) = x^2$$ não é sobrejetora, porque nenhum real tem quadrado $$-1$$. Mas $$g: \mathbb{R} \to [0, \infty)$$, com a mesma fórmula, é. A classificação depende do domínio e do contradomínio, e não só da fórmula.

### Bijetora: as duas coisas

$$f$$ é **bijetora** quando é injetora e sobrejetora. Então cada $$y$$ do contradomínio vem de **exatamente um** $$x$$: a sobrejetividade garante que existe, e a injetividade garante que é único. Veja a fórmula $$x^2$$ em quatro versões:

| Função                          | Injetora? | Sobrejetora? | Bijetora? |
| ------------------------------- | --------- | ------------ | --------- |
| $$\mathbb{R} \to \mathbb{R}$$   | não       | não          | não       |
| $$\mathbb{R} \to [0, \infty)$$  | não       | sim          | não       |
| $$[0, \infty) \to \mathbb{R}$$  | sim       | não          | não       |
| $$[0, \infty) \to [0, \infty)$$ | sim       | sim          | sim       |

### A função inversa

Se $$f: A \to B$$ é bijetora, existe a **inversa** $$f^{-1}: B \to A$$, que desfaz $$f$$:

$$
f^{-1}(y) = x \iff f(x) = y
$$

Consequência: $$f^{-1}(f(x)) = x$$ e $$f(f^{-1}(y)) = y$$. O domínio de uma é a imagem da outra. Só as bijetoras são **invertíveis**.

Para achar a fórmula: escreva $$y = f(x)$$, isole $$x$$ e, no fim, troque os nomes das letras.

**Exemplo 2.** Inversa de $$F(C) = 1{,}8C + 32$$. De $$F - 32 = 1{,}8C$$, temos $$C = \frac{F - 32}{1{,}8}$$. Aqui não trocamos as letras, porque cada uma nomeia uma grandeza. A conta original multiplica e depois soma. A inversa desfaz na ordem contrária: subtrai e depois divide.

**Exemplo 3.** Inversa de $$f(x) = \frac{2x + 1}{x - 3}$$, com $$x \ne 3$$.

- Elimine o denominador: $$y(x - 3) = 2x + 1$$.
- Distribua e junte os termos com $$x$$ de um lado: $$yx - 2x = 3y + 1$$.
- Ponha $$x$$ em evidência: $$x(y - 2) = 3y + 1$$.
- Divida, com $$y \ne 2$$: $$x = \frac{3y + 1}{y - 2}$$. Com $$y = 2$$, a equação viraria $$0 = 7$$: o 2 nunca é saída de $$f$$ e fica fora do contradomínio.

Trocando os nomes, $$f^{-1}(x) = \frac{3x + 1}{x - 2}$$, com domínio $$x \ne 2$$. Teste: $$f(4) = 9$$ e $$f^{-1}(9) = \frac{28}{7} = 4$$.

### Restringir o domínio para poder inverter

Quando a função não é injetora, podemos trabalhar em um trecho em que ela seja.

**Exemplo 4.** $$f(x) = x^2 - 6x + 10$$ não é injetora em $$\mathbb{R}$$. Completando o quadrado, $$f(x) = (x - 3)^2 + 1$$. O vértice está em 3, e para $$x \ge 3$$ ela só cresce. Com domínio $$[3, \infty)$$ e contradomínio $$[1, \infty)$$:

$$
y - 1 = (x - 3)^2
\quad\Longrightarrow\quad
\lvert x - 3 \rvert = \sqrt{y - 1}
\quad\Longrightarrow\quad
x = 3 + \sqrt{y - 1}
$$

O módulo pôde ser retirado porque $$x \ge 3$$ faz $$x - 3 \ge 0$$. A inversa é $$f^{-1}(x) = 3 + \sqrt{x - 1}$$, com $$x \ge 1$$.

### Inversas importantes

| Função                                                                                       | Inversa                     |
| -------------------------------------------------------------------------------------------- | --------------------------- |
| $$e^x$$, de $$\mathbb{R}$$ em $$(0, \infty)$$                                                | $$\ln x$$                   |
| $$x^2$$, de $$[0, \infty)$$ em $$[0, \infty)$$                                               | $$\sqrt{x}$$                |
| $$x^3$$, de $$\mathbb{R}$$ em $$\mathbb{R}$$                                                 | $$\sqrt[3]{x}$$             |
| $$\operatorname{sen} x$$, de $$\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$$ em $$[-1, 1]$$   | $$\operatorname{arcsen} x$$ |
| $$\cos x$$, de $$[0, \pi]$$ em $$[-1, 1]$$                                                   | $$\arccos x$$               |
| $$\operatorname{tg} x$$, de $$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$$ em $$\mathbb{R}$$ | $$\operatorname{arctg} x$$  |

Seno, cosseno e tangente se repetem, então só têm inversa em um trecho. $$\operatorname{arcsen}\frac{1}{2}$$ é **o** ângulo de $$\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$$ cujo seno é $$\frac{1}{2}$$: $$\frac{\pi}{6}$$.

### O gráfico da inversa

Se $$(a, b)$$ está no gráfico de $$f$$, então $$(b, a)$$ está no de $$f^{-1}$$. Trocar as coordenadas é refletir na reta $$y = x$$. Por isso, os gráficos de $$e^x$$ e $$\ln x$$ são espelhados: o primeiro passa por $$(0, 1)$$ e o segundo, por $$(1, 0)$$.

## Erros comuns

### Ler o -1 como expoente

$$f^{-1}(x)$$ é a função inversa, e não $$\frac{1}{f(x)}$$. Para $$f(x) = 2x - 6$$, a inversa é $$\frac{x}{2} + 3$$, enquanto $$\frac{1}{f(x)} = \frac{1}{2x - 6}$$. A notação é a mesma por tradição, e o contexto decide: em $$x^{-1}$$, com $$x$$ número, é expoente.

### Trocar as definições de função e de injetora

"Cada $$x$$ tem um só $$y$$" é a definição de **função**. "Cada $$y$$ vem de no máximo um $$x$$" é a de **injetora**. A primeira se verifica com retas verticais e a segunda, com horizontais.

### Classificar pela fórmula sozinha

Perguntar se $$x^2$$ é injetora, sem dizer o domínio, não tem resposta. A tabela das quatro versões mostra que tudo muda com os conjuntos. Leia o enunciado inteiro, inclusive $$f: A \to B$$.

### Esquecer o domínio da inversa

A inversa de $$f(x) = \sqrt{x - 1}$$ é $$f^{-1}(x) = x^2 + 1$$ **com** $$x \ge 0$$. Sem a restrição, a fórmula aceitaria $$x = -2$$ e devolveria 5, mas $$f(5) = 2$$, e não $$-2$$. O domínio da inversa é a imagem da função original.

## No dia a dia das empresas

**Codificar e decodificar.** Salvar um objeto em JSON, um formato de texto, e lê-lo de volta só devolve o mesmo dado se a conversão for injetora nos dados usados. Em JavaScript, uma data vira texto e não volta como data. Testes de "ida e volta" verificam se `decodificar(codificar(x))` é igual a `x`.

**Resumos (hashes) não são inversas.** Uma função de hash leva textos de qualquer tamanho a uma saída de tamanho fixo. Há mais entradas do que saídas, então ela não pode ser injetora: colisões existem. Nas boas funções criptográficas, porém, encontrá-las é inviável na prática.

**Identificadores únicos.** Exigir que cada e-mail pertença a uma só conta é exigir que a associação de conta para e-mail seja injetora. No banco de dados, a restrição `UNIQUE` garante isso.
