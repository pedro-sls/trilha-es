---
title: Mapeamento objeto-relacional
summary: Por que objetos e tabelas não se encaixam sozinhos, como um ORM faz a tradução e quais custos ela esconde.
estimatedMinutes: 60
requires:
  - programacao-orientada-a-objetos/heranca
  - banco-de-dados-1/modelo-relacional
  - programacao-para-web-3/arquiteturas-de-aplicacoes-web
references:
  - author: KEITH, Mike; SCHINCARIOL, Merrick; KEITH, Jeremy
    title: "Pro JPA 2: mastering the Java Persistence API"
    publisher: Apress
    year: 2009
  - author: HECKLER, Mark
    title: "Spring Boot: up and running: building cloud native Java and Kotlin applications"
    publisher: O'Reilly
    year: 2021
  - author: LEONARD, Anghel
    title: "Spring Boot Persistence Best Practices: Optimize Java Persistence Performance in Spring Boot Applications"
    publisher: Apress
    year: 2020
---

## Explicação

No código, um pedido é um objeto com uma lista de itens. No banco, são duas tabelas, e uma consulta que junta as duas devolve linhas repetidas:

| pedido_id | cliente | item_id | produto | quantidade |
| --------- | ------- | ------- | ------- | ---------- |
| 1         | Ana     | 10      | Caneta  | 3          |
| 1         | Ana     | 11      | Caderno | 1          |
| 2         | Bruno   | 12      | Lápis   | 5          |

Três linhas, mas dois pedidos. Alguém precisa transformar linhas em objetos e objetos em comandos SQL. O **mapeamento objeto-relacional** é a descrição dessa correspondência, e um **ORM** (_object-relational mapper_) é a biblioteca que a executa.

### O descasamento entre os dois modelos

A dificuldade de encaixar os dois mundos é chamada de **descasamento de impedância**. Ela aparece em pontos específicos:

| Aspecto            | Objetos                                  | Tabelas                                       |
| ------------------ | ---------------------------------------- | --------------------------------------------- |
| Identidade         | Mesmo endereço na memória                | Mesma chave primária                          |
| Associação         | Referência com direção: `pedido.itens`   | Chave estrangeira, consultável dos dois lados |
| Muitos para muitos | Uma lista em cada objeto                 | Uma terceira tabela                           |
| Herança            | Subclasses                               | Não existe no modelo relacional básico        |
| Granularidade      | Um objeto `Endereco` dentro de `Cliente` | Colunas na própria tabela `cliente`           |
| Navegação          | Seguir referências, uma por vez          | Juntar conjuntos em uma consulta              |

### Fazendo à mão

Para entender o que a biblioteca faz, escreva uma vez o caminho das linhas para os objetos:

```javascript
function montarPedidos(linhas) {
  const pedidos = new Map();
  for (const linha of linhas) {
    if (!pedidos.has(linha.pedido_id)) {
      pedidos.set(linha.pedido_id, {
        id: linha.pedido_id,
        cliente: linha.cliente,
        itens: [],
      });
    }
    pedidos
      .get(linha.pedido_id)
      .itens.push({ id: linha.item_id, produto: linha.produto });
  }
  return [...pedidos.values()];
}

const pedidos = montarPedidos([
  { pedido_id: 1, cliente: "Ana", item_id: 10, produto: "Caneta" },
  { pedido_id: 1, cliente: "Ana", item_id: 11, produto: "Caderno" },
  { pedido_id: 2, cliente: "Bruno", item_id: 12, produto: "Lápis" },
]);
console.log(pedidos.length, pedidos[0].itens.length);
```

```text
2 2
```

O `Map` indexado pela chave primária resolve a questão da identidade: a mesma linha de `pedido` vira sempre o mesmo objeto.

### Declarando o mapeamento com JPA

Em Java, a especificação **JPA** (hoje chamada Jakarta Persistence) define anotações para declarar a correspondência, e bibliotecas como o Hibernate a implementam. Uma classe mapeada é uma **entidade**:

```java
@Entity
@Table(name = "pedido")
public class Pedido {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "cliente", nullable = false)
    private String cliente;

    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Item> itens = new ArrayList<>();

    protected Pedido() {}

    public Pedido(String cliente) {
        this.cliente = cliente;
    }

    public void adicionar(Item item) {
        itens.add(item);
        item.setPedido(this);
    }

    // getters omitidos
}

@Entity
@Table(name = "item")
public class Item {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String produto;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "pedido_id")
    private Pedido pedido;

    protected Item() {}

    public Item(String produto) {
        this.produto = produto;
    }

    void setPedido(Pedido pedido) {
        this.pedido = pedido;
    }
}
```

Leia as partes que mais causam dúvida:

- O construtor sem parâmetros é exigido pela JPA, que cria o objeto e depois preenche os campos.
- `@ManyToOne` com `@JoinColumn` fica na classe cuja tabela tem a chave estrangeira. Esse é o **lado dono** da associação, o que grava `pedido_id`.
- `mappedBy = "pedido"` diz que `itens` é o lado inverso: apenas reflete o campo `pedido` de `Item`.
- `adicionar` atualiza os dois lados, porque a biblioteca não sincroniza a lista e a referência por você.
- `cascade` propaga operações do pedido para os itens. `orphanRemoval` apaga do banco o item retirado da lista. Use os dois só quando a parte não existe sem o todo.

No ecossistema Node.js há bibliotecas com a mesma função, e também **construtores de consulta**, que geram SQL sem gerenciar objetos. O conceito é o mesmo: metadados que ligam campos a colunas.

### Herança

Suponha `Pagamento` com as subclasses `Pix` e `Boleto`. A JPA oferece três estratégias:

- **Tabela única** (`SINGLE_TABLE`): tudo em uma tabela, com uma coluna que indica o tipo. Consultas rápidas, mas as colunas exclusivas de cada subclasse precisam aceitar `NULL`.
- **Tabelas ligadas** (`JOINED`): uma tabela para a parte comum e uma por subclasse. Mantém `NOT NULL`, ao custo de junções.
- **Tabela por classe concreta** (`TABLE_PER_CLASS`): cada subclasse repete as colunas comuns. Consultar todos os pagamentos exige unir as tabelas.

### Carregamento e o problema N+1

Ao buscar um pedido, os itens devem vir juntos? No carregamento **ansioso** (_eager_), sim. No **preguiçoso** (_lazy_), a consulta dos itens só acontece quando o código acessa a lista. Na JPA, o padrão é preguiçoso para `@OneToMany` e `@ManyToMany`, e ansioso para `@ManyToOne` e `@OneToOne`. Por isso é comum declarar `LAZY` explicitamente nos dois últimos.

O modo preguiçoso tem uma armadilha. Este trecho parece inocente:

```java
List<Pedido> pedidos = em.createQuery("SELECT p FROM Pedido p", Pedido.class).getResultList();
for (Pedido p : pedidos) {
    System.out.println(p.getItens().size());
}
```

A primeira linha faz 1 consulta. Cada volta do laço faz mais uma. Com 100 pedidos, são 101 consultas: é o **problema N+1**. Tornar tudo ansioso não é a solução, porque passaria a carregar itens até onde ninguém os usa, e consultas JPQL ainda podem disparar as buscas adicionais. A saída é pedir, na consulta que precisa, os dados juntos:

```java
em.createQuery("SELECT DISTINCT p FROM Pedido p LEFT JOIN FETCH p.itens", Pedido.class)
```

Sem `DISTINCT`, a especificação prevê que o mesmo pedido apareça no resultado uma vez por item. Desde a versão 6, o Hibernate já remove essas repetições.

### Quando o ORM ajuda e quando atrapalha

O ORM economiza código repetitivo em telas de cadastro e em regras que carregam poucos objetos, mudam e gravam. Para relatórios e atualizações em massa, trazer milhares de objetos à memória é desperdício: `UPDATE` direto e consultas que devolvem só as colunas necessárias são melhores. Os dois estilos convivem no mesmo projeto. Usar ORM não dispensa saber SQL: é você quem precisa ler o SQL gerado quando a tela fica lenta.

## Erros comuns

### Atualizar só o lado inverso

```java
pedido.getItens().add(item);
```

O lado dono é `item.pedido`, que continua nulo. A chave estrangeira não é preenchida, e a gravação falha se a coluna for obrigatória. Use um método como `adicionar`, que ajusta os dois lados.

### Devolver a entidade como resposta da API

Com a associação nos dois sentidos, converter `Pedido` em JSON leva a `Item`, que leva de volta a `Pedido`, sem fim. Pior, colunas internas acabam expostas. Monte um objeto só com os campos da resposta, chamado de **DTO**.

### Usar cascata em associações entre objetos independentes

Se `Item` apontasse para uma entidade `Produto` com `CascadeType.ALL`, remover um item tentaria remover o produto do catálogo. A cascata deve ir do todo para a parte, nunca para algo compartilhado.

### Deixar o ORM decidir o esquema sozinho

O mapeamento não sabe de que índices suas consultas precisam nem conhece o volume de dados. Projete as tabelas, com chaves, restrições e índices, e mapeie as classes sobre elas.

## No dia a dia das empresas

**A tela que piora com o tempo.** A listagem de pedidos era instantânea no lançamento e hoje leva vários segundos. O registro de SQL mostra a mesma consulta repetida uma vez por pedido. Um `JOIN FETCH` com paginação bem planejada resolve, e a equipe passa a conferir a quantidade de consultas nos testes.

**Banco legado.** A tabela se chama `TB_CLI_01`, e as colunas têm abreviações. O mapeamento permite que o código use `Cliente.nome` sem renomear nada no banco, que outros sistemas também acessam.

**Relatório fora do ORM.** O fechamento mensal soma milhões de linhas. Em vez de carregar entidades, a equipe escreve uma consulta SQL com `GROUP BY` e lê apenas os totais.
