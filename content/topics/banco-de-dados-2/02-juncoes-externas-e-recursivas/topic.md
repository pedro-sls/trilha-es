---
title: Junções externas e recursivas
summary: Como manter as linhas sem par em uma junção e percorrer hierarquias de qualquer profundidade.
estimatedMinutes: 60
requires:
  - banco-de-dados-1/produto-cartesiano-e-juncao
  - algoritmos-e-estruturas-de-dados/recursividade
  - banco-de-dados-2/operacoes-de-conjuntos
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

A gerente de uma empresa pede: "liste todos os setores e quantos funcionários há em cada um". Você escreve uma junção interna com `GROUP BY`, e o setor recém-criado, ainda vazio, não aparece. Ela pediu **todos**. Depois, faz outro pedido: "mostre toda a equipe abaixo da Marta, incluindo os subordinados dos subordinados". Quantas junções seriam necessárias? Não dá para saber de antemão.

Este tópico resolve os dois casos.

```sql
CREATE TABLE setor (
  id   integer PRIMARY KEY,
  nome text NOT NULL
);

CREATE TABLE funcionario (
  id       integer PRIMARY KEY,
  nome     text NOT NULL,
  setor_id integer REFERENCES setor (id),
  chefe_id integer REFERENCES funcionario (id)
);

INSERT INTO setor (id, nome) VALUES (1, 'Produto'), (2, 'Suporte'), (3, 'Jurídico');

INSERT INTO funcionario (id, nome, setor_id, chefe_id) VALUES
  (1, 'Marta', NULL, NULL),
  (2, 'João', 1, 1),
  (3, 'Bia', 1, 2),
  (4, 'Caio', 2, 1),
  (5, 'Lia', 1, 3);
```

### LEFT JOIN: manter tudo da esquerda

A **junção externa** mantém linhas que não encontraram par e completa com `NULL` as colunas do outro lado. No `LEFT JOIN`, a tabela preservada é a que vem **antes** da palavra `JOIN`:

```sql
SELECT s.nome AS setor, f.nome AS funcionario
FROM setor AS s
LEFT JOIN funcionario AS f ON f.setor_id = s.id
ORDER BY s.id, f.id;
```

```text
setor | funcionario
Produto | João
Produto | Bia
Produto | Lia
Suporte | Caio
Jurídico | NULL
```

O Jurídico aparece uma vez, com nulo no lugar do funcionário. Marta não aparece: ela não tem setor, e `funcionario` não é a tabela preservada.

### Contar com zeros

```sql
SELECT s.nome, COUNT(f.id) AS funcionarios
FROM setor AS s
LEFT JOIN funcionario AS f ON f.setor_id = s.id
GROUP BY s.id, s.nome
ORDER BY s.id;
```

```text
nome | funcionarios
Produto | 3
Suporte | 1
Jurídico | 0
```

O detalhe decisivo é `COUNT(f.id)`, e não `COUNT(*)`. O Jurídico tem **uma linha** no resultado da junção, preenchida com nulos. `COUNT(*)` contaria essa linha e responderia 1.

### Achar quem não tem par

Filtrando as linhas que ficaram com nulo, você obtém os setores vazios:

```sql
SELECT s.nome
FROM setor AS s
LEFT JOIN funcionario AS f ON f.setor_id = s.id
WHERE f.id IS NULL;
```

```text
nome
Jurídico
```

Teste uma coluna que nunca seria nula em uma linha real, como a chave primária. Só assim o nulo significa "não houve par".

### Condição no ON ou no WHERE

Na junção interna, tanto faz. Na externa, muda tudo. Queremos todos os setores e, se houver, os funcionários chefiados por Marta:

```sql
SELECT s.nome AS setor, f.nome AS funcionario
FROM setor AS s
LEFT JOIN funcionario AS f ON f.setor_id = s.id AND f.chefe_id = 1
ORDER BY s.id;
```

```text
setor | funcionario
Produto | João
Suporte | Caio
Jurídico | NULL
```

No `ON`, a condição decide **quem conta como par**. O setor permanece de qualquer forma. Se ela fosse para o `WHERE`, a linha do Jurídico seria testada depois da junção: `NULL = 1` dá desconhecido, e a linha é descartada. O `LEFT JOIN` passaria a se comportar como junção interna.

### RIGHT e FULL

- `RIGHT JOIN` preserva a tabela da direita. É um `LEFT JOIN` com as tabelas trocadas, e a maioria dos times usa só `LEFT` para facilitar a leitura.
- `FULL JOIN` preserva as duas. Serve para conferir listas que deveriam coincidir:

```sql
SELECT s.nome AS setor, f.nome AS funcionario
FROM setor AS s
FULL JOIN funcionario AS f ON f.setor_id = s.id
WHERE s.id IS NULL OR f.id IS NULL
ORDER BY f.id;
```

```text
setor | funcionario
NULL | Marta
Jurídico | NULL
```

O MySQL não tem `FULL JOIN`. O SQLite tem `RIGHT` e `FULL` desde a versão 3.39. A posição dos nulos na ordenação também varia: o PostgreSQL os coloca no fim em ordem crescente, e o SQLite, no começo.

### Hierarquias

`chefe_id` aponta para a própria tabela. Uma junção da tabela com ela mesma mostra um nível:

```sql
SELECT f.nome, c.nome AS chefe
FROM funcionario AS f
LEFT JOIN funcionario AS c ON c.id = f.chefe_id
ORDER BY f.id;
```

```text
nome | chefe
Marta | NULL
João | Marta
Bia | João
Caio | Marta
Lia | Bia
```

Para o chefe do chefe, seria outra junção, e assim por diante. Quando a profundidade é desconhecida, usamos uma consulta recursiva.

### WITH RECURSIVE

`WITH` dá nome a uma consulta, para usá-la em seguida. Com `RECURSIVE`, a consulta pode se referir ao próprio resultado:

```sql
WITH RECURSIVE equipe AS (
  SELECT id, nome, 1 AS nivel
  FROM funcionario
  WHERE id = 1

  UNION ALL

  SELECT f.id, f.nome, e.nivel + 1
  FROM funcionario AS f
  JOIN equipe AS e ON f.chefe_id = e.id
)
SELECT nome, nivel
FROM equipe
ORDER BY nivel, nome;
```

```text
nome | nivel
Marta | 1
Caio | 2
João | 2
Bia | 3
Lia | 4
```

Há duas partes, separadas por `UNION ALL`:

1. A **âncora** executa uma vez e dá o ponto de partida: Marta.
2. A **parte recursiva** executa repetidamente. Em cada rodada, `equipe` contém só as linhas **produzidas na rodada anterior**.

| Rodada | Linhas recebidas | Linhas produzidas |
| ------ | ---------------- | ----------------- |
| Âncora |                  | Marta             |
| 1      | Marta            | João, Caio        |
| 2      | João, Caio       | Bia               |
| 3      | Bia              | Lia               |
| 4      | Lia              | nenhuma           |

Quando uma rodada não produz nada, a execução termina. É um laço cuja condição de parada é "acabaram as linhas novas".

Para subir na hierarquia, inverta a ligação: parta de Lia e junte com `f.id = e.chefe_id`, levando `chefe_id` na consulta.

### Ciclos

Se um erro de cadastro fizer Marta ter Lia como chefe, a recursão dá voltas e nunca acaba. Duas proteções:

- usar `UNION` no lugar de `UNION ALL`, que descarta linhas já produzidas. Só funciona se as linhas forem **idênticas**, então não adianta quando há uma coluna de nível que cresce;
- limitar a profundidade, com `WHERE e.nivel < 50` na parte recursiva.

O PostgreSQL também tem a cláusula `CYCLE`, que marca e interrompe os ciclos.

A palavra `RECURSIVE` é exigida no PostgreSQL e no MySQL. O SQL Server e o Oracle usam só `WITH`.

## Erros comuns

### Anular o LEFT JOIN com o WHERE

`LEFT JOIN pedido p ON ... WHERE p.situacao = 'pago'` elimina quem não tem pedido, justamente quem você queria manter. Mova a condição para o `ON`. No `WHERE`, da tabela opcional, só faz sentido o teste de nulo que procura quem não tem par.

### Contar linhas em vez de pares

`COUNT(*)` depois de um `LEFT JOIN` nunca devolve 0. Conte uma coluna obrigatória da tabela opcional.

### Fazer LEFT seguido de INNER

Em `a LEFT JOIN b ... JOIN c ON c.id = b.c_id`, as linhas sem `b` têm `b.c_id` nulo e são descartadas pela segunda junção. Se elas devem permanecer, a segunda também precisa ser `LEFT`.

### Ligar ao contrário na recursão

Trocar `f.chefe_id = e.id` por `f.id = e.chefe_id` faz a consulta subir em vez de descer. Teste com um caso pequeno e leia a condição em voz alta: "o chefe de f é alguém que já está em equipe".

## No dia a dia das empresas

**Relatório com zeros.** Uma tela mostra vendas por vendedor. Quem não vendeu precisa aparecer com zero, pois é a informação mais importante para a gestão. O `LEFT JOIN` com `COALESCE(SUM(...), 0)` resolve.

**Categorias dentro de categorias.** Em uma loja, "Eletrônicos" contém "Áudio", que contém "Fones". Listar os produtos de "Eletrônicos" exige descer na árvore, e o time usa uma consulta recursiva em vez de várias idas ao banco.

**Conferência entre sistemas.** O extrato do meio de pagamento é importado para uma tabela. Um `FULL JOIN` com os pedidos mostra pagamentos sem pedido e pedidos pagos sem pagamento, os dois lados do problema em uma consulta.
