---
title: Representação de texto, inteiros e ponto flutuante
summary: Como letras, inteiros e números com vírgula viram bits, e por que 0,1 + 0,2 não dá exatamente 0,3.
estimatedMinutes: 60
requires:
  - arquitetura-e-organizacao-de-computadores/aritmetica-binaria
references:
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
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

Dois problemas que todo mundo encontra ao programar: o nome "João" aparece na tela como "JoÃ£o", e a conta `0.1 + 0.2` resulta em `0.30000000000000004`. Nenhum dos dois é defeito da máquina. Ambos vêm da forma como a informação foi transformada em bits. Bits não têm significado próprio, e quem lê precisa usar a mesma regra de quem escreveu.

### Um padrão de bits, vários significados

O byte `0100 0001` pode ser:

- o inteiro 65;
- a letra `A`, se for texto;
- parte de um número com vírgula, de uma cor ou de uma instrução.

A regra de interpretação se chama **representação** ou, no caso de textos, **codificação**. É o tipo de dado que diz ao programa qual regra aplicar.

### Texto

Para guardar texto, numera-se cada caractere. O **ASCII** usa 7 bits e define 128 códigos: letras sem acento, algarismos, pontuação e caracteres de controle, como a quebra de linha.

| Caracteres | Códigos  |
| ---------- | -------- |
| espaço     | 32       |
| `0` a `9`  | 48 a 57  |
| `A` a `Z`  | 65 a 90  |
| `a` a `z`  | 97 a 122 |

Dois detalhes úteis: o caractere `7` tem código 55, e não 7. E a diferença entre maiúscula e minúscula é sempre 32, ou seja, um único bit.

O ASCII não tem `ã` nem `ç`. Por muito tempo, cada região criou sua tabela para os códigos acima de 127, e um arquivo aberto com a tabela errada mostrava símbolos trocados. O **Unicode** resolveu isso com uma numeração única para os sistemas de escrita do mundo. O número de um caractere é seu **ponto de código**, escrito como `U+00E3` para o `ã`.

O Unicode numera. Falta dizer como gravar esses números em bytes. A codificação mais usada é a **UTF-8**, de tamanho variável:

| Faixa de pontos de código | Bytes | Formato dos bits                      |
| ------------------------- | ----- | ------------------------------------- |
| até U+007F                | 1     | `0xxxxxxx`                            |
| até U+07FF                | 2     | `110xxxxx 10xxxxxx`                   |
| até U+FFFF                | 3     | `1110xxxx 10xxxxxx 10xxxxxx`          |
| até U+10FFFF              | 4     | `11110xxx 10xxxxxx 10xxxxxx 10xxxxxx` |

Os textos em ASCII continuam idênticos em UTF-8. O `ã` tem código `E3`, ou `1110 0011`. Como passa de `7F`, usa 2 bytes. Completando 11 bits, `00011 100011`, e encaixando no formato: `11000011 10100011`, ou `C3 A3`.

Agora o problema do "João" se explica. O texto foi gravado em UTF-8, com 5 bytes para 4 letras. Um programa que supõe um byte por caractere, na tabela Latin-1, lê `C3` como `Ã` e `A3` como `£`.

```python
print(len("João"), len("João".encode("utf-8")))
print("João".encode("utf-8").decode("latin-1"))
```

Saída:

```text
4 5
JoÃ£o
```

### Inteiros

Um inteiro ocupa uma quantidade fixa de bits na maioria das linguagens. A mesma quantidade pode ser usada sem sinal ou com sinal, em complemento de dois:

| Bits | Sem sinal          | Com sinal                      |
| ---- | ------------------ | ------------------------------ |
| 8    | 0 a 255            | -128 a 127                     |
| 16   | 0 a 65.535         | -32.768 a 32.767               |
| 32   | 0 a 4.294.967.295  | -2.147.483.648 a 2.147.483.647 |
| 64   | 0 a $$2^{64} - 1$$ | $$-2^{63}$$ a $$2^{63} - 1$$   |

Uma alternativa histórica é o **sinal e magnitude**: um bit para o sinal, os demais para o valor. É intuitiva, mas tem dois zeros, +0 e -0, e exige tratar os sinais antes de somar. O complemento de dois tem um só zero e soma tudo com o mesmo circuito.

Para levar um número a um tamanho maior sem mudar o valor, faz-se a **extensão de sinal**: repete-se o bit mais significativo. Em 4 bits, -3 é `1101`. Em 8 bits, é `1111 1101`. Completar com zeros daria `0000 1101`, que é 13.

### Ponto flutuante

Números muito grandes, muito pequenos ou com vírgula usam a ideia da notação científica. Em vez de 0,00000123, escreve-se $$1{,}23 \times 10^{-6}$$. Em binário, escreve-se $$1{,}\ldots_2 \times 2^e$$. A vírgula "flutua" conforme o expoente.

O padrão **IEEE 754** define como guardar isso. Na precisão simples, com 32 bits:

| Campo    | Bits | Conteúdo                         |
| -------- | ---- | -------------------------------- |
| Sinal    | 1    | 0 para positivo, 1 para negativo |
| Expoente | 8    | Expoente somado a 127            |
| Mantissa | 23   | Os algarismos depois da vírgula  |

Somar 127 permite guardar expoentes negativos como números sem sinal. A mantissa vem da forma **normalizada**, com um só algarismo antes da vírgula, diferente de zero. Em binário, ele é sempre 1, e por isso não é guardado.

**Exemplo: -6,25.**

1. Em binário, 6,25 = 4 + 2 + 0,25 = $$110{,}01_2$$.
2. Normalizando: $$1{,}1001_2 \times 2^2$$.
3. Sinal: 1. Expoente: 2 + 127 = 129, ou `10000001`. Mantissa: `1001` seguido de zeros.

```text
1 10000001 10010000000000000000000
```

Em hexadecimal, `C0C80000`.

A **precisão dupla** usa 64 bits: 1 de sinal, 11 de expoente (com 1023 somado) e 52 de mantissa. É o `float` de Python e o número comum de JavaScript. Ela dá cerca de 15 a 17 algarismos decimais significativos.

O padrão reserva códigos para casos especiais: zero, infinito e **NaN** (_not a number_), resultado de operações sem valor definido, como infinito menos infinito.

### Por que 0,1 + 0,2 não dá 0,3

Em binário, 0,1 é uma dízima infinita. Com 52 bits de mantissa, guarda-se o valor mais próximo. O mesmo vale para 0,2. Somadas as aproximações, o resultado cai em um número vizinho daquele que representa 0,3.

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 0.000001)
print(0.5 + 0.25 == 0.75)
```

Saída:

```text
0.30000000000000004
False
True
True
```

A última linha dá certo porque 0,5, 0,25 e 0,75 são somas de potências de 2 e cabem exatamente.

A precisão também limita inteiros. Em precisão dupla, todos os inteiros até $$2^{53}$$ são exatos. Depois disso há saltos: $$2^{53} + 1$$ não pode ser representado.

## Erros comuns

### Comparar números de ponto flutuante com igualdade

`total == 0.3` pode ser falso mesmo com a conta certa. Compare a diferença com uma tolerância adequada ao problema, como em `abs(a - b) < 0.001`, ou use `math.isclose`.

### Guardar dinheiro em ponto flutuante

Dez centavos não têm representação binária exata, e as diferenças se acumulam. Guarde centavos como inteiro ou use um tipo decimal, como `Decimal` em Python e `NUMERIC` em bancos de dados.

### Supor que um caractere é um byte

"João" tem 4 caracteres e 5 bytes em UTF-8. Cortar um texto por bytes pode partir um caractere ao meio. Limites de tamanho precisam dizer qual das duas medidas usam.

### Confundir o caractere com o número

O caractere `7` é guardado como 55. Por isso `"7" + "1"` resulta em `"71"`, e não em 8. É preciso converter o texto em número antes de calcular.

## No dia a dia das empresas

**Arquivos trocados com clientes.** Uma planilha exportada em CSV, um arquivo de texto com os valores separados por vírgula, chega com acentos estragados porque foi gravada em uma codificação e lida em outra. A correção é declarar a codificação nas duas pontas, de preferência UTF-8, em vez de substituir símbolos um a um.

**Fechamento que não bate.** O total do relatório difere da soma das notas em um centavo. A causa costuma ser valores em ponto flutuante ou arredondamento feito em momentos diferentes. A equipe passa a usar tipo decimal e define onde se arredonda.

**Identificadores grandes no navegador.** Um serviço envia um identificador inteiro de 64 bits, e o JavaScript o lê como número de precisão dupla. Acima de $$2^{53}$$, os últimos algarismos podem mudar. A solução comum é enviar o identificador como texto.
