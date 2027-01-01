---
title: Produto cartesiano e junção interna
summary: Como combinar tabelas pela condição certa e reconhecer quando linhas somem ou se multiplicam.
estimatedMinutes: 55
requires:
  - banco-de-dados-1/consultas-simples
  - banco-de-dados-1/agregacao-e-agrupamento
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

A escola guarda alunos em uma tabela e cursos em outra, sem repetir o nome do curso em cada aluno. Foi uma boa decisão de projeto. Só que a secretaria quer uma lista com o nome do aluno **ao lado** do nome do curso. Os dados foram separados para evitar redundância, e agora é preciso reuni-los.

```sql
CREATE TABLE curso (
  id   integer PRIMARY KEY,
  nome text NOT NULL
);

CREATE TABLE aluno (
  id       integer PRIMARY KEY,
  nome     text NOT NULL,
  curso_id integer REFERENCES curso (id)
);

INSERT INTO curso (id, nome) VALUES
  (1, 'Redes'), (2, 'Software'), (3, 'Design');

INSERT INTO aluno (id, nome, curso_id) VALUES
  (10, 'Lia', 2), (11, 'Téo', 1), (12, 'Nina', 2), (13, 'Raul', NULL);
```

### Produto cartesiano

O **produto cartesiano** combina cada linha de uma tabela com cada linha da outra. Em SQL, é o `CROSS JOIN`:

```sql
SELECT aluno.nome, curso.nome
FROM aluno
CROSS JOIN curso;
```

São 4 alunos vezes 3 cursos: 12 linhas. As primeiras combinações de Lia são com Redes, Software e Design, embora ela só curse Software. Escrever `FROM aluno, curso` tem o mesmo efeito.

Quase sempre isso não é o que você quer. O produto é útil quando **todas** as combinações interessam, como gerar a grade de todos os tamanhos com todas as cores de uma camiseta.

### Junção interna

Das 12 combinações, só fazem sentido aquelas em que o código do curso do aluno é o código do curso. A **junção interna** mantém apenas elas:

```sql
SELECT a.nome AS aluno, c.nome AS curso
FROM aluno AS a
INNER JOIN curso AS c ON c.id = a.curso_id
ORDER BY a.nome;
```

```text
aluno | curso
Lia | Software
Nina | Software
Téo | Redes
```

Vale observar:

- A condição de ligação vai no `ON`. Em geral, ela iguala a chave estrangeira à chave primária.
- `a` e `c` são apelidos das tabelas. Como as duas têm uma coluna `nome`, é preciso dizer qual delas. Sem isso, o SGBD acusa ambiguidade.
- `INNER` é opcional. `JOIN` sozinho significa junção interna.

### Quem fica de fora

Raul não apareceu, pois não tem curso. Design também não, pois não tem alunos. A junção interna **descarta as linhas sem par**, dos dois lados e sem aviso. Se a secretaria pediu "todos os alunos", essa consulta está errada para o pedido, mesmo sem dar erro. Para manter as linhas sem par existe a junção externa, estudada em Banco de Dados II.

### Filtrar depois de ligar

```sql
SELECT a.nome
FROM aluno AS a
JOIN curso AS c ON c.id = a.curso_id
WHERE c.nome = 'Software'
ORDER BY a.nome;
```

```text
nome
Lia
Nina
```

Na junção interna, uma condição no `ON` ou no `WHERE` dá o mesmo resultado. Ainda assim, separe por função: no `ON`, o que **liga** as tabelas. No `WHERE`, o que **filtra** o resultado. Você ainda encontrará o estilo antigo, `FROM aluno a, curso c WHERE c.id = a.curso_id`. Ele funciona, mas esquecer a condição gera um produto cartesiano sem nenhum aviso.

### Três ou mais tabelas

Em um relacionamento n:n, é preciso passar pela tabela de ligação. Acrescentamos professores e quem ensina em qual curso:

```sql
CREATE TABLE professor (
  id   integer PRIMARY KEY,
  nome text NOT NULL
);

CREATE TABLE ensina (
  professor_id integer REFERENCES professor (id),
  curso_id     integer REFERENCES curso (id),
  horas        integer NOT NULL,
  PRIMARY KEY (professor_id, curso_id)
);

INSERT INTO professor (id, nome) VALUES (1, 'Otávio'), (2, 'Rosa');
INSERT INTO ensina (professor_id, curso_id, horas) VALUES (1, 1, 40), (1, 2, 60), (2, 2, 30);
```

```sql
SELECT p.nome AS professor, c.nome AS curso, e.horas
FROM professor AS p
JOIN ensina AS e ON e.professor_id = p.id
JOIN curso AS c ON c.id = e.curso_id
ORDER BY p.nome, c.nome;
```

```text
professor | curso | horas
Otávio | Redes | 40
Otávio | Software | 60
Rosa | Software | 30
```

Leia passo a passo: professores com suas linhas em `ensina`, e cada uma com o curso correspondente. Para ligar N tabelas em sequência, você precisa de pelo menos N menos 1 condições de ligação. Contá-las é um teste rápido.

### Junção com agregação

Quantos alunos há em cada curso?

```sql
SELECT c.nome, COUNT(*) AS alunos
FROM curso AS c
JOIN aluno AS a ON a.curso_id = c.id
GROUP BY c.id, c.nome
ORDER BY c.nome;
```

```text
nome | alunos
Redes | 1
Software | 2
```

Agrupamos por `c.id` além do nome para não misturar dois cursos que tenham o mesmo nome. Design não aparece com zero: a junção interna já o descartou.

### Quando as linhas se multiplicam

A junção devolve uma linha para **cada par** que atende à condição. Do lado 1 para o lado n, a linha do lado 1 se repete. Isso é correto, mas causa estragos quando se soma um valor do lado repetido. Veja a carga horária de cada curso junto com os alunos:

```sql
SELECT c.nome, SUM(e.horas) AS horas
FROM curso AS c
JOIN ensina AS e ON e.curso_id = c.id
JOIN aluno AS a ON a.curso_id = c.id
GROUP BY c.id, c.nome
ORDER BY c.nome;
```

```text
nome | horas
Redes | 40
Software | 180
```

Software tem 60 + 30 = 90 horas, mas o resultado diz 180. O curso tem 2 linhas em `ensina` e 2 alunos, e a junção forma as 4 combinações: cada hora foi contada uma vez por aluno. A tabela `aluno` nem era necessária para a pergunta. Sem ela, o resultado é 90.

Sempre que juntar **dois** lados n a partir do mesmo lado 1, desconfie das somas e contagens.

### Junção de uma tabela com ela mesma

Quando a tabela se refere a si própria, use-a duas vezes, com apelidos diferentes:

```sql
CREATE TABLE funcionario (
  id       integer PRIMARY KEY,
  nome     text NOT NULL,
  chefe_id integer REFERENCES funcionario (id)
);

INSERT INTO funcionario (id, nome, chefe_id) VALUES
  (1, 'Marta', NULL), (2, 'João', 1), (3, 'Bia', 1);

SELECT f.nome AS funcionario, ch.nome AS chefe
FROM funcionario AS f
JOIN funcionario AS ch ON ch.id = f.chefe_id
ORDER BY f.nome;
```

```text
funcionario | chefe
Bia | Marta
João | Marta
```

Os apelidos dizem o papel de cada cópia. Marta não aparece como funcionária, pois não tem chefe.

## Erros comuns

### Ligar pelas colunas erradas

`JOIN curso c ON c.id = a.id` compara o código do curso com o código do **aluno**. A consulta roda e pode até trazer algumas linhas, por coincidência de números. Confira se a igualdade segue a chave estrangeira.

### Esquecer uma condição

Com três tabelas e uma só ligação, a terceira entra como produto cartesiano. Sintomas: linhas demais, combinações absurdas e consulta lenta.

### Consertar repetição com DISTINCT

Linhas repetidas aparecem, alguém acrescenta `DISTINCT`, e a lista parece certa. A causa, uma tabela a mais ou uma ligação incompleta, continua lá e vai estragar a próxima soma. Descubra de onde vem a repetição antes de escondê-la.

### Usar NATURAL JOIN sem perceber o risco

`NATURAL JOIN` liga por todas as colunas de mesmo nome. Entre `aluno` e `curso`, seriam `id` **e** `nome`, e o resultado seria vazio. Se amanhã alguém criar uma coluna de mesmo nome nas duas tabelas, a consulta muda de sentido sozinha. Prefira o `ON` explícito.

## No dia a dia das empresas

**Relatório com total inflado.** O faturamento do mês dobra depois que alguém inclui as formas de pagamento no relatório. Pedidos pagos com dois cartões passaram a contar duas vezes. A revisão de uma consulta com `JOIN` e `SUM` sempre pergunta: essa junção pode repetir linhas?

**Clientes que sumiram.** Uma tela lista clientes com a cidade. Quem não tem cidade cadastrada desaparece, e o suporte recebe reclamações. A junção interna estava certa para outra pergunta.

**Uma consulta no lugar de cem.** Um programa busca 100 pedidos e, em um laço, faz uma consulta por pedido para achar o cliente. Uma junção traz tudo de uma vez, com uma só ida ao banco. Esse defeito é conhecido como problema das N+1 consultas.
