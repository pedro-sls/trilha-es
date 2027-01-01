---
title: Métodos de pesquisa
summary: Como funcionam a busca sequencial e a busca binária, por que a ordem dos dados importa e como escrever a binária sem errar os limites.
estimatedMinutes: 50
requires:
  - algoritmos-e-estruturas-de-dados/tipos-de-estruturas-de-dados
  - algoritmos-e-estruturas-de-dados/recursividade
references:
  - author: CELES, Waldemar; CERQUEIRA, Renato; RANGEL, José Lucas
    title: "Introdução a estruturas de dados: com técnicas de programação em C"
    publisher: Elsevier
    year: 2004
  - author: CORMEN, T. H.; LEISERSON, C.
    title: "Algoritmos: teoria e prática"
    publisher: Elsevier
    year: 2002
  - author: LAMBERT, Kenneth A.
    title: "Fundamentos de Python: estrutura de dados"
    publisher: Cengage Learning
    year: 2022
---

## Explicação

Alguém pensa em um número de 1 a 100, e você tenta adivinhar. A cada palpite, a pessoa diz se o número é maior ou menor. Perguntar 1, 2, 3... pode exigir 100 tentativas. Começar por 50 elimina metade das possibilidades de uma vez, e com esse método sete palpites sempre bastam. A **pesquisa**, ou busca, em estruturas de dados tem a mesma escolha: olhar um por um ou usar a ordem para descartar partes inteiras.

Pesquisar é localizar um elemento a partir de um valor que o identifica, chamado **chave**. A chave pode ser o próprio elemento ou um campo dele, como a matrícula de um aluno.

### Busca sequencial

A **busca sequencial** examina os elementos do primeiro ao último:

```python
def busca_sequencial(valores, alvo):
    for posicao in range(len(valores)):
        if valores[posicao] == alvo:
            return posicao
    return -1


print(busca_sequencial([33, 7, 51, 12], 51))
print(busca_sequencial([33, 7, 51, 12], 8))
```

Saída:

```text
2
-1
```

O retorno -1 significa "não encontrado". O pior caso faz `n` comparações, portanto o custo é O(n). Ela não exige nada dos dados e, em uma lista fora de ordem, não há como fazer melhor: qualquer posição não examinada poderia conter o alvo.

Se a lista estiver em ordem crescente, dá para parar assim que aparecer um valor maior que o alvo. Isso ajuda quando o alvo não existe, mas o pior caso continua O(n).

### Busca binária

Com os dados **em ordem** e acesso direto por posição, compare o alvo com o elemento do meio:

- Se for igual, terminou.
- Se o alvo for maior, ele só pode estar na metade direita.
- Se for menor, só pode estar na metade esquerda.

Repita na metade que sobrou. As variáveis `inicio` e `fim` marcam o trecho em que o alvo ainda pode estar. Procurando 40:

```text
índice     0    1    2    3    4    5    6
valor    [ 5 ][12 ][18 ][25 ][31 ][40 ][52 ]
          ini            meio           fim     25 < 40: vai para a direita
                              ini  meio fim     40 == 40: achou na posição 5
```

```python
def busca_binaria(valores, alvo):
    inicio = 0
    fim = len(valores) - 1
    while inicio <= fim:
        meio = (inicio + fim) // 2
        if valores[meio] == alvo:
            return meio
        if valores[meio] < alvo:
            inicio = meio + 1
        else:
            fim = meio - 1
    return -1


codigos = [5, 12, 18, 25, 31, 40, 52]
print(busca_binaria(codigos, 40))
print(busca_binaria(codigos, 13))
```

Saída:

```text
5
-1
```

Procurando 13, que não existe:

| `inicio` | `fim` | `meio` | `valores[meio]` | Decisão      |
| -------- | ----- | ------ | --------------- | ------------ |
| 0        | 6     | 3      | 25              | `fim = 2`    |
| 0        | 2     | 1      | 12              | `inicio = 2` |
| 2        | 2     | 2      | 18              | `fim = 1`    |
| 2        | 1     |        |                 | trecho vazio |

Quando `inicio` passa de `fim`, não sobrou nenhuma posição possível.

### Por que ela está correta

Durante todo o laço, uma afirmação permanece verdadeira: **se o alvo está na lista, ele está entre `inicio` e `fim`**. Uma afirmação que vale antes e depois de cada iteração é um **invariante**.

- No começo, o trecho é a lista inteira, e a afirmação vale.
- Se `valores[meio] < alvo`, tudo até `meio` também é menor, por causa da ordem. Descartar essa parte, com `inicio = meio + 1`, não perde o alvo.
- O outro caso é simétrico.

Como `meio` sempre sai do trecho, ele diminui a cada volta, e o laço termina. Pensar no invariante é o modo mais seguro de decidir entre `<` e `<=`, ou entre `meio` e `meio + 1`.

### O tamanho da vantagem

Cada comparação corta o trecho pela metade. A quantidade de cortes até sobrar nada é aproximadamente o logaritmo de `n` na base 2, por isso a busca binária é O(log n):

| Elementos | Sequencial, pior caso | Binária, pior caso |
| --------- | --------------------- | ------------------ |
| 7         | 7                     | 3                  |
| 1.000     | 1.000                 | 10                 |
| 1.000.000 | 1.000.000             | 20                 |

A coluna da direita conta quantos elementos são examinados. Dobrar a quantidade de dados acrescenta apenas um passo.

### Vale a pena ordenar antes?

Ordenar custa O(n log n) com um bom método. Para uma única busca, isso é mais caro do que percorrer a lista uma vez. Para milhares de buscas nos mesmos dados, ordenar uma vez e usar a busca binária compensa muito.

E se os dados mudam? Inserir em uma lista sequencial ordenada exige achar o lugar, em O(log n), e deslocar os maiores, em O(n). Quando há muitas buscas e muitas inserções, tabelas hash e árvores balanceadas são melhores.

Há outra condição: acesso direto por posição. Em uma lista encadeada, chegar ao meio já custa O(n), e a vantagem desaparece.

### A versão pronta

O módulo `bisect` do Python faz a busca binária da **posição de inserção**. `bisect_left(valores, x)` devolve a primeira posição em que `x` poderia entrar mantendo a ordem:

```python
from bisect import bisect_left

notas = [4, 6, 6, 9]
print(bisect_left(notas, 6))
print(bisect_left(notas, 7))
print(bisect_left(notas, 10))
```

Saída:

```text
1
3
4
```

Atenção: ela devolve uma posição mesmo que o valor não exista. Para saber se ele está lá, confira se a posição é menor que o tamanho e se o elemento é igual ao procurado.

## Erros comuns

### Usar a busca binária em dados fora de ordem

```python
print(busca_binaria([40, 5, 31, 12, 25], 40))
```

O 40 está na lista, mas a resposta é outra:

```text
-1
```

O meio é 31, menor que 40, e a metade esquerda foi descartada com base em uma ordem que não existe. O pior é que não aparece nenhuma mensagem de erro. Garanta a ordem antes ou use a busca sequencial.

### Escrever inicio = meio

Se `inicio` recebe `meio` em vez de `meio + 1`, um trecho de duas posições pode nunca diminuir. Com `inicio = 2` e `fim = 3`, o meio é 2, e `inicio` continua 2 para sempre. O elemento do meio já foi examinado, então exclua-o.

### Trocar <= por < na condição

Com `while inicio < fim`, o laço para quando resta uma posição, sem examiná-la. Em uma lista de um elemento, ele nem começa, e o único valor nunca é encontrado. Teste sempre listas com zero, um e dois elementos.

### Esquecer que a posição 0 é uma resposta válida

```python
if busca_binaria(codigos, 5):
    print("achou")
else:
    print("não achou")
```

O 5 está na posição 0, e 0 é tratado como falso:

```text
não achou
```

Compare explicitamente: `if busca_binaria(codigos, 5) != -1`.

## No dia a dia das empresas

**Índices de banco de dados.** Sem índice, uma consulta por CPF pode percorrer a tabela inteira, como uma busca sequencial. Um índice mantém as chaves organizadas e permite descartar grandes partes a cada passo. A ideia é parente da busca binária, embora a estrutura mais comum seja uma árvore.

**Descobrir qual mudança quebrou o sistema.** A versão de segunda funcionava e a de hoje não. Entre as duas há 200 alterações. Testar a do meio e descartar metade leva a cerca de 8 testes. O comando `git bisect` automatiza essa busca binária no histórico.

**Registros ordenados por horário.** Para investigar uma falha ocorrida às 14h, uma ferramenta não precisa ler o arquivo de registros desde o começo. Como as linhas estão em ordem de tempo, ela pode saltar para o meio e se aproximar do horário.
