---
title: Coleções
summary: Como escolher e usar listas, conjuntos, mapas e filas em Java, com genéricos, equals e hashCode, e ordenação.
estimatedMinutes: 60
requires:
  - algoritmos-e-estruturas-de-dados/listas
  - algoritmos-e-estruturas-de-dados/hashing
  - introducao-a-programacao/vetores
  - programacao-orientada-a-objetos/interface
  - programacao-orientada-a-objetos/heranca
references:
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
  - author: SIERRA, Kathy; BATES, Bert
    title: "Use a cabeça: Java"
    publisher: Alta Books
    year: 2007
---

## Explicação

Você precisa registrar quem entrou em um evento. Um vetor em Java tem tamanho fixo: `new String[100]` não aceita a 101ª pessoa. Além disso, surgem perguntas diferentes: em que ordem chegaram? A Ana já entrou? Quantas vezes cada pessoa passou pela portaria? Cada pergunta é respondida com mais facilidade por uma estrutura diferente.

Java traz essas estruturas prontas no pacote `java.util`. Elas são as **coleções**: objetos que guardam outros objetos e crescem conforme a necessidade.

### Quatro contratos

As coleções são organizadas por interfaces. Você escolhe o contrato e depois a implementação:

| Interface | O que garante                       | Implementação usual | Pergunta típica             |
| --------- | ----------------------------------- | ------------------- | --------------------------- |
| `List`    | Ordem por posição, aceita repetidos | `ArrayList`         | Quem foi a terceira pessoa? |
| `Set`     | Não há elementos repetidos          | `HashSet`           | A Ana já entrou?            |
| `Map`     | Associa cada chave a um valor       | `HashMap`           | Quantas vezes a Ana passou? |
| `Deque`   | Entrada e saída pelas duas pontas   | `ArrayDeque`        | Quem é a próxima pessoa?    |

```java
// Portaria.java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;

public class Portaria {
    public static void main(String[] args) {
        List<String> entradas = new ArrayList<>();
        entradas.add("Rui");
        entradas.add("Ana");
        entradas.add("Rui");
        System.out.println(entradas + " " + entradas.get(1));

        Set<String> pessoas = new TreeSet<>(entradas);
        System.out.println(pessoas + " " + pessoas.contains("Bia"));

        Map<String, Integer> passagens = new TreeMap<>();
        for (String nome : entradas) {
            passagens.put(nome, passagens.getOrDefault(nome, 0) + 1);
        }
        System.out.println(passagens);

        Deque<String> fila = new ArrayDeque<>(entradas);
        System.out.println(fila.removeFirst() + " saiu, restam " + fila.size());
    }
}
```

Saída:

```text
[Rui, Ana, Rui] Ana
[Ana, Rui] false
{Ana=1, Rui=2}
Rui saiu, restam 2
```

`TreeSet` e `TreeMap` mantêm os elementos ou as chaves em ordem. `HashSet` e `HashMap` são, em geral, mais rápidos, mas não garantem ordem alguma. Se a ordem de inserção importar, existem `LinkedHashSet` e `LinkedHashMap`.

O laço do mapa mostra um uso muito comum: contar. `getOrDefault(nome, 0)` devolve a contagem atual, ou 0 se a chave ainda não existir. Já `get` devolve `null` para uma chave ausente.

### Genéricos: o tipo do conteúdo

Em `List<String>`, o tipo entre `< >` informa o que a lista guarda. Com isso, `entradas.add(10)` não compila, e `get` devolve um `String` sem conversão. À direita, `<>` pede ao compilador que repita o tipo.

Os genéricos não aceitam os tipos **primitivos**, como `int`, `double` e `boolean`. Por isso se escreve `List<Integer>`, e não `List<int>`. Java converte entre `int` e `Integer` automaticamente na maioria das situações.

Declare a variável com a interface: `List<String> nomes = new ArrayList<>()`. Se mais tarde outra implementação for melhor, só essa linha muda.

### Percorrer e remover

O `for` que você já viu percorre qualquer lista ou conjunto. Em um mapa, percorra os pares:

```java
for (Map.Entry<String, Integer> par : passagens.entrySet()) {
    System.out.println(par.getKey() + ": " + par.getValue());
}
```

Remover elementos de dentro do `for` quase sempre interrompe o programa com `ConcurrentModificationException`, porque a coleção mudou durante o percurso. Use `removeIf`, que recebe a condição de remoção:

```java
entradas.removeIf(nome -> nome.isEmpty());
```

A notação com seta é uma expressão lambda, assunto de um tópico próprio. Leia-a como "remova se, para esse `nome`, ele for vazio".

### equals e hashCode: quando dois objetos são iguais

Um conjunto recusa repetidos, mas o que conta como repetido? O `HashSet` pergunta ao próprio objeto, com `equals`. A versão herdada de `Object` só considera igual o mesmo objeto. Para comparar pelo conteúdo, redefina `equals` e `hashCode` juntos:

```java
// Alunos.java
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Alunos {
    public static void main(String[] args) {
        Set<Aluno> inscritos = new HashSet<>();
        System.out.println(inscritos.add(new Aluno("2026-1", "Ana")));
        System.out.println(inscritos.add(new Aluno("2026-1", "Ana Lima")));
        System.out.println(inscritos.size());
    }
}

class Aluno {
    private final String matricula;
    private final String nome;

    Aluno(String matricula, String nome) {
        this.matricula = matricula;
        this.nome = nome;
    }

    String getNome() {
        return nome;
    }

    @Override
    public boolean equals(Object outro) {
        return outro instanceof Aluno aluno && matricula.equals(aluno.matricula);
    }

    @Override
    public int hashCode() {
        return Objects.hash(matricula);
    }
}
```

Saída:

```text
true
false
1
```

O segundo `add` devolveu `false`: para esse programa, a matrícula identifica o aluno.

Por que os dois métodos? O `HashSet` não compara o novo elemento com todos os outros. Ele usa o número devolvido por `hashCode` para escolher um grupo e só compara dentro desse grupo. Se dois objetos iguais devolverem números diferentes, podem cair em grupos diferentes, e o conjunto não percebe a repetição. A regra é: **objetos iguais devem ter o mesmo `hashCode`**. O contrário não é exigido.

O `HashMap` trata as chaves da mesma forma. Por isso, use nos campos comparados valores que não mudam. Se a matrícula mudasse depois da inclusão, o objeto ficaria perdido no grupo antigo.

### Ordenar

O método `sort` recebe um `Comparator`, objeto que diz como comparar dois elementos:

```java
// Ordem.java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Ordem {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>(List.of("Mariana", "Rui", "Ana", "Bia"));
        nomes.sort(Comparator.naturalOrder());
        System.out.println(nomes);
        nomes.sort(Comparator.comparing(String::length).reversed());
        System.out.println(nomes);
    }
}
```

Saída:

```text
[Ana, Bia, Mariana, Rui]
[Mariana, Ana, Bia, Rui]
```

`String::length` indica o método que fornece a chave da comparação. Na segunda ordenação, "Ana", "Bia" e "Rui" empatam e mantêm a ordem que tinham: a ordenação de listas é **estável**.

### Coleções que não mudam

`List.of("a", "b")`, `Set.of(...)` e `Map.of(...)` criam coleções que recusam alterações com `UnsupportedOperationException`. Servem para valores fixos. Para partir delas e modificar, crie uma cópia: `new ArrayList<>(List.of("a", "b"))`.

### Em Python

`list`, `set` e `dict` correspondem a `List`, `Set` e `Map`, e `collections.deque` corresponde a `Deque`. O tipo do conteúdo não é declarado. No lugar do `Comparator`, `sorted` recebe em `key` a função que fornece a chave da comparação:

```python
passagens = {}
for nome in ["Rui", "Mariana", "Ana", "Rui"]:
    passagens[nome] = passagens.get(nome, 0) + 1
print(passagens)

def tamanho(nome):
    return len(nome)

for nome in sorted(passagens, key=tamanho):
    print(nome, passagens[nome])
```

```text
{'Rui': 2, 'Mariana': 1, 'Ana': 1}
Rui 2
Ana 1
Mariana 1
```

## Erros comuns

### Contar com a ordem de um HashMap

O programa mostra os dados "em ordem" nos testes e em outra ordem com mais elementos. Nada foi prometido. Use `LinkedHashMap` para a ordem de inserção, `TreeMap` para a ordem das chaves, ou ordene uma lista antes de mostrar.

### Remover o número quando queria a posição, ou o contrário

Em uma `List<Integer>` com `[10, 20, 30]`, `remove(1)` retira a **posição** 1, ou seja, o 20. Para retirar o **valor** 10, escreva `remove(Integer.valueOf(10))`. A sobrecarga escolhe pelo tipo do argumento.

### Redefinir só equals

O código parece correto, e `a.equals(b)` devolve `true`, mas o `HashSet` guarda os dois. Redefina sempre os dois métodos, com os mesmos atributos.

### Usar uma lista para verificar presença

`lista.contains(x)` compara um por um. Dentro de um laço grande, o tempo cresce muito. Se a pergunta principal é "já existe?", use `HashSet`.

## No dia a dia das empresas

**Junção de duas fontes.** Uma rotina recebe milhares de pagamentos e precisa achar o pedido de cada um. Procurar na lista de pedidos a cada pagamento é lento. A equipe monta antes um `Map` do código para o pedido, e cada busca passa a ser direta.

**Mensagens em duplicidade.** Um serviço externo às vezes envia o mesmo aviso duas vezes. O sistema guarda os identificadores já tratados e ignora os repetidos. A ideia é a de um `Set`, embora em produção o registro costume ficar em um banco de dados.

**Lista alterada por engano.** Uma classe devolve a lista interna de permissões, e outra parte do sistema acrescenta um item nela. Devolver `List.copyOf(...)` transforma o engano em um erro visível, logo no primeiro teste.
