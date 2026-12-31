---
title: Matrizes
summary: Como representar tabelas com listas de listas e percorrer linhas, colunas e diagonais com laços aninhados.
estimatedMinutes: 50
requires:
  - introducao-a-programacao/vetores
  - introducao-a-programacao/estruturas-de-repeticao
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: LOPES, Anita; GARCIA, Guto
    title: "Introdução à programação: 500 algoritmos resolvidos"
    publisher: Campus
    year: 2002
  - author: MANZANO, José Augusto N. G.; OLIVEIRA, Jayr Figueiredo de
    title: "Algoritmos: lógica para desenvolvimento de programação de computadores"
    publisher: Érica
    year: 2014
---

## Explicação

Três estudantes fizeram duas provas, e você quer calcular a média de cada um e também a média da turma em cada prova. Um vetor guarda bem as notas de uma pessoa, mas aqui há duas direções: quem fez a prova e qual prova foi feita. Em uma planilha, seria uma tabela:

|       | Prova 1 | Prova 2 |
| ----- | ------- | ------- |
| Ana   | 7       | 9       |
| Bruno | 5       | 6       |
| Clara | 10      | 8       |

### Uma lista de listas

Uma **matriz** é uma estrutura em que cada elemento é localizado por dois índices: o da linha e o da coluna. Em Python, podemos representá-la como uma lista em que cada elemento é outra lista, correspondente a uma linha:

```python
notas = [
    [7, 9],
    [5, 6],
    [10, 8],
]
print(notas[1])
print(notas[1][0])
```

Saída:

```text
[5, 6]
5
```

Leia `notas[1][0]` por etapas. `notas[1]` é a linha de índice 1, a lista `[5, 6]`. O `[0]` seguinte pega o primeiro elemento dessa lista. A ordem é sempre **linha primeiro, coluna depois**, e as duas contagens começam em 0.

O número de linhas é `len(notas)`. O número de colunas é o tamanho de uma linha, `len(notas[0])`. Dizemos que essa matriz é 3 por 2.

### Percorrendo tudo com laços aninhados

Um laço dentro de outro é um **laço aninhado**. Para cada iteração do laço externo, o interno executa por completo. Com um laço para as linhas e outro para as colunas, você visita todas as posições:

```python
notas = [[7, 9], [5, 6], [10, 8]]
for i in range(len(notas)):
    for j in range(len(notas[i])):
        print(i, j, notas[i][j])
```

Saída:

```text
0 0 7
0 1 9
1 0 5
1 1 6
2 0 10
2 1 8
```

Observe que `i` fica parado em 0 enquanto `j` percorre as colunas, e só depois avança. O costume é usar `i` para a linha e `j` para a coluna.

Se você não precisa dos índices, percorra os valores diretamente. O laço externo entrega uma linha inteira, que é uma lista:

```python
notas = [[7, 9], [5, 6], [10, 8]]
for linha in notas:
    print(sum(linha) / len(linha))
```

Saída:

```text
8.0
5.5
9.0
```

São as médias de Ana, Bruno e Clara.

### Percorrendo uma coluna

A média da turma em cada prova exige andar na outra direção. Não existe uma lista pronta com a coluna, pois os valores dela estão espalhados pelas linhas. A solução é inverter os laços: **a coluna fica fixa no laço externo, e a linha varia no interno**.

```python
notas = [[7, 9], [5, 6], [10, 8]]
for j in range(len(notas[0])):
    soma = 0
    for i in range(len(notas)):
        soma += notas[i][j]
    print(f"Prova {j + 1}: {soma / len(notas):.2f}")
```

Saída:

```text
Prova 1: 7.33
Prova 2: 7.67
```

O acumulador é zerado dentro do laço externo e fora do interno, porque cada coluna tem a própria soma. A posição dessa linha decide se você soma uma coluna, a matriz toda ou nada que faça sentido.

### Construindo uma matriz

Para montar uma matriz com valores lidos, crie cada linha como uma lista nova, preencha-a e só então a acrescente à matriz:

```python
linhas = 2
colunas = 2
matriz = []
for i in range(linhas):
    linha = []
    for j in range(colunas):
        linha.append(int(input()))
    matriz.append(linha)
print(matriz)
```

Digitando 1, 2, 3 e 4:

```text
1
2
3
4
[[1, 2], [3, 4]]
```

Para mostrar a matriz em formato de tabela, use `end` para manter os elementos de uma linha juntos e um `print()` vazio para pular para a próxima:

```python
matriz = [[1, 2], [3, 4]]
for linha in matriz:
    for valor in linha:
        print(valor, end=" ")
    print()
```

Saída:

```text
1 2
3 4
```

### Procurando um valor

Em uma busca, você quer saber se um valor existe e onde ele está. Guarde a posição quando o encontrar:

```python
estoque = [[4, 7], [0, 3]]
linha_achada = -1
coluna_achada = -1
for i in range(len(estoque)):
    for j in range(len(estoque[i])):
        if estoque[i][j] == 0:
            linha_achada = i
            coluna_achada = j
print(linha_achada, coluna_achada)
```

Saída:

```text
1 0
```

O valor inicial -1 indica "não encontrado", já que aqui nenhuma posição é contada com número negativo. Se houver mais de um zero, fica registrada a última posição. Cuidado ao usar `break` nesse caso: ele encerra só o laço interno, e o externo continua na próxima linha.

### Matrizes quadradas e diagonais

Uma matriz é **quadrada** quando o número de linhas é igual ao de colunas. Nela, a **diagonal principal** vai do canto superior esquerdo ao inferior direito e reúne as posições em que linha e coluna têm o mesmo índice. Para somá-la, basta um laço:

```python
matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]
soma = 0
for i in range(len(matriz)):
    soma += matriz[i][i]
print(soma)
```

Saída:

```text
15
```

A **diagonal secundária** vai do canto superior direito ao inferior esquerdo. Em uma matriz de `n` linhas, a coluna correspondente à linha `i` é `n - 1 - i`: enquanto a linha aumenta, a coluna diminui.

Antes de escrever os laços de um problema com matriz, desenhe uma tabela pequena, anote os índices das posições que interessam e procure a relação entre `i` e `j`. O código quase sempre sai dessa relação.

## Erros comuns

### Criar as linhas com multiplicação de listas

```python
matriz = [[0] * 2] * 3
matriz[0][0] = 5
print(matriz)
```

A alteração aparece em todas as linhas:

```text
[[5, 0], [5, 0], [5, 0]]
```

`[0] * 2` cria corretamente uma lista com dois zeros. A segunda multiplicação, porém, repete três vezes a referência à mesma lista, como os dois nomes para uma única lista que você viu em vetores. Crie uma linha nova a cada iteração:

```python
matriz = []
for i in range(3):
    matriz.append([0] * 2)
matriz[0][0] = 5
print(matriz)
```

Agora só a primeira linha muda:

```text
[[5, 0], [0, 0], [0, 0]]
```

### Trocar linha por coluna

```python
notas = [[7, 9], [5, 6], [10, 8]]
print(notas[0][2])
```

A intenção era ver a primeira prova de Clara, mas o código procura a terceira coluna de Ana:

```text
IndexError: list index out of range
```

O correto é `notas[2][0]`. Em uma matriz quadrada, o mesmo engano não gera erro, só um valor errado. Por isso, teste também com matrizes que não sejam quadradas.

### Criar a lista da linha fora do laço

```python
matriz = []
linha = []
for i in range(2):
    for j in range(2):
        linha.append(i)
    matriz.append(linha)
print(matriz)
```

A mesma lista continua crescendo e é acrescentada duas vezes:

```text
[[0, 0, 1, 1], [0, 0, 1, 1]]
```

Coloque `linha = []` dentro do primeiro `for`, para que cada linha seja uma lista nova.

### Zerar a soma no lugar errado

```python
matriz = [[1, 2], [3, 4]]
soma = 0
for linha in matriz:
    for valor in linha:
        soma += valor
    print(soma)
```

A segunda soma inclui a primeira:

```text
3
10
```

Se você quer um total por linha, `soma = 0` precisa estar dentro do laço externo, antes do interno. A saída passa a ser 3 e 7.

## No dia a dia das empresas

**Importação de planilhas.** Um time recebe de um cliente uma planilha com vendas por loja e por mês. Depois da leitura, os dados chegam ao código como uma lista de linhas. Somar por loja é percorrer linhas; somar por mês é percorrer colunas. Antes disso, o código confere se todas as linhas têm o mesmo tamanho, pois uma célula apagada pode encurtar uma delas.

**Mapa de assentos.** Um sistema de reservas representa a sala como uma matriz em que cada posição indica se o lugar está livre. Procurar dois lugares juntos significa percorrer cada fileira comparando a posição `j` com a `j + 1`, com cuidado para não passar da última coluna.

**Imagens.** Uma imagem em tons de cinza pode ser tratada como uma matriz em que cada número é a intensidade de um ponto. Girar, recortar e clarear são operações sobre linhas e colunas. Em produção, o time usa bibliotecas prontas e rápidas, mas precisa entender índices para saber por que uma foto saiu girada ou espelhada.
