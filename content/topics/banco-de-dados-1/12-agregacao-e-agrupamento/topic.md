---
title: Funções de agregação e agrupamento
summary: Como resumir muitas linhas em totais, médias e contagens, para a tabela toda ou por grupo.
estimatedMinutes: 50
requires:
  - banco-de-dados-1/consultas-simples
references:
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

Uma cafeteria registra cada venda. No fim da semana, a dona não quer ver oitocentas linhas. Ela quer saber quanto vendeu, qual foi o valor médio e qual loja vendeu mais. São perguntas sobre **conjuntos** de linhas, não sobre uma linha.

```sql
CREATE TABLE venda (
  id       integer PRIMARY KEY,
  loja     text NOT NULL,
  produto  text NOT NULL,
  valor    numeric(8, 2) NOT NULL,
  gorjeta  numeric(8, 2)
);

INSERT INTO venda (id, loja, produto, valor, gorjeta) VALUES
  (1, 'Centro', 'café', 6.00, 1.00),
  (2, 'Centro', 'bolo', 12.00, NULL),
  (3, 'Centro', 'café', 6.00, 3.00),
  (4, 'Praia', 'café', 8.00, NULL),
  (5, 'Praia', 'suco', 10.00, 2.00),
  (6, 'Serra', 'café', 7.00, NULL);
```

### Funções de agregação

Uma **função de agregação** recebe os valores de várias linhas e devolve um só:

| Função          | Resultado                                     |
| --------------- | --------------------------------------------- |
| `COUNT(*)`      | Quantidade de linhas                          |
| `COUNT(coluna)` | Quantidade de valores **não nulos** da coluna |
| `SUM(coluna)`   | Soma                                          |
| `AVG(coluna)`   | Média                                         |
| `MIN(coluna)`   | Menor valor                                   |
| `MAX(coluna)`   | Maior valor                                   |

```sql
SELECT COUNT(*) AS vendas, SUM(valor) AS total, MAX(valor) AS maior
FROM venda;
```

```text
vendas | total | maior
6 | 49.00 | 12.00
```

Seis linhas entraram, uma saiu. O `WHERE` age antes, escolhendo as linhas que entram na conta:

```sql
SELECT COUNT(*) AS cafes, SUM(valor) AS total
FROM venda
WHERE produto = 'café';
```

```text
cafes | total
4 | 27.00
```

### Nulos nas agregações

Com exceção de `COUNT(*)`, as funções **ignoram** os nulos:

```sql
SELECT COUNT(*) AS linhas,
       COUNT(gorjeta) AS com_gorjeta,
       ROUND(AVG(gorjeta), 2) AS media,
       ROUND(AVG(COALESCE(gorjeta, 0)), 2) AS media_geral
FROM venda;
```

```text
linhas | com_gorjeta | media | media_geral
6 | 3 | 2.00 | 1.00
```

`AVG(gorjeta)` divide 6 por 3, a quantidade de gorjetas informadas. `AVG(COALESCE(gorjeta, 0))` divide 6 por 6. As duas contas estão certas e respondem a perguntas diferentes: "entre quem deu gorjeta, qual a média?" e "quanto se recebe de gorjeta por venda?".

Outra surpresa: sobre nenhuma linha, `COUNT` devolve 0, mas `SUM`, `AVG`, `MIN` e `MAX` devolvem `NULL`. Para obter 0, use `COALESCE(SUM(valor), 0)`.

### Contar valores diferentes

`COUNT(DISTINCT coluna)` conta valores sem repetição:

```sql
SELECT COUNT(produto) AS itens, COUNT(DISTINCT produto) AS produtos
FROM venda;
```

```text
itens | produtos
6 | 3
```

### GROUP BY: um resultado por grupo

Para saber o total de **cada loja**, separe as linhas em grupos:

```sql
SELECT loja, COUNT(*) AS vendas, SUM(valor) AS total
FROM venda
GROUP BY loja
ORDER BY total DESC;
```

```text
loja | vendas | total
Centro | 3 | 24.00
Praia | 2 | 18.00
Serra | 1 | 7.00
```

Imagine a tabela sendo separada em montes, um por loja. Cada monte vira **uma linha** do resultado. Isso explica a principal regra do agrupamento: no `SELECT`, só podem aparecer as colunas do `GROUP BY` e funções de agregação. Pedir `produto` nessa consulta não tem resposta, porque o monte do Centro tem café e bolo, e só há uma linha para mostrar.

Com duas colunas, cada combinação que existir nos dados forma um grupo:

```sql
SELECT loja, produto, SUM(valor) AS total
FROM venda
GROUP BY loja, produto
ORDER BY loja, produto;
```

```text
loja | produto | total
Centro | bolo | 12.00
Centro | café | 12.00
Praia | café | 8.00
Praia | suco | 10.00
Serra | café | 7.00
```

Não há linha para bolo na Praia. O agrupamento só enxerga o que existe na tabela.

### HAVING: filtrar grupos

"Quais lojas venderam mais de 15?" O total só existe depois do agrupamento, então o `WHERE` não serve. Quem filtra grupos é o `HAVING`:

```sql
SELECT loja, SUM(valor) AS total
FROM venda
GROUP BY loja
HAVING SUM(valor) > 15
ORDER BY loja;
```

```text
loja | total
Centro | 24.00
Praia | 18.00
```

`WHERE` e `HAVING` podem estar juntos, cada um no seu momento:

```sql
SELECT loja, COUNT(*) AS cafes
FROM venda
WHERE produto = 'café'
GROUP BY loja
HAVING COUNT(*) >= 2;
```

```text
loja | cafes
Centro | 2
```

Primeiro, o `WHERE` mantém só os cafés. Depois, as linhas são agrupadas. Por fim, o `HAVING` mantém as lojas com ao menos dois.

A ordem lógica completa fica: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`.

Se a condição pode ser testada em cada linha, como `produto = 'café'`, coloque-a no `WHERE`. O grupo já nasce menor, e a intenção fica mais clara.

### Diferenças entre SGBDs

- **Colunas soltas.** `SELECT loja, produto, SUM(valor) ... GROUP BY loja` é recusado pelo PostgreSQL. O SQLite aceita e mostra o produto de uma linha qualquer do grupo. Nos exercícios, que usam SQLite, o fato de rodar não prova que a consulta está certa.
- **Apelido no HAVING.** O PostgreSQL não aceita `HAVING total > 15`. O MySQL e o SQLite aceitam. Repetir a função funciona em todos.
- **Média de inteiros.** `AVG` de uma coluna inteira devolve decimais no PostgreSQL e no SQLite. No SQL Server, o resultado é inteiro. Já `SUM(x) / COUNT(*)` com inteiros descarta a parte decimal nos três.

## Erros comuns

### Filtrar agregação no WHERE

`WHERE SUM(valor) > 15` gera erro, pois o filtro de linhas acontece antes de existir qualquer soma. Use `HAVING`.

### Agrupar por colunas demais

Diante do erro "a coluna deve aparecer no GROUP BY", é tentador acrescentar a coluna até a mensagem sumir. Agrupar por `loja, id` faz cada venda virar um grupo, e o "total por loja" deixa de existir. Pergunte primeiro: **uma linha do resultado representa o quê?** Esse é o seu `GROUP BY`.

### Usar COUNT(coluna) quando queria COUNT(\*)

`COUNT(gorjeta)` conta 3, não 6, porque três vendas não têm gorjeta. Para contar linhas, use `COUNT(*)`.

### Procurar quem tem o maior valor com MAX

`SELECT produto, MAX(valor) FROM venda` não diz qual produto é o mais caro no PostgreSQL: é erro. Para ver a linha do maior valor, ordene por `valor DESC` e use `LIMIT 1`, lembrando que pode haver empate.

## No dia a dia das empresas

**Painel de vendas.** Os números do topo de um painel são agregações: pedidos do dia, valor médio, clientes diferentes. Quando dois painéis discordam, quase sempre a diferença está no `WHERE`, como incluir ou não os cancelados, ou no tratamento dos nulos.

**Achar duplicados.** Antes de criar uma regra de unicidade no e-mail, o time procura repetições com `GROUP BY email HAVING COUNT(*) > 1`. A regra só pode ser criada quando a lista ficar vazia.

**Investigar erros.** Uma tabela de registros mostra falhas do dia. Contar por mensagem e ordenar da mais frequente para a menos frequente indica por onde começar a correção.
