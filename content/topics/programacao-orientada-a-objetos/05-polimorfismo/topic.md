---
title: Polimorfismo
summary: Como a mesma chamada executa comportamentos diferentes conforme o objeto, e como isso substitui cadeias de decisões por tipo.
estimatedMinutes: 50
requires:
  - programacao-orientada-a-objetos/interface
  - programacao-orientada-a-objetos/heranca
references:
  - author: SIERRA, Kathy; BATES, Bert
    title: "Use a cabeça: Java"
    publisher: Alta Books
    year: 2007
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
---

## Explicação

Uma loja calcula o preço da entrega conforme a modalidade. A primeira versão usa um texto para indicar o tipo:

```java
int preco(String tipo, int kg) {
    if (tipo.equals("padrao")) {
        return 1000 + 200 * kg;
    } else if (tipo.equals("expressa")) {
        return 2500 + 300 * kg;
    }
    return 0;
}
```

Logo há outro `if` igual para calcular o prazo e mais um para escrever a etiqueta. Quando surge a retirada na loja, é preciso achar todos eles. Se um for esquecido, o programa segue com um valor errado, sem avisar.

O **polimorfismo** troca essa pergunta, "de que tipo você é?", por um pedido, "calcule o seu preço". Cada objeto responde do seu jeito.

### Uma chamada, vários comportamentos

```java
// Entregas.java
import java.util.List;

public class Entregas {
    public static void main(String[] args) {
        List<Entrega> opcoes = List.of(new Padrao(), new Expressa(), new Retirada());
        for (Entrega entrega : opcoes) {
            System.out.println(entrega.nome() + ": " + entrega.preco(3));
        }
    }
}

interface Entrega {
    String nome();

    int preco(int kg);
}

class Padrao implements Entrega {
    @Override
    public String nome() {
        return "Padrão";
    }

    @Override
    public int preco(int kg) {
        return 1000 + 200 * kg;
    }
}

class Expressa implements Entrega {
    @Override
    public String nome() {
        return "Expressa";
    }

    @Override
    public int preco(int kg) {
        return 2500 + 300 * kg;
    }
}

class Retirada implements Entrega {
    @Override
    public String nome() {
        return "Retirada";
    }

    @Override
    public int preco(int kg) {
        return 0;
    }
}
```

Saída, em centavos:

```text
Padrão: 1600
Expressa: 3400
Retirada: 0
```

A linha `entrega.preco(3)` está escrita uma vez e executa três métodos diferentes. Para incluir uma modalidade, você cria uma classe. O laço não muda, e o compilador obriga a classe nova a informar nome e preço.

Aqui o tipo comum é uma interface, mas uma superclasse, abstrata ou não, funciona do mesmo modo.

### Tipo da variável e tipo do objeto

Em `Entrega entrega = new Expressa();` há dois tipos em jogo:

| Tipo                   | Definido em          | Decide                                   |
| ---------------------- | -------------------- | ---------------------------------------- |
| Da variável: `Entrega` | Compilação           | Quais métodos podem ser chamados         |
| Do objeto: `Expressa`  | Execução, pelo `new` | Qual versão do método redefinido executa |

A escolha do método durante a execução, conforme o objeto, chama-se **ligação dinâmica**. Ela também vale dentro da superclasse: se um método herdado chama `preco`, executa a versão da subclasse do objeto.

A ligação dinâmica vale para métodos de objeto. Atributos e métodos `static` não são polimórficos: o que conta para eles é o tipo da variável ou da classe escrita no código.

### Redefinição não é sobrecarga

As duas palavras são parecidas, e os mecanismos são diferentes:

- **Redefinição** (_override_): a subclasse reescreve um método com o mesmo nome e os mesmos parâmetros. A escolha é na execução, pelo objeto.
- **Sobrecarga** (_overload_): há vários métodos com o mesmo nome e parâmetros diferentes. A escolha é na compilação, pelos tipos declarados dos argumentos.

```java
// Sobrecarga.java
public class Sobrecarga {
    static String descrever(Object valor) {
        return "objeto";
    }

    static String descrever(String valor) {
        return "texto";
    }

    public static void main(String[] args) {
        Object valor = "Olá";
        System.out.println(descrever("Olá"));
        System.out.println(descrever(valor));
        System.out.println(valor.toString());
    }
}
```

Saída:

```text
texto
objeto
Olá
```

Na segunda chamada, o objeto é um texto, mas a variável foi declarada como `Object`, e o compilador já escolheu a primeira versão. Na terceira, `toString` é redefinido em `String`, e vale o objeto.

### Quando for preciso saber o tipo

Uma variável `Entrega` não dá acesso a um método que só exista em `Expressa`. O operador `instanceof` testa a classe do objeto e, desde o Java 16, já cria uma variável do tipo certo:

```java
if (entrega instanceof Expressa expressa) {
    expressa.acionarMotoboy();
}
```

A forma antiga usa uma conversão explícita, `((Expressa) entrega).acionarMotoboy()`, que interrompe o programa com `ClassCastException` se o objeto for de outra classe.

Use isso com moderação. Uma sequência de `instanceof` é o `if` por tipo do começo do tópico, com outra roupa. Antes, pergunte se o comportamento não poderia ser um método da interface.

### Substituição sem surpresa

O polimorfismo só funciona se qualquer implementação puder ocupar o lugar do tipo comum sem quebrar quem a usa. Se todo o programa conta com um preço maior ou igual a zero, uma `Entrega` que devolve -1 para dizer "indisponível" compila, mas faz o total do pedido diminuir. Essa exigência é conhecida como **princípio da substituição de Liskov**. Na prática: respeite o que o tipo comum promete, e não só a assinatura dos métodos.

### Em Python

A chamada também escolhe o método pelo objeto. Não é preciso ter interface nem superclasse em comum:

```python
class Padrao:
    def preco(self, kg):
        return 1000 + 200 * kg

class Retirada:
    def preco(self, kg):
        return 0

print([entrega.preco(3) for entrega in [Padrao(), Retirada()]])
```

```text
[1600, 0]
```

Python não tem sobrecarga: um segundo `def` com o mesmo nome na classe substitui o primeiro. O teste de tipo é `isinstance(entrega, Padrao)`, com as mesmas ressalvas do `instanceof`.

## Erros comuns

### Manter um campo "tipo" ao lado das classes

Ter as classes `Padrao` e `Expressa` e ainda perguntar `if (entrega.tipo().equals("expressa"))` junta os defeitos das duas soluções. Leve o comportamento que varia para um método redefinido.

### Achar que a sobrecarga olha o objeto

Quem escreve `processar(Email e)` e `processar(Sms s)` e chama `processar(notificacao)`, com uma variável do tipo da interface, recebe um erro de compilação ou cai na versão mais geral. A sobrecarga usa o tipo declarado. Use um método redefinido em cada classe.

### Trocar por polimorfismo todo e qualquer if

Um `if (idade >= 18)` não é uma decisão por tipo e não pede duas classes. O polimorfismo compensa quando a mesma variação aparece em vários pontos ou quando novos casos surgem com frequência.

### Converter sem testar

`(Expressa) entrega` compila sempre que a conversão for possível em tese. Se o objeto for uma `Retirada`, o erro só aparece na execução. Teste com `instanceof` ou, melhor, elimine a necessidade da conversão.

## No dia a dia das empresas

**Novo parceiro sem mexer no núcleo.** Uma plataforma de vendas calcula fretes com várias transportadoras. Cada uma é uma classe com o mesmo contrato. Incluir mais uma é acrescentar uma classe com seus testes, sem tocar no cálculo do carrinho, que já está em produção.

**Relatórios em vários formatos.** O sistema exporta para PDF, planilha e texto. A tela chama `exportar(dados)` e não sabe qual formato está por trás. Um defeito na planilha é investigado em uma única classe.

**Retirada de um if gigante.** Uma equipe herda um método de centenas de linhas que decide tudo pelo tipo do contrato. A saída costuma ser gradual: escrever testes do comportamento atual, mover um tipo por vez para a própria classe e apagar cada ramo do `if` conforme ele fica vazio.
