---
title: "SQL: definição e manipulação de dados (DDL e DML)"
summary: Como criar tabelas com restrições e incluir, alterar e excluir linhas sem atingir o que não devia.
estimatedMinutes: 60
requires:
  - banco-de-dados-1/modelo-relacional
references:
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: DATE, C. J.
    title: Introdução a sistemas de bancos de dados
    publisher: GEN LTC
    year: 2004
---

## Explicação

Você tem no papel o modelo lógico de uma locadora de bicicletas:

```text
cliente (id, nome, email)                          PK: id   única: email
locacao (id, cliente_id, inicio, valor?)           PK: id   FK: cliente_id -> cliente
```

Falta transformá-lo em algo que o SGBD entenda. Os comandos que criam e alteram a **estrutura** formam a **DDL** (linguagem de definição de dados). Os que mexem nas **linhas** formam a **DML** (linguagem de manipulação de dados).

O texto usa o PostgreSQL. Os exercícios rodam em SQLite, e as diferenças importantes estão indicadas.

### Criar tabelas

```sql
CREATE TABLE cliente (
  id    integer PRIMARY KEY,
  nome  text NOT NULL,
  email text NOT NULL UNIQUE
);

CREATE TABLE locacao (
  id         integer PRIMARY KEY,
  cliente_id integer NOT NULL REFERENCES cliente (id),
  inicio     date NOT NULL DEFAULT CURRENT_DATE,
  valor      numeric(8, 2) CHECK (valor >= 0)
);
```

Cada linha define uma coluna: nome, tipo e restrições.

| Restrição     | O que garante                                      |
| ------------- | -------------------------------------------------- |
| `PRIMARY KEY` | Identifica a linha: valor único e não nulo         |
| `NOT NULL`    | A coluna não pode ficar sem valor                  |
| `UNIQUE`      | Dois registros não têm o mesmo valor               |
| `REFERENCES`  | O valor existe na outra tabela (chave estrangeira) |
| `CHECK`       | A condição não pode ser falsa                      |

`DEFAULT` não é uma restrição: é o valor usado quando você não informa nenhum.

A ordem importa. `cliente` vem primeiro, porque `locacao` se refere a ela. Quando a chave tem mais de uma coluna, a restrição vai no fim da definição:

```sql
CREATE TABLE acessorio_locado (
  locacao_id integer REFERENCES locacao (id) ON DELETE CASCADE,
  acessorio  text,
  quantidade integer NOT NULL CHECK (quantidade > 0),
  PRIMARY KEY (locacao_id, acessorio)
);
```

`ON DELETE CASCADE` propaga a exclusão: apagar a locação apaga seus acessórios. Sem essa cláusula, o SGBD recusa excluir uma linha que ainda é referenciada.

### Tipos mais usados

| Dado                | Tipo no PostgreSQL         | Observação                                                   |
| ------------------- | -------------------------- | ------------------------------------------------------------ |
| Inteiro             | `integer`, `bigint`        |                                                              |
| Dinheiro            | `numeric(10, 2)`           | Exato. Não use `real` nem `double precision`, que arredondam |
| Texto               | `text`, `varchar(n)`       | `varchar(n)` limita o tamanho                                |
| Data                | `date`                     |                                                              |
| Momento             | `timestamp with time zone` |                                                              |
| Verdadeiro ou falso | `boolean`                  |                                                              |

O SQLite é diferente: ele aceita esses nomes, mas os tipos são só uma preferência. Uma coluna `integer` comum aceita guardar o texto `'abc'`. Datas são guardadas como texto, no formato `'2026-05-02'`, que tem a vantagem de ordenar corretamente. As chaves estrangeiras só são verificadas com a opção `PRAGMA foreign_keys` ligada na conexão. Nos exercícios, ela já vem ligada.

### Alterar e remover a estrutura

```sql
ALTER TABLE cliente ADD COLUMN telefone text;
ALTER TABLE cliente RENAME COLUMN telefone TO celular;
ALTER TABLE cliente DROP COLUMN celular;
```

`DROP TABLE nome` remove a tabela **e todos os dados dela**. Nenhum desses comandos pede confirmação.

### Incluir linhas

```sql
INSERT INTO cliente (id, nome, email) VALUES
  (1, 'Ana', 'ana@exemplo.com'),
  (2, 'Bento', 'bento@exemplo.com'),
  (3, 'Cida', 'cida@exemplo.com');

INSERT INTO locacao (id, cliente_id, inicio, valor) VALUES
  (10, 1, '2026-05-02', 25.00),
  (11, 1, '2026-05-03', 40.00),
  (12, 2, '2026-05-03', NULL);
```

Sempre escreva a lista de colunas. Sem ela, os valores são associados pela posição, e uma coluna nova pode quebrar o comando ou trocar dados de lugar. Textos e datas ficam entre aspas **simples**. No padrão SQL, aspas duplas servem para nomes de tabelas e colunas.

Agora veja as restrições trabalhando:

```sql
INSERT INTO locacao (id, cliente_id, inicio, valor)
VALUES (13, 99, '2026-05-04', 10.00);
```

O PostgreSQL recusa, porque o cliente 99 não existe:

```text
ERROR:  insert or update on table "locacao" violates foreign key constraint "locacao_cliente_id_fkey"
```

Na prática, os identificadores costumam ser gerados pelo SGBD. No PostgreSQL, com `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY`. No SQLite, uma coluna `INTEGER PRIMARY KEY` recebe um número automaticamente quando você a omite.

### Alterar linhas

```sql
UPDATE locacao
SET valor = 30.00
WHERE id = 12;
```

O `WHERE` escolhe as linhas, e o `SET` diz o que muda nelas. O novo valor pode usar o antigo, e várias colunas podem mudar juntas:

```sql
UPDATE locacao
SET valor = valor * 0.9
WHERE cliente_id = 1 AND inicio >= '2026-05-03';
```

Só a locação 11 atende às duas condições, e seu valor passa de 40 para 36.

### Excluir linhas

```sql
DELETE FROM locacao
WHERE id = 10;
```

`DELETE` remove linhas inteiras. Para apagar o conteúdo de uma coluna, use `UPDATE ... SET coluna = NULL`.

Tentar excluir a cliente Ana agora falha, porque a locação 11 ainda aponta para ela. O SGBD protege você de deixar uma locação sem dono.

### O hábito que evita desastres

**Sem `WHERE`, `UPDATE` e `DELETE` atingem todas as linhas da tabela.** Antes de alterar, consulte com a mesma condição:

```sql
SELECT id, cliente_id, valor
FROM locacao
WHERE cliente_id = 1;
```

Confira se são as linhas que você esperava e só depois troque o início do comando por `UPDATE` ou `DELETE`. Melhor ainda, trabalhe dentro de uma transação:

```sql
BEGIN;
DELETE FROM locacao WHERE cliente_id = 1;
ROLLBACK;
```

`ROLLBACK` desfaz tudo desde o `BEGIN`. Se o resultado estiver certo, use `COMMIT`, que confirma.

## Erros comuns

### Esquecer o WHERE

```sql
UPDATE cliente SET nome = 'Ana Maria';
```

Todos os clientes passam a se chamar Ana Maria, sem nenhum aviso. Escreva o `WHERE` antes de preencher o `SET` e use transação em alterações manuais.

### Comparar com NULL usando =

`WHERE valor = NULL` não encontra nada, nem mesmo linhas com valor nulo, porque comparar com o desconhecido dá um resultado desconhecido. Use `WHERE valor IS NULL`. Já em `SET valor = NULL`, o sinal é de atribuição e está correto.

### Supor que CHECK barra nulos

`CHECK (valor >= 0)` aceita `NULL`: a condição não dá falso, dá desconhecido, e isso passa. Se o valor é obrigatório, acrescente `NOT NULL`.

### Guardar dinheiro em tipo de ponto flutuante

Em `double precision`, `0.1 + 0.2` não dá exatamente `0.3`. Em uma soma de muitas parcelas, sobram ou faltam centavos. Use `numeric` ou guarde um número inteiro de centavos.

## No dia a dia das empresas

**Migrações.** Em um time organizado, ninguém cria coluna em produção digitando direto no banco. O comando vai para um arquivo versionado, que passa por revisão e é aplicado na mesma ordem em todos os ambientes.

**Coluna obrigatória em tabela cheia.** Acrescentar uma coluna `NOT NULL` sem valor padrão a uma tabela que já tem linhas falha, pois elas ficariam sem valor. O caminho comum tem três passos: criar a coluna aceitando nulo, preencher as linhas antigas e só então torná-la obrigatória.

**Correção manual com registro.** Um pedido ficou com a situação errada. A pessoa responsável escreve o `SELECT`, confere uma linha, abre a transação, faz o `UPDATE`, confirma que o SGBD informou uma linha alterada e guarda o comando no chamado.
