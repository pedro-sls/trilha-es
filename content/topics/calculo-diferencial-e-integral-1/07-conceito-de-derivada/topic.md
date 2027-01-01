---
title: "Derivada: conceito, interpretação geométrica e regras básicas"
summary: A derivada como taxa de variação instantânea e inclinação da reta tangente, e as regras para calculá-la sem recorrer ao limite.
estimatedMinutes: 65
requires:
  - calculo-diferencial-e-integral-1/nocao-de-limite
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

Um carro percorre 180 km em 2 horas. A velocidade média é 90 km/h, mas o radar multa pela velocidade **naquele instante**. A derivada é a ferramenta que passa da média ao instante.

### Da taxa média à instantânea

A **taxa média de variação** de $$f$$ entre $$a$$ e $$a + h$$ é

$$
\frac{f(a + h) - f(a)}{h}
$$

ou seja, quanto a saída mudou, dividido por quanto a entrada mudou. Para chegar ao instante, encurtamos o intervalo, fazendo $$h \to 0$$. A **derivada** de $$f$$ em $$a$$ é

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

quando esse limite existe e é um número real. Nesse caso, $$f$$ é **derivável** em $$a$$.

**Exemplo 1.** Derivada de $$f(x) = x^2$$ em 3.

- $$f(3 + h) = (3 + h)^2 = 9 + 6h + h^2$$.
- $$f(3 + h) - f(3) = 6h + h^2$$.
- Divida por $$h$$, com $$h \ne 0$$: $$6 + h$$.
- Faça $$h \to 0$$: $$f'(3) = 6$$.

Repetindo a conta com $$x$$ no lugar de 3, obtemos $$2x + h \to 2x$$. Assim, $$f'(x) = 2x$$ é uma nova função, que dá a taxa em cada ponto. Também se escreve $$\frac{dy}{dx}$$ ou $$\frac{d}{dx}f(x)$$.

**Exemplo 2.** Derivada de $$f(x) = \frac{1}{x}$$, com $$x \ne 0$$. Reduzindo ao mesmo denominador:

$$
\frac{1}{h}\left(\frac{1}{x + h} - \frac{1}{x}\right)
= \frac{1}{h} \cdot \frac{x - (x + h)}{x(x + h)}
= \frac{1}{h} \cdot \frac{-h}{x(x + h)}
= \frac{-1}{x(x + h)}
\to -\frac{1}{x^2}
$$

### A reta tangente

A taxa média é o coeficiente angular da reta que passa por dois pontos do gráfico, a **secante**. Quando $$h \to 0$$, o segundo ponto desliza até o primeiro, e a secante se aproxima da **reta tangente**. Logo, $$f'(a)$$ é a inclinação da tangente em $$x = a$$, cuja equação é

$$
y = f(a) + f'(a)(x - a)
$$

**Exemplo 3.** Tangente ao gráfico de $$f(x) = x^2$$ em $$x = 3$$: $$f(3) = 9$$ e $$f'(3) = 6$$. Então $$y = 9 + 6(x - 3) = 6x - 9$$.

Perto do ponto, a tangente quase coincide com a curva. Para $$x = 3{,}01$$, a reta dá $$9{,}06$$ e a função, $$9{,}0601$$.

### Regras básicas

Todas são demonstradas com a definição. Aqui, $$c$$ é constante, e $$f$$ e $$g$$ são deriváveis.

| Regra           | Fórmula                                                                  |
| --------------- | ------------------------------------------------------------------------ |
| Constante       | $$(c)' = 0$$                                                             |
| Potência        | $$(x^n)' = n x^{n-1}$$                                                   |
| Constante vezes | $$(c f)' = c f'$$                                                        |
| Soma            | $$(f + g)' = f' + g'$$                                                   |
| Produto         | $$(f g)' = f' g + f g'$$                                                 |
| Quociente       | $$\left(\frac{f}{g}\right)' = \frac{f' g - f g'}{g^2}$$, com $$g \ne 0$$ |

A regra da potência vale para qualquer expoente real, nos pontos em que as expressões existem. Por isso, reescreva raízes e frações como potências: $$\sqrt{x} = x^{1/2}$$ e $$\frac{1}{x^3} = x^{-3}$$.

**Exemplo 4.** $$f(x) = 5x^3 - 2x + 7$$. Derivando termo a termo, $$f'(x) = 15x^2 - 2$$.

**Exemplo 5.** $$f(x) = \sqrt{x} + \frac{4}{x^2} = x^{1/2} + 4x^{-2}$$. Então

$$
f'(x) = \frac{1}{2}x^{-1/2} - 8x^{-3} = \frac{1}{2\sqrt{x}} - \frac{8}{x^3}
$$

Atenção ao expoente: $$-2 - 1 = -3$$.

**Exemplo 6: produto.** $$f(x) = (x^2 + 1)(3x - 2)$$.

$$
f'(x) = 2x(3x - 2) + (x^2 + 1) \cdot 3 = 6x^2 - 4x + 3x^2 + 3 = 9x^2 - 4x + 3
$$

Confira expandindo antes: $$f(x) = 3x^3 - 2x^2 + 3x - 2$$, cuja derivada é a mesma.

**Exemplo 7: quociente.** $$f(x) = \frac{x}{x^2 + 1}$$.

$$
f'(x) = \frac{1 \cdot (x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}
$$

A derivada da derivada é a **segunda derivada**, $$f''$$. Para $$f(x) = 5x^3 - 2x + 7$$, $$f''(x) = 30x$$.

### Quando a derivada não existe

Se $$f$$ é derivável em $$a$$, então é contínua em $$a$$. A volta não vale. A função $$f(x) = \lvert x \rvert$$ é contínua em 0, mas

$$
\frac{\lvert 0 + h \rvert - \lvert 0 \rvert}{h} = \frac{\lvert h \rvert}{h}
$$

vale 1 para $$h > 0$$ e $$-1$$ para $$h < 0$$. O limite não existe: no gráfico há um bico, sem tangente única. A derivada também falha em descontinuidades e em tangentes verticais, como em $$\sqrt[3]{x}$$ no zero.

## Erros comuns

### Multiplicar as derivadas de um produto

$$(fg)'$$ não é $$f' g'$$. Teste com $$x \cdot x = x^2$$: a derivada é $$2x$$, mas o produto das derivadas é $$1 \cdot 1 = 1$$. Um fator varia enquanto o outro contribui com seu tamanho, e por isso há dois termos.

### Trocar a ordem no quociente

No numerador, vem primeiro $$f' g$$ e depois $$- f g'$$. Como há uma subtração, inverter troca o sinal da resposta. Um lembrete: comece derivando o de cima.

### Derivar o valor em vez da função

Para achar $$f'(3)$$ com $$f(x) = x^2$$, calcular $$f(3) = 9$$ e derivar a constante dá 0, que está errado. Derive primeiro, com $$x$$ livre, e substitua depois.

### Errar expoentes negativos

A derivada de $$x^{-2}$$ é $$-2x^{-3}$$, e não $$-2x^{-1}$$. Subtrair 1 de $$-2$$ dá $$-3$$: o expoente se afasta do zero.

## No dia a dia das empresas

**Ler um painel de monitoramento.** O total acumulado de erros só cresce, e pouco informa. O que interessa é a taxa: erros por minuto. As ferramentas calculam taxas médias em janelas curtas, uma aproximação da derivada com $$h$$ pequeno, mas não nulo.

**Treinamento de modelos.** Muitos modelos de aprendizado de máquina são ajustados com derivadas do erro em relação a cada parâmetro. O sinal da derivada informa se o parâmetro deve aumentar ou diminuir. As bibliotecas fazem as contas, e o conceito ajuda a entender por que um treino estaciona ou diverge.

**Uso indireto.** Em sistemas de cadastro ou sites, é raro derivar algo. O raciocínio que se aproveita é distinguir um valor de sua taxa de variação: "a fila tem 500 itens" e "a fila cresce 20 itens por minuto" pedem reações diferentes.
