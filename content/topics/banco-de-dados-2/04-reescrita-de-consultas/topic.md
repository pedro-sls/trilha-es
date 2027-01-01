---
title: Reescrita e melhoria de consultas
summary: Como descobrir por que uma consulta é lenta e reescrevê-la sem mudar o resultado.
estimatedMinutes: 60
requires:
  - banco-de-dados-2/subconsultas
references:
  - author: RAMAKRISHNAN, Raghu; GEHRKE, Johannes
    title: Sistemas de gerenciamento de banco de dados
    publisher: Artmed
    year: 2008
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
---

## Explicação

A tela de pedidos abria em um instante. Um ano depois, com 200 mil pedidos, demora vários segundos. Ninguém mexeu na consulta. O que mudou foi a quantidade de dados, e a forma como a consulta foi escrita obriga o SGBD a ler tudo. Melhorar uma consulta tem duas partes: **descobrir** onde está o trabalho e **reescrever** sem mudar a resposta.

### O que o otimizador faz

Você descreve o resultado, e o **otimizador** escolhe como obtê-lo. Ele gera planos equivalentes, estima o custo de cada um com base em estatísticas sobre os dados e fica com o mais barato. Ele já faz muitas reescritas sozinho, como aplicar filtros antes de junções. Por isso, trocar a ordem das tabelas em uma junção interna ou das condições no `WHERE` raramente muda algo.

O que ele não faz é adivinhar intenções. Se a consulta pede dados demais ou esconde a coluna dentro de uma função, o trabalho é seu.

### Ler um plano

Vamos criar uma tabela com 200 mil linhas geradas:

```sql
CREATE TABLE pedido (
  id         integer PRIMARY KEY,
  cliente_id integer NOT NULL,
  criado_em  timestamp NOT NULL,
  situacao   text NOT NULL,
  valor      numeric(10, 2) NOT NULL
);

INSERT INTO pedido
SELECT n, n % 5000,
       TIMESTAMP '2025-01-01' + n * INTERVAL '3 minutes',
       CASE WHEN n % 50 = 0 THEN 'aberto' ELSE 'entregue' END,
       (n % 300) + 10
FROM generate_series(1, 200000) AS n;

CREATE INDEX pedido_criado_em ON pedido (criado_em);
ANALYZE pedido;
```

`EXPLAIN` mostra o plano sem executar. `EXPLAIN ANALYZE` **executa** a consulta e mostra também os tempos e quantidades reais. Cuidado ao usá-lo com `UPDATE` ou `DELETE`: a alteração acontece, a menos que esteja em uma transação desfeita depois.

```sql
EXPLAIN SELECT * FROM pedido WHERE id = 42;
```

```text
Index Scan using pedido_pkey on pedido  (cost=0.42..8.44 rows=1 width=29)
  Index Cond: (id = 42)
```

Os números de custo variam entre versões e máquinas. O que interessa é a estrutura:

| No plano     | Significado                                   |
| ------------ | --------------------------------------------- |
| `Seq Scan`   | Lê a tabela inteira                           |
| `Index Scan` | Usa um índice para chegar às linhas           |
| `Index Cond` | Condição resolvida pelo índice                |
| `Filter`     | Condição testada linha a linha, depois de ler |
| `rows`       | Quantidade de linhas que o otimizador espera  |

Um `Seq Scan` não é necessariamente ruim. Em tabela pequena, ou quando a consulta precisa de boa parte das linhas, é o melhor caminho. O sinal de alerta é ler muito e aproveitar pouco.

No SQLite, o comando parecido é `EXPLAIN QUERY PLAN`, em que `SCAN` indica leitura completa e `SEARCH`, uso de índice.

### Reescrita 1: não esconder a coluna

Pedidos de 10 de março de 2025:

```sql
EXPLAIN SELECT id FROM pedido WHERE CAST(criado_em AS date) = DATE '2025-03-10';
```

Há um índice em `criado_em`, mas o plano lê a tabela inteira. O índice guarda `criado_em` em ordem, não o resultado do cálculo sobre ela. Deixe a coluna sozinha e mova o cálculo para o outro lado:

```sql
EXPLAIN SELECT id FROM pedido
WHERE criado_em >= TIMESTAMP '2025-03-10'
  AND criado_em < TIMESTAMP '2025-03-11';
```

Agora o plano usa `pedido_criado_em`. O intervalo com `>=` e `<` também evita o problema de `BETWEEN` com horários, que incluiria a meia-noite do dia seguinte.

O mesmo vale para `valor * 1.1 > 100`, que vira `valor > 100 / 1.1`, e para `LIKE '%texto'`: sem saber o começo, um índice comum não ajuda.

### Reescrita 2: agregar antes de juntar

Uma consulta com `cliente`, `pedido` e `pagamento` multiplica linhas quando há vários pedidos e vários pagamentos por cliente. Além de somar errado, gera um resultado intermediário enorme. Agregue cada lado antes:

```sql
CREATE TABLE cliente (id integer PRIMARY KEY, nome text NOT NULL);
CREATE TABLE pagamento (id integer PRIMARY KEY, cliente_id integer NOT NULL, valor integer NOT NULL);
INSERT INTO cliente VALUES (1, 'Ana'), (2, 'Bento');
INSERT INTO pagamento VALUES (1, 1, 100), (2, 1, 50);
```

```sql
WITH pedidos AS (
  SELECT cliente_id, COUNT(*) AS quantidade
  FROM pedido
  GROUP BY cliente_id
), pagamentos AS (
  SELECT cliente_id, SUM(valor) AS total
  FROM pagamento
  GROUP BY cliente_id
)
SELECT c.nome,
       COALESCE(pe.quantidade, 0) AS pedidos,
       COALESCE(pa.total, 0) AS pago
FROM cliente AS c
LEFT JOIN pedidos AS pe ON pe.cliente_id = c.id
LEFT JOIN pagamentos AS pa ON pa.cliente_id = c.id
ORDER BY c.id;
```

```text
nome | pedidos | pago
Ana | 40 | 150
Bento | 40 | 0
```

Cada CTE tem no máximo uma linha por cliente, e a junção não multiplica nada. Se a tela mostra só alguns clientes, filtre também dentro das CTEs, para não agregar a tabela toda à toa.

### Reescrita 3: subconsulta no SELECT

```sql
SELECT c.nome,
       (SELECT COUNT(*) FROM pedido AS p WHERE p.cliente_id = c.id) AS pedidos
FROM cliente AS c;
```

A contagem é refeita para cada cliente. Com dois clientes e um índice em `cliente_id`, é ótima. Com 50 mil clientes na listagem, a versão agregada costuma ganhar. Não há regra única: depende de quantas linhas a consulta externa devolve. Meça as duas.

### Reescrita 4: testar existência sem contar

`(SELECT COUNT(*) FROM pedido WHERE cliente_id = 1) > 0` pode contar tudo para depois comparar com zero. `EXISTS (SELECT 1 FROM pedido WHERE cliente_id = 1)` pode parar na primeira linha encontrada.

### Reescrita 5: paginar por posição

`LIMIT 20 OFFSET 100000` lê 100.020 linhas e joga fora 100 mil. Quanto mais longe a página, mais lenta. A **paginação por chave** guarda o último item visto e continua dali:

```sql
SELECT id, criado_em
FROM pedido
WHERE (criado_em, id) > (TIMESTAMP '2025-03-10 00:00:00', 32640)
ORDER BY criado_em, id
LIMIT 3;
```

```text
id | criado_em
32641 | 2025-03-10 00:03:00
32642 | 2025-03-10 00:06:00
32643 | 2025-03-10 00:09:00
```

A comparação entre pares funciona como a ordem alfabética: compara o primeiro valor e, em caso de empate, o segundo. O `id` desempata pedidos criados no mesmo instante. Em troca, não dá para pular direto para a página 500.

### Pedir menos

- Liste só as colunas que usa. `SELECT *` pode trazer textos grandes e impedir o uso de alguns índices como única fonte.
- Filtre no banco, não no programa.
- Troque uma consulta por item de uma lista por uma consulta só, com `JOIN` ou `IN`.
- Troque `UNION` por `UNION ALL` quando não houver repetição a eliminar.

### Um método de trabalho

1. Reproduza a lentidão com uma quantidade realista de dados.
2. Guarde o resultado atual, para comparar depois.
3. Leia o plano e ache a etapa mais cara, ou aquela em que o número real de linhas difere muito do estimado.
4. Mude **uma** coisa.
5. Meça de novo e confira se o resultado é idêntico.

Se as estimativas estiverem muito erradas, as estatísticas podem estar velhas. `ANALYZE` as atualiza.

## Erros comuns

### Otimizar com poucos dados

Com cem linhas, tudo é rápido e o plano nem usa índices. A conclusão tirada nesse teste não vale para um milhão. Gere dados na escala esperada.

### Mudar o resultado sem perceber

Trocar `LEFT JOIN` por `JOIN` acelera e elimina linhas. Trocar `IN` por `JOIN` pode duplicá-las. Compare os dois resultados com `EXCEPT ALL` nos dois sentidos antes de publicar.

### Seguir regras decoradas

"Subconsulta é sempre mais lenta que junção" e "`EXISTS` é sempre melhor que `IN`" já não valem em geral, pois o otimizador moderno costuma tratar várias formas da mesma maneira. O plano é que responde, para o seu SGBD e os seus dados.

### Resolver com índice o que é excesso de pedido

Se a tela carrega 50 mil linhas para mostrar 20, nenhum índice resolve. Primeiro diminua o que é pedido.

## No dia a dia das empresas

**A página 3.000.** Um robô percorre a listagem pública e chega a páginas muito distantes. As consultas com `OFFSET` alto ocupam o banco e deixam o sistema lento para todos. A troca para paginação por chave elimina o problema.

**Relatório das segundas-feiras.** Ele demora meia hora porque agrega três anos de dados para mostrar uma semana. O filtro de data estava na consulta externa, sobre uma CTE já agregada por mês. Filtrar antes de agregar resolve.

**Consulta lenta na revisão.** Em mudanças que tocam tabelas grandes, o time pede o `EXPLAIN` junto com o código. A conversa passa a ser sobre um plano real, e não sobre opiniões.
