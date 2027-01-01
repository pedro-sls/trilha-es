---
title: SQL para segurança de dados
summary: Como dar a cada pessoa e a cada programa só o acesso necessário, com papéis, permissões e políticas por linha.
estimatedMinutes: 55
requires:
  - banco-de-dados-2/visoes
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

Uma empresa usa o mesmo usuário do banco, o administrador, em tudo: no site, nos relatórios e no computador de cada pessoa do time. Um defeito no gerador de relatórios executa um `DELETE`, e o banco obedece. Para ele, quem pediu tinha poder total.

O **princípio do menor privilégio** diz: cada pessoa e cada programa recebe apenas o acesso de que precisa. Ele não evita todos os erros, mas limita o estrago de cada um.

Segurança tem três perguntas distintas:

- **Autenticação:** quem é você? Senha, certificado.
- **Autorização:** o que você pode fazer? É o tema deste tópico.
- **Auditoria:** o que foi feito, quando e por quem?

Os exemplos usam o PostgreSQL. MySQL, Oracle e SQL Server têm recursos parecidos, com detalhes diferentes. O SQLite não tem usuários nem permissões: quem consegue abrir o arquivo tem acesso a tudo.

```sql
CREATE TABLE empresa (id integer PRIMARY KEY, nome text NOT NULL);

CREATE TABLE fatura (
  id         integer PRIMARY KEY,
  empresa_id integer NOT NULL REFERENCES empresa (id),
  valor      integer NOT NULL,
  observacao text
);

INSERT INTO empresa VALUES (1, 'Sol'), (2, 'Lua');
INSERT INTO fatura VALUES (10, 1, 500, NULL), (11, 1, 300, 'atrasou'), (12, 2, 900, NULL);
```

### Papéis

No PostgreSQL, usuários e grupos são a mesma coisa: **papéis** (_roles_). Um papel com o atributo `LOGIN` pode se conectar. Um papel sem ele costuma servir de grupo.

```sql
CREATE ROLE leitura;
CREATE ROLE financeiro;
CREATE ROLE rita LOGIN;

GRANT leitura TO financeiro;
GRANT financeiro TO rita;
```

Rita é membro de `financeiro`, que é membro de `leitura`, e herda as permissões dos dois. As permissões são dadas aos **grupos**. Quando alguém muda de função, basta trocar o grupo da pessoa. A senha de Rita deve ser definida à parte. No terminal `psql`, o comando `\password rita` evita que ela apareça em texto no histórico.

### GRANT e REVOKE

```sql
GRANT SELECT ON empresa, fatura TO leitura;
GRANT INSERT, UPDATE (valor, observacao) ON fatura TO financeiro;
```

A segunda linha permite incluir faturas e alterar **somente** `valor` e `observacao`. Vamos assumir o papel de Rita e testar:

```sql
SET ROLE rita;
UPDATE fatura SET valor = 550 WHERE id = 10;
```

O banco aceita. Já a exclusão é recusada:

```sql
DELETE FROM fatura WHERE id = 10;
```

```text
ERROR:  permission denied for table fatura
```

```sql
RESET ROLE;
REVOKE INSERT ON fatura FROM financeiro;
```

`REVOKE` retira só aquilo que foi concedido àquele papel. Se Rita também recebesse `INSERT` por outro grupo, continuaria podendo incluir. Não existe uma permissão "negativa" no PostgreSQL.

Alguns pontos que causam surpresa:

- **O dono** de uma tabela, em geral quem a criou, tem todos os direitos sobre ela.
- **Superusuários** ignoram as verificações de permissão. Nenhuma aplicação deve se conectar como um.
- Para usar uma tabela, também é preciso `USAGE` no **esquema** que a contém.
- `GRANT ... ON ALL TABLES IN SCHEMA public` vale para as tabelas **que já existem**. Para as futuras, configure `ALTER DEFAULT PRIVILEGES`.
- `PUBLIC` significa "todos os papéis". Tabelas novas não dão nada a `PUBLIC`, mas funções novas dão permissão de execução.

### Visões para restringir colunas e linhas

Para mostrar o total por empresa sem revelar cada fatura, ofereça uma visão e não dê acesso à tabela:

```sql
CREATE VIEW total_por_empresa AS
SELECT e.nome, SUM(f.valor) AS total
FROM empresa AS e
JOIN fatura AS f ON f.empresa_id = e.id
GROUP BY e.id, e.nome;

CREATE ROLE diretoria;
GRANT SELECT ON total_por_empresa TO diretoria;
```

Funciona porque a visão acessa as tabelas com as permissões do seu dono.

### Segurança por linha

Um sistema atende a várias empresas na mesma tabela. Cada consulta precisa de `WHERE empresa_id = ...`, e basta uma esquecida para a empresa Sol ver as faturas da Lua. A **segurança em nível de linha**, ou RLS, coloca esse filtro no banco:

```sql
CREATE ROLE aplicacao LOGIN;
GRANT SELECT, INSERT ON fatura TO aplicacao;

ALTER TABLE fatura ENABLE ROW LEVEL SECURITY;

CREATE POLICY fatura_da_empresa ON fatura
TO aplicacao
USING (empresa_id = NULLIF(current_setting('app.empresa_id', true), '')::integer)
WITH CHECK (empresa_id = NULLIF(current_setting('app.empresa_id', true), '')::integer);
```

- `USING` decide quais linhas existentes são visíveis.
- `WITH CHECK` decide quais linhas novas são aceitas.
- `app.empresa_id` é uma configuração definida pela aplicação a cada requisição. Sem valor, a expressão resulta em nulo, e nenhuma linha aparece.

```sql
BEGIN;
SET LOCAL ROLE aplicacao;
SET LOCAL app.empresa_id = '1';
SELECT id, valor FROM fatura ORDER BY id;
COMMIT;
```

```text
id | valor
10 | 550
11 | 300
```

A consulta não tem `WHERE`, e mesmo assim só vieram as faturas da empresa 1. `SET LOCAL` vale até o fim da transação, o que evita que a configuração vaze para a próxima requisição na mesma conexão.

Com a RLS ligada e nenhuma política que se aplique, nada é visível: o padrão é negar. O dono da tabela, os superusuários e os papéis com `BYPASSRLS` não passam pelas políticas. Portanto, a aplicação **não pode** se conectar como dona das tabelas, a menos que se use `ALTER TABLE ... FORCE ROW LEVEL SECURITY`, que inclui o dono.

O mesmo cuidado vale para visões. Uma visão comum lê a tabela como o dono dela e, se ele for também o dono da tabela, mostra as linhas de **todas** as empresas. Crie-a com `WITH (security_invoker = true)`, disponível a partir do PostgreSQL 15, para que valham as políticas de quem consulta.

### Injeção de SQL

Permissões não bastam se o programa monta comandos colando texto digitado:

```python
consulta = "SELECT * FROM usuario WHERE email = '" + email + "'"
```

Se alguém digitar `x' OR '1'='1`, a condição passa a ser sempre verdadeira, e a consulta devolve todos os usuários. A defesa é usar **parâmetros**, que enviam o valor separado do comando:

```python
cursor.execute("SELECT * FROM usuario WHERE email = %s", (email,))
```

O texto digitado é tratado como valor, nunca como SQL. O marcador muda conforme a biblioteca: `%s`, `?` ou `$1`. Parâmetros não servem para nomes de tabelas e colunas. Se a pessoa pode escolher a coluna de ordenação, compare a escolha com uma lista fixa de nomes permitidos. O comando `SET` também não aceita parâmetros. Para definir `app.empresa_id` no programa, execute `SELECT set_config('app.empresa_id', %s, true)`, com o valor em texto. O `true` tem o efeito de `LOCAL`.

### Dados sensíveis

- **Senhas de usuários** da aplicação nunca são guardadas em texto nem com criptografia reversível. Guarda-se o resultado de uma função própria para senhas, como Argon2 ou bcrypt, calculado na aplicação.
- **Conexões** entre a aplicação e o banco devem ser criptografadas.
- **Cópias de segurança** contêm tudo o que o banco contém e merecem o mesmo cuidado.
- **Ambientes de teste** devem usar dados fictícios.

## Erros comuns

### Conceder tudo para resolver um erro de permissão

`GRANT ALL` faz a mensagem sumir e deixa a porta aberta. Leia o erro: ele diz qual objeto foi negado. Conceda apenas aquela operação naquele objeto.

### Confiar só na tela

Esconder o botão "Excluir" não impede um pedido feito diretamente à API nem um defeito no código. A interface orienta. Quem garante são as verificações no servidor e no banco.

### Testar políticas com o usuário errado

A pessoa cria a política, consulta como dona da tabela, vê todas as linhas e conclui que a RLS não funciona. Ou, pior, testa como administradora, vê que "tudo aparece" e publica. Teste sempre com o papel da aplicação, inclusive os casos que devem falhar.

### Deixar a senha do banco no repositório

Uma senha enviada em um commit continua no histórico mesmo depois de apagada do arquivo. A correção é **trocar a senha**, e não só remover a linha. Use variáveis de ambiente ou um cofre de segredos.

## No dia a dia das empresas

**Três papéis para um sistema.** Um é dono das tabelas e só é usado nas migrações. Outro é o da aplicação, que lê e grava. O terceiro é o dos relatórios, que só lê. Um defeito no site não consegue apagar uma tabela.

**Pedido de acesso com prazo.** Para investigar um defeito, alguém precisa ler dados de produção. O acesso é de leitura, registrado e removido ao fim do dia. O hábito protege os clientes e também a própria pessoa.

**Teste de isolamento.** Em um sistema com várias empresas, o time mantém testes automáticos que entram como a empresa A e tentam ler e gravar dados da B. Se algum conseguir, a publicação é bloqueada.
