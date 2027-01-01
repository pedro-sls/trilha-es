---
title: "Elipsoide, paraboloides, hiperboloides e cone"
summary: "Como identificar uma quádrica pelos sinais da equação e imaginar sua forma a partir de cortes por planos."
estimatedMinutes: 50
requires:
  - algebra-vetorial/conicas
  - algebra-vetorial/translacao-e-rotacao-de-eixos
  - algebra-vetorial/superficies-cilindricas-revolucao-e-esferica
references:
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

Como imaginar a forma de $$z = x^2 - y^2$$ sem um programa que a desenhe? Uma tomografia dá a ideia: em vez de olhar o objeto inteiro, corta-se em fatias planas e estuda-se cada fatia. Aqui, as fatias são cônicas, que você já conhece. Com alguns cortes, a forma da superfície aparece.

### O que é uma quádrica

Uma **quádrica** é uma superfície dada por uma equação do segundo grau em $$x$$, $$y$$ e $$z$$. A esfera e os cilindros circular, elíptico e parabólico já são exemplos. Agora veremos as que têm as três variáveis, com centro ou vértice na origem e eixos alinhados aos coordenados.

O método é sempre o mesmo. O **traço** da superfície em um plano é a curva de interseção com ele. Fixe uma variável, como $$z = k$$, e veja qual cônica sobra nas outras duas. Os traços mais úteis são os dos planos coordenados e os dos planos paralelos a eles.

### Elipsoide

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1
$$

Os três termos são positivos. Todos os cortes que atravessam a superfície são elipses, ou circunferências em casos particulares. Os números $$a$$, $$b$$ e $$c$$ são os **semieixos**: a superfície corta os eixos em $$(\pm a, 0, 0)$$, $$(0, \pm b, 0)$$ e $$(0, 0, \pm c)$$. Se os três são iguais, temos uma esfera.

### Hiperboloide de uma folha

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1
$$

**Um** sinal negativo, com 1 do lado direito. O corte por $$z = k$$ é

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 + \frac{k^2}{c^2}
$$

O lado direito nunca é menor que 1. Então toda altura tem uma elipse, a menor delas em $$z = 0$$. Os cortes por $$x = 0$$ e $$y = 0$$ são hipérboles. A forma lembra a torre de resfriamento de uma usina: uma única peça, com uma cintura. O eixo é o da variável com sinal negativo.

### Hiperboloide de duas folhas

$$
-\frac{x^2}{a^2} - \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1
$$

**Dois** sinais negativos. Agora o corte por $$z = k$$ exige $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = \frac{k^2}{c^2} - 1$$, que só tem pontos quando $$\lvert k \rvert \geq c$$. Entre $$z = -c$$ e $$z = c$$ não há nada, e a superfície se divide em duas tigelas separadas. O eixo é o da variável com sinal **positivo**.

### Cone

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 0
$$

É parecido com os hiperboloides, mas com **zero** do lado direito. O corte por $$z = k$$ é uma elipse que cresce proporcionalmente a $$\lvert k \rvert$$, e em $$z = 0$$ sobra só o vértice. Os cortes por $$x = 0$$ e $$y = 0$$ são pares de retas.

Os três últimos casos formam uma família. Em $$x^2 + y^2 - z^2 = m$$, com $$m > 0$$ temos uma folha. Diminuindo $$m$$, a cintura se estreita até que, em $$m = 0$$, ela se fecha em um ponto: o cone. Com $$m < 0$$, a superfície se separa em duas folhas.

### Paraboloide elíptico

$$
z = \frac{x^2}{a^2} + \frac{y^2}{b^2}
$$

Uma variável aparece só no **primeiro grau**. Os cortes por $$z = k$$, com $$k > 0$$, são elipses. Os cortes verticais por $$x = 0$$ e $$y = 0$$ são parábolas que abrem para cima. É uma tigela com o fundo na origem. Se $$a = b$$, é o paraboloide circular, de revolução.

### Paraboloide hiperbólico

$$
z = \frac{x^2}{a^2} - \frac{y^2}{b^2}
$$

Os cortes por $$z = k \neq 0$$ são hipérboles. O corte por $$y = 0$$ é uma parábola que abre para cima, e o corte por $$x = 0$$ é uma parábola que abre para baixo. O resultado é uma **sela**: na origem, sobe-se em uma direção e desce-se na outra.

### Como classificar

Isole a constante do lado direito e reduza-a a 1 ou 0. Depois, conte:

| Quadrados                           | Sinais e lado direito        | Superfície                  |
| ----------------------------------- | ---------------------------- | --------------------------- |
| três                                | três positivos, igual a 1    | elipsoide                   |
| três                                | um negativo, igual a 1       | hiperboloide de uma folha   |
| três                                | dois negativos, igual a 1    | hiperboloide de duas folhas |
| três                                | sinais misturados, igual a 0 | cone                        |
| dois, e a outra variável no 1º grau | mesmo sinal                  | paraboloide elíptico        |
| dois, e a outra variável no 1º grau | sinais opostos               | paraboloide hiperbólico     |

A tabela também supõe que a equação não seja um caso degenerado: $$x^2 + y^2 + z^2 = 0$$ é só um ponto, e $$-x^2 - y^2 - z^2 = 1$$ não tem pontos.

**Exemplo resolvido.** Classifique $$x^2 - y^2 - 4z^2 = 4$$.

1. Divida por 4: $$\frac{x^2}{4} - \frac{y^2}{4} - z^2 = 1$$.
2. Há dois sinais negativos e 1 à direita: hiperboloide de **duas folhas**.
3. O termo positivo é o de $$x$$, então o eixo é o $$x$$, e as folhas começam em $$(\pm 2, 0, 0)$$.

### Quádricas fora da origem

Complete quadrados, como nas cônicas. Em $$x^2 + 4y^2 + 9z^2 - 2x + 16y - 19 = 0$$:

$$
(x - 1)^2 + 4(y + 2)^2 + 9z^2 = 19 + 1 + 16 = 36
$$

Dividindo por 36, $$\frac{(x - 1)^2}{36} + \frac{(y + 2)^2}{9} + \frac{z^2}{4} = 1$$. É um elipsoide com centro $$(1, -2, 0)$$ e semieixos 6, 3 e 2.

## Erros comuns

### Contar sinais sem olhar o lado direito

A equação $$x^2 + y^2 - z^2 = -1$$ tem um sinal negativo à esquerda, mas não é de uma folha. Multiplique por $$-1$$: $$-x^2 - y^2 + z^2 = 1$$, com dois negativos. São duas folhas. Se o lado direito não for zero, reduza-o a 1 antes de contar.

### Confundir cone com paraboloide

Em $$z^2 = x^2 + y^2$$, todas as variáveis estão ao quadrado, e é um cone, com ponta no vértice. Em $$z = x^2 + y^2$$, a variável $$z$$ está no primeiro grau, e é um paraboloide, com fundo arredondado. O corte por $$x = 0$$ mostra a diferença: duas retas no primeiro caso e uma parábola no segundo.

### Supor que o eixo é sempre o z

O papel das variáveis pode mudar. Em $$y = x^2 + z^2$$, o paraboloide abre no sentido do eixo $$y$$. Localize a variável diferente das outras: a de primeiro grau nos paraboloides, a de sinal isolado nos hiperboloides e no cone.

### Usar os denominadores como semieixos

Em $$\frac{x^2}{36} + \frac{y^2}{9} + \frac{z^2}{4} = 1$$, os semieixos são 6, 3 e 2. Extraia a raiz de cada denominador.

## No dia a dia das empresas

**Formas prontas em motores gráficos.** Ferramentas de traçado de raios costumam oferecer esfera, cilindro e cone como formas básicas. O encontro do raio com qualquer quádrica leva a uma equação de, no máximo, segundo grau em $$t$$, fácil de resolver com exatidão.

**Ponto de sela na otimização.** Treinar um modelo de aprendizado de máquina é procurar um ponto baixo em uma superfície de erro. Em um ponto de sela, como a origem em $$z = x^2 - y^2$$, a inclinação é zero. Perto dele, ela é quase zero, e o algoritmo pode avançar devagar, embora não esteja perto de um mínimo. Reconhecer a forma ajuda a entender esse comportamento.

**Regiões de tolerância.** Medições em três eixos têm erros diferentes em cada um. Uma forma simples de aceitar ou rejeitar uma medida é verificar se ela está dentro de um elipsoide centrado no valor esperado, com semieixos maiores nas direções em que o sensor é menos preciso.
