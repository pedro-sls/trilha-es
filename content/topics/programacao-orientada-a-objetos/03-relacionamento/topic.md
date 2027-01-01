---
title: Relacionamento
summary: Como objetos se ligam por associação, agregação, composição e dependência, e como passar do diagrama UML para o código Java.
estimatedMinutes: 55
requires:
  - introducao-a-engenharia-de-software/modelagem-de-software
  - programacao-orientada-a-objetos/classe-e-objeto
references:
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
  - author: SANTOS, Rafael
    title: Introdução à programação orientada a objetos usando JAVA
    publisher: Elsevier
    year: 2013
---

## Explicação

Um pedido de uma loja tem um cliente, vários itens, e cada item se refere a um produto. Guardar tudo em uma única classe `Pedido`, com `nomeDoCliente`, `telefoneDoCliente`, `produto1`, `preco1`, `produto2`, repete dados e limita o número de itens. O melhor é ter uma classe para cada conceito e **ligar** os objetos entre si.

Em Java, ligar um objeto a outro é guardar uma referência em um atributo.

### Perguntas que definem um relacionamento

Antes de escrever o código, responda:

1. **Quantos?** Um pedido tem um cliente; um cliente pode ter muitos pedidos. Essa contagem é a **multiplicidade**. Em UML, escreve-se `1`, `0..1` (nenhum ou um), `*` (zero ou mais) ou `1..*` (um ou mais).
2. **Quem conhece quem?** O pedido precisa chegar ao cliente. O cliente precisa chegar aos pedidos? Se não, a ligação tem um sentido só. Isso é a **navegabilidade**.
3. **Um existe sem o outro?** Um produto continua existindo se o pedido for apagado. Um item de pedido, sozinho, não significa nada.

A terceira resposta separa os tipos de ligação:

| Relacionamento | Ideia                                                | Exemplo                    | Em UML                        |
| -------------- | ---------------------------------------------------- | -------------------------- | ----------------------------- |
| Associação     | Um objeto conhece o outro de forma duradoura         | Pedido e cliente           | Linha                         |
| Agregação      | Todo e partes, e as partes têm vida própria          | Turma e alunos             | Losango vazio do lado do todo |
| Composição     | Todo e partes, e as partes só existem dentro do todo | Pedido e itens             | Losango cheio do lado do todo |
| Dependência    | Um usa o outro de passagem                           | Relatório recebe um pedido | Linha tracejada com seta      |

A herança, outro relacionamento, tem um tópico próprio.

### Do diagrama para o código

O modelo do pedido fica assim:

```text
Pedido  1 <>-- 1..*  Item     (composição)
Pedido  *  --> 1     Cliente  (associação)
Item    *  --> 1     Produto  (associação)
```

A multiplicidade 1 vira um atributo simples. A multiplicidade `*` vira uma lista. Usaremos `ArrayList`, uma lista que cresce conforme a necessidade: `add` acrescenta, `size` devolve a quantidade, e o `for` percorre. `List<Item>` lê-se "lista de `Item`".

```java
// Loja.java
import java.util.ArrayList;
import java.util.List;

public class Loja {
    public static void main(String[] args) {
        Cliente ana = new Cliente("Ana");
        Produto caderno = new Produto("Caderno", 1500);
        Produto caneta = new Produto("Caneta", 250);

        Pedido pedido = new Pedido(ana);
        pedido.adicionar(caderno, 2);
        pedido.adicionar(caneta, 4);

        System.out.println(pedido.getCliente().getNome() + ": " + pedido.total());
    }
}

class Cliente {
    private final String nome;

    Cliente(String nome) {
        this.nome = nome;
    }

    String getNome() {
        return nome;
    }
}

class Produto {
    private final String nome;
    private final int precoEmCentavos;

    Produto(String nome, int precoEmCentavos) {
        this.nome = nome;
        this.precoEmCentavos = precoEmCentavos;
    }

    String getNome() {
        return nome;
    }

    int getPrecoEmCentavos() {
        return precoEmCentavos;
    }
}

class Item {
    private final Produto produto;
    private final int quantidade;

    Item(Produto produto, int quantidade) {
        this.produto = produto;
        this.quantidade = quantidade;
    }

    int subtotal() {
        return produto.getPrecoEmCentavos() * quantidade;
    }
}

class Pedido {
    private final Cliente cliente;
    private final List<Item> itens = new ArrayList<>();

    Pedido(Cliente cliente) {
        this.cliente = cliente;
    }

    void adicionar(Produto produto, int quantidade) {
        itens.add(new Item(produto, quantidade));
    }

    int total() {
        int soma = 0;
        for (Item item : itens) {
            soma += item.subtotal();
        }
        return soma;
    }

    Cliente getCliente() {
        return cliente;
    }
}
```

Saída:

```text
Ana: 4000
```

O código mostra a diferença entre os relacionamentos. O cliente e os produtos nascem **fora** do pedido e chegam por parâmetro. Já cada `Item` é criado **dentro** de `adicionar`: o pedido é dono dos itens, e ninguém de fora os recebe. Isso é composição.

Veja também quem calcula o quê. O pedido não busca preço e quantidade para multiplicar: ele pede o subtotal a cada item. Cada objeto trabalha com os dados que possui, e pedir ajuda ao objeto ligado se chama **delegação**.

### Não entregue a sua lista

Suponha que `Pedido` tivesse um método que devolve a lista de itens. Se ele devolver a própria referência, quem a receber pode chamar `clear()` e esvaziar o pedido. O `private` protege a variável, não o objeto apontado por ela. Devolva uma cópia que não aceita alterações:

```java
List<Item> getItens() {
    return List.copyOf(itens);
}
```

Tentar `pedido.getItens().clear()` agora interrompe o programa com `UnsupportedOperationException`, e o pedido continua intacto.

### Ligações nos dois sentidos

Às vezes os dois lados precisam se conhecer: o departamento lista os funcionários, e o funcionário informa o departamento. São duas referências que devem concordar. Se cada uma for alterada por um código diferente, em algum momento uma ficará desatualizada. Concentre a mudança em um só método:

```java
// Empresa.java
import java.util.ArrayList;
import java.util.List;

public class Empresa {
    public static void main(String[] args) {
        Departamento vendas = new Departamento("Vendas");
        Departamento suporte = new Departamento("Suporte");
        Funcionario bia = new Funcionario("Bia");

        vendas.admitir(bia);
        suporte.admitir(bia);
        System.out.println(bia.getDepartamento().getNome());
        System.out.println(vendas.quantidade() + " " + suporte.quantidade());
    }
}

class Departamento {
    private final String nome;
    private final List<Funcionario> funcionarios = new ArrayList<>();

    Departamento(String nome) {
        this.nome = nome;
    }

    void admitir(Funcionario funcionario) {
        Departamento anterior = funcionario.getDepartamento();
        if (anterior != null) {
            anterior.funcionarios.remove(funcionario);
        }
        funcionarios.add(funcionario);
        funcionario.setDepartamento(this);
    }

    int quantidade() {
        return funcionarios.size();
    }

    String getNome() {
        return nome;
    }
}

class Funcionario {
    private final String nome;
    private Departamento departamento;

    Funcionario(String nome) {
        this.nome = nome;
    }

    String getNome() {
        return nome;
    }

    Departamento getDepartamento() {
        return departamento;
    }

    void setDepartamento(Departamento departamento) {
        this.departamento = departamento;
    }
}
```

Saída:

```text
Suporte
0 1
```

O método `admitir` desfaz a ligação antiga e cria a nova nos dois lados. Aqui o departamento é uma agregação: se ele for extinto, a funcionária continua existindo. Como a manutenção é mais trabalhosa, use ligação nos dois sentidos só quando houver necessidade real.

### Em Python

O conceito é o mesmo: um atributo guarda outro objeto ou uma lista deles, como em `self.itens = []`. A lista deve ser criada no `__init__`, para que cada objeto tenha a sua.

## Erros comuns

### Guardar dados copiados em vez da referência

Pôr `nomeDoCliente` e `telefoneDoCliente` no pedido cria cópias. Quando o cliente troca de telefone, os pedidos ficam com o antigo. Guarde a referência ao `Cliente`. A exceção é o valor que deve ficar congelado, como o preço no momento da compra: nesse caso, copiar é a decisão correta.

### Esquecer de criar a lista

```java
private List<Item> itens;
```

O atributo vale `null`, e o primeiro `itens.add(...)` causa `NullPointerException`. Inicialize na declaração: `private final List<Item> itens = new ArrayList<>();`.

### Atualizar só um lado

Em uma ligação de dois sentidos, chamar apenas `funcionario.setDepartamento(vendas)` deixa o funcionário fora da lista de `vendas`. Faça as duas mudanças no mesmo método e use sempre esse método.

### Confundir "tem" com "é"

Um pedido **tem** itens, e um carro **tem** um motor: são relacionamentos com atributo. Usar herança nesses casos faria o pedido ser um tipo de item. Leia a frase em voz alta antes de escolher.

## No dia a dia das empresas

**Preço que muda depois da venda.** O `Item` só guarda a referência ao produto, e o preço do produto sobe. Ao reabrir um pedido antigo, o total aparece diferente do que foi pago. A correção é copiar o preço para o item na hora da compra. Decidir entre referenciar e copiar é uma conversa com quem conhece a regra do negócio.

**Do diagrama às tabelas.** A multiplicidade definida nas classes orienta o banco de dados. Um pedido com muitos itens vira duas tabelas, em que cada linha de item guarda o código do pedido.

**Apagar com segurança.** A pessoa responsável pelo sistema pede para excluir um cliente. Saber se os pedidos são parte dele ou apenas estão ligados a ele decide se eles somem junto ou permanecem para a contabilidade.
