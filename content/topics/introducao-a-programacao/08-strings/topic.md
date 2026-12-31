---
title: Manipulação de strings
summary: Como percorrer, fatiar, limpar, dividir e juntar textos em Python.
estimatedMinutes: 45
requires:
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

Um site pede o e-mail da pessoa no cadastro e de novo na entrada. No cadastro, ela digitou `ana@exemplo.com`. Na entrada, o celular pôs uma maiúscula no início e um espaço no final. Para uma pessoa, é o mesmo e-mail. Para o Python, são textos diferentes, e a comparação com `==` resulta em `False`. Boa parte do trabalho com textos consiste em colocá-los em um formato previsível antes de usá-los.

### Uma sequência de caracteres

Uma **string** é uma sequência de **caracteres**: letras, dígitos, espaços, pontuação e outros símbolos. Muito do que você aprendeu com listas vale aqui, como índices a partir de 0, `len`, fatias e `for`:

```python
palavra = "código"
print(len(palavra))
print(palavra[0], palavra[-1])
print(palavra[1:4])
```

Saída:

```text
6
c o
ódi
```

O operador `in` verifica se um texto aparece dentro de outro, com os caracteres juntos e na mesma ordem. Acentos e maiúsculas fazem diferença:

```python
print("digo" in "código")
print("cod" in "código")
```

Saída:

```text
True
False
```

A fatia aceita um terceiro número, o passo. Com passo -1, a string é percorrida de trás para frente, um jeito curto de invertê-la:

```python
print("roma"[::-1])
```

Saída:

```text
amor
```

### Strings não mudam

Há uma diferença importante em relação às listas: strings são **imutáveis**, ou seja, não podem ser alteradas depois de criadas. Todo método que parece modificar um texto, na verdade, devolve um texto novo:

```python
nome = "ana"
nome.upper()
print(nome)
nome = nome.upper()
print(nome)
```

Saída:

```text
ana
ANA
```

Na segunda linha, o texto `"ANA"` foi criado e descartado, porque ninguém o guardou. Só a atribuição faz `nome` passar a se referir ao texto novo.

### Métodos que você vai usar sempre

| Método                | O que devolve                                   | Exemplo                     | Resultado |
| --------------------- | ----------------------------------------------- | --------------------------- | --------- |
| `lower()` e `upper()` | texto em minúsculas ou em maiúsculas            | `"Oi".lower()`              | `'oi'`    |
| `strip()`             | texto sem espaços no início e no fim            | `" oi ".strip()`            | `'oi'`    |
| `replace(a, b)`       | texto com cada `a` trocado por `b`              | `"1,5".replace(",", ".")`   | `'1.5'`   |
| `count(a)`            | quantas vezes `a` aparece                       | `"banana".count("a")`       | `3`       |
| `startswith(a)`       | se o texto começa com `a`                       | `"PB-123".startswith("PB")` | `True`    |
| `isdigit()`           | se há ao menos um caractere e todos são dígitos | `"58a".isdigit()`           | `False`   |

Os parênteses são necessários mesmo quando não há nada dentro deles, porque são eles que acionam o método. Quando um método devolve uma string, você pode chamar outro logo em seguida. A leitura é da esquerda para a direita, e isso resolve o problema do e-mail:

```python
cadastrado = "ana@exemplo.com"
digitado = "Ana@exemplo.com "
print(digitado == cadastrado)
print(digitado.strip().lower() == cadastrado)
```

Saída:

```text
False
True
```

Esse processo de levar textos equivalentes a uma mesma forma se chama **normalização**.

### Dividir e juntar

O método `split` divide um texto e devolve uma lista com as partes. O método `join` faz o caminho inverso: junta uma lista de strings usando um separador.

```python
linha = "caderno;12;8.90"
partes = linha.split(";")
print(partes)
print(" | ".join(partes))
```

Saída:

```text
['caderno', '12', '8.90']
caderno | 12 | 8.90
```

Repare em dois detalhes. As partes continuam sendo textos: para calcular com `partes[1]`, você precisa de `int`. E, no `join`, quem vem antes do ponto é o separador, não a lista.

Sem argumento, `split()` separa por espaços e trata vários espaços seguidos como um só. É a melhor opção para obter as palavras de uma frase:

```python
frase = "  o  sol   nasceu "
print(frase.split())
print(len(frase.split()))
```

Saída:

```text
['o', 'sol', 'nasceu']
3
```

### Construindo um texto aos poucos

Para filtrar ou transformar caracteres, percorra a string e acumule o resultado em outra, que começa vazia. É um acumulador de texto. Este programa guarda só os dígitos de um telefone:

```python
telefone = "(83) 99999-0000"
digitos = ""
for caractere in telefone:
    if caractere.isdigit():
        digitos += caractere
print(digitos)
```

Saída:

```text
83999990000
```

O mesmo esquema serve para contar vogais, remover pontuação ou mascarar parte de um documento. Muda só a condição e o que é acrescentado.

### Conferindo um formato

Antes de usar um texto que veio de fora, confira se ele tem a forma esperada. Um CEP escrito como `12345-678` tem 9 caracteres, um hífen no índice 5 e dígitos no restante. Cada exigência vira uma parte da condição:

```python
cep = "12345-678"
tamanho_certo = len(cep) == 9
if tamanho_certo and cep[5] == "-" and (cep[:5] + cep[6:]).isdigit():
    print("formato válido")
else:
    print("formato inválido")
```

Saída:

```text
formato válido
```

O tamanho é testado primeiro de propósito. Se o texto tivesse só três caracteres, `cep[5]` causaria um `IndexError`, mas o `and` interrompe a avaliação antes disso. Observe também que a conferência trata do formato: um CEP pode ter a forma correta e não existir.

### Comparação e ordem

`<` e `>` também funcionam com strings, seguindo a posição de cada caractere em uma tabela interna. Nessa tabela, todas as letras maiúsculas sem acento vêm antes das minúsculas, e as acentuadas vêm depois das duas. Por isso, `"Zebra" < "abelha"` é `True`. Para comparar nomes sem se importar com maiúsculas, converta os dois lados com `lower()`. A ordem alfabética correta com acentos exige recursos que ficam para mais tarde.

## Erros comuns

### Chamar o método e ignorar o resultado

```python
cidade = " Patos "
cidade.strip()
print(f"[{cidade}]")
```

O texto continua com os espaços:

```text
[ Patos ]
```

`strip` devolve um texto novo. Guarde-o: `cidade = cidade.strip()`.

### Tentar alterar um caractere

```python
palavra = "gato"
palavra[0] = "r"
```

Como strings são imutáveis, o programa para:

```text
TypeError: 'str' object does not support item assignment
```

Monte um texto novo a partir das partes:

```python
palavra = "gato"
palavra = "r" + palavra[1:]
print(palavra)
```

Saída:

```text
rato
```

### Usar split(" ") quando pode haver espaços repetidos

```python
print("ana  lima".split(" "))
```

Com um separador explícito, cada espaço conta, e surge uma parte vazia:

```text
['ana', '', 'lima']
```

Para separar palavras, use `split()` sem argumento.

### Juntar uma lista que não contém só strings

```python
print("-".join([10, 20]))
```

O `join` não converte números:

```text
TypeError: sequence item 0: expected str instance, int found
```

Converta cada valor com `str` antes, por exemplo montando outra lista em um laço: `textos.append(str(numero))`.

## No dia a dia das empresas

**Busca que não encontra.** O suporte relata que um cliente "sumiu" do sistema. O nome foi salvo com um espaço no fim, copiado de uma planilha. O time corrige o registro e passa a normalizar o campo com `strip()` no momento do cadastro, para que o problema não volte. Tratar a entrada uma vez é mais seguro do que lembrar do espaço em cada busca.

**Dados sensíveis em registros.** Antes de gravar uma mensagem de log, o código mascara o documento da pessoa e mostra só os últimos dígitos. É uma fatia com um texto fixo na frente, como `"***" + documento[-3:]`. Quem revisa o código verifica se nenhum log mostra o valor completo.

**Leitura de códigos.** Uma transportadora usa etiquetas como `PB-2024-00017`. O código separa as partes com `split("-")`, confere se são três e se a última só tem dígitos, e rejeita o resto com uma mensagem clara. Sem a conferência, uma etiqueta incompleta causaria um `IndexError` mais adiante, longe da origem do problema.
