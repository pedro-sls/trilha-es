---
title: "Segmento orientado e equipolência"
summary: "Como descrever um deslocamento por comprimento, direção e sentido e reconhecer quando dois segmentos orientados representam o mesmo deslocamento."
estimatedMinutes: 35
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

Em um editor de diagramas, você seleciona três caixas e as arrasta juntas. Cada caixa sai de um lugar diferente e chega a um lugar diferente, mas todas fazem o mesmo movimento. O que exatamente é igual nos três casos, se os pontos são todos distintos? Para responder, precisamos de um segmento que tenha começo e fim, e de um critério para dizer quando dois deles representam o mesmo movimento.

### Segmento orientado

Um **segmento orientado** é um segmento de reta em que se escolheu qual extremo vem primeiro. O segmento orientado $$AB$$ tem **origem** em $$A$$ e **extremidade** em $$B$$, e é desenhado como uma seta de $$A$$ para $$B$$. A ordem importa: $$AB$$ e $$BA$$ ocupam o mesmo lugar no plano, mas são segmentos orientados diferentes, chamados de **opostos**. Quando a origem e a extremidade coincidem, como em $$AA$$, temos um **segmento nulo**.

Três características descrevem um segmento orientado não nulo:

- **Comprimento** (ou módulo): a distância entre os dois pontos.
- **Direção**: a inclinação da reta que o contém. Dois segmentos têm a mesma direção quando estão em retas paralelas ou na mesma reta.
- **Sentido**: para qual dos dois lados da reta a seta aponta. Só faz sentido comparar sentidos de segmentos que têm a mesma direção.

Na conversa comum, "direção" e "sentido" se misturam. Em matemática, uma rua reta tem uma direção e dois sentidos.

### Equipolência

Dois segmentos orientados são **equipolentes** quando têm o mesmo comprimento, a mesma direção e o mesmo sentido. Escrevemos $$AB \sim CD$$. Todos os segmentos nulos são equipolentes entre si.

As três caixas do editor sofreram deslocamentos equipolentes. A posição da seta não entra na definição: só importam tamanho, inclinação e lado para o qual ela aponta.

Veja o que acontece quando uma das condições falha. Em todos os casos, $$A = (0, 0)$$ e $$B = (3, 4)$$, com comprimento $$\sqrt{3^2 + 4^2} = 5$$.

| Segmento $$CD$$            | Comprimento | Mesma direção? | Mesmo sentido? | $$AB \sim CD$$? |
| -------------------------- | ----------- | -------------- | -------------- | --------------- |
| de $$(1, 1)$$ a $$(4, 5)$$ | 5           | sim            | sim            | sim             |
| de $$(4, 5)$$ a $$(1, 1)$$ | 5           | sim            | não            | não             |
| de $$(1, 1)$$ a $$(7, 9)$$ | 10          | sim            | sim            | não             |
| de $$(0, 0)$$ a $$(4, 3)$$ | 5           | não            | não se compara | não             |

### O teste das coordenadas

Medir inclinações é trabalhoso. Com coordenadas, basta uma subtração. Se $$A = (x_A, y_A)$$ e $$B = (x_B, y_B)$$, o deslocamento de $$A$$ até $$B$$ é $$x_B - x_A$$ na horizontal e $$y_B - y_A$$ na vertical. Dois segmentos orientados são equipolentes exatamente quando esses deslocamentos são iguais:

$$
AB \sim CD \iff B - A = D - C
$$

A subtração de pontos é feita coordenada a coordenada, sempre **extremidade menos origem**. No espaço, há uma terceira coordenada, e o teste é o mesmo.

**Exemplo resolvido.** Dados $$A = (1, 2)$$, $$B = (4, 3)$$ e $$C = (2, 5)$$, encontre $$D$$ para que $$AB \sim CD$$.

1. O deslocamento de $$A$$ até $$B$$ é $$B - A = (4 - 1,\ 3 - 2) = (3, 1)$$.
2. Partindo de $$C$$, aplicamos o mesmo deslocamento: $$D = C + (3, 1)$$, isto é, $$D = (2 + 3,\ 5 + 1) = (5, 6)$$.
3. Conferindo: $$D - C = (5 - 2,\ 6 - 5) = (3, 1)$$, igual a $$B - A$$.

Esse exemplo ilustra um fato geral: dados um segmento orientado $$AB$$ e um ponto $$C$$, existe **um único** ponto $$D$$ tal que $$AB \sim CD$$. É ele que permite "transportar" um deslocamento para qualquer origem.

### Equipolência e paralelogramo

Quando $$A$$, $$B$$ e $$C$$ não estão na mesma reta, $$AB \sim CD$$ significa que $$ABDC$$ é um paralelogramo. Repare na ordem das letras: percorrendo o contorno, vamos de $$A$$ a $$B$$, de $$B$$ a $$D$$, de $$D$$ a $$C$$ e voltamos a $$A$$.

As diagonais de um paralelogramo se cortam ao meio. Daí sai outro teste, que também funciona quando os pontos estão alinhados: $$AB \sim CD$$ se, e somente se, os pontos médios de $$AD$$ e de $$BC$$ coincidem. No exemplo anterior, o ponto médio de $$AD$$ é $$\left(\frac{1 + 5}{2}, \frac{2 + 6}{2}\right) = (3, 4)$$, e o de $$BC$$ é $$\left(\frac{4 + 2}{2}, \frac{3 + 5}{2}\right) = (3, 4)$$.

### Por que isso prepara o conceito de vetor

A equipolência tem três propriedades:

- **Reflexiva**: $$AB \sim AB$$.
- **Simétrica**: se $$AB \sim CD$$, então $$CD \sim AB$$.
- **Transitiva**: se $$AB \sim CD$$ e $$CD \sim EF$$, então $$AB \sim EF$$.

Uma relação com essas três propriedades é uma **relação de equivalência**. Ela separa todos os segmentos orientados em grupos, as **classes de equipolência**, sem que nenhum segmento fique de fora nem pertença a dois grupos. Cada classe reúne todas as setas que representam um mesmo deslocamento. Uma classe dessas é o que chamaremos de **vetor**.

Outra propriedade útil é a troca dos meios: se $$AB \sim CD$$, então $$AC \sim BD$$. Com coordenadas, a prova cabe em uma linha: de $$B - A = D - C$$, somando $$C - B$$ aos dois lados, vem $$C - A = D - B$$.

## Erros comuns

### Achar que mesmo comprimento basta

Os segmentos de $$(0, 0)$$ a $$(3, 4)$$ e de $$(0, 0)$$ a $$(4, 3)$$ medem 5, mas apontam para lugares diferentes. Comprimento igual é só uma das três condições. Compare os deslocamentos completos, e não apenas a medida.

### Subtrair na ordem errada

Para o segmento $$AB$$, o deslocamento é $$B - A$$. Quem calcula $$A - B$$ obtém o deslocamento do segmento oposto, com todos os sinais trocados. Se você errar nos dois segmentos, o teste até dá certo, mas o ponto $$D$$ calculado a partir de um deslocamento invertido sai no lado errado.

### Ler o paralelogramo na ordem das letras da equipolência

De $$AB \sim CD$$ não se conclui que $$ABCD$$ é um paralelogramo. O contorno correto é $$ABDC$$. No paralelogramo $$ABCD$$, o que vale é $$AB \sim DC$$. Faça um desenho com as setas: as duas precisam apontar para o mesmo lado.

### Dizer que segmentos equipolentes são iguais

Eles são segmentos distintos, com pontos distintos, que compartilham comprimento, direção e sentido. O igual é o deslocamento que representam. A diferença entre "o mesmo objeto" e "objetos equivalentes" também aparece em programação, quando dois objetos ocupam lugares diferentes da memória e guardam o mesmo valor.

## No dia a dia das empresas

**Arrastar vários itens.** Ao implementar a seleção múltipla de um editor visual, a equipe calcula o deslocamento uma vez, como posição atual do cursor menos posição inicial, e o aplica à posição original de cada item. Os segmentos percorridos por eles são equipolentes, e por isso o desenho não se deforma.

**Colar com deslocamento.** Quando um sistema duplica um grupo de elementos, a cópia costuma aparecer um pouco para baixo e para a direita. Guardar só o deslocamento, e não as posições finais, permite reaproveitar a mesma conta para qualquer grupo.

**Teste automatizado de layout.** Para verificar se um bloco foi movido sem distorção, um teste pode comparar o deslocamento de dois cantos opostos. Se os deslocamentos forem diferentes, o bloco mudou de tamanho ou girou.
