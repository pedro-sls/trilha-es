---
title: "SQL: operações de conjuntos"
summary: Como empilhar, cruzar e subtrair resultados de consultas com UNION, INTERSECT e EXCEPT.
estimatedMinutes: 40
requires:
  - banco-de-dados-1/algebra-relacional
  - banco-de-dados-1/consultas-simples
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

Uma loja tem uma tabela de clientes e outra de pessoas inscritas no boletim por e-mail. O marketing faz três pedidos:

1. uma lista única com todos os e-mails, sem repetir ninguém;
2. quem é cliente **e** recebe o boletim;
3. quem recebe o boletim, mas ainda **não** é cliente.

Uma junção coloca colunas lado a lado. Aqui, o que se quer é tratar cada lista como um **conjunto** e combinar as listas inteiras. Para isso existem os operadores de conjuntos.

```sql
CREATE TABLE cliente (
  id     integer PRIMARY KEY,
  email  text NOT NULL,
  cidade text
);

CREATE TABLE boletim (
  email  text PRIMARY KEY,
  origem text NOT NULL
);

INSERT INTO cliente (id, email, cidade) VALUES
  (1, 'ana@exemplo.com', 'Patos'),
  (2, 'bento@exemplo.com', 'Sousa'),
  (3, 'cida@exemplo.com', 'Patos');

INSERT INTO boletim (email, origem) VALUES
  ('ana@exemplo.com', 'site'),
  ('davi@exemplo.com', 'evento'),
  ('cida@exemplo.com', 'site');
```

### UNION: tudo de um e tudo do outro

```sql
SELECT email FROM cliente
UNION
SELECT email FROM boletim
ORDER BY email;
```

```text
email
ana@exemplo.com
bento@exemplo.com
cida@exemplo.com
davi@exemplo.com
```

São 3 linhas de cada lado, mas o resultado tem 4. `UNION` elimina as repetições, tanto as que existem entre os dois lados quanto as que já existiam dentro de um deles.

### UNION ALL: manter as repetições

```sql
SELECT email FROM cliente
UNION ALL
SELECT email FROM boletim;
```

Esse comando devolve as 6 linhas. Para eliminar repetições, o SGBD precisa ordenar as linhas ou montar uma tabela auxiliar. `UNION ALL` dispensa esse trabalho. Use-o quando:

- as repetições **têm significado**, como em um extrato que junta entradas e saídas;
- você **sabe** que não há repetição, porque os dois lados são separados por natureza.

A escolha muda totais. Se duas vendas diferentes têm o mesmo valor e você selecionou só a coluna `valor`, `UNION` guarda uma só, e a soma sai errada.

### INTERSECT: o que está nos dois

```sql
SELECT email FROM cliente
INTERSECT
SELECT email FROM boletim
ORDER BY email;
```

```text
email
ana@exemplo.com
cida@exemplo.com
```

### EXCEPT: o que está no primeiro e não no segundo

```sql
SELECT email FROM boletim
EXCEPT
SELECT email FROM cliente;
```

```text
email
davi@exemplo.com
```

A ordem importa. Invertendo os lados, a pergunta vira "clientes que não recebem o boletim", e a resposta é Bento.

No Oracle, o nome tradicional desse operador é `MINUS`. O MySQL só passou a ter `INTERSECT` e `EXCEPT` na versão 8.0.31, então você ainda encontrará sistemas que resolvem o mesmo com subconsultas.

### As regras da compatibilidade

Os dois lados precisam ter:

- a **mesma quantidade** de colunas;
- tipos **compatíveis**, posição por posição.

As colunas são associadas pela **posição**, não pelo nome. Esta consulta é aceita e está errada:

```sql
SELECT email, cidade FROM cliente
UNION
SELECT origem, email FROM boletim;
```

Os dois campos são texto, e o SGBD não tem como saber que você trocou a ordem. Os nomes das colunas do resultado vêm da **primeira** consulta.

### Uma coluna a mais para dizer a origem

Ao juntar listas, costuma ser útil registrar de onde veio cada linha:

```sql
SELECT email, 'cliente' AS tipo FROM cliente
UNION ALL
SELECT email, 'boletim' FROM boletim
ORDER BY email, tipo;
```

```text
email | tipo
ana@exemplo.com | boletim
ana@exemplo.com | cliente
bento@exemplo.com | cliente
cida@exemplo.com | boletim
cida@exemplo.com | cliente
davi@exemplo.com | boletim
```

Com essa coluna, nem o `UNION` eliminaria a repetição de Ana: a comparação é da **linha inteira**, e as linhas são diferentes.

Quando um lado não tem a informação do outro, complete com um valor fixo ou com `NULL`:

```sql
SELECT email, cidade FROM cliente
UNION ALL
SELECT email, NULL FROM boletim;
```

### Ordenação e precedência

O `ORDER BY` aparece uma vez, no fim, e vale para o resultado todo. Para ordenar ou limitar só uma parte, coloque-a entre parênteses, forma aceita pelo PostgreSQL. O SQLite não aceita parênteses em volta de cada parte, mas aceita uma subconsulta no `FROM`.

Ao misturar operadores, há uma diferença perigosa. No padrão SQL e no PostgreSQL, `INTERSECT` é avaliado antes de `UNION` e `EXCEPT`, que são avaliados da esquerda para a direita. No SQLite, todos têm a mesma precedência, da esquerda para a direita. A mesma consulta pode dar resultados diferentes:

```sql
SELECT 1 AS n
UNION
SELECT 2
INTERSECT
SELECT 2
ORDER BY n;
```

No PostgreSQL, o resultado tem 1 e 2: primeiro a interseção de {2} com {2}, depois a união com {1}. No SQLite, o resultado tem só 2. Use parênteses ou dê nome às etapas com `WITH`, estudado no tópico de subconsultas, para não depender disso.

### Nulos

Nos operadores de conjuntos, dois nulos são considerados **iguais**. `UNION` mantém um só, e `EXCEPT` remove um nulo se o outro lado também tiver. É o contrário do que ocorre com `=`, em que nulo comparado com nulo dá desconhecido. Isso torna o `EXCEPT` mais seguro que `NOT IN` quando há nulos, como você verá em subconsultas.

### Variantes com ALL

O PostgreSQL também tem `INTERSECT ALL` e `EXCEPT ALL`, que levam em conta a quantidade de repetições. Se o primeiro lado tem três linhas iguais e o segundo tem uma, `EXCEPT ALL` devolve duas, enquanto `EXCEPT` não devolve nenhuma. O SQLite não oferece essas variantes.

### Comparar duas tabelas

Um uso prático: verificar se uma cópia é fiel. Basta perguntar o que há em uma e não na outra, nos dois sentidos:

```sql
(SELECT email FROM cliente EXCEPT SELECT email FROM boletim)
UNION ALL
(SELECT email FROM boletim EXCEPT SELECT email FROM cliente)
ORDER BY email;
```

```text
email
bento@exemplo.com
davi@exemplo.com
```

Resultado vazio significa que os dois lados têm o mesmo conjunto de linhas. Se puder haver linhas repetidas, compare também a quantidade.

## Erros comuns

### Usar UNION por hábito

`UNION` parece a forma normal, e `UNION ALL`, uma variação. O efeito prático é o oposto: `UNION` faz um trabalho a mais e pode **apagar dados legítimos**, como duas vendas iguais. Decida se as repetições são erro ou fato antes de escolher.

### Trocar a ordem das colunas

Como a associação é por posição, uma troca entre colunas do mesmo tipo passa sem erro. Ao revisar, compare as listas do `SELECT` uma embaixo da outra.

### Incluir uma coluna que torna tudo diferente

Para achar e-mails em comum, `SELECT id, email ... INTERSECT SELECT origem, email ...` compara o par inteiro. Selecione apenas o que define a igualdade.

### Usar operação de conjuntos quando a pergunta pede junção

"E-mail do cliente e origem da inscrição, na mesma linha" pede colunas das duas tabelas. `INTERSECT` só devolve o que é comum aos dois lados. Use `JOIN`.

## No dia a dia das empresas

**Linha do tempo.** A tela de um cliente mostra pedidos, pagamentos e mensagens em ordem de data. Cada assunto está em uma tabela. O time une as três com `UNION ALL`, uma coluna de tipo e a ordenação no fim.

**Conferir uma migração.** Depois de copiar dados para uma estrutura nova, a equipe roda `EXCEPT` nos dois sentidos. As linhas que sobram são exatamente as que precisam de investigação.

**Lista de envio.** Antes de um comunicado, a lista de destinatários é a de clientes, menos a de quem pediu para não receber. O `EXCEPT` deixa a regra visível na consulta, o que facilita a revisão de um ponto sensível.
