---
title: Planejamento, uso e avaliação de índices
summary: Como um índice acelera buscas, quanto ele custa e como decidir quais criar a partir das consultas reais.
estimatedMinutes: 60
requires:
  - algoritmos-e-estruturas-de-dados/arvores-binarias
  - algoritmos-e-estruturas-de-dados/hashing
  - banco-de-dados-2/reescrita-de-consultas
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

Para achar uma palavra em um livro de 800 páginas, você pode folhear tudo ou ir ao índice remissivo, que está em ordem alfabética e aponta para as páginas. O índice de um banco faz o mesmo: é uma estrutura **separada da tabela**, ordenada, que leva às linhas sem ler todas.

Vamos a uma tabela grande o bastante para fazer diferença:

```sql
CREATE TABLE pedido (
  id         integer PRIMARY KEY,
  cliente_id integer NOT NULL,
  criado_em  date NOT NULL,
  situacao   text NOT NULL,
  email      text NOT NULL
);

INSERT INTO pedido
SELECT n, n % 5000, DATE '2025-01-01' + n % 500,
       CASE WHEN n % 100 = 0 THEN 'aberto' ELSE 'entregue' END,
       'Pessoa' || n || '@exemplo.com'
FROM generate_series(1, 200000) AS n;

ANALYZE pedido;
```

```sql
EXPLAIN SELECT * FROM pedido WHERE cliente_id = 77;
```

O plano mostra leitura completa: 200 mil linhas lidas para devolver 40. Em tabelas grandes, o PostgreSQL pode dividir a leitura entre processos, e ela aparece como `Parallel Seq Scan`. Com um índice:

```sql
CREATE INDEX pedido_cliente ON pedido (cliente_id);
EXPLAIN SELECT * FROM pedido WHERE cliente_id = 77;
```

O plano agora cita `pedido_cliente`, e só os blocos necessários são lidos. Você pode ver `Index Scan` ou `Bitmap Index Scan`. No segundo, o SGBD primeiro anota no índice quais blocos interessam e depois os lê na ordem em que estão na tabela.

### Como funciona a árvore B+

O tipo padrão na maioria dos SGBDs é a **árvore B+**, que muitos deles chamam só de B-tree. Os valores ficam ordenados nas folhas, e os níveis de cima dizem para que lado seguir. Cada nó guarda centenas de valores, então poucos níveis bastam para milhões de linhas. Se cada nó aponta para 300 outros, três níveis já alcançam $$300^3 = 27$$ milhões de entradas.

Por estar em ordem, a árvore serve para:

- igualdade: `cliente_id = 77`;
- intervalos: `criado_em >= '2025-03-01'`;
- ordenação: `ORDER BY criado_em`;
- começo de texto: `nome LIKE 'Mar%'`, dependendo da regra de comparação do banco.

### O que já vem pronto

`PRIMARY KEY` e `UNIQUE` criam um índice automaticamente, pois é com ele que o SGBD verifica repetições. A **chave estrangeira não** cria índice no PostgreSQL nem no SQLite. O MySQL, com o motor InnoDB, cria. Sem índice em `cliente_id`, excluir um cliente obriga o SGBD a ler todos os pedidos para saber se algum aponta para ele.

### Índices compostos

Um índice em `(cliente_id, criado_em)` é ordenado por cliente e, dentro de cada cliente, por data, como uma lista telefônica ordenada por sobrenome e nome.

| Condição                                        | O índice ajuda?                                        |
| ----------------------------------------------- | ------------------------------------------------------ |
| `cliente_id = 77`                               | Sim, usa a primeira coluna                             |
| `cliente_id = 77 AND criado_em >= '2025-03-01'` | Sim, usa as duas                                       |
| `cliente_id = 77 ORDER BY criado_em DESC`       | Sim, e dispensa a ordenação                            |
| `criado_em >= '2025-03-01'`                     | Em geral, pouco: as datas estão espalhadas por cliente |

A regra prática: primeiro as colunas comparadas com **igualdade**, depois a de **intervalo** ou ordenação. O PostgreSQL, a partir da versão 18, consegue em alguns casos pular entre os valores da primeira coluna quando ela não está no filtro (_skip scan_). Isso ajuda quando ela tem poucos valores diferentes, mas não substitui um índice com a ordem certa.

Um índice em `(cliente_id, criado_em)` já atende às buscas só por `cliente_id`. Manter também um índice simples nessa coluna costuma ser desperdício.

### Seletividade

Um filtro é **seletivo** quando deixa passar poucas linhas. `situacao = 'entregue'` vale para 99% dos pedidos. Usar o índice significaria visitar quase todas as linhas, uma por uma e fora de ordem. O otimizador prefere ler a tabela inteira, e está certo:

```sql
CREATE INDEX pedido_situacao ON pedido (situacao);
EXPLAIN SELECT * FROM pedido WHERE situacao = 'entregue';
```

O plano continua sendo `Seq Scan`. Já `situacao = 'aberto'` atinge 1% das linhas, e o índice pode compensar.

### Índices parciais

Se as consultas só procuram pedidos abertos, para que indexar os entregues? O **índice parcial** cobre só parte das linhas:

```sql
DROP INDEX pedido_situacao;
CREATE INDEX pedido_aberto ON pedido (criado_em) WHERE situacao = 'aberto';
```

Ele tem 2 mil entradas no lugar de 200 mil. Só é usado quando a consulta inclui a condição `situacao = 'aberto'`. PostgreSQL e SQLite têm esse recurso, e o SQL Server o chama de índice filtrado. O MySQL não tem.

### Índices sobre expressões

A busca de e-mail sem diferenciar maiúsculas esconde a coluna em uma função. Se não dá para reescrever, indexe a própria expressão:

```sql
CREATE INDEX pedido_email_minusculo ON pedido (lower(email));
EXPLAIN SELECT id FROM pedido WHERE lower(email) = 'pessoa42@exemplo.com';
```

A consulta precisa usar a **mesma** expressão do índice.

### Índice que responde sozinho

Se todas as colunas pedidas estão no índice, o SGBD pode nem visitar a tabela. O plano mostra `Index Only Scan`. No PostgreSQL, `INCLUDE` acrescenta colunas só para esse fim, sem participar da ordem:

```sql
CREATE INDEX pedido_cliente_data ON pedido (cliente_id, criado_em) INCLUDE (situacao);
```

### O preço

Um índice não é gratuito:

- cada `INSERT` precisa atualizar **todos** os índices da tabela, menos os parciais cuja condição a linha não atende;
- `UPDATE` e `DELETE` também geram trabalho neles;
- ele ocupa disco e memória, às vezes tanto quanto a tabela.

Uma tabela que recebe muitos registros e quase não é consultada, como um histórico de eventos, deve ter poucos índices.

### Um método para decidir

1. Liste as consultas mais **frequentes** e as mais **lentas**, com dados reais de uso.
2. Observe as colunas em `WHERE`, `JOIN` e `ORDER BY`.
3. Proponha o menor conjunto de índices que atenda a várias consultas.
4. Crie, rode `EXPLAIN ANALYZE` e compare com a medida anterior.
5. Depois de algumas semanas, procure os que não são usados.

O PostgreSQL conta quantas vezes cada índice foi usado:

```sql
SELECT indexrelname, idx_scan
FROM pg_stat_user_indexes
WHERE relname = 'pedido'
ORDER BY idx_scan;
```

Contagem zero é uma pista, não uma sentença. O índice pode sustentar uma regra `UNIQUE` ou servir a um relatório anual, e a contagem é por servidor: uma réplica de leitura tem a sua própria.

Em produção, `CREATE INDEX` comum impede gravações na tabela enquanto trabalha. `CREATE INDEX CONCURRENTLY` permite que elas continuem, mas demora mais e não pode ser executado dentro de uma transação.

## Erros comuns

### Indexar cada coluna separadamente

Cinco índices de uma coluna não equivalem a um composto adequado. O SGBD até consegue combinar alguns, com mais trabalho. E todos encarecem as gravações.

### Pôr a coluna de intervalo na frente

Em `(criado_em, cliente_id)`, para "cliente 77 desde março", o SGBD percorre todas as datas desde março, de todos os clientes. Com `cliente_id` na frente, vai direto ao trecho do cliente.

### Indexar e não verificar

Criar o índice e declarar o problema resolvido é apostar. A consulta pode não usá-lo, por causa de uma função na coluna, de tipos diferentes ou de baixa seletividade. O plano confirma.

### Culpar a falta de uso

Quando o otimizador ignora um índice, geralmente é porque ler a tabela é mais barato. Antes de tentar forçar, confira a seletividade e atualize as estatísticas com `ANALYZE`.

## No dia a dia das empresas

**Tela lenta depois do crescimento.** A lista de pedidos do cliente ficou lenta. O plano mostra leitura completa. Um índice em `(cliente_id, criado_em)` atende ao filtro e à ordenação, e entra por uma migração que o cria sem bloquear as gravações.

**Importação demorada.** Uma carga de milhões de linhas leva horas porque a tabela tem onze índices. A análise mostra que quatro nunca foram usados, e dois são cobertos por outros. Remover os seis acelera a carga sem prejudicar as telas.

**Exclusão que trava.** Apagar um usuário demora minutos. A causa é uma chave estrangeira sem índice em uma tabela enorme de registros, lida inteira a cada exclusão.
