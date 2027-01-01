---
title: Crescimento, concavidade e esboço de gráficos
summary: Como usar os sinais da primeira e da segunda derivada para classificar extremos, achar inflexões e desenhar o gráfico de uma função.
estimatedMinutes: 65
requires:
  - calculo-diferencial-e-integral-1/maximos-minimos-e-valor-medio
  - calculo-diferencial-e-integral-1/confronto-e-infinito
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

Um produto novo ganha usuários todos os dias. No começo, cada semana traz mais gente do que a anterior. Depois, os novos cadastros continuam chegando, mas em ritmo menor. O total cresce o tempo todo, porém o gráfico muda de forma: primeiro se curva para cima e depois, para baixo. A primeira derivada conta se a função cresce. A segunda conta **como** ela cresce.

### Crescimento e o teste da primeira derivada

Em um intervalo, se $$f' > 0$$, $$f$$ é crescente, e se $$f' < 0$$, é decrescente. Em um ponto crítico $$c$$ em que $$f$$ é contínua:

- se $$f'$$ passa de positiva para negativa, há **máximo local** em $$c$$;
- se passa de negativa para positiva, há **mínimo local**;
- se tem o mesmo sinal dos dois lados, não há extremo.

**Exemplo 1.** $$f(x) = x^3 - 6x^2 + 9x$$.

$$
f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)
$$

| Trecho        | Sinal de $$f'$$ | $$f$$       |
| ------------- | --------------- | ----------- |
| $$x < 1$$     | +               | crescente   |
| $$1 < x < 3$$ | -               | decrescente |
| $$x > 3$$     | +               | crescente   |

Há máximo local em 1, com $$f(1) = 4$$, e mínimo local em 3, com $$f(3) = 0$$.

### Concavidade e pontos de inflexão

- Se $$f'' > 0$$ em um intervalo, a **concavidade** é **para cima**, como em uma tigela. As inclinações estão aumentando.
- Se $$f'' < 0$$, a concavidade é **para baixo**, como em uma tigela virada. As inclinações estão diminuindo.

Um **ponto de inflexão** é um ponto do gráfico em que $$f$$ é contínua e a concavidade muda.

No Exemplo 1, $$f''(x) = 6x - 12 = 6(x - 2)$$, negativa antes de 2 e positiva depois. Como há mudança, $$(2, f(2)) = (2, 2)$$ é ponto de inflexão.

Crescimento e concavidade são informações independentes:

|            | $$f'' > 0$$                    | $$f'' < 0$$                     |
| ---------- | ------------------------------ | ------------------------------- |
| $$f' > 0$$ | cresce cada vez mais depressa  | cresce cada vez mais devagar    |
| $$f' < 0$$ | decresce cada vez mais devagar | decresce cada vez mais depressa |

### Teste da segunda derivada

Se $$f'(c) = 0$$ e $$f''$$ é contínua perto de $$c$$:

- $$f''(c) > 0$$: mínimo local (fundo da tigela);
- $$f''(c) < 0$$: máximo local (topo da tigela virada);
- $$f''(c) = 0$$: o teste não decide.

No Exemplo 1, $$f''(1) = -6$$ confirma o máximo, e $$f''(3) = 6$$, o mínimo. Quando o teste não decide, volte ao da primeira derivada. Para $$x^4$$, $$x^3$$ e $$-x^4$$, a segunda derivada em 0 é nula, e os comportamentos são, nessa ordem: mínimo, nenhum extremo e máximo.

### Roteiro para esboçar um gráfico

1. Domínio.
2. Simetria: a função é par ou ímpar?
3. Interseções com os eixos, quando forem fáceis de achar.
4. Assíntotas e comportamento no infinito.
5. $$f'$$: pontos críticos, crescimento e extremos.
6. $$f''$$: concavidade e inflexões.
7. Marque os pontos encontrados e una-os respeitando as informações.

**Exemplo 2.** Terminando o esboço de $$f(x) = x^3 - 6x^2 + 9x = x(x - 3)^2$$: o domínio é $$\mathbb{R}$$, e as raízes são 0 e 3. Quando $$x \to -\infty$$, $$f \to -\infty$$, e quando $$x \to \infty$$, $$f \to \infty$$. A curva sobe passando por $$(0, 0)$$, atinge o topo em $$(1, 4)$$, desce trocando de concavidade em $$(2, 2)$$, toca o eixo em $$(3, 0)$$ e volta a subir.

**Exemplo 3.** Esboce $$f(x) = \frac{x^2}{x^2 - 1}$$.

- **Domínio:** $$x \ne 1$$ e $$x \ne -1$$.
- **Simetria:** $$f(-x) = f(x)$$, função par. Basta estudar $$x \ge 0$$ e espelhar.
- **Interseção:** só em $$(0, 0)$$.
- **Assíntotas:** quando $$x \to \pm\infty$$, os graus iguais dão $$y = 1$$. Perto de 1, o numerador tende a 1 e o denominador, a 0: $$f \to \infty$$ pela direita e $$f \to -\infty$$ pela esquerda. As retas $$x = 1$$ e, por simetria, $$x = -1$$ são assíntotas verticais.
- **Primeira derivada:**

$$
f'(x) = \frac{2x(x^2 - 1) - x^2 \cdot 2x}{(x^2 - 1)^2} = \frac{-2x}{(x^2 - 1)^2}
$$

O denominador é positivo no domínio, e o sinal depende de $$-2x$$: $$f$$ cresce para $$x < 0$$ e decresce para $$x > 0$$, em cada trecho do domínio. Em 0, há máximo local, com valor 0.

- **Segunda derivada:** pela regra do quociente, com a cadeia no denominador, e cancelando um fator $$x^2 - 1$$:

$$
f''(x) = \frac{-2(x^2 - 1)^2 + 2x \cdot 4x(x^2 - 1)}{(x^2 - 1)^4}
= \frac{-2(x^2 - 1) + 8x^2}{(x^2 - 1)^3}
= \frac{6x^2 + 2}{(x^2 - 1)^3}
$$

O numerador é sempre positivo. O sinal é o de $$x^2 - 1$$: concavidade para cima se $$\lvert x \rvert > 1$$ e para baixo se $$\lvert x \rvert < 1$$. A concavidade muda ao passar por 1 e $$-1$$, mas ali não há ponto do gráfico, e portanto não há inflexão.

O desenho tem três pedaços: um arco abaixo do eixo, com topo na origem, entre as assíntotas verticais, e dois ramos externos que descem do infinito até se aproximar de $$y = 1$$ por cima.

## Erros comuns

### Chamar todo zero da segunda derivada de inflexão

Em $$f(x) = x^4$$, $$f''(x) = 12x^2$$ é zero em 0, mas positiva dos dois lados. A concavidade não muda, e em 0 há um mínimo. Exija a **troca de sinal** de $$f''$$.

### Achar que concavidade para baixo significa decrescer

$$\sqrt{x}$$ tem concavidade para baixo e cresce sempre, cada vez mais devagar. A concavidade fala da variação da inclinação, e não do sinal dela.

### Ignorar os buracos do domínio na tabela de sinais

No Exemplo 3, dizer que "$$f$$ decresce em $$(0, \infty)$$" está errado: $$f(0{,}5) \approx -0{,}33$$ e $$f(2) \approx 1{,}33$$, que é maior. A função decresce em $$(0, 1)$$ e em $$(1, \infty)$$, separadamente. Os pontos fora do domínio dividem a tabela.

### Calcular a altura na derivada

Para marcar o ponto de máximo no gráfico, a segunda coordenada é $$f(c)$$. Já $$f'(c)$$ é 0, quando existe, e $$f''(c)$$ informa a concavidade.

## No dia a dia das empresas

**Curvas de adoção.** O crescimento de usuários em um mercado limitado costuma ter forma de S. A inflexão é o momento de crescimento mais rápido. Depois dela o total ainda sobe, mas o ritmo cai, e planejar servidores supondo aceleração contínua seria um exagero. Dados reais têm ruído, e o ponto só fica claro algum tempo depois.

**Curvas de aprendizado.** No treinamento de um modelo, o erro cai depressa e depois devagar: decrescente, com concavidade para cima. Quando a curva fica quase horizontal, treinar mais traz pouco ganho.

**Conferir gráficos gerados por código.** Um programa desenha uma função ligando pontos. Com poucos pontos, ele pode esconder um pico ou unir os dois lados de uma assíntota com uma linha falsa. Quem conhece a análise do gráfico percebe o defeito.
