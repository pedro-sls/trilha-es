---
title: Estruturas de repetição
summary: Como repetir instruções com while e for, acumular resultados e evitar laços que nunca terminam.
estimatedMinutes: 55
requires:
  - introducao-a-programacao/estruturas-de-decisao
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: FORBELLONE, André Luiz Villar; EBERSPÄCHER, Henri Frederico
    title: "Lógica de programação: a construção de algoritmos e estruturas de dados"
    publisher: Makron Books
    year: 2005
  - author: LOPES, Anita; GARCIA, Guto
    title: "Introdução à programação: 500 algoritmos resolvidos"
    publisher: Campus
    year: 2002
---

## Explicação

Você quer somar os gastos do dia. Com três gastos, daria para escrever três leituras e uma soma. Com quarenta, o programa ficaria enorme. E se você nem souber de antemão quantos gastos serão? O que se repete é sempre igual: ler um valor e somá-lo ao total. Uma **estrutura de repetição**, ou **laço**, permite escrever esse trecho uma vez e executá-lo quantas vezes for preciso. Cada execução do trecho é uma **iteração**.

### while: repetir enquanto uma condição valer

O comando `while` testa uma condição. Se ela for verdadeira, executa o bloco recuado e volta a testar. Quando ela for falsa, o programa segue adiante.

```python
contador = 1
while contador <= 3:
    print(contador)
    contador += 1
print("fim")
```

Saída:

```text
1
2
3
fim
```

Três elementos fazem esse laço funcionar:

1. `contador` recebe um valor inicial antes do laço.
2. A condição depende de `contador`.
3. O bloco altera `contador`, aproximando-o do momento em que a condição será falsa.

Se faltar o terceiro, a condição nunca muda e o programa não termina: é um **laço infinito**. No terminal, você o interrompe com Ctrl+C.

### Acumuladores e sentinelas

No problema dos gastos, não sabemos a quantidade de valores. Podemos combinar que digitar 0 encerra a lista. Um valor com esse papel se chama **sentinela**. O total fica em um **acumulador**, uma variável que começa em zero e cresce a cada iteração:

```python
total = 0
gasto = float(input("Gasto (0 encerra): "))
while gasto != 0:
    total += gasto
    gasto = float(input("Gasto (0 encerra): "))
print(f"Total: R$ {total:.2f}")
```

```text
Gasto (0 encerra): 12.5
Gasto (0 encerra): 30
Gasto (0 encerra): 0
Total: R$ 42.50
```

A leitura aparece duas vezes por um motivo: a primeira fornece o valor para o teste inicial, e a segunda, no fim do bloco, prepara o próximo teste. Assim o sentinela nunca é tratado como gasto.

O mesmo formato serve para **validar** uma entrada: o laço repete a pergunta enquanto a resposta for inaceitável.

```python
nota = float(input("Nota de 0 a 10: "))
while nota < 0 or nota > 10:
    nota = float(input("Valor inválido. Nota de 0 a 10: "))
print(f"Nota registrada: {nota}")
```

```text
Nota de 0 a 10: 12
Valor inválido. Nota de 0 a 10: 8.5
Nota registrada: 8.5
```

Depois do laço, você tem a garantia de que a nota está na faixa.

### for: percorrer uma sequência

Quando a quantidade de repetições é conhecida, `for` é mais direto. Ele percorre uma sequência de valores e entrega um deles à variável do laço em cada iteração. A função `range` produz sequências de inteiros:

```python
for numero in range(1, 4):
    print(numero * 10)
```

Saída:

```text
10
20
30
```

O limite final de `range` **não entra** na sequência. Há três formas de usá-lo:

| Chamada            | Valores produzidos |
| ------------------ | ------------------ |
| `range(4)`         | 0, 1, 2, 3         |
| `range(1, 4)`      | 1, 2, 3            |
| `range(10, 3, -2)` | 10, 8, 6, 4        |

O terceiro número é o passo, que pode ser negativo para contar para trás. Com um só número, a contagem começa em 0, e `range(n)` produz exatamente `n` valores.

Um laço pode conter qualquer comando, inclusive decisões. Este programa **conta** quantos números de 1 a 20 são múltiplos de 6. Um contador é um acumulador que cresce de um em um:

```python
quantidade = 0
for numero in range(1, 21):
    if numero % 6 == 0:
        quantidade += 1
print(quantidade)
```

Saída:

```text
3
```

Observe os três níveis de recuo. O `print` não está recuado, por isso só executa depois que o laço termina.

### Qual dos dois usar

Prefira `for` quando você souber quantas vezes repetir ou quando houver uma sequência a percorrer. Ele cuida do contador, e assim não há como esquecer a atualização. Use `while` quando a parada depender de algo que só se descobre durante a execução, como o valor que a pessoa digita.

### Sair antes do fim com break

O comando `break` encerra imediatamente o laço em que está. Ele é útil em buscas, quando já se encontrou o que se queria:

```python
for numero in range(50, 100):
    if numero % 7 == 0:
        print(numero)
        break
```

Saída:

```text
56
```

Sem o `break`, o programa mostraria todos os múltiplos de 7 da faixa, e não só o primeiro.

### Depurando um laço

Quando o resultado estiver errado, faça o teste de mesa por iteração. Para `total = 0` e `for n in range(1, 4): total += n`, a tabela é esta:

| Iteração | `n` | `total` depois da iteração |
| -------- | --- | -------------------------- |
| 1ª       | 1   | 1                          |
| 2ª       | 2   | 3                          |
| 3ª       | 3   | 6                          |

O computador pode montar essa tabela para você: coloque um `print(n, total)` temporário no fim do bloco, compare com o que você esperava e apague-o depois. Dê atenção à primeira e à última iterações, que concentram os enganos, e ao caso em que o bloco não executa nenhuma vez.

## Erros comuns

### Esquecer de atualizar a variável da condição

```python
contador = 1
while contador <= 3:
    print(contador)
```

O número 1 é mostrado sem parar, porque `contador` nunca muda. Inclua `contador += 1` dentro do bloco, com o mesmo recuo do `print`.

### Parar um número antes

```python
soma = 0
for n in range(1, 5):
    soma += n
print(soma)
```

Se a intenção era somar de 1 a 5, o resultado está errado, pois o 5 ficou de fora:

```text
10
```

O limite final não é incluído. Use `range(1, 5 + 1)` ou, com uma variável, `range(1, n + 1)`.

### Zerar o acumulador dentro do laço

```python
for n in range(1, 4):
    total = 0
    total += n
print(total)
```

A cada iteração, o que já havia sido somado é descartado, e sobra só o último valor:

```text
3
```

A linha `total = 0` deve ficar antes do `for`.

### Recuar demais o resultado final

```python
total = 0
for n in range(1, 4):
    total += n
    print(total)
```

Como o `print` está dentro do bloco, ele mostra os valores parciais:

```text
1
3
6
```

Retire o recuo do `print` para mostrar só o total.

### Decidir cedo demais em uma busca

```python
numero = 9
for divisor in range(2, numero):
    if numero % divisor == 0:
        print("não é primo")
        break
    else:
        print("é primo")
        break
```

O programa testa apenas o divisor 2 e já dá a resposta:

```text
é primo
```

Encontrar um divisor basta para dizer que o número não é primo, mas para dizer que ele é primo você precisa ter testado todos. Guarde o resultado em uma variável e conclua depois do laço:

```python
numero = 9
primo = True
for divisor in range(2, numero):
    if numero % divisor == 0:
        primo = False
        break
print(primo)
```

A saída agora está correta:

```text
False
```

## No dia a dia das empresas

**Novas tentativas.** Um sistema consulta um serviço externo que às vezes não responde. O código tenta de novo dentro de um laço, com um limite, como três tentativas, e uma pausa entre elas. O limite importa: sem ele, uma queda do serviço externo prenderia o programa em um laço infinito.

**Leitura em páginas.** Um serviço entrega a lista de clientes em blocos de 100. O programa pede uma página, processa os registros e repete enquanto houver uma próxima. É um `while` com sentinela, em que a página vazia ou a ausência da página seguinte indica o fim.

**Laço que ficou lento.** Uma rotina faz uma consulta ao banco de dados para cada pedido dentro de um `for`. Com dez pedidos nos testes, ninguém nota. Com milhares, ela demora demais. Na revisão, colegas apontam o problema, e a consulta sai do laço para buscar todos os pedidos de uma vez.
