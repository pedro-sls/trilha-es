---
title: Conversões entre sistemas numéricos
summary: Como passar um número de qualquer base para outra, inclusive com parte fracionária, e escolher o caminho mais curto.
estimatedMinutes: 50
requires:
  - arquitetura-e-organizacao-de-computadores/sistemas-de-numeracao
  - introducao-a-programacao/estruturas-de-repeticao
  - introducao-a-programacao/strings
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

Você está configurando uma rede e precisa saber quais bits estão ligados no número 200. Depois, lê um registro que mostra o byte `C8` e quer saber se é o mesmo valor. Há um método para cada tipo de conversão, e escolher bem poupa trabalho. São três situações: de uma base qualquer para decimal, de decimal para outra base e entre binário, octal e hexadecimal.

### De qualquer base para decimal

Multiplique cada algarismo pelo valor da sua posição e some. É a definição de sistema posicional:

$$
2C5_{16} = 2 \times 16^2 + 12 \times 16^1 + 5 \times 16^0 = 512 + 192 + 5 = 709
$$

Há uma forma equivalente, mais rápida e fácil de programar. Percorra os algarismos da esquerda para a direita. A cada passo, multiplique o acumulado pela base e some o algarismo:

| Algarismo | Conta       | Acumulado |
| --------- | ----------- | --------- |
| 2         | 0 × 16 + 2  | 2         |
| C (12)    | 2 × 16 + 12 | 44        |
| 5         | 44 × 16 + 5 | 709       |

### De decimal para outra base: divisões sucessivas

Divida o número pela base e anote o resto. Repita com o quociente até ele chegar a zero. Os restos, lidos **do último para o primeiro**, formam o resultado.

Convertendo 200 para binário:

| Divisão | Quociente | Resto |
| ------- | --------- | ----- |
| 200 / 2 | 100       | 0     |
| 100 / 2 | 50        | 0     |
| 50 / 2  | 25        | 0     |
| 25 / 2  | 12        | 1     |
| 12 / 2  | 6         | 0     |
| 6 / 2   | 3         | 0     |
| 3 / 2   | 1         | 1     |
| 1 / 2   | 0         | 1     |

De baixo para cima: $$200 = 11001000_2$$.

Por que de baixo para cima? O primeiro resto diz o que sobra ao formar grupos de 2, ou seja, o algarismo das unidades, que fica à direita. Cada divisão seguinte descobre a posição à esquerda da anterior.

Para hexadecimal, o método é o mesmo com divisor 16: 200 / 16 dá 12 e resto 8, e 12 / 16 dá 0 e resto 12. Lendo de baixo para cima, 12 é C e depois vem o 8: $$200 = C8_{16}$$. O byte do registro era mesmo o 200.

### O atalho das potências

Para números pequenos em binário, subtrair potências de 2 costuma ser mais rápido. Para 200: cabe 128, sobram 72. Cabe 64, sobram 8. Não cabem 32 nem 16. Cabe 8, sobra 0. Portanto há 1 nas posições de 128, 64 e 8:

```text
128  64  32  16   8   4   2   1
  1   1   0   0   1   0   0   0
```

### Entre binário, hexadecimal e octal: agrupar

Aqui não é preciso dividir nem passar pelo decimal. Cada algarismo hexadecimal equivale a 4 bits, e cada algarismo octal, a 3 bits.

**De binário para hexadecimal**: separe os bits em grupos de 4, começando **pela direita**. Complete o último grupo com zeros à esquerda.

```text
1011010111   ->   0010 1101 0111   ->   2 D 7
```

**De hexadecimal para binário**: escreva cada algarismo com seus 4 bits, sem omitir os zeros. `A3` vira `1010 0011`.

**De binário para octal**: o mesmo, com grupos de 3.

```text
1011010111   ->   001 011 010 111   ->   1 3 2 7
```

**Entre octal e hexadecimal**: passe pelo binário e reagrupe. $$1327_8$$ vira `1011010111`, que vira $$2D7_{16}$$. Em decimal, os dois valem 727.

### Parte fracionária

À direita da vírgula, as posições valem potências negativas da base. Em binário, valem 0,5, 0,25, 0,125 e assim por diante:

$$
10{,}101_2 = 2 + 0{,}5 + 0{,}125 = 2{,}625
$$

Para o caminho inverso, separe a parte inteira e a fracionária. A inteira segue as divisões. A fracionária usa **multiplicações sucessivas**: multiplique por 2, anote a parte inteira e continue só com o que sobrou depois da vírgula. Os algarismos saem na ordem de leitura, de cima para baixo. Para 0,625:

| Conta     | Resultado | Algarismo |
| --------- | --------- | --------- |
| 0,625 × 2 | 1,25      | 1         |
| 0,25 × 2  | 0,5       | 0         |
| 0,5 × 2   | 1,0       | 1         |

A parte fracionária chegou a zero, então $$0{,}625 = 0{,}101_2$$.

Nem sempre ela chega. Com 0,1, os resultados são 0,2, depois 0,4, 0,8, 1,6, 1,2 e de novo 0,4: o ciclo se repete para sempre.

$$
0{,}1 = 0{,}0001100110011\ldots_2
$$

Em decimal acontece o mesmo com 1/3. Como a memória é finita, o computador guarda uma aproximação de 0,1, com consequências que você verá no tópico de representação de dados.

### Um programa que converte

O método de acumular é um laço curto. Este programa converte um texto binário para inteiro:

```python
texto = "10110"
valor = 0
for algarismo in texto:
    valor = valor * 2 + int(algarismo)
print(valor)
```

Saída:

```text
22
```

Python já traz conversões prontas, ótimas para conferir suas contas: `int("2C5", 16)` devolve 709, `bin(200)` devolve `0b11001000` e `hex(200)` devolve `0xc8`.

### Qual caminho usar

| De                   | Para                 | Método                             |
| -------------------- | -------------------- | ---------------------------------- |
| Qualquer base        | Decimal              | Somar algarismo × valor da posição |
| Decimal              | Qualquer base        | Divisões sucessivas                |
| Binário              | Hexadecimal ou octal | Agrupar de 4 em 4 ou de 3 em 3     |
| Hexadecimal ou octal | Binário              | Expandir cada algarismo            |

Ao terminar, confira voltando à base original. Leva poucos segundos e pega quase todos os enganos.

## Erros comuns

### Ler os restos na ordem errada

Convertendo 6: os restos são 0, 1, 1. Lidos de cima para baixo, dão `011`, que vale 3. A leitura correta é de baixo para cima, `110`. O primeiro resto é sempre o algarismo das unidades.

### Agrupar os bits a partir da esquerda

Em `110101`, separar `1101 01` leva a `D1`, que vale 209. O certo é começar pela direita, `11 0101`, e completar: `0011 0101`, ou `35`, que vale 53. Zeros à esquerda não mudam o número, mas zeros à direita mudam.

### Omitir zeros ao expandir

$$205_{16}$$ não é `10 0 101`. Cada algarismo precisa de 4 bits: `0010 0000 0101`. Só os zeros da extrema esquerda podem ser retirados no final.

### Parar a divisão cedo demais

Pare quando o **quociente** for 0, não quando ele for 1. Ao converter 5, quem para no quociente 1 anota os restos 1 e 0 e esquece o último 1. O resultado correto é `101`.

## No dia a dia das empresas

**Máscaras de rede.** A máscara separa, no endereço de um computador, os bits que identificam a rede dos que identificam a máquina. Ao configurar servidores, a equipe converte 255.255.255.192 para binário e vê que o último número é `11000000`. São 6 bits livres para numerar as máquinas da rede, ou seja, 64 endereços.

**Integração com equipamentos.** O manual de um sensor diz que o byte de estado `0x25` indica alarmes ligados nos bits 0, 2 e 5. Quem integra o equipamento expande para `0010 0101` e confere quais situações estão ativas.

**Leitura de registros.** Um identificador aparece em decimal no banco de dados e em hexadecimal no registro de uma ferramenta. Converter os dois para a mesma base mostra que se trata do mesmo item, e a investigação avança.
