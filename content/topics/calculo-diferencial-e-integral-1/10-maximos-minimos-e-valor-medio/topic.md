---
title: Máximos e mínimos; Teoremas de Rolle e do Valor Médio
summary: Como encontrar os maiores e menores valores de uma função, resolver problemas de otimização e o que os teoremas de Rolle e do Valor Médio garantem.
estimatedMinutes: 65
requires:
  - calculo-diferencial-e-integral-1/derivadas-composta-e-inversa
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

De uma folha quadrada de 12 cm de lado, cortam-se quadrados iguais nos cantos e dobram-se as abas para formar uma caixa sem tampa. Cortes minúsculos dão uma caixa rasa; cortes grandes, uma caixa estreita. Em algum ponto intermediário o volume é o maior possível. Encontrá-lo é um problema de **otimização**.

### Máximos e mínimos

- $$f(c)$$ é **máximo global** se $$f(c) \ge f(x)$$ para todo $$x$$ do domínio.
- $$f(c)$$ é **máximo local** se $$f(c) \ge f(x)$$ para os $$x$$ próximos de $$c$$.

Para mínimos, inverta as desigualdades. Máximos e mínimos são chamados de **extremos**. O topo de cada morro é um máximo local. O máximo global, quando existe, é o maior valor de todos e pode estar em uma extremidade do domínio.

### Pontos críticos

Um **ponto crítico** é um $$c$$ no interior do domínio em que $$f'(c) = 0$$ ou $$f'(c)$$ não existe.

O **Teorema de Fermat** diz: se $$f$$ tem extremo local em um ponto interior $$c$$ e $$f'(c)$$ existe, então $$f'(c) = 0$$. A tangente no topo ou no fundo é horizontal. Portanto, os extremos interiores só podem estar em pontos críticos.

A volta é falsa. $$f(x) = x^3$$ tem $$f'(0) = 0$$, mas cresce antes e depois de 0. Já $$f(x) = \lvert x \rvert$$ tem mínimo em 0, onde a derivada não existe. Ponto crítico é **candidato**, e não garantia.

### Extremos em um intervalo fechado

O **Teorema de Weierstrass** garante que toda função contínua em $$[a, b]$$ tem máximo e mínimo globais nesse intervalo. Para achá-los:

1. encontre os pontos críticos dentro de $$(a, b)$$;
2. calcule $$f$$ nesses pontos e nas extremidades $$a$$ e $$b$$;
3. compare os valores.

**Exemplo 1.** Extremos de $$f(x) = x^3 - 3x + 1$$ em $$[0, 3]$$.

- $$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$$. Os zeros são 1 e $$-1$$, mas só 1 está no intervalo.
- Valores: $$f(0) = 1$$, $$f(1) = -1$$ e $$f(3) = 19$$.
- O mínimo é $$-1$$, em $$x = 1$$. O máximo é 19, em $$x = 3$$, uma extremidade em que a derivada nem é zero.

### Otimização

**Exemplo 2: a caixa.** Se o lado do corte é $$x$$, a base tem lado $$12 - 2x$$, pois se corta dos dois lados, e a altura é $$x$$. O volume é

$$
V(x) = x(12 - 2x)^2, \qquad 0 \le x \le 6
$$

O intervalo vem do problema: medidas não podem ser negativas. Pela regra do produto, com a cadeia no segundo fator:

$$
V'(x) = (12 - 2x)^2 + x \cdot 2(12 - 2x)(-2)
$$

Pondo $$(12 - 2x)$$ em evidência:

$$
V'(x) = (12 - 2x)(12 - 2x - 4x) = (12 - 2x)(12 - 6x)
$$

Os zeros são 6 e 2. Comparando, $$V(0) = 0$$, $$V(2) = 2 \cdot 8^2 = 128$$ e $$V(6) = 0$$. O corte deve ter 2 cm, e o volume máximo é 128 cm³.

O roteiro geral é: nomear a variável, escrever a grandeza a otimizar como função de **uma** variável, determinar o domínio, derivar, comparar os candidatos e responder à pergunta feita.

**Exemplo 3: intervalo aberto.** Minimize $$C(x) = 2x + \frac{800}{x}$$ para $$x > 0$$. Temos

$$
C'(x) = 2 - \frac{800}{x^2} = 0
\quad\Longrightarrow\quad
x^2 = 400
\quad\Longrightarrow\quad
x = 20
$$

Não há extremidades para comparar. Olhamos o sinal de $$C'$$: para $$x < 20$$, ela é negativa, e $$C$$ decresce; para $$x > 20$$, é positiva, e $$C$$ cresce. Logo, o mínimo global ocorre em $$x = 20$$ e vale $$C(20) = 40 + 40 = 80$$.

### Teorema de Rolle

Se $$f$$ é contínua em $$[a, b]$$, derivável em $$(a, b)$$ e $$f(a) = f(b)$$, então existe $$c$$ em $$(a, b)$$ com $$f'(c) = 0$$.

Quem sai de uma altura e volta a ela precisa ter tido, em algum momento, uma tangente horizontal.

**Exemplo 4.** $$f(x) = x^2 - 4x + 3$$ em $$[1, 3]$$. As hipóteses valem: polinômios são contínuos e deriváveis em toda parte, e $$f(1) = f(3) = 0$$. De $$f'(x) = 2x - 4 = 0$$ vem $$c = 2$$.

### Teorema do Valor Médio

Se $$f$$ é contínua em $$[a, b]$$ e derivável em $$(a, b)$$, existe $$c$$ em $$(a, b)$$ com

$$
f'(c) = \frac{f(b) - f(a)}{b - a}
$$

Em algum ponto, a taxa instantânea é igual à taxa média. Se um trecho de 110 km foi percorrido em 1 hora, em algum instante a velocidade foi exatamente 110 km/h. Rolle é o caso em que a taxa média é zero.

**Exemplo 5.** $$f(x) = x^3$$, também um polinômio, em $$[0, 3]$$. A taxa média é $$\frac{27 - 0}{3} = 9$$. De $$3c^2 = 9$$ vem $$c = \sqrt{3}$$. Descartamos $$-\sqrt{3}$$, que está fora do intervalo.

Consequências usadas daqui em diante, em um intervalo:

- se $$f' > 0$$, $$f$$ é estritamente crescente; se $$f' < 0$$, é estritamente decrescente;
- se $$f' = 0$$ em todos os pontos, $$f$$ é constante;
- se $$f' = g'$$, então $$f$$ e $$g$$ diferem por uma constante.

## Erros comuns

### Concluir extremo só porque a derivada é zero

$$f'(0) = 0$$ em $$x^3$$, e ali não há extremo. É preciso verificar a troca de sinal da derivada ou comparar valores. O teorema de Fermat vai de "é extremo" para "derivada zero", e não o contrário.

### Esquecer as extremidades

No Exemplo 1, quem só olha os pontos críticos encontra o mínimo e perde o máximo, que está em $$x = 3$$. Em intervalo fechado, as extremidades sempre entram na comparação.

### Usar pontos críticos fora do intervalo

No mesmo exemplo, $$f(-1) = 3$$ não interessa, porque $$-1$$ não pertence a $$[0, 3]$$. Descarte esses pontos antes de calcular os valores.

### Aplicar Rolle ou Valor Médio sem conferir as hipóteses

Em $$f(x) = \lvert x \rvert$$ no intervalo $$[-1, 1]$$, temos $$f(-1) = f(1)$$, mas nenhum ponto com derivada zero. O teorema não falhou: a função não é derivável em 0, e a hipótese não vale.

## No dia a dia das empresas

**Tamanho de lote.** Enviar registros em lotes pequenos gasta muitas chamadas; lotes grandes ocupam mais memória e atrasam os primeiros itens. Um modelo do tipo $$ax + \frac{b}{x}$$, como o do Exemplo 3, mostra por que existe um ponto intermediário. Na prática, o modelo é aproximado, e o valor escolhido deve ser confirmado com medições.

**Descida do gradiente.** Ajustar um modelo de aprendizado de máquina é minimizar uma função de erro com muitos parâmetros. Como resolver "derivada igual a zero" costuma ser inviável, o algoritmo dá pequenos passos no sentido em que o erro diminui. Ele pode parar em um mínimo local, o que mostra a importância da distinção entre local e global.

**Restrições mudam a resposta.** O ótimo do cálculo pode ser 7,4 servidores. Como só se contratam números inteiros, e o custo cai até esse ponto e sobe depois, comparam-se 7 e 8. O domínio do problema real vem antes da fórmula.
