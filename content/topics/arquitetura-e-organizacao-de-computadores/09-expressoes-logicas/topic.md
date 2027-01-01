---
title: Expressões lógicas e tabelas da verdade
summary: Como avaliar uma expressão lógica em todas as combinações, comparar expressões e simplificá-las com a álgebra booleana.
estimatedMinutes: 50
requires:
  - arquitetura-e-organizacao-de-computadores/portas-logicas
  - introducao-a-programacao/estruturas-de-repeticao
references:
  - author: VAHID, F.
    title: "Sistemas digitais: projeto, otimização e HDLs"
    publisher: Artmed
    year: 2008
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
---

## Explicação

Uma loja oferece frete grátis assim: "clientes do clube ou compras acima de R$ 200, desde que a entrega seja na capital". Um cliente do clube, do interior, exige o frete. Ele tem razão? Depende de como se lê a frase. Uma expressão lógica elimina a dúvida, e a tabela-verdade mostra o resultado em cada situação possível.

### Da frase à expressão

Comece dando um nome a cada condição que só pode ser verdadeira (1) ou falsa (0):

- C: é cliente do clube
- V: a compra passa de R$ 200
- K: a entrega é na capital

Se a exigência da capital vale para todos, a regra é $$F = (C + V) \cdot K$$. Se vale só para quem gastou mais de R$ 200, é $$F = C + V \cdot K$$. São expressões diferentes. O cliente do interior tem C = 1 e K = 0: na primeira, F = 0, e na segunda, F = 1.

### Precedência

Sem parênteses, a ordem é: primeiro NOT, depois AND, por último OR. É parecido com a aritmética, em que a multiplicação vem antes da soma. Assim:

$$
A + \overline{B} \cdot C \quad \text{significa} \quad A + ((\overline{B}) \cdot C)
$$

A barra também agrupa. Em $$\overline{A + B}$$, faz-se primeiro o OR e depois se inverte. Isso não é o mesmo que $$\overline{A} + \overline{B}$$.

### Montar a tabela-verdade

Com $$n$$ variáveis há $$2^n$$ linhas. Para não esquecer nenhuma, conte em binário: com três variáveis, de 000 a 111. Depois crie **uma coluna para cada parte** da expressão, de dentro para fora.

Para $$F = (C + V) \cdot K$$ e $$G = C + V \cdot K$$:

| C   | V   | K   | C + V | F   | V · K | G   |
| --- | --- | --- | ----- | --- | ----- | --- |
| 0   | 0   | 0   | 0     | 0   | 0     | 0   |
| 0   | 0   | 1   | 0     | 0   | 0     | 0   |
| 0   | 1   | 0   | 1     | 0   | 0     | 0   |
| 0   | 1   | 1   | 1     | 1   | 1     | 1   |
| 1   | 0   | 0   | 1     | 0   | 0     | 1   |
| 1   | 0   | 1   | 1     | 1   | 0     | 1   |
| 1   | 1   | 0   | 1     | 0   | 0     | 1   |
| 1   | 1   | 1   | 1     | 1   | 1     | 1   |

F e G diferem em duas linhas, 100 e 110: clientes do clube fora da capital. É exatamente a pergunta a levar a quem definiu a promoção.

### Equivalência, tautologia e contradição

Duas expressões são **equivalentes** quando têm a mesma saída em **todas** as linhas. Uma só linha diferente basta para provar que não são, e essa linha é o **contraexemplo**.

Uma expressão que dá sempre 1 é uma **tautologia**, como $$A + \overline{A}$$. Uma que dá sempre 0 é uma **contradição**, como $$A \cdot \overline{A}$$. Em um programa, encontrar uma dessas em um `if` costuma indicar erro: a condição não decide nada.

### Álgebra booleana

Tabelas grandes cansam. Com 10 variáveis são 1.024 linhas. Algumas igualdades, já provadas, permitem simplificar sem tabela:

| Lei          | Com AND                                     | Com OR                                    |
| ------------ | ------------------------------------------- | ----------------------------------------- |
| Identidade   | $$A \cdot 1 = A$$                           | $$A + 0 = A$$                             |
| Anulação     | $$A \cdot 0 = 0$$                           | $$A + 1 = 1$$                             |
| Idempotência | $$A \cdot A = A$$                           | $$A + A = A$$                             |
| Complemento  | $$A \cdot \overline{A} = 0$$                | $$A + \overline{A} = 1$$                  |
| Distributiva | $$A \cdot (B + C) = A \cdot B + A \cdot C$$ | $$A + B \cdot C = (A + B) \cdot (A + C)$$ |
| Absorção     | $$A \cdot (A + B) = A$$                     | $$A + A \cdot B = A$$                     |

Valem ainda a troca de ordem ($$A + B = B + A$$), o reagrupamento e a dupla negação: negar duas vezes devolve o valor original. A segunda distributiva não existe na álgebra comum, então confira-a com uma tabela se ela parecer estranha.

**Exemplo.** Simplificar $$A \cdot B + A \cdot \overline{B}$$:

$$
A \cdot B + A \cdot \overline{B} = A \cdot (B + \overline{B}) = A \cdot 1 = A
$$

B não influi no resultado. Em um circuito, sobram zero portas em vez de quatro.

### Leis de De Morgan

São as mais usadas na programação:

$$
\overline{A \cdot B} = \overline{A} + \overline{B}
$$

$$
\overline{A + B} = \overline{A} \cdot \overline{B}
$$

Em palavras: ao distribuir a negação, o E vira OU, e o OU vira E. "Não é verdade que chove e faz frio" quer dizer "não chove **ou** não faz frio". Prova da primeira:

| A   | B   | A · B | NOT (A · B) | NOT A | NOT B | (NOT A) + (NOT B) |
| --- | --- | ----- | ----------- | ----- | ----- | ----------------- |
| 0   | 0   | 0     | 1           | 1     | 1     | 1                 |
| 0   | 1   | 0     | 1           | 1     | 0     | 1                 |
| 1   | 0   | 0     | 1           | 0     | 1     | 1                 |
| 1   | 1   | 1     | 0           | 0     | 0     | 0                 |

A quarta e a última colunas são iguais.

### O computador monta a tabela

Laços aninhados percorrem todas as combinações. Este programa procura contraexemplos entre F e G:

```python
for c in (0, 1):
    for v in (0, 1):
        for k in (0, 1):
            f = (c or v) and k
            g = c or (v and k)
            if f != g:
                print(c, v, k, "F =", f, "G =", g)
```

Saída:

```text
1 0 0 F = 0 G = 1
1 1 0 F = 0 G = 1
```

Se nada for mostrado, as expressões são equivalentes, porque todas as linhas foram testadas. É uma prova completa, algo raro em testes de programas.

## Erros comuns

### Distribuir a negação sem trocar o operador

`not (idade >= 18 and tem_convite)` não é `idade < 18 and not tem_convite`. Pela lei de De Morgan, é `idade < 18 or not tem_convite`. Basta falhar uma das exigências para a pessoa não entrar.

### Confiar na leitura da esquerda para a direita

Em `a or b and c`, o `and` é avaliado antes, mesmo vindo depois. Se a intenção é outra, use parênteses. E use-os também quando forem dispensáveis, se ajudarem quem lê.

### Provar equivalência com um só exemplo

Se duas expressões coincidem em uma linha, isso não prova nada. $$A + B$$ e $$A \cdot B$$ coincidem em 00 e em 11. É preciso conferir todas as linhas ou usar as leis.

### Esquecer linhas da tabela

Quem escreve as combinações de memória costuma repetir ou pular alguma. Conte em binário, ou alterne a última coluna de 1 em 1, a anterior de 2 em 2 e a primeira de 4 em 4.

## No dia a dia das empresas

**Regras de negócio ambíguas.** Antes de programar a regra do frete, a pessoa desenvolvedora monta a tabela e mostra as duas linhas em que as leituras divergem. A área comercial responde em um minuto, e a decisão vai para o requisito.

**Simplificar condições.** Em uma revisão aparece `if (ativo and pago) or (ativo and not pago)`. Pela álgebra, isso é só `if ativo`. Ou o código está complicado à toa, ou alguém esqueceu uma regra. Vale perguntar antes de simplificar.

**Escolher casos de teste.** Uma condição com três variáveis tem oito combinações. Testar todas é barato e cobre a regra inteira. Com muitas variáveis, a equipe escolhe as linhas em que cada condição, sozinha, muda o resultado.
