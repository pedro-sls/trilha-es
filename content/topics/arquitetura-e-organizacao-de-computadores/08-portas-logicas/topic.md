---
title: Portas lógicas
summary: O que fazem as portas AND, OR, NOT, NAND, NOR, XOR e XNOR, e como usá-las para tomar decisões e manipular bits.
estimatedMinutes: 40
requires:
  - arquitetura-e-organizacao-de-computadores/sistemas-de-numeracao
references:
  - author: VAHID, F.
    title: "Sistemas digitais: projeto, otimização e HDLs"
    publisher: Artmed
    year: 2008
  - author: FOROUZAN, Behrouz; MOSHARRAF, Firouz
    title: Fundamentos da ciência da computação
    publisher: Cengage Learning
    year: 2011
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
---

## Explicação

O carro apita quando você liga o motor sem o cinto. Não há nada de inteligente ali: o som toca se o motor está ligado **e** o cinto **não** está preso. Duas entradas que só podem ser verdadeiras ou falsas, uma saída do mesmo tipo. Um circuito minúsculo resolve isso, e é com bilhões de circuitos como esse que se faz um processador.

### Do transistor à porta

Em um circuito digital, uma faixa de tensão representa 0 e outra representa 1. O transistor funciona como um interruptor comandado por tensão. Ligando poucos transistores de formas diferentes, obtêm-se circuitos que calculam uma operação lógica: as **portas lógicas**. Cada porta recebe um ou mais bits e produz um bit.

A partir daqui, você pode esquecer os transistores e pensar só em 0 e 1. Essa troca de detalhes por uma ideia mais simples se chama **abstração** e se repete em toda a computação.

Para descrever uma porta, basta listar a saída de cada combinação de entradas. Essa lista é a **tabela-verdade**.

### As três portas básicas

**NOT** (não) inverte a entrada. É a única de uma entrada só, e também é chamada de inversor.

| A   | NOT A |
| --- | ----- |
| 0   | 1     |
| 1   | 0     |

**AND** (e) produz 1 somente quando **todas** as entradas são 1. **OR** (ou) produz 1 quando **ao menos uma** entrada é 1.

| A   | B   | A AND B | A OR B |
| --- | --- | ------- | ------ |
| 0   | 0   | 0       | 0      |
| 0   | 1   | 0       | 1      |
| 1   | 0   | 0       | 1      |
| 1   | 1   | 1       | 1      |

O alarme do cinto é `motor AND (NOT cinto)`. Com o motor ligado (1) e o cinto solto (0): `NOT 0` é 1, e `1 AND 1` é 1. O alarme toca.

### As portas derivadas

**NAND** é o AND seguido de NOT, e **NOR** é o OR seguido de NOT. **XOR** (ou exclusivo) produz 1 quando as entradas são **diferentes**. **XNOR** produz 1 quando são **iguais**.

| A   | B   | NAND | NOR | XOR | XNOR |
| --- | --- | ---- | --- | --- | ---- |
| 0   | 0   | 1    | 1   | 0   | 1    |
| 0   | 1   | 1    | 0   | 1   | 0    |
| 1   | 0   | 1    | 0   | 1   | 0    |
| 1   | 1   | 0    | 0   | 0   | 1    |

O XOR é o comportamento do interruptor paralelo, aquele em que se acende a luz embaixo da escada e se apaga em cima: mexer em qualquer um dos dois muda o estado da lâmpada.

### Símbolos e notação

Cada porta tem um desenho próprio nos esquemas. Você os encontrará no Logisim, programa gratuito para montar e simular circuitos.

| Porta | Notação algébrica         | Como reconhecer o símbolo                 |
| ----- | ------------------------- | ----------------------------------------- |
| NOT   | $$\overline{A}$$          | Triângulo com um pequeno círculo na ponta |
| AND   | $$A \cdot B$$             | Lado de entrada reto e saída arredondada  |
| OR    | $$A + B$$                 | Lado de entrada curvo e saída em ponta    |
| NAND  | $$\overline{A \cdot B}$$  | AND com círculo na saída                  |
| NOR   | $$\overline{A + B}$$      | OR com círculo na saída                   |
| XOR   | $$A \oplus B$$            | OR com uma segunda curva na entrada       |
| XNOR  | $$\overline{A \oplus B}$$ | XOR com círculo na saída                  |

O círculo sempre significa "inverte". Os sinais de vezes e mais são usados porque o AND se comporta como multiplicação de 0 e 1, e o OR lembra uma soma. A diferença é que $$1 + 1 = 1$$: verdadeiro ou verdadeiro continua sendo verdadeiro.

### Portas com mais de duas entradas

Um AND de três entradas dá 1 só quando as três são 1. Um OR de três dá 1 quando há pelo menos um 1. O XOR de várias entradas, feito em cadeia, dá 1 quando a quantidade de entradas em 1 é **ímpar**. Isso serve para detectar erros. Quem envia um bloco de bits acrescenta um **bit de paridade**, o XOR de todos eles. Quem recebe refaz a conta. Se um bit tiver mudado no caminho, a paridade não bate.

### NAND faz tudo

Com portas NAND apenas, é possível construir qualquer outra. Por isso ela é chamada de **porta universal**. A NOR também é.

- **NOT**: ligue A nas duas entradas. $$\overline{A \cdot A} = \overline{A}$$.
- **AND**: um NAND seguido de um NOT feito com NAND.
- **OR**: inverta A e B, cada um com um NAND, e passe os dois por um NAND.

Confira o OR com A = 1 e B = 0. Os inversores dão 0 e 1. O NAND de 0 e 1 é 1, igual a `1 OR 0`.

Isso importa na fabricação: em vez de projetar muitos tipos de peça, pode-se repetir poucos.

### Portas aplicadas a números inteiros

Um processador aplica a mesma porta a todos os bits de dois números de uma vez. São as operações **bit a bit**. Em Python, os operadores são `&` (AND), `|` (OR), `^` (XOR):

```python
a = 0b1100
b = 0b1010
print(format(a & b, "04b"), format(a | b, "04b"), format(a ^ b, "04b"))
```

Saída:

```text
1000 1110 0110
```

Compare coluna a coluna com as tabelas. O uso mais comum é a **máscara**, um número escolhido para mexer só em certos bits:

| Objetivo         | Operação                                 | Por quê                                 |
| ---------------- | ---------------------------------------- | --------------------------------------- |
| Ligar um bit     | OR com 1 naquela posição                 | `x OR 1` é 1, e `x OR 0` é x            |
| Desligar um bit  | AND com 0 naquela posição e 1 nas outras | `x AND 0` é 0, e `x AND 1` é x          |
| Inverter um bit  | XOR com 1 naquela posição                | `x XOR 1` é o contrário de x            |
| Consultar um bit | AND com 1 só naquela posição             | O resultado é zero se o bit estava em 0 |

Se o byte `1011 0110` passa por AND com a máscara `0000 1111`, sobram os quatro bits da direita: `0000 0110`.

### Tempo de propagação

Uma porta real não responde na hora. A saída leva um intervalo curtíssimo para se estabilizar, o **atraso de propagação**. Em um circuito com portas em sequência, os atrasos se somam. O caminho mais demorado limita a velocidade em que o circuito pode trabalhar, e essa é uma das razões para simplificar circuitos.

## Erros comuns

### Ler o OR como "um ou outro, mas não os dois"

Na linguagem do dia a dia, "café ou suco" costuma excluir os dois. Na lógica, `1 OR 1` é 1. Quem exclui o caso dos dois é o XOR.

### Trocar NAND por "AND com as entradas invertidas"

NAND inverte a **saída**. Com A = 1 e B = 0, o NAND dá 1. Inverter as entradas e fazer AND daria `0 AND 1`, que é 0. A posição da inversão muda a função.

### Tratar o + como soma de números

Em $$1 + 1 = 1$$ não há erro de conta nem vai um. O símbolo indica OR. Quem soma bits de verdade usa um circuito que combina XOR e AND, visto no tópico de circuitos.

### Confundir operadores lógicos e bit a bit

Em Python, `6 and 1` devolve 1, porque `and` olha se cada valor, como um todo, conta como verdadeiro. Já `6 & 1` devolve 0, porque compara `110` e `001` posição a posição. Use `and` em condições e `&` para manipular bits.

## No dia a dia das empresas

**Permissões guardadas em bits.** Um sistema guarda leitura, escrita e exclusão em três bits do mesmo inteiro. Para saber se a pessoa pode escrever, faz AND com a máscara da escrita. Para conceder o acesso, faz OR. O código fica compacto, desde que as máscaras tenham nomes claros.

**Condições que ninguém entende.** Boa parte dos defeitos em regras de negócio está em um `and` trocado por `or`, ou em uma negação no lugar errado. Montar a tabela com as poucas combinações possíveis, durante a revisão do código, resolve discussões mais rápido do que reler a condição.

**Conversar com quem faz hardware.** Em projetos com sensores e placas, a documentação diz, por exemplo, que um sinal é "ativo em 0". Quem escreve o programa precisa inverter a leitura, exatamente como uma porta NOT.
