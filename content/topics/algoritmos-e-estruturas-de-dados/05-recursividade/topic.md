---
title: Recursividade
summary: Como resolver um problema com uma função que chama a si mesma, com caso base, pilha de chamadas e custo sob controle.
estimatedMinutes: 60
requires:
  - algoritmos-e-estruturas-de-dados/pilhas
  - introducao-a-programacao/funcoes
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

Você quer saber quanto espaço uma pasta ocupa. Basta somar os arquivos dela, mais o espaço de cada pasta que está dentro. E como calcular o espaço dessas outras pastas? Do mesmo jeito. O problema contém versões menores de si mesmo, e não se sabe quantos níveis existem, o que atrapalha quem tenta resolver com laços aninhados.

Uma função **recursiva** é aquela que chama a si mesma para resolver partes menores do problema.

### Caso base e passo recursivo

Um exemplo pequeno mostra as peças. O fatorial de `n`, escrito n!, é o produto de todos os inteiros de 1 a n. Por exemplo, 4! = 4 × 3 × 2 × 1 = 24. Note que 4! = 4 × 3!. A definição usa a si mesma:

- 0! = 1
- n! = n × (n - 1)!, para n maior que 0

```python
def fatorial(n):
    if n == 0:
        return 1
    return n * fatorial(n - 1)


print(fatorial(4))
```

Saída:

```text
24
```

Toda função recursiva correta tem:

1. **Caso base:** uma situação resolvida diretamente, sem nova chamada. Aqui, `n == 0`.
2. **Passo recursivo:** a chamada com um problema menor. Aqui, `fatorial(n - 1)`.
3. **Progresso:** cada chamada se aproxima do caso base. De 4 vamos a 3, 2, 1 e 0.

### O que acontece na memória

Cada chamada tem as próprias variáveis e fica guardada na **pilha de chamadas** até terminar. O `n` de uma não interfere no `n` de outra:

```text
fatorial(4) espera 4 * fatorial(3)
  fatorial(3) espera 3 * fatorial(2)
    fatorial(2) espera 2 * fatorial(1)
      fatorial(1) espera 1 * fatorial(0)
        fatorial(0) devolve 1
      fatorial(1) devolve 1 * 1 = 1
    fatorial(2) devolve 2 * 1 = 2
  fatorial(3) devolve 3 * 2 = 6
fatorial(4) devolve 4 * 6 = 24
```

Na ida, as chamadas se empilham. Na volta, os resultados são combinados. São n + 1 chamadas, logo o tempo é O(n). A memória também é O(n), porque no ponto mais fundo todas estão esperando. Um laço faria a mesma conta com memória O(1).

### Como pensar em uma solução recursiva

Não tente acompanhar todas as chamadas na cabeça. Faça duas perguntas:

- Qual é o menor caso, que sei responder na hora?
- Se alguém já me entregasse a resposta do problema menor, o que faltaria fazer?

Para somar uma lista: a soma da lista vazia é 0. Se eu já tivesse a soma de todos menos o primeiro, faltaria somar o primeiro.

```python
def somar(valores, inicio=0):
    if inicio == len(valores):
        return 0
    return valores[inicio] + somar(valores, inicio + 1)


print(somar([5, 1, 4]))
```

Saída:

```text
10
```

O parâmetro `inicio` marca onde começa a parte que falta. Escrever `somar(valores[1:])` também funcionaria, mas cada fatia copia a lista, e o custo total subiria de O(n) para O(n²).

### Onde a recursão brilha

Somar uma lista com `for` é mais simples. A recursão compensa quando a própria estrutura é aninhada. Vamos representar uma pasta como uma lista em que cada item é o tamanho de um arquivo ou outra lista, que é uma subpasta:

```python
def contar_arquivos(pasta):
    total = 0
    for item in pasta:
        if isinstance(item, list):
            total += contar_arquivos(item)
        else:
            total += 1
    return total


pasta = [10, [20, 30, [5]], 40]
print(contar_arquivos(pasta))
```

Saída:

```text
5
```

`isinstance(item, list)` pergunta se o item é uma lista. O caso base está implícito: em uma pasta sem subpastas, o laço termina sem nenhuma chamada nova. O código lida com qualquer profundidade. A mesma ideia percorre árvores, menus com submenus e respostas de comentários.

### Quando a recursão sai cara

Na sequência de Fibonacci, cada número é a soma dos dois anteriores: 0, 1, 1, 2, 3, 5, 8... A tradução direta é elegante e muito lenta:

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)


print(fib(10))
```

Saída:

```text
55
```

O problema é o trabalho repetido:

```text
                 fib(4)
               /        \
          fib(3)         fib(2)
          /    \         /    \
      fib(2)  fib(1)  fib(1)  fib(0)
      /    \
  fib(1)  fib(0)
```

`fib(2)` foi calculado duas vezes. Conforme `n` cresce, as repetições explodem: o número de chamadas cresce de forma **exponencial**. Para `fib(10)` são 177 chamadas, e para `fib(30)`, mais de 2,6 milhões.

A saída é guardar o que já foi calculado, técnica chamada **memoização**. Um dicionário associa cada `n` ao resultado:

```python
def fib_rapido(n, memoria):
    if n < 2:
        return n
    if n not in memoria:
        memoria[n] = fib_rapido(n - 1, memoria) + fib_rapido(n - 2, memoria)
    return memoria[n]


print(fib_rapido(50, {}))
```

Saída:

```text
12586269025
```

Agora cada valor é calculado uma só vez, e o tempo cai para O(n).

### Recursão ou laço?

Tudo o que se faz com recursão pode ser feito com laço, às vezes com uma pilha explícita. Prefira o laço quando o problema for uma repetição simples. Prefira a recursão quando os dados forem aninhados ou quando o problema se dividir em partes parecidas com o todo, como em vários métodos de ordenação e nas árvores.

O Python limita a profundidade da pilha, por padrão, a cerca de mil chamadas. É uma proteção contra recursões que não terminam. Uma lista de cem mil itens não pode ser somada pela função `somar` acima.

## Erros comuns

### Esquecer o caso base ou não chegar a ele

```python
def contagem(n):
    if n == 0:
        return
    contagem(n - 2)


contagem(5)
```

A sequência é 5, 3, 1, -1, -3... O valor 0 nunca aparece, e o Python interrompe com `RecursionError`. A correção é usar uma condição que cubra o que vem depois do limite, como `if n <= 0`.

### Chamar e jogar fora o resultado

```python
def maior(valores, i):
    if i == len(valores) - 1:
        return valores[i]
    maior(valores, i + 1)


print(maior([3, 9, 4], 0))
```

A chamada interna devolve um valor, mas ninguém o usa, e a função externa termina sem `return`:

```text
None
```

O certo é combinar e devolver: `return max(valores[i], maior(valores, i + 1))`.

### Guardar o total em uma variável local e esperar que ela sobreviva

Se a função faz `total = 0`, cada chamada cria o seu próprio `total`. O valor não é compartilhado. Some o que a chamada interna **devolve**, como em `total += contar_arquivos(item)`.

### Fazer o problema continuar do mesmo tamanho

`return valores[0] + somar(valores)` chama a função com a mesma lista, e nunca haverá caso base. Antes de executar, aponte no código o que ficou menor na chamada recursiva.

## No dia a dia das empresas

**Comentários com respostas.** Uma tela de discussão mostra respostas dentro de respostas. A função que desenha um comentário chama a si mesma para cada resposta. Costuma-se limitar a profundidade, tanto pela leitura quanto para se proteger de dados inesperados.

**Dados aninhados de outros sistemas.** Um serviço devolve um JSON com objetos dentro de objetos, e é preciso mascarar todos os campos de CPF, em qualquer nível. Uma função recursiva resolve em poucas linhas o que seria um emaranhado de laços.

**Ciclos inesperados.** Um cadastro permitiu que a categoria A fosse filha de B, e B, filha de A. A rotina que monta o menu entrou em recursão sem fim. A correção teve duas partes: validar o cadastro e registrar as categorias já visitadas.
