---
title: Aritmética binária
summary: Como somar, subtrair, multiplicar e dividir em binário, e como o complemento de dois transforma subtração em soma.
estimatedMinutes: 55
requires:
  - arquitetura-e-organizacao-de-computadores/conversoes-entre-bases
  - introducao-a-programacao/funcoes
references:
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
  - author: FOROUZAN, Behrouz; MOSHARRAF, Firouz
    title: Fundamentos da ciência da computação
    publisher: Cengage Learning
    year: 2011
---

## Explicação

Em um jogo antigo, seu personagem tem 255 moedas, pega mais uma e o contador volta a zero. Ninguém programou essa regra. Ela aparece porque o contador tem 8 bits e a soma precisou de um nono, que não tinha onde ficar. Para entender o que houve, você vai fazer contas do jeito que o processador faz: em binário e com um número fixo de bits.

### Adição

São as mesmas regras do decimal, com um só cuidado: como não existe o algarismo 2, a soma 1 + 1 dá 0 e **vai um** para a posição seguinte.

| Soma      | Resultado | Vai um |
| --------- | --------- | ------ |
| 0 + 0     | 0         | 0      |
| 0 + 1     | 1         | 0      |
| 1 + 1     | 0         | 1      |
| 1 + 1 + 1 | 1         | 1      |

A última linha ocorre quando os dois bits são 1 e ainda chega um da posição anterior. Somando 11 e 6:

```text
vai um:  1 1 1
           1 0 1 1    (11)
         + 0 1 1 0    ( 6)
         ---------
         1 0 0 0 1    (17)
```

Da direita para a esquerda: 1 + 0 = 1. Depois 1 + 1 = 0 e vai um. Depois 0 + 1 + 1 = 0 e vai um. Por fim 1 + 0 + 1 = 0 e vai um, que ocupa a quinta posição.

### Subtração com empréstimo

Quando é preciso fazer 0 menos 1, a posição **toma emprestado** da vizinha à esquerda. O empréstimo vale 2, e a conta vira 2 - 1 = 1. A vizinha perde 1.

```text
           1 1 0 1    (13)
         - 0 1 1 0    ( 6)
         ---------
           0 1 1 1    ( 7)
```

Na posição 1, 0 - 1 exige empréstimo da posição 2, que passa de 1 para 0. Na posição 2, agora 0 - 1, toma-se emprestado da posição 3, que passa a 0. O resultado é `0111`.

Esse método funciona no papel, mas exigiria do processador um circuito só para subtrair. Há uma ideia melhor.

### Complemento de dois: subtrair somando

Pense no hodômetro de um carro com três algarismos. De 000, andar um para trás mostra 999. Nesse mostrador, somar 999 é o mesmo que subtrair 1, porque o que passa de três algarismos se perde: 005 + 999 = 1004, e aparece 004.

Com um número fixo de bits, o binário faz igual. O negativo de um número é o que falta para dar a volta completa. Com $$n$$ bits:

$$
-x \;\text{ é representado por }\; 2^n - x
$$

Na prática, não se faz essa conta. Inverta todos os bits e some 1. Com 8 bits, para achar -6:

```text
 6         0000 0110
inverter   1111 1001
somar 1    1111 1010   -> representa -6
```

Agora 13 - 6 vira 13 + (-6):

```text
           0000 1101    (13)
         + 1111 1010    (-6)
         -----------
         1 0000 0111    ( 7)
```

O nono bit é descartado e sobra 7. O mesmo circuito de soma resolve as duas operações, e por isso os computadores usam o complemento de dois para inteiros com sinal.

Nessa representação, o **bit mais significativo** indica o sinal: 1 para negativos. Ele tem peso negativo. Com 8 bits, as posições valem -128, 64, 32, 16, 8, 4, 2 e 1. Assim, `1111 1010` = -128 + 64 + 32 + 16 + 8 + 2 = -6.

Com 8 bits, a faixa vai de -128 a 127. Em geral, de $$-2^{n-1}$$ a $$2^{n-1} - 1$$. Há um negativo a mais porque o zero ocupa uma das combinações que começam com 0.

### Quando o resultado não cabe

Dois problemas diferentes podem ocorrer, e o processador sinaliza cada um:

- **Vai um final** (_carry_): sobra um bit além do tamanho. Indica erro se os números são **sem sinal**. É o caso das moedas: 255 + 1 em 8 bits.
- **Estouro** (_overflow_): o resultado sai da faixa **com sinal**. O sintoma é somar dois números de mesmo sinal e obter o sinal contrário.

Somando 100 e 50 em 8 bits com sinal:

```text
           0110 0100    (100)
         + 0011 0010    ( 50)
         -----------
           1001 0110    (-106 com sinal, 150 sem sinal)
```

Os mesmos bits estão certos como número sem sinal e errados como número com sinal, pois 150 passa de 127. Já em 13 + (-6) houve vai um final, mas nenhum estouro. Somar números de sinais opostos nunca causa estouro.

### Multiplicação

A tabuada é a mais simples que existe: qualquer coisa vezes 0 é 0, e vezes 1 é ela mesma. O resto é deslocar e somar. Para 11 × 5:

```text
           1 0 1 1    (11)
         x   1 0 1    ( 5)
         ---------
           1 0 1 1
         0 0 0 0
     + 1 0 1 1
     -------------
       1 1 0 1 1 1    (55)
```

Multiplicar por uma potência de 2 é só **deslocar para a esquerda**. $$1011_2 \times 4 = 101100_2$$: dois zeros à direita, assim como acrescentar zeros multiplica por 10 e por 100 em decimal. Processadores têm instruções de deslocamento para isso.

O produto pode precisar do dobro de bits. Dois números de 8 bits geram até 16 bits.

### Divisão

É a divisão longa da escola, com uma vantagem: a cada passo, o divisor cabe uma vez ou nenhuma. Para 27 / 5, ou seja, `11011` dividido por `101`:

1. Tome `110` (6). Cabe um `101`. Quociente `1`, sobra `1`.
2. Desça o próximo bit, 1: `11` (3). Não cabe. Quociente `10`.
3. Desça o último bit, 1: `111` (7). Cabe. Quociente `101`, sobra `10`.

O quociente é $$101_2 = 5$$, e o resto é $$10_2 = 2$$. Conferindo: 5 × 5 + 2 = 27.

Para números sem sinal, **deslocar para a direita** divide por 2 e descarta o resto: `1011` (11) vira `101` (5).

### O limite de bits em Python

Os inteiros de Python crescem conforme a necessidade e não estouram. Para observar o efeito de 8 bits, use o resto da divisão por 256:

```python
print((255 + 1) % 256)
print((13 - 6) % 256, (6 - 13) % 256)
```

Saída:

```text
0
7 249
```

O 249 é `1111 1001`, o complemento de dois de 7, ou seja, -7 em 8 bits.

## Erros comuns

### Esquecer de somar 1 depois de inverter

Só inverter os bits de 6 dá `1111 1001`, que em complemento de dois vale -7. Teste sempre: a soma do número com seu negativo deve dar zero, descartado o vai um final.

### Achar o negativo sem fixar o tamanho

O negativo de `110` depende de quantos bits há. Com 4 bits é `1010`. Com 8 bits é `1111 1010`. Complete com zeros até o tamanho **antes** de inverter.

### Tratar todo vai um final como erro

Em 13 + (-6), o vai um é parte normal do método e deve ser descartado. Para números com sinal, o que indica erro é o sinal incoerente do resultado.

### Escrever 2 como algarismo da soma

Ao somar 1 + 1, o resultado parcial é `10`: escreve-se 0 e vai um. Um 2 no resultado indica que o vai um foi esquecido.

## No dia a dia das empresas

**Tipo pequeno demais.** Uma tabela usa um inteiro de 32 bits com sinal para o identificador, com máximo de 2.147.483.647. Em sistemas que geram muitos registros, esse teto pode chegar, e novas inserções falham. Equipes acompanham esse uso e migram para 64 bits antes do limite.

**Valores estranhos em integrações.** Um sensor deveria informar -5 graus, mas o sistema mostra 251. O byte está certo. O programa é que o leu como número sem sinal. A correção é interpretar o byte em complemento de dois.

**Linguagens que tratam estouro de formas diferentes.** Em Java, a soma de inteiros dá a volta sem avisar. Em Python, o número cresce. Ao portar um cálculo de uma para a outra, a equipe escreve testes com valores nos limites da faixa.
