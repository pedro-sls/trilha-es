---
title: Pilhas
summary: Como funciona a regra "o último a entrar é o primeiro a sair" e como usá-la para desfazer ações e conferir parênteses.
estimatedMinutes: 50
requires:
  - algoritmos-e-estruturas-de-dados/listas
references:
  - author: CELES, Waldemar; CERQUEIRA, Renato; RANGEL, José Lucas
    title: "Introdução a estruturas de dados: com técnicas de programação em C"
    publisher: Elsevier
    year: 2004
  - author: TENENBAUM, Aaron M.; LANGSAM, Yedidyah; AUGENSTEIN, Moshe J.
    title: Estruturas de dados usando C
    publisher: Makron Books
    year: 1995
  - author: LAMBERT, Kenneth A.
    title: "Fundamentos de Python: estrutura de dados"
    publisher: Cengage Learning
    year: 2022
---

## Explicação

Você digita uma palavra em um editor, coloca-a em negrito e apaga uma vírgula por engano. Ao usar o comando desfazer, a vírgula volta. Se usar de novo, sai o negrito, e só depois some a palavra. As ações são desfeitas na ordem inversa à que foram feitas. Para isso, o editor precisa sempre alcançar a ação mais recente, e nunca uma do meio.

### A regra da pilha

Uma **pilha** é uma estrutura linear em que se insere e se remove sempre pela mesma ponta, chamada **topo**. O último a entrar é o primeiro a sair. A sigla em inglês é **LIFO** (_last in, first out_). Pense em uma pilha de pratos: você coloca e tira pratos só de cima.

As operações são poucas:

| Operação        | O que faz                  | Nome usual em inglês |
| --------------- | -------------------------- | -------------------- |
| `empilhar(x)`   | coloca `x` no topo         | push                 |
| `desempilhar()` | remove o topo e o devolve  | pop                  |
| `topo()`        | devolve o topo sem remover | peek ou top          |
| `vazia()`       | diz se não há elementos    | is empty             |

Veja os estados de uma pilha, com o topo em cima:

```text
empilhar(A)  empilhar(B)  empilhar(C)  desempilhar()  empilhar(D)
                             | C |                       | D |
                | B |        | B |        | B |          | B |
  | A |         | A |        | A |        | A |          | A |
  -----         -----        -----        -----          -----
                                        devolveu C
```

A restrição é a vantagem. Quem lê o código sabe que ninguém mexe no meio, e todas as operações podem custar O(1).

### Implementação encadeada

Em uma lista encadeada, inserir e remover no começo custa O(1). Basta fazer o topo ser o primeiro nó:

```python
class No:
    def __init__(self, valor, proximo):
        self.valor = valor
        self.proximo = proximo


class Pilha:
    def __init__(self):
        self._topo = None

    def vazia(self):
        return self._topo is None

    def empilhar(self, valor):
        self._topo = No(valor, self._topo)

    def topo(self):
        if self.vazia():
            raise IndexError("a pilha está vazia")
        return self._topo.valor

    def desempilhar(self):
        valor = self.topo()
        self._topo = self._topo.proximo
        return valor


acoes = Pilha()
acoes.empilhar("digitar")
acoes.empilhar("negrito")
acoes.empilhar("apagar")
print(acoes.desempilhar())
print(acoes.desempilhar())
print(acoes.topo())
```

Saída:

```text
apagar
negrito
digitar
```

O sublinhado em `_topo` é uma convenção do Python: avisa que o atributo é de uso interno da classe. Já `raise` interrompe a operação e sinaliza um erro a quem chamou. Desempilhar de uma pilha vazia não tem resposta possível, e avisar é melhor do que devolver um valor inventado.

### Implementação com a lista do Python

Uma lista sequencial também serve, desde que o topo fique no **fim**, onde nada precisa se deslocar:

```python
pilha = []
pilha.append(10)
pilha.append(20)
print(pilha[-1])
print(pilha.pop())
print(pilha)
```

Saída:

```text
20
20
[10]
```

`append` custa O(1) amortizado e `pop()` sem argumento também. Em programas Python, essa é a forma mais usada. Escrever a versão encadeada ajuda a entender por que ela funciona e a implementar pilhas em linguagens que não têm uma lista pronta.

### Aplicação: parênteses balanceados

Um editor de código avisa quando falta fechar um parêntese. Contar aberturas e fechamentos não basta: em `(a[b)c]`, as quantidades batem, mas a ordem está errada. A regra é que cada fechamento deve corresponder à abertura **mais recente** ainda sem par. "Mais recente" é o sinal de que uma pilha resolve.

1. Ao encontrar uma abertura, empilhe-a.
2. Ao encontrar um fechamento, desempilhe e confira se os dois formam um par.
3. No fim, a pilha precisa estar vazia.

```python
def balanceado(texto):
    aberturas = "([{"
    fechamentos = ")]}"
    pilha = []
    for caractere in texto:
        if caractere in aberturas:
            pilha.append(caractere)
        elif caractere in fechamentos:
            if not pilha:
                return False
            esperado = aberturas[fechamentos.index(caractere)]
            if pilha.pop() != esperado:
                return False
    return not pilha


print(balanceado("(a[b]c)"))
print(balanceado("(a[b)c]"))
print(balanceado("((a)"))
```

Saída:

```text
True
False
False
```

Acompanhe `(a[b)c]`. O teste de mesa mostra onde está o problema:

| Caractere | Ação                            | Pilha depois |
| --------- | ------------------------------- | ------------ |
| `(`       | empilha                         | `(`          |
| `a`       | ignora                          | `(`          |
| `[`       | empilha                         | `( [`        |
| `b`       | ignora                          | `( [`        |
| `)`       | desempilha `[`, que não é o par | erro         |

Cada caractere entra e sai da pilha no máximo uma vez, então o custo é O(n).

### A pilha de chamadas

O próprio Python usa uma pilha. Quando `a` chama `b`, e `b` chama `c`, o interpretador precisa lembrar em que ponto parou cada uma. Ele empilha um registro por chamada, com as variáveis locais, e o desempilha no `return`:

```text
| c |  <- executando agora
| b |  <- espera c terminar
| a |  <- espera b terminar
```

A função que começou por último termina primeiro. A mensagem de erro com a sequência de chamadas, o _traceback_, mostra essa pilha. Ela também explica a recursividade, em que uma função chama a si mesma.

### Quando usar

Procure por expressões como "o mais recente primeiro", "voltar ao anterior" ou "terminar o de dentro antes do de fora". São exemplos: desfazer, botão voltar, estruturas aninhadas e exploração de caminhos com retorno. Se for preciso atender por ordem de chegada, a estrutura é outra: a fila.

## Erros comuns

### Desempilhar sem conferir se há algo

```python
pilha = []
pilha.pop()
```

O programa para com um erro:

```text
IndexError: pop from empty list
```

Teste `if pilha:` antes, ou decida o que fazer quando ela está vazia. No verificador de parênteses, um fechamento com a pilha vazia já é a resposta: não está balanceado.

### Esquecer a conferência final

No exemplo dos parênteses, devolver `True` ao fim do laço faria `((a)` ser aceito. O laço só detecta fechamentos errados. As aberturas sem par sobram na pilha, e é o `return not pilha` que as percebe.

### Colocar o topo no começo da lista

Usar `insert(0, x)` e `pop(0)` produz a ordem certa, mas cada operação desloca todos os elementos e custa O(n). Use o fim da lista como topo.

### Olhar o topo removendo o elemento

Se você só quer consultar, use `pilha[-1]`. Chamar `pop()` em um `if` e de novo dentro do bloco retira dois elementos, um engano difícil de perceber na leitura.

## No dia a dia das empresas

**Desfazer e refazer.** Um editor de propostas usa duas pilhas. Desfazer tira a ação da primeira e a coloca na segunda. Refazer faz o caminho contrário. Uma ação nova esvazia a segunda, porque aquele futuro deixou de existir.

**Leitura de erros em produção.** O registro de um erro traz a pilha de chamadas. Quem sabe lê-la descobre rapidamente qual função do projeto fez a chamada problemática, mesmo que o erro tenha estourado dentro de uma biblioteca.

**Validação de modelos de texto.** Ferramentas que processam HTML, JSON ou fórmulas de planilha precisam conferir se cada elemento aberto foi fechado na ordem correta, exatamente o caso dos parênteses.
