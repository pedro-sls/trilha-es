---
title: "Interface funcional: função de primeira classe, expressões lambda e fluxos"
summary: Como guardar e passar comportamento como valor em Java e processar coleções com fluxos de filter, map e collect.
estimatedMinutes: 65
requires:
  - programacao-orientada-a-objetos/interface
  - programacao-orientada-a-objetos/colecoes
references:
  - author: SILVEIRA, Paulo; TURINI, Rodrigo
    title: Java 8 Prático. Lambdas, Streams e os Novos Recursos da Linguagem
    publisher: Casa do Código
    year: 2014
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2016
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
---

## Explicação

Você tem uma lista de produtos e escreve um método que devolve os baratos. Depois precisa dos que estão em falta. Depois, dos baratos em falta. Os três métodos têm o mesmo laço, a mesma lista de resultado e o mesmo `return`. Só muda a condição do `if`.

Se a condição pudesse ser passada como argumento, um método bastaria. É isso que as **funções de primeira classe** permitem: tratar uma função como valor, que se guarda em variável, se passa a um método e se devolve como resultado.

### Interface funcional e lambda

Java representa uma função por um objeto cuja interface tem **exatamente um método abstrato**. Essa é uma **interface funcional**. Uma **expressão lambda** é a forma curta de criar esse objeto:

```java
// Vitrine.java
import java.util.ArrayList;
import java.util.List;

public class Vitrine {
    public static void main(String[] args) {
        List<Integer> precos = List.of(500, 1200, 80, 3000);
        System.out.println(filtrar(precos, preco -> preco < 1000));
        System.out.println(filtrar(precos, preco -> preco % 500 == 0));
    }

    static List<Integer> filtrar(List<Integer> valores, Condicao condicao) {
        List<Integer> aceitos = new ArrayList<>();
        for (Integer valor : valores) {
            if (condicao.vale(valor)) {
                aceitos.add(valor);
            }
        }
        return aceitos;
    }
}

@FunctionalInterface
interface Condicao {
    boolean vale(int valor);
}
```

Saída:

```text
[500, 80]
[500, 3000]
```

Em `preco -> preco < 1000`, à esquerda da seta estão os parâmetros e à direita, o resultado. O compilador vê que `filtrar` espera uma `Condicao`, descobre que o parâmetro é um `int` e que o retorno deve ser `boolean`. A lambda não executa quando é passada. Ela executa quando `filtrar` chama `condicao.vale(valor)`.

Outras formas de escrever:

| Forma                               | Quando                                             |
| ----------------------------------- | -------------------------------------------------- |
| `() -> 42`                          | Sem parâmetros                                     |
| `(a, b) -> a + b`                   | Dois ou mais parâmetros                            |
| `x -> { int y = x * 2; return y; }` | Vários comandos, com `return` explícito            |
| `String::length`                    | Referência a método: o mesmo que `s -> s.length()` |

### As interfaces prontas

Raramente você precisa declarar a sua. O pacote `java.util.function` traz as mais comuns:

| Interface        | Recebe | Devolve   | Método   |
| ---------------- | ------ | --------- | -------- |
| `Predicate<T>`   | `T`    | `boolean` | `test`   |
| `Function<T, R>` | `T`    | `R`       | `apply`  |
| `Consumer<T>`    | `T`    | nada      | `accept` |
| `Supplier<T>`    | nada   | `T`       | `get`    |

A interface `Condicao` acima poderia ser trocada por `Predicate<Integer>`.

### Fluxos: descrever o resultado

Um **fluxo** (_stream_) é uma sequência de elementos que passa por etapas de processamento. Em vez de escrever o laço, você encadeia operações:

```java
// Relatorio.java
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Relatorio {
    public static void main(String[] args) {
        List<Venda> vendas = List.of(
                new Venda("Sul", "Ana", 300),
                new Venda("Norte", "Rui", 150),
                new Venda("Sul", "Bia", 500),
                new Venda("Norte", "Caio", 700));

        List<String> destaques = vendas.stream()
                .filter(venda -> venda.valor() >= 300)
                .sorted(Comparator.comparing(Venda::valor).reversed())
                .map(Venda::vendedor)
                .toList();
        System.out.println(destaques);

        int total = vendas.stream().mapToInt(Venda::valor).sum();
        System.out.println(total);

        Map<String, Integer> porRegiao = vendas.stream()
                .collect(Collectors.groupingBy(
                        Venda::regiao, TreeMap::new, Collectors.summingInt(Venda::valor)));
        System.out.println(porRegiao);
    }
}

record Venda(String regiao, String vendedor, int valor) {}
```

Saída:

```text
[Caio, Bia, Ana]
1650
{Norte=850, Sul=800}
```

O `record` da última linha é uma forma curta de declarar uma classe de dados imutável, com construtor e métodos de leitura como `valor()`. Ele é detalhado no próximo tópico.

Um fluxo tem três partes:

1. **Origem**: `vendas.stream()`.
2. **Operações intermediárias**, que devolvem outro fluxo: `filter` escolhe elementos, `map` transforma cada um, `sorted` ordena.
3. **Uma operação terminal**, que produz o resultado: `toList` (desde o Java 16), `sum`, `count`, `collect`, `forEach`.

A coleção original não é alterada. As operações intermediárias são **preguiçosas**: nada acontece até a operação terminal pedir resultados.

### Reduzir a um valor

`reduce` combina os elementos dois a dois, a partir de um valor inicial. Para `[2, 3, 4]`, `reduce(1, (a, b) -> a * b)` calcula 1 × 2, depois 2 × 3 e 6 × 4, com resultado 24. O valor inicial deve ser neutro para a operação: 0 na soma, 1 no produto.

### Quando pode não haver resultado

Qual é a maior venda de uma lista vazia? Operações como `max` e `findFirst` devolvem um `Optional`, objeto que contém um valor ou está vazio. Ele obriga quem usa a pensar no caso sem valor:

```java
String melhor = vendas.stream()
        .max(Comparator.comparing(Venda::valor))
        .map(Venda::vendedor)
        .orElse("ninguém");
```

### O que a lambda pode usar de fora

Uma lambda enxerga as variáveis locais ao redor, desde que elas não recebam outro valor depois da primeira atribuição. Dizemos que são **efetivamente finais**. Este código não compila:

```java
int total = 0;
vendas.forEach(venda -> total += venda.valor());
```

A saída não é contornar a regra, e sim usar a operação que já acumula, como `mapToInt(...).sum()`.

### Laço ou fluxo

O fluxo comunica bem "filtre, transforme, agrupe". O laço continua melhor quando há vários efeitos por elemento, parada em condições complicadas ou exceções verificadas no meio. Se a sequência de operações exige releitura, escreva o laço ou dê nome às partes.

### Em Python

Toda função Python já é um valor, sem precisar de interface. Existem `lambda`, `map` e `filter`, embora a compreensão de lista seja o estilo mais usado:

```python
precos = [500, 1200, 80, 3000]
print(list(filter(lambda p: p < 1000, precos)))
print([p for p in precos if p < 1000])
print(max(precos, key=lambda p: p % 1000))
```

```text
[500, 80]
[500, 80]
500
```

Uma função também pode criar outra e devolvê-la. A função interna continua enxergando os parâmetros da externa, como a lambda de Java enxerga as variáveis ao redor:

```python
def abaixo_de(limite):
    def condicao(preco):
        return preco < limite
    return condicao

barato = abaixo_de(1000)
print(barato(500), barato(1200))
```

```text
True False
```

## Erros comuns

### Usar o mesmo fluxo duas vezes

```java
Stream<Venda> fluxo = vendas.stream();
long quantidade = fluxo.count();
List<Venda> lista = fluxo.toList();
```

A terceira linha lança `IllegalStateException`: um fluxo é consumido pela operação terminal. Crie outro com `vendas.stream()`.

### Esquecer a operação terminal

`vendas.stream().filter(v -> v.valor() > 100);` não faz nada. Também não altera `vendas`. É preciso terminar com `toList()` ou outra operação terminal e guardar o resultado.

### Trocar map por filter

`map(v -> v.valor() > 100)` compila, mas produz um fluxo de `true` e `false`, com a mesma quantidade de elementos. Para escolher elementos, use `filter`. Para transformar cada um, use `map`.

### Mudar dados externos dentro do fluxo

Usar `forEach` para acrescentar itens a outra lista mistura os dois estilos e pode falhar em fluxos paralelos, que processam vários elementos ao mesmo tempo. Deixe o próprio fluxo montar o resultado com `toList` ou `collect`.

## No dia a dia das empresas

**Regras configuráveis.** Uma loja tem várias promoções, cada uma com a sua condição. Guardar as condições em um `Map<String, Predicate<Pedido>>` permite incluir uma promoção sem criar mais um `if` no cálculo.

**Reação a eventos.** Em telas e em serviços, é comum registrar o que fazer quando algo acontecer: um botão clicado, uma mensagem recebida. O comportamento passado é uma função, e a lambda evita criar uma classe para cada caso.

**Conta que era do banco.** Uma rotina carrega todas as vendas do ano para somar com um fluxo. O código é elegante e consome muita memória. Na revisão, a soma passa para a consulta SQL. Fluxos servem para dados que já precisam estar na memória.
