---
title: Projeto e implementação de banco de dados relacional
summary: Um projeto completo, da conversa com o cliente às tabelas testadas, com as decisões justificadas.
estimatedMinutes: 70
requires:
  - banco-de-dados-1/do-conceitual-ao-logico
  - banco-de-dados-1/normalizacao
  - banco-de-dados-1/produto-cartesiano-e-juncao
references:
  - author: HEUSER, Carlos Alberto
    title: Projeto de banco de dados
    publisher: Bookman
    year: 2009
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

O laboratório de informática empresta equipamentos, e o controle é feito em um caderno. A coordenação descreve o que quer:

> "Temos vários equipamentos de cada modelo, por exemplo oito notebooks iguais. O aluno reserva um equipamento por um período. Quando devolve, anotamos a data. Quero saber o que está atrasado e quais modelos são mais procurados. Um equipamento quebrado não pode ser emprestado."

Você já estudou cada etapa isoladamente. Agora vamos percorrer todas elas em um caso só. O processo é este:

1. levantar requisitos;
2. fazer o modelo conceitual;
3. derivar o modelo lógico;
4. verificar a normalização;
5. implementar o modelo físico;
6. testar com as perguntas do negócio.

### 1. Requisitos: perguntas antes de tabelas

O texto deixa dúvidas, e cada resposta muda o projeto:

| Pergunta                                                | Resposta da coordenação   |
| ------------------------------------------------------- | ------------------------- |
| Um empréstimo pode ter vários equipamentos?             | Não, um de cada vez       |
| O aluno reserva um modelo ou um equipamento específico? | Um equipamento específico |
| Precisamos guardar empréstimos já devolvidos?           | Sim, para as estatísticas |
| O aluno tem limite de empréstimos simultâneos?          | Sim, dois                 |

Escreva também as **perguntas que o banco deve responder**: o que está atrasado, quais modelos são mais procurados e quais equipamentos estão livres. Elas serão o teste final do projeto.

### 2. Modelo conceitual

```text
[MODELO]      (1,1) ---- <tem>     ---- (0,n) [EQUIPAMENTO]
[EQUIPAMENTO] (1,1) ---- <sai em>  ---- (0,n) [EMPRÉSTIMO]
[ALUNO]       (1,1) ---- <faz>     ---- (0,n) [EMPRÉSTIMO]

MODELO (código, nome)             EQUIPAMENTO (patrimônio, em manutenção)
ALUNO (matrícula, nome, e-mail)   EMPRÉSTIMO (código, retirada, prazo, devolução [opcional])
```

MODELO e EQUIPAMENTO são separados porque "notebook X" é diferente de "o notebook de patrimônio 1007". EMPRÉSTIMO é entidade, e não relacionamento n:n, porque o mesmo aluno pode levar o mesmo equipamento mais de uma vez.

"Atrasado" e "emprestado" não são atributos. São deduzidos das datas, e guardá-los criaria redundância.

### 3. Modelo lógico

```text
modelo      (id, nome)                                                PK: id   única: nome
equipamento (patrimonio, modelo_id, em_manutencao)                    PK: patrimonio
aluno       (matricula, nome, email)                                  PK: matricula   única: email
emprestimo  (id, patrimonio, matricula, retirada, prazo, devolucao?)  PK: id
```

Os três relacionamentos 1:n viraram chaves estrangeiras no lado n.

### 4. Normalização

Verifique tabela por tabela. Em `emprestimo`, tudo depende do `id`, sem intermediários? Se o nome do aluno estivesse ali, haveria a corrente id → matrícula → nome, e a 3FN seria violada. Não está. As quatro tabelas estão na 3FN.

Quando o modelo conceitual é bem feito, a normalização costuma apenas confirmar o resultado. Se ela apontar um problema, provavelmente faltou uma entidade.

### 5. Implementação

```sql
CREATE TABLE modelo (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome text NOT NULL UNIQUE
);

CREATE TABLE equipamento (
  patrimonio    integer PRIMARY KEY,
  modelo_id     integer NOT NULL REFERENCES modelo (id),
  em_manutencao boolean NOT NULL DEFAULT false
);

CREATE TABLE aluno (
  matricula text PRIMARY KEY,
  nome      text NOT NULL,
  email     text NOT NULL UNIQUE
);

CREATE TABLE emprestimo (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  patrimonio integer NOT NULL REFERENCES equipamento (patrimonio),
  matricula  text NOT NULL REFERENCES aluno (matricula),
  retirada   date NOT NULL DEFAULT CURRENT_DATE,
  prazo      date NOT NULL,
  devolucao  date,
  CHECK (prazo >= retirada),
  CHECK (devolucao >= retirada)
);
```

Decisões que merecem justificativa:

- **`matricula` é texto**, porque pode ter zeros à esquerda e ninguém faz contas com ela.
- **Nenhuma exclusão se propaga.** Apagar um aluno não deve apagar o histórico, então o padrão, que é recusar, serve.
- **`CHECK (devolucao >= retirada)`** aceita devolução nula, o que é desejado.

Falta a regra mais importante: um equipamento não pode ter dois empréstimos abertos. Uma restrição `UNIQUE (patrimonio)` proibiria também os antigos. O PostgreSQL e o SQLite têm **índices únicos parciais**, que valem só para parte das linhas:

```sql
CREATE UNIQUE INDEX emprestimo_aberto_unico
ON emprestimo (patrimonio)
WHERE devolucao IS NULL;
```

Esse recurso não está no padrão SQL, e nem todo SGBD o oferece.

Sobraram duas regras: o limite de dois empréstimos por aluno e a proibição de emprestar equipamento em manutenção. Elas envolvem várias linhas ou tabelas, e um `CHECK` só enxerga a própria linha. Ficam para a aplicação, dentro de uma transação, ou para gatilhos. **Registre-as no dicionário de dados** para que ninguém pense que o banco já as garante.

### 6. Testar com dados e perguntas

```sql
INSERT INTO modelo (nome) VALUES ('Notebook'), ('Projetor'), ('Tablet');

INSERT INTO equipamento (patrimonio, modelo_id, em_manutencao) VALUES
  (1001, 1, false), (1002, 1, false), (2001, 2, false), (3001, 3, true);

INSERT INTO aluno (matricula, nome, email) VALUES
  ('0101', 'Lia', 'lia@example.com'),
  ('0102', 'Téo', 'teo@example.com');

INSERT INTO emprestimo (patrimonio, matricula, retirada, prazo, devolucao) VALUES
  (1001, '0101', '2026-05-04', '2026-05-06', '2026-05-06'),
  (1001, '0102', '2026-05-07', '2026-05-08', NULL),
  (2001, '0101', '2026-05-08', '2026-05-15', NULL);
```

O que está atrasado em 10 de maio? Em uso real, a data fixa seria `CURRENT_DATE`:

```sql
SELECT a.nome, e.patrimonio, e.prazo
FROM emprestimo AS e
JOIN aluno AS a ON a.matricula = e.matricula
WHERE e.devolucao IS NULL AND e.prazo < DATE '2026-05-10';
```

O resultado é uma linha: Téo, com o equipamento 1001 e prazo em 8 de maio.

Quais modelos são mais procurados?

```sql
SELECT m.nome, COUNT(*) AS emprestimos
FROM emprestimo AS e
JOIN equipamento AS eq ON eq.patrimonio = e.patrimonio
JOIN modelo AS m ON m.id = eq.modelo_id
GROUP BY m.id, m.nome
ORDER BY emprestimos DESC;
```

```text
nome | emprestimos
Notebook | 2
Projetor | 1
```

Teste também o que deve **falhar**. Um projeto só está bom se recusar o que é errado:

```sql
INSERT INTO emprestimo (patrimonio, matricula, retirada, prazo)
VALUES (1001, '0101', '2026-05-09', '2026-05-12');
```

O equipamento 1001 ainda está com Téo, e o banco recusa:

```text
ERROR:  duplicate key value violates unique constraint "emprestimo_aberto_unico"
```

### Lista de conferência

- Toda tabela tem chave primária, e as chaves naturais foram declaradas únicas.
- Toda ligação tem chave estrangeira, com a ação de exclusão pensada.
- Cada coluna que aceita nulo tem um motivo.
- As regras que o banco não garante estão escritas em algum lugar.
- Cada pergunta do negócio foi respondida por uma consulta.
- Os casos inválidos foram testados e recusados.

## Erros comuns

### Guardar o que pode ser calculado

Uma coluna `atrasado` precisa ser atualizada todos os dias por uma rotina. No dia em que ela falhar, o banco mente. Calcule a partir de `prazo` e `devolucao`.

### Testar apenas o caso feliz

Inserir três linhas válidas prova pouco. Tente um prazo anterior à retirada, um aluno inexistente, um e-mail repetido. É nesses testes que se descobre a restrição esquecida.

### Projetar para um futuro imaginado

"E se um dia houver filiais em outros países?" leva a tabelas que ninguém usa e que complicam cada consulta. Atenda aos requisitos atuais com um projeto limpo. Alterar uma estrutura limpa depois é viável.

### Escolher tipos por hábito

Matrícula, CPF e telefone como inteiros perdem zeros à esquerda. Datas como texto livre aceitam `31/02`. O tipo é a primeira restrição da coluna.

## No dia a dia das empresas

**Proposta curta antes da implementação.** Para um módulo novo, a pessoa responsável escreve uma página com o diagrama, as tabelas e as regras que ficarão fora do banco. A revisão dessa página custa minutos. A revisão depois de o sistema estar no ar custa muito mais.

**Dados de exemplo no repositório.** O time mantém um arquivo com dados fictícios que cria um ambiente completo em segundos. Quem chega consegue rodar o sistema no primeiro dia, e ninguém precisa copiar dados reais.

**Regra que mudou.** O laboratório passa a permitir empréstimos com vários equipamentos. Com o modelo documentado, fica claro o impacto: surge uma tabela de itens, e a devolução passa a ser por item. A estimativa é feita sobre o diagrama, e não no escuro.
