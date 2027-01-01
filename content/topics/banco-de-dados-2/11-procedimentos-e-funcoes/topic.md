---
title: Procedimentos e funções armazenados
summary: Como guardar lógica no banco com funções e procedimentos, tratar erros e decidir o que deve ficar lá.
estimatedMinutes: 60
requires:
  - banco-de-dados-2/cursores
references:
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: RAMAKRISHNAN, Raghu; GEHRKE, Johannes
    title: Sistemas de gerenciamento de banco de dados
    publisher: Artmed
    year: 2008
---

## Explicação

O site, o aplicativo e uma rotina noturna precisam reservar produtos no estoque. A reserva tem regras: conferir a quantidade, baixar o estoque e registrar quem reservou. Se cada programa implementar as três etapas, haverá três versões da regra, e uma delas estará errada.

Uma opção é guardar essa lógica **no banco**, com nome e parâmetros. Todos chamam o mesmo código. É o que fazem as **funções** e os **procedimentos armazenados**.

O padrão SQL prevê esses recursos, mas cada SGBD tem sua linguagem: PL/pgSQL no PostgreSQL, PL/SQL no Oracle, T-SQL no SQL Server. O SQLite não os tem. Os exemplos são do PostgreSQL.

```sql
CREATE TABLE produto (
  id      integer PRIMARY KEY,
  nome    text NOT NULL,
  preco   numeric(10, 2) NOT NULL,
  estoque integer NOT NULL CHECK (estoque >= 0)
);

CREATE TABLE reserva (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  produto_id integer NOT NULL REFERENCES produto (id),
  cliente    text NOT NULL,
  quantidade integer NOT NULL CHECK (quantidade > 0)
);

INSERT INTO produto VALUES (1, 'Mouse', 80.00, 5), (2, 'Teclado', 120.00, 1);
```

### Uma função em SQL

```sql
CREATE FUNCTION preco_com_desconto(preco numeric, percentual numeric)
RETURNS numeric
LANGUAGE sql
IMMUTABLE
RETURN round(preco * (1 - percentual / 100), 2);

SELECT nome, preco_com_desconto(preco, 10) AS com_desconto
FROM produto
ORDER BY id;
```

```text
nome | com_desconto
Mouse | 72.00
Teclado | 108.00
```

A função tem nome, parâmetros com tipo e um tipo de retorno. É usada dentro de consultas, como `lower` ou `round`.

`IMMUTABLE` é uma promessa sobre o comportamento:

| Categoria   | Promessa                                               | Exemplo                         |
| ----------- | ------------------------------------------------------ | ------------------------------- |
| `IMMUTABLE` | Os mesmos argumentos sempre dão o mesmo resultado      | Um cálculo puro                 |
| `STABLE`    | O resultado não muda durante um mesmo comando          | Uma função que lê tabelas       |
| `VOLATILE`  | Pode mudar a cada chamada ou alterar dados. É o padrão | Uma função que grava ou sorteia |

O otimizador confia na promessa. Declarar `IMMUTABLE` uma função que lê uma tabela pode produzir resultados velhos.

### Uma função em PL/pgSQL

Quando há variáveis, condições e erros a tratar, usa-se a linguagem procedural:

```sql
CREATE FUNCTION reservar(p_produto integer, p_cliente text, p_quantidade integer)
RETURNS integer
LANGUAGE plpgsql
AS $$
DECLARE
  v_reserva integer;
BEGIN
  UPDATE produto
  SET estoque = estoque - p_quantidade
  WHERE id = p_produto AND estoque >= p_quantidade;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Estoque insuficiente ou produto inexistente: %', p_produto;
  END IF;

  INSERT INTO reserva (produto_id, cliente, quantidade)
  VALUES (p_produto, p_cliente, p_quantidade)
  RETURNING id INTO v_reserva;

  RETURN v_reserva;
END;
$$;
```

```sql
SELECT reservar(1, 'Ana', 2);
```

O resultado é o número da reserva. Observe os cuidados:

- a verificação e a baixa estão no **mesmo** `UPDATE`, o que evita a venda dupla;
- `FOUND` informa se o comando atingiu alguma linha;
- `RAISE EXCEPTION` interrompe a função e desfaz o que o comando fez;
- os prefixos `p_` e `v_` distinguem parâmetros e variáveis das colunas. Sem isso, um parâmetro chamado `estoque` causaria erro de ambiguidade.

Pedir três teclados, quando só há um, falha sem alterar nada:

```sql
SELECT reservar(2, 'Bento', 3);
```

```text
ERROR:  Estoque insuficiente ou produto inexistente: 2
```

### Funções que devolvem tabelas

```sql
CREATE FUNCTION reservas_do_cliente(p_cliente text)
RETURNS TABLE (produto text, quantidade integer)
LANGUAGE sql
STABLE
AS $$
  SELECT p.nome, r.quantidade
  FROM reserva AS r
  JOIN produto AS p ON p.id = r.produto_id
  WHERE r.cliente = p_cliente;
$$;

SELECT * FROM reservas_do_cliente('Ana');
```

```text
produto | quantidade
Mouse | 2
```

É parecida com uma visão, mas aceita parâmetros.

### Procedimentos

Um **procedimento** é executado com `CALL` e não faz parte de uma consulta:

```sql
CREATE PROCEDURE repor_estoque(p_minimo integer, p_quantidade integer)
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE produto
  SET estoque = estoque + p_quantidade
  WHERE estoque < p_minimo;
END;
$$;

CALL repor_estoque(3, 10);
SELECT id, estoque FROM produto ORDER BY id;
```

```text
id | estoque
1 | 3
2 | 11
```

| Aspecto              | Função                            | Procedimento                                    |
| -------------------- | --------------------------------- | ----------------------------------------------- |
| Como se chama        | Em um `SELECT` ou expressão       | Com `CALL`                                      |
| Retorno              | Um valor ou uma tabela            | Nenhum, ou parâmetros `OUT`                     |
| Confirmar transações | Não pode                          | Pode usar `COMMIT` e `ROLLBACK`, com restrições |
| Uso típico           | Cálculo, consulta, operação única | Rotina longa, processamento em lotes            |

No PostgreSQL, o `COMMIT` dentro de um procedimento só funciona se o `CALL` não estiver dentro de uma transação já aberta. O PostgreSQL tem procedimentos desde a versão 11. Em bancos mais antigos, você verá funções fazendo esse papel.

### Tratar erros

Um bloco com `EXCEPTION` captura o erro e desfaz as alterações **daquele bloco**:

```sql
CREATE FUNCTION tentar_reservar(p_produto integer, p_cliente text, p_quantidade integer)
RETURNS text
LANGUAGE plpgsql
AS $$
BEGIN
  PERFORM reservar(p_produto, p_cliente, p_quantidade);
  RETURN 'reservado';
EXCEPTION
  WHEN raise_exception THEN
    RETURN 'recusado: ' || SQLERRM;
END;
$$;

SELECT tentar_reservar(1, 'Cida', 50);
```

O resultado é o texto `recusado: Estoque insuficiente ou produto inexistente: 1`. `PERFORM` executa uma consulta e descarta o resultado. Capture só os erros que você sabe tratar. `WHEN OTHERS` sem repassar o erro esconde defeitos.

### Permissões

Por padrão, a função executa com as permissões de **quem a chama** (`SECURITY INVOKER`). Com `SECURITY DEFINER`, usa as do **dono**. Assim, um papel pode reservar pela função sem ter `UPDATE` em `produto`. É um recurso poderoso e exige dois cuidados:

```sql
ALTER FUNCTION reservar(integer, text, integer)
  SECURITY DEFINER
  SET search_path = public, pg_temp;

REVOKE EXECUTE ON FUNCTION reservar(integer, text, integer) FROM PUBLIC;
```

O `search_path` fixo impede que alguém faça a função usar uma tabela falsa de mesmo nome, desde que só papéis confiáveis possam criar objetos em `public`. O `REVOKE` é necessário porque funções novas podem ser executadas por **todos** os papéis. Depois, conceda `EXECUTE` só a quem precisa.

### SQL dinâmico

Se o nome da tabela vem em um parâmetro, o comando é montado como texto e executado com `EXECUTE`. Use `format` com `%I` para nomes e `USING` para valores. Concatenar texto abre espaço para injeção de SQL **dentro** do banco.

```sql
CREATE FUNCTION contar(p_tabela text, p_minimo integer)
RETURNS bigint
LANGUAGE plpgsql
AS $$
DECLARE
  v_total bigint;
BEGIN
  EXECUTE format('SELECT count(*) FROM %I WHERE id >= $1', p_tabela)
  INTO v_total
  USING p_minimo;
  RETURN v_total;
END;
$$;

SELECT contar('produto', 2);
```

### O que deve ficar no banco

A favor: a regra é única para todos os programas, os dados não precisam viajar pela rede e as permissões podem ser mais restritas. Contra: a lógica fica presa a um SGBD, o servidor de banco é mais difícil de ampliar do que o da aplicação, e testes e depuração costumam ter menos ferramentas.

Um equilíbrio comum: no banco, o que protege a **integridade** e o que processa **muitos dados**. Na aplicação, a regra que muda toda semana e tudo o que conversa com serviços externos. Em qualquer caso, o código das funções fica versionado junto com o do sistema.

## Erros comuns

### Chamar uma função para cada linha sem perceber

`SELECT total_do_cliente(id) FROM cliente` executa a consulta interna uma vez por cliente. Com 100 mil clientes, são 100 mil consultas escondidas. Uma junção com `GROUP BY` faz tudo de uma vez.

### Usar o mesmo nome para parâmetro e coluna

`WHERE id = id`, em uma função SQL, compara a coluna com ela mesma e vale para todas as linhas. Em PL/pgSQL, gera erro de ambiguidade. Adote um prefixo.

### Engolir exceções

`EXCEPTION WHEN OTHERS THEN RETURN NULL` transforma qualquer defeito em silêncio. O dado não é gravado, ninguém é avisado, e a investigação começa semanas depois.

### Alterar a função direto em produção

A correção feita à mão desaparece na próxima migração, que recria a versão antiga. O banco e o repositório precisam ter o mesmo código.

## No dia a dia das empresas

**Fechamento mensal.** Um procedimento processa milhões de lançamentos em lotes, com confirmação a cada lote. Se parar no meio, continua de onde estava. Trazer os dados para a aplicação levaria muito mais tempo.

**Sistema herdado.** Uma empresa tem centenas de procedimentos com regras de quinze anos. O time novo não os reescreve de uma vez. Primeiro os coloca no controle de versão, depois cria testes para os mais usados e só então decide o que migrar.

**Discussão na revisão.** Alguém propõe uma função que calcula frete no banco. O time lembra que a tabela de preços vem de um serviço externo e muda com frequência. A lógica vai para a aplicação, e no banco fica só a gravação do valor cobrado.
