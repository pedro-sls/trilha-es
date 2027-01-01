---
title: Consultas simples (DQL)
summary: Como escolher colunas, filtrar linhas, ordenar e tratar valores nulos com SELECT.
estimatedMinutes: 55
requires:
  - banco-de-dados-1/ddl-e-dml
references:
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
---

## Explicação

A biblioteca do campus quer saber: "quais livros de computação publicados a partir de 2015 estão disponíveis, dos mais novos para os mais antigos?". A tabela tem milhares de linhas. Em uma linguagem de programação, você escreveria um laço, um `if` e uma ordenação. Em SQL, você descreve o resultado, e o SGBD faz o resto.

Para acompanhar, crie esta tabela:

```sql
CREATE TABLE livro (
  id         integer PRIMARY KEY,
  titulo     text NOT NULL,
  area       text NOT NULL,
  ano        integer,
  exemplares integer NOT NULL
);

INSERT INTO livro (id, titulo, area, ano, exemplares) VALUES
  (1, 'Redes na Prática', 'Computação', 2018, 3),
  (2, 'Álgebra Essencial', 'Matemática', 2012, 5),
  (3, 'SQL do Zero', 'Computação', 2021, 0),
  (4, 'Cálculo Ilustrado', 'Matemática', 2016, 2),
  (5, 'Projeto de Software', 'Computação', 2015, 1),
  (6, 'Notas de Laboratório', 'Física', NULL, 4);
```

### SELECT, FROM e WHERE

```sql
SELECT titulo, ano
FROM livro
WHERE area = 'Computação';
```

```text
titulo | ano
Redes na Prática | 2018
SQL do Zero | 2021
Projeto de Software | 2015
```

- `SELECT` diz quais **colunas** aparecem.
- `FROM` diz de qual tabela.
- `WHERE` diz quais **linhas** ficam.

`SELECT *` traz todas as colunas. É útil para explorar, mas em programas prefira listar o que você usa: o resultado não muda quando alguém cria uma coluna, e menos dados trafegam.

### Condições

As comparações são `=`, `<>` (diferente), `<`, `<=`, `>` e `>=`. Elas se combinam com `AND`, `OR` e `NOT`. O `AND` é avaliado antes do `OR`, então use parênteses ao misturar os dois:

```sql
SELECT titulo
FROM livro
WHERE (area = 'Computação' OR area = 'Matemática')
  AND exemplares >= 3;
```

```text
titulo
Redes na Prática
Álgebra Essencial
```

Alguns atalhos deixam a condição mais legível:

| Forma                              | Significado                                             |
| ---------------------------------- | ------------------------------------------------------- |
| `ano BETWEEN 2015 AND 2018`        | De 2015 a 2018, **incluindo** os dois extremos          |
| `area IN ('Física', 'Matemática')` | Igual a um dos valores da lista                         |
| `titulo LIKE 'S%'`                 | Começa com S. `%` é qualquer sequência, inclusive vazia |
| `titulo LIKE '_QL%'`               | `_` é exatamente um caractere                           |

No PostgreSQL, `LIKE` diferencia maiúsculas de minúsculas, e há o `ILIKE`, que não diferencia. No SQLite, `LIKE` ignora essa diferença, mas só para letras sem acento.

### Colunas calculadas e apelidos

O `SELECT` aceita expressões. `AS` dá um nome à coluna do resultado:

```sql
SELECT titulo, 2026 - ano AS idade
FROM livro
WHERE exemplares = 0;
```

```text
titulo | idade
SQL do Zero | 5
```

O operador `||` junta textos: `titulo || ' (' || area || ')'`. É o padrão SQL, aceito por PostgreSQL, SQLite e Oracle. No MySQL, na configuração normal, usa-se a função `CONCAT`.

### Ordenar

Sem `ORDER BY`, **a ordem das linhas não é garantida**. Ela pode parecer estável por meses e mudar depois de uma atualização ou da criação de um índice.

```sql
SELECT titulo, area, ano
FROM livro
WHERE ano IS NOT NULL
ORDER BY area, ano DESC;
```

```text
titulo | area | ano
SQL do Zero | Computação | 2021
Redes na Prática | Computação | 2018
Projeto de Software | Computação | 2015
Cálculo Ilustrado | Matemática | 2016
Álgebra Essencial | Matemática | 2012
```

A ordenação é por área e, dentro da mesma área, do ano maior para o menor. `DESC` vale só para a coluna que vem antes dele.

### Limitar

```sql
SELECT titulo, exemplares
FROM livro
ORDER BY exemplares DESC, titulo
LIMIT 2;
```

```text
titulo | exemplares
Álgebra Essencial | 5
Notas de Laboratório | 4
```

`LIMIT` existe no PostgreSQL, no MySQL e no SQLite. O padrão SQL define `FETCH FIRST 2 ROWS ONLY`, que o PostgreSQL e o Oracle aceitam. Sem ordenação, `LIMIT` devolve linhas quaisquer. A segunda coluna do `ORDER BY` serve para desempatar.

### Eliminar repetições

```sql
SELECT DISTINCT area
FROM livro
ORDER BY area;
```

```text
area
Computação
Física
Matemática
```

`DISTINCT` considera a linha inteira do resultado. `SELECT DISTINCT area, ano` elimina apenas pares repetidos.

### Nulos

O livro 6 não tem ano. Ele aparece em qual destas consultas: `ano >= 2015` ou `ano < 2015`? Em **nenhuma**. Comparar com nulo resulta em desconhecido, e o `WHERE` só mantém linhas em que a condição é verdadeira. Para testar a ausência, use `IS NULL` ou `IS NOT NULL`:

```sql
SELECT titulo
FROM livro
WHERE ano < 2015 OR ano IS NULL
ORDER BY titulo;
```

```text
titulo
Notas de Laboratório
Álgebra Essencial
```

A ordem acima pode surpreender: o "Á" veio depois do "N". Isso depende da **collation**, a regra de comparação de textos configurada no banco. Em um banco configurado para português, "Álgebra" viria primeiro. O SQLite, por padrão, compara os códigos dos caracteres e deixa os acentuados no fim. A posição dos nulos também muda: em ordem crescente, o PostgreSQL os coloca no fim, e o SQLite, no começo.

Para mostrar outro valor no lugar do nulo, use `COALESCE`, que devolve o primeiro argumento não nulo:

```sql
SELECT titulo, COALESCE(ano, 0) AS ano
FROM livro
WHERE area = 'Física';
```

```text
titulo | ano
Notas de Laboratório | 0
```

### Escolher um texto com CASE

```sql
SELECT titulo,
       CASE
         WHEN exemplares = 0 THEN 'indisponível'
         WHEN exemplares < 3 THEN 'poucos'
         ELSE 'disponível'
       END AS situacao
FROM livro
WHERE area = 'Computação'
ORDER BY id;
```

```text
titulo | situacao
Redes na Prática | disponível
SQL do Zero | indisponível
Projeto de Software | poucos
```

As condições são testadas em ordem, e a primeira verdadeira decide.

### A ordem em que a consulta é entendida

Você escreve `SELECT` primeiro, mas o significado segue outra ordem:

1. `FROM`: de onde vêm as linhas
2. `WHERE`: quais ficam
3. `SELECT`: quais colunas e cálculos
4. `DISTINCT`: elimina repetidas
5. `ORDER BY`: ordena
6. `LIMIT`: corta

Isso explica por que um apelido criado no `SELECT` não pode ser usado no `WHERE`, que vem antes, mas pode ser usado no `ORDER BY`. O SQLite é tolerante e aceita o apelido no `WHERE`. O PostgreSQL recusa.

A pergunta do início fica assim:

```sql
SELECT titulo, ano
FROM livro
WHERE area = 'Computação' AND ano >= 2015 AND exemplares > 0
ORDER BY ano DESC;
```

```text
titulo | ano
Redes na Prática | 2018
Projeto de Software | 2015
```

## Erros comuns

### Misturar AND e OR sem parênteses

`WHERE area = 'Física' OR area = 'Matemática' AND ano > 2015` é lido como "Física de qualquer ano, ou Matemática depois de 2015". Se o filtro de ano vale para as duas, escreva `(area = 'Física' OR area = 'Matemática') AND ano > 2015` ou use `IN`.

### Usar <> e esquecer os nulos

`WHERE ano <> 2018` não traz o livro sem ano. Se ele deve aparecer, acrescente `OR ano IS NULL`.

### Trocar as aspas

No PostgreSQL, `WHERE area = "Física"` falha com a mensagem de que a coluna "Física" não existe, pois aspas duplas indicam nomes. O SQLite dos exercícios aceita por compatibilidade e trata o nome desconhecido como texto, o que esconde o engano. Use aspas simples para textos. Um apóstrofo dentro do texto é escrito dobrado: `'Copo d''água'`.

### Confiar na ordem sem ORDER BY

A tela mostra os pedidos "do mais novo para o mais antigo" por coincidência. Um dia, a ordem muda sem que o código tenha mudado. Se a ordem importa, declare-a.

## No dia a dia das empresas

**Listagem com páginas.** Uma tela mostra 20 clientes por vez com `ORDER BY nome LIMIT 20`. Com nomes repetidos, um cliente pode aparecer em duas páginas. O time acrescenta o `id` como desempate, e a ordem passa a ser sempre a mesma.

**Investigar um defeito.** Um usuário diz que o pedido sumiu. Antes de abrir o código, alguém consulta o banco: o pedido existe? Com qual situação? Um `SELECT` de três linhas indica se o problema está nos dados ou na tela.

**Valores digitados por usuários.** Um campo de busca alimenta o `WHERE`. O time nunca monta a consulta colando o texto digitado: usa parâmetros da biblioteca do banco. Colar o texto permite que alguém mal-intencionado altere o comando, falha conhecida como injeção de SQL.
