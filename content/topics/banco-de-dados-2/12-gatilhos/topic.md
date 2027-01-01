---
title: Gatilhos
summary: Como fazer o banco reagir a inclusões, alterações e exclusões, e quando evitar esse recurso.
estimatedMinutes: 55
requires:
  - banco-de-dados-2/procedimentos-e-funcoes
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

Um cliente reclama que o preço do seu plano mudou. Quem mudou, quando e qual era o valor anterior? O programa principal registra as alterações, mas naquela semana alguém corrigiu preços direto no banco, com um script. Nada ficou registrado.

Se o registro depende de cada programa se lembrar de fazê-lo, um dia algum esquece. Um **gatilho** (_trigger_) é um código que o próprio banco executa **automaticamente** quando uma tabela sofre uma inclusão, alteração ou exclusão, não importa de onde ela venha.

```sql
CREATE TABLE plano (
  id         integer PRIMARY KEY,
  nome       text NOT NULL,
  preco      integer NOT NULL,
  alterado_em timestamp with time zone
);

CREATE TABLE plano_historico (
  id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  plano_id     integer NOT NULL,
  preco_antigo integer NOT NULL,
  preco_novo   integer NOT NULL,
  usuario      text NOT NULL,
  momento      timestamp with time zone NOT NULL
);

INSERT INTO plano (id, nome, preco) VALUES (1, 'Básico', 50), (2, 'Completo', 90);
```

### Anatomia

Um gatilho responde a quatro perguntas:

- **Qual evento?** `INSERT`, `UPDATE` ou `DELETE`.
- **Em que momento?** `BEFORE` (antes), `AFTER` (depois) ou `INSTEAD OF` (no lugar de, para visões).
- **Quantas vezes?** `FOR EACH ROW`, uma por linha afetada, ou `FOR EACH STATEMENT`, uma por comando.
- **O que fazer?** O código.

No PostgreSQL, o código fica em uma função especial, que devolve `trigger`. Dentro dela, `NEW` é a linha nova, e `OLD`, a antiga:

| Evento   | `OLD`            | `NEW`             |
| -------- | ---------------- | ----------------- |
| `INSERT` | não há           | linha a incluir   |
| `UPDATE` | antes da mudança | depois da mudança |
| `DELETE` | linha a excluir  | não há            |

### AFTER: registrar o que aconteceu

```sql
CREATE FUNCTION registrar_preco() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO plano_historico (plano_id, preco_antigo, preco_novo, usuario, momento)
  VALUES (OLD.id, OLD.preco, NEW.preco, current_user, now());
  RETURN NULL;
END;
$$;

CREATE TRIGGER plano_registra_preco
AFTER UPDATE OF preco ON plano
FOR EACH ROW
WHEN (OLD.preco IS DISTINCT FROM NEW.preco)
EXECUTE FUNCTION registrar_preco();
```

```sql
UPDATE plano SET preco = preco + 10;
UPDATE plano SET preco = preco WHERE id = 1;

SELECT plano_id, preco_antigo, preco_novo FROM plano_historico ORDER BY id;
```

```text
plano_id | preco_antigo | preco_novo
1 | 50 | 60
2 | 90 | 100
```

O primeiro `UPDATE` atingiu duas linhas, e o gatilho disparou duas vezes. O segundo não mudou valor nenhum, e a condição `WHEN` evitou um registro inútil. `IS DISTINCT FROM` é um "diferente" que trata nulos como valores comuns.

O retorno de um gatilho `AFTER` por linha é ignorado, por isso o `RETURN NULL`.

### BEFORE: ajustar ou recusar

Antes da gravação, é possível **modificar** a linha ou **impedir** a operação:

```sql
CREATE FUNCTION preparar_plano() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.nome := trim(NEW.nome);
  NEW.alterado_em := now();

  IF TG_OP = 'UPDATE' AND NEW.preco > OLD.preco * 2 THEN
    RAISE EXCEPTION 'Aumento acima do permitido no plano %', OLD.id;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER plano_prepara
BEFORE INSERT OR UPDATE ON plano
FOR EACH ROW
EXECUTE FUNCTION preparar_plano();
```

```sql
UPDATE plano SET preco = 500 WHERE id = 1;
```

```text
ERROR:  Aumento acima do permitido no plano 1
```

Aqui o retorno importa. `RETURN NEW` grava a linha, com as mudanças feitas. `RETURN NULL` **cancela em silêncio** a operação naquela linha. Em `BEFORE DELETE`, deve-se devolver `OLD` para que a exclusão ocorra. `TG_OP` diz qual evento disparou o gatilho.

A regra do aumento compara o valor novo com o antigo, o que um `CHECK` não consegue. É um bom motivo para usar gatilho. Já "preço maior que zero" deve ser um `CHECK`: mais simples, mais visível e sem código.

### Na mesma transação

O gatilho faz parte da transação do comando que o disparou. Se ele falhar, o comando falha. Se a transação for desfeita, o que ele gravou também é. O histórico nunca fica com uma alteração que não aconteceu.

A consequência é que tentativas recusadas **não** ficam registradas na tabela de histórico, pois o registro seria desfeito junto.

### INSTEAD OF: gravar por uma visão

No PostgreSQL, uma visão com junção não aceita alterações diretas. Um gatilho `INSTEAD OF` define o que fazer no lugar. Suponha que a descrição do plano tenha ido para outra tabela, e que um programa antigo ainda grave em uma visão que junta as duas:

```sql
CREATE TABLE plano_texto (plano_id integer PRIMARY KEY, descricao text NOT NULL);
INSERT INTO plano_texto VALUES (1, 'Para testar');

CREATE VIEW plano_completo AS
SELECT p.id, p.nome, t.descricao
FROM plano AS p
JOIN plano_texto AS t ON t.plano_id = p.id;

CREATE FUNCTION gravar_plano_completo() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE plano SET nome = NEW.nome WHERE id = OLD.id;
  UPDATE plano_texto SET descricao = NEW.descricao WHERE plano_id = OLD.id;
  RETURN NEW;
END;
$$;

CREATE TRIGGER plano_completo_altera
INSTEAD OF UPDATE ON plano_completo
FOR EACH ROW
EXECUTE FUNCTION gravar_plano_completo();
```

Um `UPDATE plano_completo SET descricao = 'Para começar' WHERE id = 1` passa a funcionar, e cada coluna é gravada na tabela certa.

### Como é no SQLite

O SQLite tem gatilhos por linha, com o código dentro do próprio comando:

```sql
CREATE TRIGGER plano_registra_preco
AFTER UPDATE OF preco ON plano
FOR EACH ROW
WHEN OLD.preco IS NOT NEW.preco
BEGIN
  INSERT INTO plano_historico (plano_id, preco_antigo, preco_novo)
  VALUES (OLD.id, OLD.preco, NEW.preco);
END;
```

Diferenças importantes: não há função separada, não há variáveis nem `IF`, e não se pode atribuir valores a `NEW`. Para recusar uma operação, usa-se `SELECT RAISE(ABORT, 'mensagem')`, geralmente com a condição no `WHEN`. O exemplo supõe uma tabela de histórico só com essas colunas.

### Por comando ou por linha

Um `UPDATE` em 100 mil linhas dispara 100 mil vezes um gatilho por linha. No PostgreSQL, um gatilho por comando pode receber todas as linhas de uma vez, como tabelas de transição:

```sql
CREATE FUNCTION registrar_precos_em_lote() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO plano_historico (plano_id, preco_antigo, preco_novo, usuario, momento)
  SELECT a.id, a.preco, n.preco, current_user, now()
  FROM antigas AS a
  JOIN novas AS n ON n.id = a.id
  WHERE a.preco <> n.preco;
  RETURN NULL;
END;
$$;

DROP TRIGGER plano_registra_preco ON plano;

CREATE TRIGGER plano_registra_precos
AFTER UPDATE ON plano
REFERENCING OLD TABLE AS antigas NEW TABLE AS novas
FOR EACH STATEMENT
EXECUTE FUNCTION registrar_precos_em_lote();
```

É uma única inclusão para o comando inteiro.

### Ordem e encadeamento

Se uma tabela tem vários gatilhos para o mesmo evento e momento, o PostgreSQL os executa em **ordem alfabética do nome**. Um gatilho que grava em outra tabela pode disparar os gatilhos dela, e assim por diante. Um gatilho que altera a própria tabela pode disparar a si mesmo sem fim.

### Quando usar

| Bom uso                                                 | Melhor de outra forma                              |
| ------------------------------------------------------- | -------------------------------------------------- |
| Histórico de alterações                                 | Regra sobre uma linha: `CHECK`                     |
| Coluna `alterado_em`                                    | Referência a outra tabela: chave estrangeira       |
| Regra que compara valor antigo e novo                   | Valor calculado a partir da linha: coluna gerada   |
| Manter um total guardado, quando medido como necessário | Enviar e-mail ou chamar serviço externo: aplicação |

O e-mail merece explicação. Se o gatilho enviasse a mensagem e a transação fosse desfeita, o e-mail já teria saído. O caminho seguro é o gatilho gravar uma linha em uma tabela de pendências, e um programa enviar depois.

## Erros comuns

### Esquecer o RETURN NEW

Em um gatilho `BEFORE` por linha, `RETURN NULL` cancela a gravação sem erro. O programa recebe "0 linhas alteradas", e a pessoa passa horas procurando o defeito no lugar errado.

### Criar um laço de gatilhos

Um gatilho `AFTER UPDATE` em `plano` que executa `UPDATE plano ...` dispara de novo. Para mudar a própria linha, use `BEFORE` e altere `NEW`.

### Verificar uma regra entre linhas e esquecer a concorrência

Um gatilho que conta inscritos e recusa a turma cheia parece correto. Duas inscrições simultâneas não veem uma à outra e passam as duas. É preciso bloquear a linha da turma, com `SELECT ... FOR UPDATE`, antes de contar.

### Esconder regras importantes

Uma pessoa nova altera um registro e vê três tabelas mudarem sem que o código explique. Gatilhos são invisíveis para quem lê só a aplicação. Documente-os e use poucos.

## No dia a dia das empresas

**Auditoria exigida.** Um sistema financeiro precisa provar quem alterou limites de crédito. O gatilho grava a mudança mesmo quando ela é feita por script. O papel da aplicação só pode incluir no histórico, nunca alterar ou apagar.

**Importação que demorou dez vezes mais.** Uma carga grande ficou lenta por causa de um gatilho por linha, criado anos antes para um contador que ninguém usa. Depois de confirmar isso, o time remove o gatilho.

**Usuário certo no histórico.** Como a aplicação usa um único papel, `current_user` registra sempre o mesmo nome. O time passa a informar a pessoa em uma configuração da transação, lida pelo gatilho com `current_setting`.
