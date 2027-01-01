---
title: "Circuitos lógicos: conversão de e para expressões e equivalência"
summary: Como ler a expressão de um circuito, desenhar um circuito a partir de uma tabela e provar que dois circuitos fazem o mesmo.
estimatedMinutes: 55
requires:
  - arquitetura-e-organizacao-de-computadores/expressoes-logicas
  - arquitetura-e-organizacao-de-computadores/aritmetica-binaria
references:
  - author: VAHID, F.
    title: "Sistemas digitais: projeto, otimização e HDLs"
    publisher: Artmed
    year: 2008
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
---

## Explicação

Uma máquina industrial tem três sensores de temperatura. Um deles pode falhar, então o alarme só deve tocar quando **pelo menos dois** indicarem calor excessivo. Você sabe descrever o que quer, mas o que se constrói é um circuito. Este tópico mostra o caminho completo: da descrição para a tabela, da tabela para a expressão, da expressão para o circuito, e também o caminho de volta.

### O que é um circuito combinacional

Quando as portas são ligadas de modo que a saída depende **só das entradas atuais**, o circuito é **combinacional**. É o caso dos circuitos deste tópico. Há também os **sequenciais**, que guardam um estado, isto é, lembram o que aconteceu antes. Os registradores e a memória são feitos com eles.

Vamos descrever cada circuito por uma lista, com uma linha para cada porta. Ela contém a mesma informação do desenho: o nome do fio de saída, a porta e os fios de entrada. Por exemplo:

```text
P1 = NOT B
P2 = A AND P1
S  = P2 OR C
```

Vale a pena montar cada exemplo no Logisim, mudar as entradas com o mouse e comparar com a tabela.

### Do circuito para a expressão

Caminhe das entradas para a saída, dando nome a cada fio intermediário. No fim, substitua os nomes.

1. $$P1 = \overline{B}$$
2. $$P2 = A \cdot P1 = A \cdot \overline{B}$$
3. $$S = P2 + C = A \cdot \overline{B} + C$$

Quando um OR alimenta um AND, os parênteses são obrigatórios na substituição. Se `P1 = A OR B` e `S = P1 AND C`, a expressão é $$(A + B) \cdot C$$. Sem os parênteses, seria outro circuito.

### Da expressão para o circuito

Faça o inverso, começando pela **última** operação a ser calculada, que é a porta de saída. Em $$S = \overline{A \cdot B} + \overline{C}$$, a última é o OR. Uma de suas entradas vem de um NAND de A e B. A outra vem de um NOT de C:

```text
P1 = A NAND B
P2 = NOT C
S  = P1 OR P2
```

Uma mesma variável pode alimentar várias portas: o fio se ramifica. O que nunca se pode fazer é unir duas **saídas** no mesmo fio, porque uma tentaria impor 0 e a outra, 1.

### Da tabela para a expressão: soma de produtos

De volta ao alarme. A tabela sai direto da descrição, com saída 1 quando há dois ou três sensores em 1:

| A   | B   | C   | S   | Produto da linha                 |
| --- | --- | --- | --- | -------------------------------- |
| 0   | 0   | 0   | 0   |                                  |
| 0   | 0   | 1   | 0   |                                  |
| 0   | 1   | 0   | 0   |                                  |
| 0   | 1   | 1   | 1   | $$\overline{A} \cdot B \cdot C$$ |
| 1   | 0   | 0   | 0   |                                  |
| 1   | 0   | 1   | 1   | $$A \cdot \overline{B} \cdot C$$ |
| 1   | 1   | 0   | 1   | $$A \cdot B \cdot \overline{C}$$ |
| 1   | 1   | 1   | 1   | $$A \cdot B \cdot C$$            |

O método da **soma de produtos** funciona para qualquer tabela:

1. Olhe só as linhas com saída 1.
2. Em cada uma, escreva um AND com todas as variáveis. A que vale 0 entra com barra. Esse produto dá 1 naquela linha e em nenhuma outra.
3. Junte os produtos com OR.

$$
S = \overline{A} \cdot B \cdot C + A \cdot \overline{B} \cdot C + A \cdot B \cdot \overline{C} + A \cdot B \cdot C
$$

### Simplificar

A expressão está certa, mas usa muitas portas. Como $$X + X = X$$, podemos repetir o último produto à vontade e combiná-lo com cada um dos outros três:

- $$\overline{A} \cdot B \cdot C + A \cdot B \cdot C = B \cdot C$$
- $$A \cdot \overline{B} \cdot C + A \cdot B \cdot C = A \cdot C$$
- $$A \cdot B \cdot \overline{C} + A \cdot B \cdot C = A \cdot B$$

O resultado é bem menor:

$$
S = A \cdot B + A \cdot C + B \cdot C
$$

A leitura confirma: algum par de sensores está em 1. Fatorando, $$S = A \cdot (B + C) + B \cdot C$$, com quatro portas de duas entradas em vez de cinco. Menos portas significam menos área, menos energia e, muitas vezes, menos atraso.

### Equivalência entre circuitos

Dois circuitos são **equivalentes** quando produzem a mesma saída para todas as entradas, mesmo que por dentro sejam diferentes. Há duas formas de provar:

- **Pela tabela**: calcule as duas saídas em todas as linhas.
- **Pela álgebra**: transforme uma expressão na outra com as leis.

Exemplo: um NOR com as duas entradas invertidas equivale a qual porta? Por De Morgan:

$$
\overline{\overline{A} + \overline{B}} = \overline{\overline{A}} \cdot \overline{\overline{B}} = A \cdot B
$$

É um AND. Três portas podem ser trocadas por uma. Para provar que **não** há equivalência, basta uma linha diferente.

### Um circuito que soma

A soma de dois bits tem duas saídas: o algarismo e o vai um. Pela tabela da adição, o algarismo é 1 quando os bits são diferentes, e o vai um é 1 quando ambos são 1. Esse é o **meio somador**:

$$
\text{soma} = A \oplus B \qquad \text{vai um} = A \cdot B
$$

Nas demais posições de um número, entra também o vai um da posição anterior, chamado aqui de T. O **somador completo** tem três entradas:

```text
P1    = A XOR B
soma  = P1 XOR T
P2    = A AND B
P3    = P1 AND T
vaium = P2 OR P3
```

Teste com A = 1, B = 1 e T = 1. P1 = 0, soma = 1, P2 = 1, P3 = 0, vaium = 1. O resultado `11` é 3 em binário. Ligando oito somadores completos em fila, com o vai um de cada um na entrada do seguinte, você soma números de 8 bits. É assim, com portas, que a unidade lógica e aritmética faz contas.

## Erros comuns

### Perder os parênteses na substituição

De `P1 = A OR B` e `S = P1 AND C`, escreve-se $$A + B \cdot C$$ e o circuito muda. Coloque entre parênteses tudo o que você substituir e só depois retire os que sobrarem.

### Usar as linhas com saída 0 na soma de produtos

Cada produto existe para produzir um 1. Se você usar as linhas com 0, obterá a função invertida. Isso pode ser útil de propósito, com um NOT no fim, quando há poucas linhas com 0.

### Achar que a barra pode ser quebrada ao meio

$$\overline{A \cdot B}$$ não é $$\overline{A} \cdot \overline{B}$$. A primeira é um NAND, e a segunda é um NOR. Com A = 1 e B = 0, valem 1 e 0. Ao partir a barra, troque o operador.

### Declarar equivalência depois de testar poucas entradas

Dois circuitos podem coincidir em sete de oito linhas. Ao simular no Logisim, percorra todas as combinações ou peça ao programa a tabela completa.

## No dia a dia das empresas

**Reescrever sem mudar o comportamento.** Trocar uma condição complicada por outra mais curta é o mesmo problema da equivalência entre circuitos. A equipe compara as duas versões em todas as combinações, com um teste automático, antes de aceitar a mudança.

**Transformar regra em código.** Uma tabela de decisão entregue pela área de negócio, com as situações nas linhas e o resultado na última coluna, pode ser convertida em condições pelo método da soma de produtos e depois simplificada.

**Hardware programável.** Algumas empresas usam **FPGAs**, chips cujos circuitos são configurados depois de fabricados. Neles, escreve-se uma descrição do circuito, e uma ferramenta faz a conversão e a simplificação que você fez à mão aqui.
