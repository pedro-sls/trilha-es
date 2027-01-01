---
title: Problemas de taxa de variação
summary: Como interpretar a derivada com suas unidades e resolver problemas em que várias grandezas mudam ao mesmo tempo.
estimatedMinutes: 60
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

Uma escada de 5 m está apoiada em uma parede. O pé escorrega e se afasta a 1 m/s. O topo desce também a 1 m/s? Não: a velocidade do topo muda a cada instante, embora a do pé seja constante. Para calculá-la, precisamos ligar duas taxas de variação.

### A derivada tem unidade

Se $$y = f(x)$$, a unidade de $$f'(x)$$ é a unidade de $$y$$ por unidade de $$x$$.

| Grandeza $$f$$    | Variável    | Unidade de $$f'$$ | Significado          |
| ----------------- | ----------- | ----------------- | -------------------- |
| posição (m)       | tempo (s)   | m/s               | velocidade           |
| velocidade (m/s)  | tempo (s)   | m/s²              | aceleração           |
| custo (R$)        | quantidade  | R$ por unidade    | custo marginal       |
| mensagens na fila | tempo (min) | mensagens/min     | ritmo de crescimento |

O sinal também informa: derivada positiva indica crescimento e derivada negativa, diminuição.

A **taxa média** em $$[a, b]$$ é $$\frac{f(b) - f(a)}{b - a}$$. A **taxa instantânea** em $$a$$ é $$f'(a)$$.

### Movimento em linha reta

Se $$s(t)$$ é a posição, a velocidade é $$v(t) = s'(t)$$ e a aceleração, $$a(t) = v'(t) = s''(t)$$.

**Exemplo 1.** Um carrinho de um armazém automatizado tem posição $$s(t) = t^3 - 6t^2 + 9t$$, em metros, com $$t \ge 0$$ em segundos.

- Velocidade: $$v(t) = 3t^2 - 12t + 9$$, ou $$3(t - 1)(t - 3)$$.
- Ele está parado quando $$v(t) = 0$$: em $$t = 1$$ e em $$t = 3$$.
- Entre 1 e 3, um fator é positivo e o outro, negativo. A velocidade é negativa: o carrinho volta. Em $$t = 2$$, $$v(2) = 3 \cdot 1 \cdot (-1) = -3$$ m/s.
- Aceleração: $$a(t) = 6t - 12$$, que é nula em $$t = 2$$.

Deslocamento não é distância percorrida. Como $$s(0) = 0$$, $$s(1) = 4$$ e $$s(3) = 0$$, em 3 segundos o deslocamento é 0, mas o carrinho percorreu $$4 + 4 = 8$$ m.

### Custo marginal

Se $$C(x)$$ é o custo de produzir $$x$$ unidades, $$C'(x)$$ é o **custo marginal**. Ele aproxima o custo da próxima unidade, porque

$$
C(x + 1) - C(x) \approx C'(x)
$$

**Exemplo 2.** $$C(x) = 1000 + 20x + 0{,}05x^2$$, em reais. Então $$C'(x) = 20 + 0{,}1x$$ e $$C'(100) = 30$$. O custo exato da 101ª unidade é $$C(101) - C(100) = 30{,}05$$, pois $$C(101) = 3530{,}05$$ e $$C(100) = 3500$$. A derivada deu uma boa aproximação, com muito menos conta.

### Taxas relacionadas

Quando grandezas ligadas por uma equação mudam com o tempo, suas taxas também se ligam. O roteiro é:

1. Desenhe a situação e dê nome às grandezas que variam.
2. Anote as taxas conhecidas e a procurada, como derivadas em relação a $$t$$.
3. Escreva uma equação que relacione as **grandezas**, válida em qualquer instante.
4. Derive os dois lados em relação a $$t$$, usando a regra da cadeia.
5. Só então substitua os valores do instante pedido.

**Exemplo 3: a escada.** Sejam $$x$$ a distância do pé à parede e $$y$$ a altura do topo. Sabemos que $$\frac{dx}{dt} = 1$$. Qual é $$\frac{dy}{dt}$$ quando $$x = 3$$?

Pelo teorema de Pitágoras, $$x^2 + y^2 = 25$$ em qualquer instante. Derivando em relação a $$t$$:

$$
2x \frac{dx}{dt} + 2y \frac{dy}{dt} = 0
\quad\Longrightarrow\quad
\frac{dy}{dt} = -\frac{x}{y} \cdot \frac{dx}{dt}
$$

Quando $$x = 3$$, $$y = \sqrt{25 - 9} = 4$$. Logo $$\frac{dy}{dt} = -\frac{3}{4} \cdot 1 = -0{,}75$$ m/s. O sinal negativo confirma que o topo desce.

**Exemplo 4: o círculo.** O raio de uma mancha circular cresce a 2 m/s. Quão depressa cresce a área quando $$r = 10$$ m? De $$A = \pi r^2$$:

$$
\frac{dA}{dt} = 2\pi r \frac{dr}{dt} = 2\pi \cdot 10 \cdot 2 = 40\pi \approx 125{,}7 \text{ m}^2/\text{s}
$$

O fator $$\frac{dr}{dt}$$ aparece porque $$r$$ depende de $$t$$.

**Exemplo 5: o tanque cônico.** Um cone com a ponta para baixo tem 4 m de altura e raio de 2 m na borda. Entra água a 2 m³/min. Com que velocidade o nível sobe quando a água tem 3 m de altura?

O volume da água é $$V = \frac{1}{3}\pi r^2 h$$, com duas variáveis. A semelhança de triângulos elimina uma: $$\frac{r}{h} = \frac{2}{4}$$, então $$r = \frac{h}{2}$$. Substituindo:

$$
V = \frac{1}{3}\pi \left(\frac{h}{2}\right)^2 h = \frac{\pi h^3}{12}
\quad\Longrightarrow\quad
\frac{dV}{dt} = \frac{\pi h^2}{4} \cdot \frac{dh}{dt}
$$

Com $$\frac{dV}{dt} = 2$$ e $$h = 3$$, temos $$2 = \frac{9\pi}{4} \cdot \frac{dh}{dt}$$, e $$\frac{dh}{dt} = \frac{8}{9\pi} \approx 0{,}28$$ m/min.

Observe a diferença: a proporção $$r = \frac{h}{2}$$ pôde ser usada antes de derivar porque vale **sempre**. O valor $$h = 3$$ vale só em um instante e por isso entrou no fim.

## Erros comuns

### Substituir os valores do instante antes de derivar

Na escada, trocar $$x$$ por 3 logo no início dá $$9 + y^2 = 25$$. Com isso, $$x$$ virou constante, sua taxa sumiu, e a derivada diria que o topo está parado. Derive com letras e substitua depois.

### Esquecer o fator da regra da cadeia

A derivada de $$x^2$$ em relação a $$t$$ é $$2x \frac{dx}{dt}$$, e não $$2x$$. Toda grandeza que muda com o tempo traz sua taxa. A conferência de unidades ajuda: $$2\pi r$$ está em metros, enquanto $$\frac{dA}{dt}$$ deve estar em m²/s.

### Perder o sinal das taxas

Se um reservatório **perde** 5 litros por minuto, então $$\frac{dV}{dt} = -5$$. Com o valor positivo, a conta descreve o tanque enchendo. Traduza "diminui", "cai" e "aproxima-se" para sinais negativos quando a grandeza estiver ficando menor.

### Confundir taxa média com instantânea

Para $$s(t) = t^2$$, a taxa média em $$[0, 4]$$ é 4, e a instantânea em 4 é 8. "Em média" ou "entre" pede o quociente. "No instante" ou "quando" pede a derivada.

## No dia a dia das empresas

**Fila que cresce.** Se chegam 120 mensagens por minuto e são processadas 100, a taxa de variação da fila é $$+20$$ por minuto. O número absoluto pode ainda parecer tranquilo, mas a taxa positiva avisa que o problema virá. Alertas baseados em tendência usam essa ideia.

**Custo de mais um cliente.** Em um serviço na nuvem, o custo médio por cliente inclui despesas fixas, enquanto o marginal responde "quanto custa atender mais um?". São perguntas diferentes, e misturá-las leva a preços ruins. Muitas tabelas de preço têm degraus, e aí a derivada é só uma aproximação.

**Uso indireto.** Problemas como o da escada quase não aparecem em sistemas comerciais. Eles surgem em simulações físicas, jogos e robótica. O que se transfere para o resto é o método: nomear grandezas, escrever a relação entre elas e conferir unidades.
