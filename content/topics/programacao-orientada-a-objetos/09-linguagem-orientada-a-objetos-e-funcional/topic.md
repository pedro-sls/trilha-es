---
title: Linguagem de programação orientada a objetos e funcional
summary: Como Java combina objetos e funções, o que são registros, tipos selados e imutabilidade, e como decidir entre os estilos.
estimatedMinutes: 55
requires:
  - programacao-orientada-a-objetos/polimorfismo
  - programacao-orientada-a-objetos/interface-funcional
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

Um método recebe um pedido, calcula o total com desconto e, no meio do caminho, altera o preço dos itens. Na primeira chamada, o total está certo. Na segunda, o desconto é aplicado sobre preços já descontados. Cada linha parece correta; o problema está em uma mudança que ninguém esperava.

A orientação a objetos responde a isso controlando **quem** pode mudar o estado. A programação funcional responde evitando a mudança: funções recebem valores e devolvem valores novos. Java, que nasceu orientada a objetos, incorporou aos poucos o segundo estilo. Saber combinar os dois é parte de escrever bom código na linguagem.

### O que caracteriza cada estilo

| Pergunta                       | Orientado a objetos                        | Funcional                           |
| ------------------------------ | ------------------------------------------ | ----------------------------------- |
| Onde fica o comportamento?     | Em métodos, junto dos dados                | Em funções, que são valores         |
| Como o programa avança?        | Objetos trocam mensagens e mudam de estado | Valores são transformados em outros |
| Como se repete?                | Laços                                      | `map`, `filter`, `reduce`, recursão |
| Como se varia o comportamento? | Polimorfismo                               | Passando outra função               |

Uma linguagem que oferece mais de um estilo é **multiparadigma**. Java, Python, Kotlin, C# e JavaScript são exemplos, com pesos diferentes para cada lado.

### Função pura

Uma função é **pura** quando o resultado depende só dos argumentos e ela não provoca nenhum efeito fora dela: não altera objetos recebidos, não lê o relógio, não escreve na tela. Chamá-la duas vezes com os mesmos valores dá sempre o mesmo resultado. Por isso é fácil testá-la.

Nenhum programa útil é feito só de funções puras, pois em algum momento é preciso ler e gravar. O que se busca é concentrar as regras em partes puras e deixar os efeitos nas bordas.

### Registros: dados imutáveis em uma linha

Um objeto **imutável** não muda depois de criado. Quem precisa de outro valor cria outro objeto. Desde o Java 16, o **registro** (`record`) torna isso curto:

```java
// Carrinho.java
import java.util.List;

public class Carrinho {
    public static void main(String[] args) {
        List<Produto> itens = List.of(new Produto("Livro", 5000), new Produto("Caneta", 400));

        List<Produto> promocao = itens.stream()
                .map(produto -> produto.comDesconto(10))
                .toList();

        System.out.println(total(itens) + " " + total(promocao));
        System.out.println(promocao.get(0));
        System.out.println(itens.get(0).equals(new Produto("Livro", 5000)));
    }

    static int total(List<Produto> itens) {
        return itens.stream().mapToInt(Produto::centavos).sum();
    }
}

record Produto(String nome, int centavos) {
    Produto {
        if (centavos < 0) {
            throw new IllegalArgumentException("preço negativo");
        }
    }

    Produto comDesconto(int porCento) {
        return new Produto(nome, centavos - centavos * porCento / 100);
    }
}
```

Saída:

```text
5400 4860
Produto[nome=Livro, centavos=4500]
true
```

A declaração `record Produto(String nome, int centavos)` gera atributos `final`, construtor, métodos `nome()` e `centavos()`, e ainda `equals`, `hashCode` e `toString` baseados no conteúdo. O bloco `Produto { ... }`, sem parênteses, é o construtor compacto: serve para conferir os valores.

`comDesconto` não altera o produto. Ele devolve outro, e a lista original permanece com os preços cheios. O defeito do início do tópico não tem como acontecer.

Aqui os estilos se encontram: há um objeto com comportamento próprio, e esse comportamento é uma função pura.

### Tipos selados: todas as alternativas à vista

Um pagamento é em dinheiro ou no cartão, e nada mais. Uma interface **selada** (`sealed`, desde o Java 17) declara quais tipos podem implementá-la:

```java
// Pagamentos.java
import java.util.List;

public class Pagamentos {
    public static void main(String[] args) {
        List<Pagamento> pagamentos = List.of(new Dinheiro(2000), new Cartao(9000, 3));
        pagamentos.forEach(pagamento -> System.out.println(descrever(pagamento)));
    }

    static String descrever(Pagamento pagamento) {
        if (pagamento instanceof Cartao cartao) {
            return cartao.parcelas() + "x de " + cartao.centavos() / cartao.parcelas();
        }
        return "à vista: " + pagamento.centavos();
    }
}

sealed interface Pagamento permits Dinheiro, Cartao {
    int centavos();
}

record Dinheiro(int centavos) implements Pagamento {}

record Cartao(int centavos, int parcelas) implements Pagamento {}
```

Saída:

```text
à vista: 2000
3x de 3000
```

A partir do Java 21, o `switch` escolhe pelo tipo, e o compilador confere se todos os casos foram tratados:

```java
static String descrever(Pagamento pagamento) {
    return switch (pagamento) {
        case Dinheiro d -> "à vista: " + d.centavos();
        case Cartao c -> c.parcelas() + "x de " + c.centavos() / c.parcelas();
    };
}
```

Se alguém incluir `Pix` na interface, esse método deixa de compilar até ganhar o novo caso.

Isso não contradiz o tópico de polimorfismo? São escolhas para mudanças diferentes. Com métodos redefinidos, é fácil acrescentar um **tipo**. Com tipos selados e `switch`, é fácil acrescentar uma **operação** sem mexer nos tipos. Pergunte o que muda com mais frequência no seu problema.

### Como a linguagem evoluiu

| Versão | Recurso                                        |
| ------ | ---------------------------------------------- |
| 8      | Lambdas, fluxos, métodos `default`, `Optional` |
| 10     | `var` para variáveis locais, com tipo deduzido |
| 14     | `switch` como expressão, que devolve valor     |
| 15     | Blocos de texto com `"""`                      |
| 16     | Registros e `instanceof` com variável          |
| 17     | Classes e interfaces seladas                   |
| 21     | `switch` por tipo                              |

`var nomes = new ArrayList<String>();` não torna Java dinâmica. O tipo é deduzido na compilação e não muda depois.

### O que acontece ao compilar

O `javac` não gera instruções do processador. Ele gera **bytecode**, executado pela **máquina virtual Java** (JVM). O mesmo `.class` roda em sistemas operacionais diferentes, desde que haja uma JVM compatível. Durante a execução, a JVM traduz os trechos mais usados para código de máquina. Outras linguagens, como Kotlin e Scala, também geram bytecode e podem usar bibliotecas escritas em Java.

### Em Python

O equivalente mais próximo de um registro é uma `dataclass` congelada:

```python
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Produto:
    nome: str
    centavos: int

livro = Produto("Livro", 5000)
barato = replace(livro, centavos=4500)
print(livro.centavos, barato)
```

```text
5000 Produto(nome='Livro', centavos=4500)
```

Os campos são escritos com nome e tipo, e `@dataclass` cria o `__init__` a partir deles. Ao contrário de Java, Python não confere esses tipos. `replace` cria uma cópia com alguns campos trocados. Atribuir a `livro.centavos` lança uma exceção.

## Erros comuns

### Achar que o registro protege o conteúdo de uma lista

```java
record Turma(String nome, List<String> alunos) {}
```

O atributo não pode apontar para outra lista, mas a lista recebida ainda pode ser alterada por quem a criou. Copie no construtor compacto: `Turma { alunos = List.copyOf(alunos); }`.

### Ignorar o valor devolvido

`produto.comDesconto(10);` sozinho não tem efeito visível, porque o objeto original não muda. O mesmo vale para textos: `nome.toUpperCase();` não altera `nome`. Guarde o resultado: `nome = nome.toUpperCase();`.

### Forçar o estilo funcional

Uma sequência de dez operações com lambdas de várias linhas é mais difícil de ler do que um laço. O objetivo é clareza. Extraia métodos com nome ou volte ao laço.

### Transformar tudo em registro

Uma conta bancária tem identidade e estado que evolui: o saldo muda, e ela continua a mesma conta. Um registro combina com **valores**, como um endereço, um período ou uma quantia. Para entidades com ciclo de vida, uma classe comum costuma ser mais natural.

## No dia a dia das empresas

**Regra pura, bordas com efeitos.** Um serviço de crédito lê os dados do cliente, calcula o limite e grava o resultado. A equipe isola o cálculo em um método que recebe e devolve registros. Dezenas de testes desse cálculo rodam sem banco de dados.

**Dados que atravessam o sistema.** Informações recebidas pela rede ou enviadas a outro serviço costumam ser representadas por registros. Como não mudam, podem passar por várias camadas sem que alguém desconfie de uma alteração escondida.

**Versão da linguagem.** Um projeto parado no Java 8 não compila `record`. Antes de usar um recurso novo, verifica-se a versão configurada no projeto e no servidor. Atualizar é uma tarefa planejada, com testes, e não um efeito colateral de uma mudança pequena.
