---
title: Subconsultas
summary: Como usar o resultado de uma consulta dentro de outra, com valores, listas, EXISTS e WITH.
estimatedMinutes: 55
requires:
  - banco-de-dados-1/agregacao-e-agrupamento
  - banco-de-dados-2/juncoes-externas-e-recursivas
references:
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: RAMAKRISHNAN, Raghu; GEHRKE, Johannes
    title: Sistemas de gerenciamento de banco de dados
    publisher: Artmed
    year: 2008
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
---

## Explicação

"Quais produtos custam mais do que a média?" Para responder, você faria duas etapas: calcular a média e, com o número em mãos, filtrar os produtos. Anotar o número e colá-lo em outra consulta funciona uma vez. Amanhã os preços mudam. Uma **subconsulta** é uma consulta escrita dentro de outra, e permite fazer as duas etapas em um comando só.

```sql
CREATE TABLE produto (
  id        integer PRIMARY KEY,
  nome      text NOT NULL,
  categoria text NOT NULL,
  preco     integer NOT NULL
);

CREATE TABLE venda (
  id         integer PRIMARY KEY,
  produto_id integer REFERENCES produto (id),
  quantidade integer NOT NULL
);

INSERT INTO produto (id, nome, categoria, preco) VALUES
  (1, 'Caderno', 'papelaria', 20),
  (2, 'Caneta', 'papelaria', 4),
  (3, 'Mouse', 'informática', 80),
  (4, 'Teclado', 'informática', 120),
  (5, 'Mochila', 'acessórios', 150);

INSERT INTO venda (id, produto_id, quantidade) VALUES
  (1, 1, 3), (2, 2, 10), (3, 3, 1), (4, 1, 2), (5, NULL, 1);
```

A venda 5 é de um serviço avulso, sem produto. Ela será importante adiante.

### Subconsulta escalar: um único valor

```sql
SELECT nome, preco
FROM produto
WHERE preco > (SELECT AVG(preco) FROM produto)
ORDER BY preco;
```

```text
nome | preco
Mouse | 80
Teclado | 120
Mochila | 150
```

A média é 374 dividido por 5, ou 74,8. A subconsulta entre parênteses devolve **uma linha e uma coluna**, e pode ser usada onde caberia um valor. Se devolver mais de uma linha, o PostgreSQL acusa erro. O SQLite usa a primeira, em silêncio. Se não devolver nenhuma, o valor é `NULL`.

### Lista de valores com IN

```sql
SELECT nome
FROM produto
WHERE id IN (SELECT produto_id FROM venda)
ORDER BY nome;
```

```text
nome
Caderno
Caneta
Mouse
```

O caderno teve duas vendas e aparece uma vez só. Com uma junção, apareceria duas. `IN` pergunta "está na lista?", e a resposta não depende de quantas vezes o valor aparece nela.

### EXISTS: há alguma linha?

```sql
SELECT p.nome
FROM produto AS p
WHERE EXISTS (
  SELECT 1
  FROM venda AS v
  WHERE v.produto_id = p.id AND v.quantidade >= 3
)
ORDER BY p.nome;
```

```text
nome
Caderno
Caneta
```

`EXISTS` é verdadeiro se a subconsulta devolver ao menos uma linha. O que ela seleciona não importa, por isso se costuma escrever `SELECT 1`.

Repare que a subconsulta usa `p.id`, da consulta de fora. Ela é **correlacionada**: seu significado depende da linha externa. Pense nela como refeita para cada produto, embora o otimizador, muitas vezes, encontre um caminho melhor.

### A armadilha do NOT IN

Quais produtos nunca foram vendidos? Parece simples:

```sql
SELECT nome
FROM produto
WHERE id NOT IN (SELECT produto_id FROM venda);
```

O resultado é **vazio**, embora Teclado e Mochila não tenham vendas. A culpa é da venda 5, com `produto_id` nulo. Para o teclado, a condição se expande assim:

```text
4 <> 1 AND 4 <> 2 AND 4 <> 3 AND 4 <> 1 AND 4 <> NULL
```

A última comparação dá desconhecido, e o conjunto também. O SGBD não pode afirmar que 4 não está na lista, pois há um item desconhecido nela. O `NOT EXISTS` não sofre desse mal:

```sql
SELECT p.nome
FROM produto AS p
WHERE NOT EXISTS (
  SELECT 1 FROM venda AS v WHERE v.produto_id = p.id
)
ORDER BY p.nome;
```

```text
nome
Mochila
Teclado
```

Para negações, prefira `NOT EXISTS`. Se usar `NOT IN`, garanta que a lista não tem nulos.

### Comparar com ALL e ANY

`preco > ALL (subconsulta)` exige ser maior que **todos** os valores. `preco > ANY (subconsulta)` exige ser maior que **pelo menos um**. `= ANY` equivale a `IN`. Em geral, `MAX` e `MIN` dizem o mesmo com mais clareza. O SQLite não tem `ANY` nem `ALL`.

### Correlacionada com agregação

Quais produtos são os mais caros **da sua categoria**?

```sql
SELECT p.categoria, p.nome, p.preco
FROM produto AS p
WHERE p.preco = (
  SELECT MAX(o.preco)
  FROM produto AS o
  WHERE o.categoria = p.categoria
)
ORDER BY p.categoria;
```

```text
categoria | nome | preco
acessórios | Mochila | 150
informática | Teclado | 120
papelaria | Caderno | 20
```

A mesma tabela aparece com dois apelidos. `p` é o produto em análise, e `o`, os concorrentes da mesma categoria. Se houver empate, os dois aparecem.

### Subconsulta no FROM

O resultado de uma consulta é uma tabela, então pode ficar no `FROM`. Isso permite agregar em duas etapas. Qual a média de vendas por produto, entre os vendidos?

```sql
SELECT ROUND(AVG(total), 2) AS media
FROM (
  SELECT produto_id, SUM(quantidade) AS total
  FROM venda
  WHERE produto_id IS NOT NULL
  GROUP BY produto_id
) AS por_produto;
```

```text
media
5.33
```

Os totais são 5, 10 e 1, e a média é 16 dividido por 3. Não dá para escrever `AVG(SUM(quantidade))` diretamente. O apelido no fim é obrigatório no MySQL e no PostgreSQL até a versão 15. É bom hábito sempre colocá-lo.

### WITH: dar nome às etapas

Subconsultas dentro de subconsultas são lidas de dentro para fora, o que cansa. `WITH` permite escrever na ordem em que se pensa:

```sql
WITH vendido AS (
  SELECT produto_id, SUM(quantidade) AS total
  FROM venda
  GROUP BY produto_id
)
SELECT p.nome, COALESCE(v.total, 0) AS total
FROM produto AS p
LEFT JOIN vendido AS v ON v.produto_id = p.id
ORDER BY total DESC, p.nome;
```

```text
nome | total
Caneta | 10
Caderno | 5
Mouse | 1
Mochila | 0
Teclado | 0
```

Cada etapa é chamada de **expressão de tabela comum**, ou CTE. Você pode definir várias, separadas por vírgula, e cada uma pode usar as anteriores.

### Qual forma usar

| Situação                            | Forma mais direta               |
| ----------------------------------- | ------------------------------- |
| Preciso de colunas das duas tabelas | `JOIN`                          |
| Só quero saber se existe ou não     | `EXISTS`, `NOT EXISTS`          |
| Comparar com um valor calculado     | Subconsulta escalar             |
| Agregar em etapas                   | `WITH` ou subconsulta no `FROM` |

Muitas vezes, duas formas dão o mesmo resultado, e o otimizador produz o mesmo plano. Escolha a mais fácil de ler e meça quando houver problema.

## Erros comuns

### Usar NOT IN com coluna que aceita nulo

O resultado fica vazio sem nenhuma mensagem, e parece que "não há casos". Troque por `NOT EXISTS`. Um único nulo inserido meses depois basta para quebrar uma consulta que funcionava.

### Comparar com = uma subconsulta de várias linhas

`WHERE id = (SELECT produto_id FROM venda)` pode funcionar nos testes, com uma venda só, e falhar em produção. Se podem vir várias linhas, use `IN`. Acrescentar `LIMIT 1` só para calar o erro escolhe uma linha qualquer.

### Esquecer a correlação

`WHERE EXISTS (SELECT 1 FROM venda)`, sem ligar à linha externa, pergunta se há **alguma** venda na tabela. A resposta é a mesma para todos os produtos, e todos aparecem.

### Errar o nome da coluna de dentro

Em `WHERE id IN (SELECT id_produto FROM ...)`, se a coluna não existe na tabela interna, mas existe na externa, o SGBD usa a de fora sem reclamar. Prefixe as colunas com o apelido da tabela dentro das subconsultas.

## No dia a dia das empresas

**Clientes inativos.** O pedido "quem não compra há seis meses" é uma negação. O time escreve `NOT EXISTS` com a data dentro da subconsulta. Assim entram também os clientes que nunca compraram, e alguém precisa confirmar se era essa a intenção.

**Consulta que ninguém entendia.** Um relatório com quatro níveis de subconsultas é reescrito com `WITH`. O resultado é o mesmo, mas cada etapa tem nome e pode ser testada sozinha. A próxima mudança leva minutos.

**Exclusão em lote.** Antes de apagar registros com `DELETE ... WHERE id IN (SELECT ...)`, a pessoa executa a subconsulta sozinha e confere a lista. É ela que decide o que será apagado.
