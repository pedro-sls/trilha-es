---
title: Funções e passagem de parâmetros
summary: Como dividir um programa em funções, passar dados, devolver resultados e entender o que muda fora da função.
estimatedMinutes: 55
requires:
  - introducao-a-programacao/estruturas-de-repeticao
  - introducao-a-programacao/vetores
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: BARRY, Paul
    title: "Use a cabeça: Python"
    publisher: Alta Books
    year: 2012
  - author: RAMALHO, Luciano
    title: "Python fluente: programação clara, concisa e eficaz"
    publisher: Novatec
    year: 2015
---

## Explicação

Seu programa calcula a média das notas em três pontos: no boletim, no relatório da turma e no aviso de recuperação. São três cópias do mesmo laço. Um dia, a regra muda e a menor nota passa a ser descartada. Você corrige duas cópias e esquece a terceira, e o boletim passa a discordar do relatório. O problema não está na conta, e sim em ela existir em três lugares.

### Definir e chamar

Uma **função** é um trecho de código com nome, que pode ser executado sempre que você precisar. Você já usa funções prontas, como `len` e `print`. Para criar a sua, use `def`:

```python
def calcular_media(notas):
    soma = 0
    for nota in notas:
        soma += nota
    return soma / len(notas)


print(calcular_media([7, 8, 9]))
print(calcular_media([10, 5]))
```

Saída:

```text
8.0
7.5
```

Há dois momentos distintos. A **definição**, com `def`, ensina o Python a fazer algo, mas não executa o bloco. A **chamada**, com o nome e os parênteses, executa. Por isso a definição precisa ser executada antes da primeira chamada.

Dividir um programa em funções se chama **modularização**. A regra da média passa a morar em um só lugar, e quem lê `calcular_media(notas)` entende a intenção sem examinar o laço.

### Parâmetros e argumentos

`notas` é um **parâmetro**: uma variável da função que recebe um valor a cada chamada. O valor enviado, como `[7, 8, 9]`, é o **argumento**. Com vários parâmetros, os argumentos são associados pela ordem. Você também pode identificá-los pelo nome, e um parâmetro pode ter um **valor padrão**, usado quando o argumento não é informado:

```python
def calcular_total(preco, quantidade=1, frete=0):
    return preco * quantidade + frete


print(calcular_total(50))
print(calcular_total(50, 2))
print(calcular_total(50, frete=15))
```

Saída:

```text
50
100
65
```

Na última chamada, o nome permitiu informar o frete sem mencionar a quantidade.

### return devolve, print mostra

O comando `return` encerra a função e entrega um valor a quem a chamou. Esse valor pode ser guardado, comparado ou usado em outra conta. Já `print` só escreve na tela. Compare:

```python
def dobro(n):
    return n * 2


def mostrar_dobro(n):
    print(n * 2)


a = dobro(5)
b = mostrar_dobro(5)
print(a + 1)
print(b)
```

Saída:

```text
10
11
None
```

O 10 foi escrito por `mostrar_dobro`. Como ela não tem `return`, o valor da chamada é `None`, que representa a ausência de valor. Na dúvida, faça a função devolver o resultado e deixe a exibição para quem a chama. Assim ela também serve para cálculos e testes.

Como `return` encerra a função na hora, ele simplifica buscas: se achou, devolve e termina.

```python
def tem_negativo(numeros):
    for numero in numeros:
        if numero < 0:
            return True
    return False


print(tem_negativo([3, -1, 8]))
print(tem_negativo([3, 1]))
```

Saída:

```text
True
False
```

O `return False` fica fora do laço, porque só depois de examinar todos os números dá para afirmar que não há negativo.

### Escopo

Variáveis criadas dentro de uma função são **locais**: existem só durante aquela chamada e não são vistas de fora. O trecho do programa em que um nome é válido se chama **escopo**. Duas funções podem usar uma variável `soma` sem que uma interfira na outra. Se a função precisa de um dado, receba-o por parâmetro; se produz um dado, devolva-o com `return`. Assim a dependência fica visível.

### O que acontece com os argumentos

Na chamada, o parâmetro passa a ser outro nome para o **mesmo valor** que foi enviado. A consequência depende do que a função faz com ele:

```python
def trocar(numero, lista):
    numero = 99
    lista.append(99)


n = 1
valores = [1]
trocar(n, valores)
print(n)
print(valores)
```

Saída:

```text
1
[1, 99]
```

- `numero = 99` faz o nome local `numero` se referir a outro valor. A variável `n`, do lado de fora, não é afetada.
- `lista.append(99)` altera a própria lista, que também é conhecida como `valores`. A mudança aparece do lado de fora.

O critério é este: **atribuir** outro valor ao parâmetro com `=` não afeta quem chamou, enquanto **modificar** o objeto recebido afeta. Essa mudança percebida fora da função é um **efeito colateral**. Fique atento a `+=`: com uma lista, ele modifica o próprio objeto, como `append`. Números, strings e booleanos não podem ser modificados, portanto o segundo caso ocorre com listas e outros tipos mutáveis.

Outras linguagens distinguem a **passagem por valor**, em que a função recebe uma cópia, da **passagem por referência**, em que ela trabalha com a própria variável de quem chamou. O modelo do Python não é exatamente nenhum dos dois: a função recebe o mesmo objeto, mas não a variável.

Quando a função não deve alterar a lista recebida, monte e devolva uma lista nova:

```python
def dobrar_todos(numeros):
    dobrados = []
    for numero in numeros:
        dobrados.append(numero * 2)
    return dobrados


originais = [1, 2]
print(dobrar_todos(originais))
print(originais)
```

Saída:

```text
[2, 4]
[1, 2]
```

### Boas funções

Uma boa função faz uma coisa só, e o nome diz qual é, em geral com um verbo: `calcular_media`, `buscar_cliente`. Se você só consegue descrevê-la usando "e depois", talvez ela deva ser dividida em duas.

## Erros comuns

### Mostrar em vez de devolver

```python
def somar(a, b):
    print(a + b)


total = somar(2, 3) + 10
```

A soma aparece na tela, mas a chamada vale `None`, e a conta seguinte falha:

```text
5
TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
```

Troque `print(a + b)` por `return a + b`.

### Colocar o return dentro do laço

```python
def somar_todos(numeros):
    soma = 0
    for numero in numeros:
        soma += numero
        return soma


print(somar_todos([1, 2, 3]))
```

A função termina na primeira iteração:

```text
1
```

Alinhe o `return` com o `for`, para que ele só execute depois do laço.

### Chamar a função e ignorar o resultado

```python
def aplicar_desconto(preco):
    return preco - 10


preco = 100
aplicar_desconto(preco)
print(preco)
```

O valor devolvido não foi guardado:

```text
100
```

Escreva `preco = aplicar_desconto(preco)`.

### Alterar uma variável de fora

```python
visitas = 0


def registrar():
    visitas += 1


registrar()
```

Como a função atribui um valor a `visitas`, o Python trata esse nome como local, e ele ainda não tem valor. O programa para com `UnboundLocalError`. Receba o valor e devolva o novo:

```python
def registrar(visitas):
    return visitas + 1


visitas = 0
visitas = registrar(visitas)
print(visitas)
```

Saída:

```text
1
```

### Usar uma lista como valor padrão

```python
def adicionar(item, lista=[]):
    lista.append(item)
    return lista


print(adicionar("a"))
print(adicionar("b"))
```

O valor padrão é criado uma única vez, na definição, e as chamadas compartilham a mesma lista:

```text
['a']
['a', 'b']
```

Use `None` como padrão e crie a lista dentro da função:

```python
def adicionar(item, lista=None):
    if lista is None:
        lista = []
    lista.append(item)
    return lista


print(adicionar("a"))
print(adicionar("b"))
```

A expressão `lista is None` verifica se o parâmetro ficou sem valor. A saída passa a ser:

```text
['a']
['b']
```

## No dia a dia das empresas

**Uma regra, um lugar.** O cálculo de juros por atraso aparece na tela do cliente, no boleto e no relatório financeiro. O time o concentra em uma função e faz as três partes a chamarem. Quando a regra muda, há um ponto para alterar e um conjunto de testes para atualizar.

**Testes automáticos.** Uma função que recebe dados e devolve um resultado é fácil de testar: o teste chama `calcular_frete(5, "PB")` e compara a resposta com o valor esperado. Se ela lesse do teclado e escrevesse na tela, seria preciso simular essas duas coisas. É um dos motivos pelos quais revisores pedem para separar o cálculo da exibição.

**Assinatura como contrato.** O nome da função e seus parâmetros são o que o restante do sistema conhece. Ao acrescentar um parâmetro a uma função usada em dezenas de lugares, é comum dar a ele um valor padrão, para que as chamadas existentes continuem funcionando.
