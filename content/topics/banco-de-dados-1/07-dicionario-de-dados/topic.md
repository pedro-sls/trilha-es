---
title: Dicionário de dados
summary: Como documentar o significado de tabelas e colunas para que todos interpretem os dados do mesmo jeito.
estimatedMinutes: 35
requires:
  - banco-de-dados-1/do-conceitual-ao-logico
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

Você entra em um projeto e encontra a tabela `pedido`:

| id  | dt         | vl     | st  |
| --- | ---------- | ------ | --- |
| 501 | 2026-03-02 | 120.00 | 3   |
| 502 | 2026-03-02 | 80.00  | 9   |

`dt` é a data da compra ou da entrega? `vl` inclui frete? O que quer dizer `st` igual a 9? A estrutura do banco não responde. Duas pessoas podem fazer o relatório "vendas de março" e chegar a totais diferentes, as duas certas de que acertaram.

O **dicionário de dados** é a documentação que elimina essas dúvidas. Ele descreve cada tabela e cada coluna: o que significa, de que tipo é, que valores aceita e que regras segue.

### O que registrar

Para cada **tabela**:

- o que uma linha representa, em uma frase;
- quem cria e quem altera os dados;
- por quanto tempo ficam guardados, quando houver regra.

Para cada **coluna**:

| Campo         | Pergunta que responde                                   |
| ------------- | ------------------------------------------------------- |
| Nome          | Como a coluna se chama no banco?                        |
| Descrição     | O que o valor significa para o negócio?                 |
| Tipo          | Texto, número, data? De que tamanho?                    |
| Unidade       | Reais ou centavos? Quilos ou gramas? Qual fuso horário? |
| Obrigatória   | Aceita nulo? E o que o nulo quer dizer aqui?            |
| Domínio       | Quais valores são válidos? O que cada código significa? |
| Chave         | É primária, estrangeira (para onde?) ou única?          |
| Exemplo       | Como é um valor típico, inventado?                      |
| Sensibilidade | É dado pessoal? Quem pode ver?                          |

A descrição do que **uma linha** representa parece óbvia e é a que mais evita erros. "Uma linha por pedido" e "uma linha por item de pedido" levam a somas bem diferentes.

### Um exemplo completo

**Tabela `pedido`**: uma linha para cada compra finalizada no site. É criada pela loja e alterada pelo sistema de entregas.

| Coluna        | Tipo           | Obrig. | Descrição e domínio                                                    |
| ------------- | -------------- | ------ | ---------------------------------------------------------------------- |
| `id`          | integer        | sim    | Identificador artificial. Chave primária.                              |
| `criado_em`   | timestamptz    | sim    | Momento em que o cliente confirmou a compra.                           |
| `valor_total` | numeric(10, 2) | sim    | Em reais, com desconto aplicado e **sem** o frete. Maior ou igual a 0. |
| `situacao`    | text           | sim    | `aberto`, `pago`, `enviado`, `entregue` ou `cancelado`.                |
| `entregue_em` | timestamptz    | não    | Momento da entrega. Nulo enquanto ela não ocorre.                      |
| `cliente_id`  | integer        | sim    | Quem comprou. Chave estrangeira para `cliente`.                        |

Compare com a tabela do início. Além da documentação, os nomes melhoraram: `criado_em` diz mais do que `dt`, e `situacao` com palavras dispensa decorar que 9 é cancelado. **Bons nomes diminuem o dicionário.** Ele deve explicar o que o nome não consegue.

### Descrição boa e descrição inútil

| Coluna        | Inútil              | Útil                                                                       |
| ------------- | ------------------- | -------------------------------------------------------------------------- |
| `valor_total` | "Valor total"       | "Em reais, com desconto e sem frete"                                       |
| `ativo`       | "Indica se é ativo" | "Falso quando o cliente pediu encerramento. Clientes inativos não compram" |
| `peso`        | "Peso do animal"    | "Em quilogramas, medido na consulta. Nulo se não foi medido"               |

A descrição inútil repete o nome da coluna. A útil responde ao que uma pessoa nova perguntaria.

### O catálogo do SGBD

Parte do dicionário já existe. O SGBD guarda no **catálogo** os nomes, tipos, chaves e restrições. É a parte que ele usa para funcionar, por isso está sempre atualizada. No PostgreSQL e em vários outros SGBDs, o catálogo pode ser consultado pelas visões padronizadas do `information_schema`:

```sql
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'pedido'
ORDER BY ordinal_position;
```

A sintaxe das consultas será estudada adiante. Por enquanto, repare que a resposta é uma tabela sobre a tabela:

```text
 column_name |        data_type         | is_nullable
-------------+--------------------------+-------------
 id          | integer                  | NO
 criado_em   | timestamp with time zone | NO
 valor_total | numeric                  | NO
 situacao    | text                     | NO
 entregue_em | timestamp with time zone | YES
 cliente_id  | integer                  | NO
```

O SQLite não tem `information_schema`. Nele, a mesma pergunta se faz com `PRAGMA table_info(pedido)`.

O que o catálogo não sabe é o **significado**. Nenhum SGBD deduz que `valor_total` exclui o frete. Essa parte precisa ser escrita por pessoas.

### Descrições guardadas no próprio banco

O PostgreSQL permite anexar comentários a tabelas e colunas:

```sql
COMMENT ON TABLE pedido IS 'Uma linha por compra finalizada no site.';
COMMENT ON COLUMN pedido.valor_total IS 'Em reais, com desconto e sem frete.';
```

`COMMENT ON` não faz parte do padrão SQL, mas o Oracle também o oferece. O MySQL usa a cláusula `COMMENT` na criação da coluna. O SQLite não tem recurso equivalente.

A vantagem é a proximidade: ferramentas de administração mostram o comentário ao lado da coluna, e ele pode ser alterado no mesmo arquivo que altera a tabela. Outra opção é um documento de texto no repositório do projeto. O melhor lugar é aquele em que o time de fato atualiza a documentação.

### Quando escrever

O dicionário começa junto com o modelo lógico, quando cada coluna está sendo discutida e as respostas estão frescas. Depois, acompanha as mudanças: **quem altera a estrutura altera o dicionário na mesma entrega.** Um dicionário desatualizado é pior do que nenhum, pois as pessoas confiam nele.

Se o sistema já existe e não tem documentação, não tente descrever duzentas colunas de uma vez. Comece pelas tabelas mais usadas e pelas dúvidas que mais se repetem.

## Erros comuns

### Repetir o nome da coluna como descrição

"`data_cadastro`: data do cadastro" ocupa espaço e não informa. Pergunte o que alguém poderia interpretar errado: é a data em que a pessoa preencheu o formulário ou em que foi aprovada?

### Não explicar o nulo

Uma coluna `encerrado_em` nula pode significar "ainda aberto" ou "não sabemos". Quem conta contratos ativos precisa dessa informação. Registre o significado do nulo em toda coluna que o aceita.

### Esquecer a unidade

`duracao = 90` pode ser segundos ou minutos. O erro só aparece quando alguém soma valores de sistemas diferentes. Escreva a unidade na descrição ou no nome, como `duracao_segundos`.

### Usar dados reais como exemplo

Copiar o CPF de um cliente para a coluna "Exemplo" espalha um dado pessoal por documentos e repositórios. Use sempre valores inventados.

## No dia a dia das empresas

**Dois relatórios que não batem.** O financeiro e o comercial apresentam totais diferentes para o mesmo mês. Um somou `valor_total`, o outro somou também o frete. A solução definitiva não é corrigir um relatório, e sim registrar a definição e usá-la nos dois.

**Pedido de um cliente sobre seus dados.** Alguém pergunta quais dados pessoais a empresa guarda sobre ele. Com as colunas pessoais marcadas no dicionário, a equipe sabe onde procurar. Sem isso, começa uma investigação tabela por tabela.

**Revisão de mudança.** Um colega abre uma alteração que cria a coluna `tipo`. A primeira pergunta da revisão é "quais valores ela aceita e o que cada um significa?". A resposta vai para o comentário da coluna, e não só para a conversa.
