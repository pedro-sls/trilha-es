---
title: Criação e utilização de visões
summary: Como dar nome a consultas, esconder colunas, alterar dados por uma visão e guardar resultados prontos.
estimatedMinutes: 45
requires:
  - banco-de-dados-2/subconsultas
references:
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
  - author: RAMAKRISHNAN, Raghu; GEHRKE, Johannes
    title: Sistemas de gerenciamento de banco de dados
    publisher: Artmed
    year: 2008
---

## Explicação

Em um sistema de cursos, a definição de "matrícula ativa" é: não cancelada, paga e com a turma em andamento. Essa condição está copiada em sete consultas. Quando a regra muda, alguém corrige seis. Os relatórios passam a discordar, e ninguém sabe qual está certo.

Uma **visão** (_view_) é uma consulta com nome, guardada no banco. Quem a usa escreve como se fosse uma tabela, e a definição fica em um lugar só.

```sql
CREATE TABLE aluno (
  id    integer PRIMARY KEY,
  nome  text NOT NULL,
  cpf   text NOT NULL
);

CREATE TABLE matricula (
  id       integer PRIMARY KEY,
  aluno_id integer NOT NULL REFERENCES aluno (id),
  curso    text NOT NULL,
  paga     boolean NOT NULL,
  valor    integer NOT NULL
);

INSERT INTO aluno VALUES (1, 'Lia', '11111111111'), (2, 'Téo', '22222222222');
INSERT INTO matricula VALUES
  (10, 1, 'SQL', true, 300),
  (11, 2, 'SQL', false, 300),
  (12, 1, 'Redes', true, 400);
```

### Criar e usar

```sql
CREATE VIEW matricula_paga AS
SELECT m.id, a.nome AS aluno, m.curso, m.valor
FROM matricula AS m
JOIN aluno AS a ON a.id = m.aluno_id
WHERE m.paga;
```

```sql
SELECT aluno, curso
FROM matricula_paga
WHERE valor > 350;
```

```text
aluno | curso
Lia | Redes
```

A visão **não guarda dados**. A cada uso, o SGBD junta a definição dela com a sua consulta e otimiza o conjunto. Se uma matrícula for paga agora, ela já aparece no próximo `SELECT`. Por isso, uma visão comum também não deixa nada mais rápido: o trabalho é o mesmo da consulta original.

### Para que serve

- **Definição única.** A regra de "matrícula paga" está em um lugar.
- **Simplicidade.** Quem faz o relatório não precisa conhecer as junções.
- **Proteção.** A visão acima mostra o nome do aluno, mas não o CPF. É possível dar a alguém acesso à visão e não às tabelas.
- **Estabilidade.** Se a tabela mudar, a visão pode ser reescrita para oferecer as mesmas colunas aos programas antigos.

### Alterar e remover

```sql
CREATE OR REPLACE VIEW matricula_paga AS
SELECT m.id, a.nome AS aluno, m.curso, m.valor, m.aluno_id
FROM matricula AS m
JOIN aluno AS a ON a.id = m.aluno_id
WHERE m.paga;
```

No PostgreSQL, `CREATE OR REPLACE VIEW` só permite acrescentar colunas no fim. Para renomear uma coluna, há `ALTER VIEW ... RENAME COLUMN`. Para retirá-la ou mudar o tipo, é preciso remover a visão com `DROP VIEW` e criá-la de novo. O SQLite não tem `OR REPLACE` para visões.

O banco registra que a visão depende das tabelas. `DROP TABLE aluno` é recusado enquanto ela existir. Acrescentar `CASCADE` remove também as visões dependentes, então leia a lista antes.

### Inserir e alterar por uma visão

Se cada linha da visão corresponde a **uma linha de uma única tabela**, o SGBD sabe onde gravar. No PostgreSQL, uma visão é automaticamente atualizável quando, em resumo:

- tem uma só tabela no `FROM`;
- não usa `GROUP BY`, `HAVING`, `DISTINCT`, `LIMIT`, `WITH`, operações de conjuntos nem agregações no nível principal.

```sql
CREATE VIEW curso_sql AS
SELECT id, aluno_id, curso, paga, valor
FROM matricula
WHERE curso = 'SQL';

UPDATE curso_sql SET paga = true WHERE id = 11;
```

A linha 11 de `matricula` foi alterada. A visão `matricula_paga` tem uma junção e não aceita `UPDATE` direto. É possível ensinar o SGBD a tratá-la com um gatilho do tipo `INSTEAD OF`, assunto de outro tópico.

No SQLite, nenhuma visão aceita alteração direta. Só com gatilhos `INSTEAD OF`.

### WITH CHECK OPTION

O que acontece ao inserir uma matrícula de Redes pela visão `curso_sql`? Sem proteção, a linha é gravada na tabela e **não aparece** na visão, o que é confuso. A cláusula `WITH CHECK OPTION` recusa linhas que a própria visão não mostraria:

```sql
CREATE OR REPLACE VIEW curso_sql AS
SELECT id, aluno_id, curso, paga, valor
FROM matricula
WHERE curso = 'SQL'
WITH CHECK OPTION;

INSERT INTO curso_sql VALUES (13, 2, 'Redes', true, 400);
```

```text
ERROR:  new row violates check option for view "curso_sql"
```

### Visões materializadas

Um painel soma dois anos de vendas a cada abertura. A resposta muda pouco, e o cálculo é pesado. A **visão materializada** guarda o **resultado** em disco:

```sql
CREATE MATERIALIZED VIEW receita_por_curso AS
SELECT curso, COUNT(*) AS matriculas, SUM(valor) AS receita
FROM matricula
WHERE paga
GROUP BY curso;

SELECT * FROM receita_por_curso ORDER BY curso;
```

```text
curso | matriculas | receita
Redes | 1 | 400
SQL | 2 | 600
```

A leitura é rápida, mas o conteúdo é uma fotografia. Novas matrículas não aparecem até alguém atualizar:

```sql
REFRESH MATERIALIZED VIEW receita_por_curso;
```

Durante a atualização comum, as leituras da visão esperam. Com um índice único que cubra todas as linhas, `REFRESH MATERIALIZED VIEW CONCURRENTLY` permite ler enquanto se atualiza, em geral com mais trabalho total.

| Característica     | Visão comum             | Visão materializada         |
| ------------------ | ----------------------- | --------------------------- |
| Guarda dados       | Não                     | Sim                         |
| Está sempre em dia | Sim                     | Só até a última atualização |
| Acelera a leitura  | Não                     | Sim, se o cálculo é pesado  |
| Aceita índices     | Não, usa os das tabelas | Sim                         |

PostgreSQL e Oracle têm visões materializadas. O SQLite não tem, e o MySQL só as oferece no serviço HeatWave. Sem elas, o mesmo efeito se obtém com uma tabela comum, preenchida por uma rotina.

### Visões e permissões no PostgreSQL

Por padrão, a visão acessa as tabelas com as permissões do **dono dela**, e não de quem consulta. É isso que permite oferecer parte de uma tabela a quem não pode lê-la. Também é um risco: se a tabela tiver regras de segurança por linha, a visão aplica as regras do dono. Para usar as permissões de quem consulta, crie-a com a opção `security_invoker`:

```sql
CREATE VIEW meus_cursos WITH (security_invoker = true) AS
SELECT id, curso FROM matricula;
```

## Erros comuns

### Esperar velocidade de uma visão comum

Trocar uma consulta lenta por `SELECT * FROM visao` apenas esconde a lentidão. Melhore a consulta de dentro ou, se o dado puder ficar defasado, considere a materializada.

### Empilhar visões

Uma visão que usa uma visão que usa outra parece organizada. Quando a consulta fica lenta ou errada, é preciso abrir camada por camada. Muitas vezes, metade das junções nem é necessária para a tela. Limite a profundidade.

### Usar SELECT \* na definição

No PostgreSQL, o `*` é expandido no momento da criação. Uma coluna criada depois na tabela não aparece na visão, e isso surpreende. Liste as colunas.

### Confiar na ordem de uma visão

Um `ORDER BY` dentro da visão não garante a ordem de quem a consulta. Ordene na consulta final.

## No dia a dia das empresas

**Uma definição para todos.** Os times de produto e de finanças concordam sobre o que é "cliente ativo", e a regra vira uma visão revisada e versionada como o restante do código. Os dois painéis passam a usá-la e a mostrar o mesmo número.

**Mudança sem quebrar ninguém.** A tabela `usuario` será separada em duas. Enquanto os outros sistemas não são adaptados, uma visão com o nome e as colunas antigas mantém tudo funcionando.

**Painel com hora marcada.** Uma visão materializada é atualizada a cada quinze minutos, e a tela mostra "atualizado às 14h15". O aviso evita chamados do tipo "minha venda não apareceu".
