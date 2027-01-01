---
title: APIs e linguagens para consultas
summary: SQL, JPQL, consultas derivadas e construtores de consulta, com parâmetros seguros, projeções e paginação.
estimatedMinutes: 60
requires:
  - banco-de-dados-1/consultas-simples
  - programacao-para-web-3/mapeamento-objeto-relacional
references:
  - author: KEITH, Mike; SCHINCARIOL, Merrick; KEITH, Jeremy
    title: "Pro JPA 2: mastering the Java Persistence API"
    publisher: Apress
    year: 2009
  - author: LEONARD, Anghel
    title: "Spring Boot Persistence Best Practices: Optimize Java Persistence Performance in Spring Boot Applications"
    publisher: Apress
    year: 2020
---

## Explicação

A tela de pedidos de uma loja pede: "os 20 pedidos pagos mais recentes, com o nome do cliente, filtrando por parte do nome se o usuário digitar algo". Você pode escrever essa consulta em SQL, em uma linguagem do ORM ou montando objetos em código. As ferramentas mudam, mas as três perguntas de projeto são as mesmas: como passar valores com segurança, quais dados trazer e quantos de cada vez.

### Os níveis de abstração

**SQL** fala de tabelas e colunas e dá acesso a tudo o que o banco oferece. Em Node.js, uma biblioteca de acesso envia o texto e os valores separados:

```javascript
const { rows } = await db.query(
  "SELECT id, total FROM pedido WHERE status = $1 ORDER BY criado_em DESC",
  ["pago"],
);
```

**JPQL**, a linguagem de consultas da JPA, tem aparência de SQL, mas fala de entidades e campos. O provedor a traduz para o SQL do banco em uso:

```java
List<Pedido> pedidos = em.createQuery(
        "SELECT p FROM Pedido p WHERE p.status = :status ORDER BY p.criadoEm DESC", Pedido.class)
    .setParameter("status", Status.PAGO)
    .getResultList();
```

`Pedido` é a classe, e `criadoEm` é o campo Java. Para passar pela associação, escreve-se `p.cliente.nome`, e a junção é gerada.

**Consultas derivadas** do Spring Data criam a consulta a partir do nome do método:

```java
interface PedidoRepository extends JpaRepository<Pedido, Long> {
    List<Pedido> findByStatusOrderByCriadoEmDesc(Status status);
}
```

São ótimas para filtros curtos. Quando o nome vira uma frase longa, escreva a consulta com `@Query`.

**Construtores de consulta** montam a consulta por chamadas de método. A JPA tem a Criteria API, e no Node.js há várias bibliotecas do tipo. Eles se destacam quando os filtros variam, porque juntar pedaços de texto é fácil de errar.

| Situação                                  | Boa escolha            |
| ----------------------------------------- | ---------------------- |
| Filtro fixo por um ou dois campos         | Consulta derivada      |
| Consulta fixa com junções entre entidades | JPQL                   |
| Filtros opcionais combinados              | Construtor de consulta |
| Relatório, recursos específicos do banco  | SQL                    |

### Valores entram como parâmetros

Nunca junte ao texto da consulta algo que veio de fora. Veja o que acontece:

```javascript
function consultaInsegura(nome) {
  return `SELECT id FROM cliente WHERE nome = '${nome}'`;
}
console.log(consultaInsegura("x' OR '1'='1"));
```

```text
SELECT id FROM cliente WHERE nome = 'x' OR '1'='1'
```

A condição passou a ser verdadeira para todas as linhas. O dado virou parte do comando: é a **injeção de SQL**. Com parâmetros, a estrutura da consulta é definida antes, e o valor é tratado só como valor, seja qual for o conteúdo. O mesmo risco existe em JPQL montada por concatenação. Usar ORM não protege quem concatena.

Parâmetros servem para **valores**. Nome de coluna e direção da ordenação fazem parte da estrutura e não podem ser parâmetros. Quando o usuário escolhe a ordenação, use uma **lista de permitidos**:

```javascript
const ORDENACOES = new Map([
  ["recentes", "criado_em DESC, id DESC"],
  ["maior-valor", "total DESC, id DESC"],
]);

function montarBusca({ nome, ordem }) {
  const valores = ["pago"];
  let sql = "SELECT id, total FROM pedido WHERE status = $1";
  if (nome) {
    valores.push(`%${nome}%`);
    sql += " AND nome_cliente ILIKE $" + valores.length;
  }
  sql += ` ORDER BY ${ORDENACOES.get(ordem) ?? ORDENACOES.get("recentes")} LIMIT 20`;
  return { sql, valores };
}

console.log(montarBusca({ nome: "ana", ordem: "id; DROP TABLE pedido" }).sql);
```

```text
SELECT id, total FROM pedido WHERE status = $1 AND nome_cliente ILIKE $2 ORDER BY criado_em DESC, id DESC LIMIT 20
```

A entrada maliciosa não corresponde a nenhuma opção e é ignorada. O texto do usuário nunca chega ao SQL, somente um dos trechos escritos por você. `ILIKE`, do PostgreSQL, funciona como `LIKE`, mas não diferencia maiúsculas de minúsculas.

### Projeção: traga só o que vai usar

**Projeção** é a escolha das colunas do resultado. Uma lista que mostra número, cliente e total não precisa de entidades completas. Em JPQL, dá para construir um DTO direto:

```java
public record ResumoPedido(Long id, String cliente, BigDecimal total) {}
```

```text
SELECT new com.loja.ResumoPedido(p.id, p.cliente.nome, p.total)
FROM Pedido p WHERE p.status = :status
```

O resultado não é gerenciado pelo contexto de persistência, o que é adequado para leitura. Carregue entidades quando for alterá-las.

### Agregação e junções

Totais devem ser calculados no banco. Trazer todas as linhas para somar na aplicação desperdiça rede e memória. Cuidado com a junção externa: para listar também quem não tem pedidos, a condição sobre o pedido fica no `ON`.

```sql
SELECT c.nome, COUNT(p.id) AS pagos
FROM cliente c
LEFT JOIN pedido p ON p.cliente_id = c.id AND p.status = 'pago'
GROUP BY c.id, c.nome
ORDER BY c.nome;
```

Se `p.status = 'pago'` estivesse no `WHERE`, os clientes sem pedidos sumiriam, porque neles `p.status` é nulo. E `COUNT(p.id)` conta zero para eles, enquanto `COUNT(*)` contaria a própria linha do cliente.

### Paginação

Uma lista sem limite funciona no teste e derruba a tela com o crescimento da tabela. Há duas técnicas:

- **Por deslocamento**: `LIMIT 20 OFFSET 40` traz a terceira página. É simples e permite pular para qualquer página. O banco, porém, percorre e descarta as linhas anteriores, então páginas distantes são lentas. E, se entrar um pedido novo entre duas páginas, um item pode aparecer repetido.
- **Por cursor** (_keyset_): a página seguinte começa depois do último item visto.

```sql
SELECT id, criado_em, total
FROM pedido
WHERE (criado_em, id) < ('2026-03-10 14:00:00', 981)
ORDER BY criado_em DESC, id DESC
LIMIT 20;
```

Com um índice em `(criado_em, id)`, o banco vai direto ao ponto. Em troca, não há como saltar para a página 57. Nos dois casos, a ordenação precisa terminar em uma coluna única, como `id`. Sem o desempate, pedidos com a mesma data podem trocar de lugar entre as páginas.

Em JPA, a paginação por deslocamento usa `setFirstResult` e `setMaxResults`. Evite combiná-la com `JOIN FETCH` de uma coleção: o limite conta pedidos, mas a junção devolve uma linha por item. A especificação não define o resultado, e o Hibernate anterior à versão 7.4 traz tudo e pagina na memória. Pagine primeiro os identificadores e depois busque os pedidos dessa página com seus itens.

## Erros comuns

### Achar que o ORM impede injeção

`em.createQuery("... WHERE p.nome = '" + nome + "'")` é tão vulnerável quanto SQL concatenado. O que protege é o parâmetro, `:nome` com `setParameter`.

### Usar nomes de tabela em JPQL

`SELECT p FROM tb_pedido p` falha porque a JPQL conhece `Pedido`, a entidade. Use o nome da classe e dos campos, com maiúsculas e minúsculas exatas.

### Filtrar na aplicação

```java
repository.findAll().stream().filter(p -> p.getStatus() == Status.PAGO).toList();
```

A tabela inteira é carregada para descartar quase tudo. O filtro pertence à consulta, onde pode usar um índice.

### Aceitar qualquer tamanho de página

Se o cliente puder pedir `limite=1000000`, a paginação não protege nada. Imponha um máximo no servidor.

## No dia a dia das empresas

**Busca com muitos filtros.** O painel de vendas permite combinar período, vendedor, status e cidade. A equipe usa um construtor de consulta e cobre com testes as combinações mais usadas, inclusive a de nenhum filtro.

**Ler o plano de execução.** Uma consulta demora seis segundos. O desenvolvedor copia o SQL gerado, executa com `EXPLAIN` e vê que a tabela é lida inteira. Um índice adequado resolve, sem mudar o código.

**Exportação pesada.** O cliente quer uma planilha com todos os pedidos do ano. Em vez de carregar tudo, a rotina lê por cursor, em blocos, e grava o arquivo aos poucos, com consumo de memória estável.
