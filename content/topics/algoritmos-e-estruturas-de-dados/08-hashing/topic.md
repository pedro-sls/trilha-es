---
title: Hashing
summary: Como uma tabela hash encontra uma chave em tempo médio constante, como lida com colisões e por que precisa crescer.
estimatedMinutes: 60
requires:
  - algoritmos-e-estruturas-de-dados/listas
  - algoritmos-e-estruturas-de-dados/metodos-de-pesquisa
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

Em um guarda-volumes com cem armários, você poderia procurar a sua mochila abrindo um por um. Mas existe uma regra: guarde no armário que tem os dois últimos números do seu documento. Quem termina em 37 vai direto ao 37. A posição é **calculada** a partir de quem você é, e a procura desaparece. E se duas pessoas terminam em 37? Será preciso um acordo para esse caso.

O **hashing** faz isso com dados: transforma a chave em uma posição.

### Função hash e tabela

Uma **tabela hash** é um vetor de `m` posições. Uma **função hash** recebe a chave e produz um número, que é reduzido à faixa de 0 a m - 1 com o resto da divisão. Para chaves inteiras, `chave % m` já serve. Com m = 7:

```text
chave 50 -> 50 % 7 = 1
chave 23 -> 23 % 7 = 2
chave 19 -> 19 % 7 = 5

índice:   0    1    2    3    4    5    6
        [  ][ 50 ][ 23 ][  ][  ][ 19 ][  ]
```

Para textos, combinamos os códigos dos caracteres. A função `ord` devolve o código numérico de um caractere:

```python
def hash_texto(texto, tamanho):
    codigo = 0
    for caractere in texto:
        codigo = codigo * 31 + ord(caractere)
    return codigo % tamanho


print(hash_texto("ana", 7), hash_texto("naa", 7))
```

Saída:

```text
5 6
```

Multiplicar por 31 a cada passo faz a ordem das letras importar. Se só somássemos os códigos, "ana" e "naa" cairiam sempre na mesma posição.

Uma boa função hash é:

- **determinística:** a mesma chave produz sempre o mesmo resultado, ou não encontraríamos o que guardamos;
- **bem distribuída:** espalha as chaves pelas posições;
- **rápida** de calcular.

### Colisões

Há muito mais chaves possíveis do que posições, então duas chaves diferentes podem cair no mesmo lugar. É uma **colisão**. Na tabela anterior, 30 % 7 = 2, a posição já ocupada pelo 23. Colisões não são um defeito: são inevitáveis, e a tabela precisa tratá-las.

**Encadeamento.** Cada posição guarda uma pequena lista com todas as chaves que caíram ali:

```text
0: []
1: [50]
2: [23, 30]     <- colisão resolvida com uma lista
3: []
4: []
5: [19]
6: []
```

**Endereçamento aberto.** Todas as chaves ficam no próprio vetor. Se a posição estiver ocupada, tenta-se outra. Na **sondagem linear**, a próxima é a vizinha: o 30 iria para a posição 3. A busca segue o mesmo caminho e só pode parar ao encontrar a chave, ao chegar a uma posição que nunca foi usada ou ao dar a volta completa no vetor. Por isso, a remoção exige cuidado: apagar o 23 e deixar o lugar vazio faria a busca pelo 30 parar cedo demais. A solução comum é deixar uma marca de "removido".

### Uma tabela com encadeamento

Queremos associar uma **chave** a um **valor**, como um código ao preço do produto. Cada posição guarda uma lista de pares `[chave, valor]`:

```python
class TabelaHash:
    def __init__(self, tamanho=8):
        self.baldes = [[] for _ in range(tamanho)]
        self.quantidade = 0

    def _balde(self, chave):
        return self.baldes[hash(chave) % len(self.baldes)]

    def guardar(self, chave, valor):
        balde = self._balde(chave)
        for par in balde:
            if par[0] == chave:
                par[1] = valor
                return
        balde.append([chave, valor])
        self.quantidade += 1

    def obter(self, chave, padrao=None):
        for par in self._balde(chave):
            if par[0] == chave:
                return par[1]
        return padrao


precos = TabelaHash()
precos.guardar(101, 9.5)
precos.guardar(109, 4.0)
precos.guardar(101, 8.0)
print(precos.obter(101), precos.obter(109), precos.obter(200))
print(precos.quantidade)
```

Saída:

```text
8.0 4.0 None
2
```

Usamos a função `hash` do Python, que aceita inteiros, textos e outros tipos. Para textos, o resultado muda a cada execução do programa, por segurança, mas é constante dentro da mesma execução. Cada posição costuma ser chamada de **balde** (_bucket_). As chaves 101 e 109 caem no mesmo balde, pois as duas têm resto 5 na divisão por 8.

Observe que a busca **compara a chave** dentro do balde. O hash só diz onde procurar. Quem confirma é a igualdade. Guardar uma chave repetida substitui o valor antigo.

### Custo e fator de carga

O tempo depende do tamanho dos baldes. O **fator de carga** é a quantidade de elementos dividida pela de posições. Com 12 elementos em 8 posições, ele é 1,5: em média, cada balde tem 1,5 elemento.

- Com boa distribuição e fator de carga limitado, guardar, buscar e remover custam **O(1) em média**.
- No **pior caso**, todas as chaves caem no mesmo balde, e a tabela vira uma lista: O(n).

Se a tabela tiver tamanho fixo, o fator de carga cresce com os dados, e o desempenho piora. Por isso, ao passar de um limite, ela é **redimensionada**: cria-se um vetor maior, em geral com o dobro do tamanho, e todos os elementos são guardados de novo. É preciso recalcular as posições, porque o resto da divisão mudou:

```text
com 8 posições:    101 % 8 = 5      109 % 8 = 5     colidem
com 16 posições:   101 % 16 = 5     109 % 16 = 13   separam-se
```

Um redimensionamento custa O(n), mas é raro. Diluído entre as inserções, o custo amortizado continua O(1).

### No Python: dict e set

O **dicionário** (`dict`) é uma tabela hash pronta. Escreve-se com chaves e dois-pontos:

```python
estoque = {"caneta": 30, "lápis": 12}
estoque["borracha"] = 5
estoque["caneta"] -= 1
print(estoque["caneta"], "lápis" in estoque)

contagem = {}
for letra in "banana":
    contagem[letra] = contagem.get(letra, 0) + 1
print(contagem)
```

Saída:

```text
29 True
{'b': 1, 'a': 3, 'n': 2}
```

`contagem.get(letra, 0)` devolve 0 quando a chave ainda não existe. O **conjunto** (`set`) guarda só chaves, sem valores, e serve para responder rapidamente se algo já apareceu. Tanto nele quanto no dicionário, o operador `in` custa O(1) em média. Em uma lista, custa O(n).

### O que a tabela hash não faz bem

Ela espalha as chaves de propósito, então não há ordem crescente. Perguntas como "qual é a menor chave?" ou "quais estão entre 100 e 200?" exigem olhar tudo. Para isso, vetores ordenados e árvores são melhores.

## Erros comuns

### Usar uma lista como chave

```python
pontos = {}
pontos[[1, 2]] = "casa"
```

O Python recusa com `TypeError`. Se a lista mudasse depois de guardada, o hash dela mudaria, e a chave ficaria perdida no balde antigo. Use um valor imutável, como a tupla `(1, 2)`.

### Acessar uma chave que não existe

`estoque["régua"]` causa `KeyError`. Use `estoque.get("régua", 0)` quando houver um valor padrão razoável, ou teste com `in` quando a ausência for um caso à parte.

### Copiar os baldes ao aumentar a tabela

Transferir cada balde para o mesmo índice do vetor maior parece funcionar, mas a busca calcula a posição com o tamanho novo e procura no lugar errado. Sempre recalcule a posição de cada chave.

### Confundir hash de tabela com proteção de senha

A função de uma tabela é feita para ser rápida e pode ter colisões fáceis de provocar. Guardar senhas exige algoritmos próprios, lentos de propósito e com um valor aleatório por senha. Nunca use `hash()` para isso.

## No dia a dia das empresas

**Trocar um laço duplo por um dicionário.** Uma rotina cruza 20 mil clientes com 50 mil pedidos usando um `for` dentro do outro, o que dá até um bilhão de comparações. Montar antes um dicionário de clientes pelo código reduz o trabalho a cerca de 70 mil passos.

**Cache.** Um sistema guarda na memória o resultado de consultas demoradas, usando os parâmetros como chave. Na próxima vez, a resposta vem da tabela. O desafio passa a ser decidir quando o resultado guardado ficou velho.

**Evitar processamento repetido.** Um serviço de pagamentos pode avisar duas vezes sobre a mesma compra. Guardar os identificadores já tratados, com consulta rápida, evita entregar ou cobrar em dobro.
