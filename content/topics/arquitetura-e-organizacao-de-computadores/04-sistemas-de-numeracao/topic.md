---
title: Sistemas binário, octal e hexadecimal
summary: Como o valor de um algarismo depende da posição e da base, e por que a computação usa as bases 2, 8 e 16.
estimatedMinutes: 40
requires:
  - arquitetura-e-organizacao-de-computadores/conceitos-e-historia
references:
  - author: FOROUZAN, Behrouz; MOSHARRAF, Firouz
    title: Fundamentos da ciência da computação
    publisher: Cengage Learning
    year: 2011
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
---

## Explicação

Em uma folha de estilos, a cor azul de um botão aparece como `#1E90FF`. Em um tutorial de Linux, alguém manda digitar `chmod 640 arquivo`. Em uma mensagem de erro, surge o endereço `0x7FFE10`. São três números, mas nenhum está escrito em decimal. Para lê-los, você precisa entender o que é uma base.

### O que o decimal esconde

Você lê 507 e pensa "quinhentos e sete" sem fazer conta. A conta existe:

$$
507 = 5 \times 10^2 + 0 \times 10^1 + 7 \times 10^0
$$

Cada posição vale dez vezes a posição à sua direita. Esse é um **sistema posicional**: o valor de um algarismo depende do lugar que ele ocupa. A **base** é a quantidade de símbolos disponíveis e também o fator entre uma posição e a seguinte. O decimal tem base 10 e dez símbolos, de 0 a 9.

Nada obriga a base a ser 10. Trocando o fator, a mesma regra produz outros sistemas:

| Sistema     | Base | Símbolos                |
| ----------- | ---- | ----------------------- |
| Binário     | 2    | 0, 1                    |
| Octal       | 8    | 0 a 7                   |
| Decimal     | 10   | 0 a 9                   |
| Hexadecimal | 16   | 0 a 9, A, B, C, D, E, F |

Repare que o símbolo da própria base nunca existe como algarismo único. Não há um "2" em binário nem um "8" em octal. Na base 16 faltavam símbolos depois do 9, e por isso se usam letras: A vale 10, B vale 11, C vale 12, D vale 13, E vale 14 e F vale 15.

### Indicar a base

A sequência `101` vale cento e um em decimal, cinco em binário e duzentos e cinquenta e sete em hexadecimal. Sem a base, ela é ambígua. Na matemática, a base vai em subscrito: $$101_2 = 5_{10}$$. Nas linguagens de programação, usa-se um prefixo:

| Base | Prefixo | Exemplo em Python | Valor |
| ---- | ------- | ----------------- | ----- |
| 2    | `0b`    | `0b101`           | 5     |
| 8    | `0o`    | `0o101`           | 65    |
| 16   | `0x`    | `0x101`           | 257   |

Leia algarismo por algarismo. $$101_2$$ se lê "um, zero, um na base dois", e não "cento e um".

### Binário

As posições valem potências de 2. Vale a pena decorar as oito primeiras:

| Posição | 7   | 6   | 5   | 4   | 3   | 2   | 1   | 0   |
| ------- | --- | --- | --- | --- | --- | --- | --- | --- |
| Valor   | 128 | 64  | 32  | 16  | 8   | 4   | 2   | 1   |

Para saber quanto vale um número binário, some os valores das posições em que há 1:

$$
10110_2 = 16 + 4 + 2 = 22
$$

O bit mais à direita é o **menos significativo**, pois vale 1. O mais à esquerda é o **mais significativo**. O bit menos significativo revela a paridade: se for 1, o número é ímpar, porque todas as outras posições são pares.

Com $$n$$ bits formam-se $$2^n$$ combinações diferentes. Com 8 bits são 256, e representam de 0 a 255. O maior valor é $$2^n - 1$$, e não $$2^n$$, porque o zero ocupa uma das combinações.

### Contar em outra base

Contar funciona como no decimal. Quando os símbolos de uma posição acabam, ela volta a zero e a próxima aumenta em 1. O decimal faz isso ao passar de 9 para 10. O binário faz ao passar de 1 para 10.

| Decimal | Binário | Octal | Hexadecimal |
| ------- | ------- | ----- | ----------- |
| 0       | 0000    | 0     | 0           |
| 1       | 0001    | 1     | 1           |
| 2       | 0010    | 2     | 2           |
| 3       | 0011    | 3     | 3           |
| 4       | 0100    | 4     | 4           |
| 5       | 0101    | 5     | 5           |
| 6       | 0110    | 6     | 6           |
| 7       | 0111    | 7     | 7           |
| 8       | 1000    | 10    | 8           |
| 9       | 1001    | 11    | 9           |
| 10      | 1010    | 12    | A           |
| 11      | 1011    | 13    | B           |
| 12      | 1100    | 14    | C           |
| 13      | 1101    | 15    | D           |
| 14      | 1110    | 16    | E           |
| 15      | 1111    | 17    | F           |
| 16      | 10000   | 20    | 10          |

Em qualquer base, escrever `10` significa "a própria base": 2 em binário, 8 em octal, 16 em hexadecimal.

### Por que octal e hexadecimal

O computador só usa o binário. As outras duas bases existem para pessoas. Um endereço de 32 bits tem 32 algarismos em binário, difíceis de ler e fáceis de copiar errado. Em hexadecimal, o mesmo número tem 8.

Decimal também seria curto, mas não combina com os bits. Como $$16 = 2^4$$, cada algarismo hexadecimal corresponde a exatamente 4 bits, um grupo chamado **nibble**. Dois algarismos formam um byte, de `00` a `FF`. No octal, como $$8 = 2^3$$, cada algarismo corresponde a 3 bits.

### Voltando aos três números

**A cor `#1E90FF`** traz três bytes: vermelho, verde e azul. Cada par tem uma posição de peso 16 e outra de peso 1:

- `1E` = 1 × 16 + 14 = 30
- `90` = 9 × 16 + 0 = 144
- `FF` = 15 × 16 + 15 = 255

Pouco vermelho, um tanto de verde e azul no máximo.

**A permissão `640`** está em octal. Cada algarismo descreve três permissões, ler (4), escrever (2) e executar (1), para o dono, o grupo e os demais usuários. O 6 é 4 + 2, ler e escrever. O 4 é só ler. O 0 é nada. Em binário, `110 100 000`.

**O endereço `0x7FFE10`** está em hexadecimal, e o prefixo `0x` avisa isso.

Você pode conferir tudo isso em Python:

```python
print(0b10110, 0o640, 0x1E)
```

Saída:

```text
22 416 30
```

## Erros comuns

### Ler o número como se fosse decimal

`0x10` não é dez, é dezesseis. A permissão `640` não é seiscentos e quarenta. Antes de interpretar, procure o prefixo ou o contexto que informa a base.

### Usar um símbolo que a base não tem

$$182_8$$ não existe, porque o octal só vai até 7. $$1021_2$$ também não. Se aparecer um algarismo igual ou maior que a base, houve erro de cópia ou de conta.

### Achar que com n bits se chega a 2 elevado a n

Com 8 bits há 256 valores, mas o maior é 255. É a mesma diferença entre "dez algarismos" e "o maior algarismo é 9". Um contador de 8 bits que está em 255 e recebe mais 1 não consegue representar 256.

### Escrever zero à esquerda sem querer

Zeros à esquerda não mudam o valor: $$00101_2 = 101_2$$. Mas algumas linguagens interpretam um número escrito com zero na frente como octal. Em JavaScript, sem o modo estrito (uma opção que torna a linguagem mais rígida), `010` vale 8. Python recusa essa escrita e exige `0o10`, o que evita a confusão.

## No dia a dia das empresas

**Cores e design.** Em uma tela, a equipe recebe a paleta em hexadecimal. Saber que `#808080` tem os três canais iguais permite reconhecer um cinza sem abrir ferramenta nenhuma, e perceber que `#8080` está com algarismos faltando para o formato de seis.

**Permissões em servidores.** Um arquivo com senhas de configuração em `644` pode ser lido por qualquer usuário da máquina, pois o último 4 libera a leitura para todos. A revisão pede `600`: só o dono lê e escreve.

**Investigação de arquivos.** Quando um arquivo enviado por um cliente não abre, um visualizador hexadecimal mostra os primeiros bytes. Um PDF começa com `25 50 44 46`, os códigos de `%PDF`. Se o começo for outro, o arquivo não é o que o nome diz.
