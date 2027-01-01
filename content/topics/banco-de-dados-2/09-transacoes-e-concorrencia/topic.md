---
title: Gerenciamento de transações, concorrência e falhas
summary: Como manter os dados corretos quando várias operações acontecem ao mesmo tempo ou são interrompidas.
estimatedMinutes: 70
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

Resta um ingresso. Ana e Bento clicam em "comprar" no mesmo segundo. O programa faz duas etapas: lê a quantidade e, se for maior que zero, grava a quantidade menos um.

| Tempo | Sessão de Ana  | Sessão de Bento | Estoque gravado |
| ----- | -------------- | --------------- | --------------- |
| 1     | lê 1           |                 | 1               |
| 2     |                | lê 1            | 1               |
| 3     | grava 0, vende |                 | 0               |
| 4     |                | grava 0, vende  | 0               |

Dois ingressos vendidos, um só existia. Cada programa, sozinho, está correto. O erro nasce do **entrelaçamento**. Ele não aparece nos testes de uma pessoa só e surge no dia de maior movimento.

### Transação e ACID

Uma **transação** é um grupo de operações tratado como unidade. Começa com `BEGIN` e termina com `COMMIT`, que confirma, ou `ROLLBACK`, que desfaz.

```sql
CREATE TABLE conta (
  id    integer PRIMARY KEY,
  saldo integer NOT NULL CHECK (saldo >= 0)
);
INSERT INTO conta VALUES (1, 500), (2, 200);

BEGIN;
UPDATE conta SET saldo = saldo - 100 WHERE id = 1;
UPDATE conta SET saldo = saldo + 100 WHERE id = 2;
COMMIT;
```

As garantias são conhecidas pela sigla **ACID**:

- **Atomicidade:** tudo ou nada. Uma queda entre os dois `UPDATE` desfaz o primeiro.
- **Consistência:** a transação leva o banco de um estado válido a outro. O SGBD garante as restrições declaradas. As demais regras são responsabilidade do seu código.
- **Isolamento:** transações simultâneas não veem os estados intermediários umas das outras, no grau escolhido.
- **Durabilidade:** depois do `COMMIT` confirmado, o efeito sobrevive a uma queda.

Fora de uma transação explícita, cada comando é uma transação própria.

### Os problemas da concorrência

| Fenômeno                  | O que acontece                                                                      |
| ------------------------- | ----------------------------------------------------------------------------------- |
| **Leitura suja**          | Ler um valor que outra transação gravou e ainda pode desfazer                       |
| **Leitura não repetível** | Ler a mesma linha duas vezes e ver valores diferentes                               |
| **Leitura fantasma**      | Repetir uma busca e encontrar linhas que não existiam                               |
| **Atualização perdida**   | Duas transações leem o mesmo valor, e a segunda gravação apaga o efeito da primeira |
| **Desvio de escrita**     | Cada transação lê o que a outra vai mudar e, juntas, violam uma regra               |

O ingresso é uma atualização perdida. Um exemplo de desvio de escrita: a regra exige ao menos um médico de plantão. Dois estão de plantão, cada um verifica que há outro e sai. As gravações são em linhas diferentes, e o plantão fica vazio.

### Níveis de isolamento

Se as transações executassem uma de cada vez, em série, nada disso existiria, mas o sistema seria lento. O ideal é que o resultado seja **igual ao de alguma ordem em série**, mesmo com execução simultânea. Isso se chama **serializabilidade**. Como garanti-la tem custo, o padrão SQL define quatro níveis:

| Nível              | Leitura suja | Não repetível | Fantasma  |
| ------------------ | ------------ | ------------- | --------- |
| `READ UNCOMMITTED` | permitida    | permitida     | permitida |
| `READ COMMITTED`   | impedida     | permitida     | permitida |
| `REPEATABLE READ`  | impedida     | impedida      | permitida |
| `SERIALIZABLE`     | impedida     | impedida      | impedida  |

A tabela mostra o **mínimo** exigido. O PostgreSQL vai além: nunca permite leitura suja e, em `REPEATABLE READ`, também impede fantasmas. O nível padrão varia: é `READ COMMITTED` no PostgreSQL e no Oracle, e `REPEATABLE READ` no MySQL com InnoDB.

Os outros dois fenômenos não entram na tabela do padrão. No PostgreSQL, `REPEATABLE READ` responde à atualização perdida com um erro. Sem bloqueio explícito, só `SERIALIZABLE` evita o desvio de escrita.

```sql
BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT saldo FROM conta WHERE id = 1;
COMMIT;
```

Nos dois níveis mais altos, o PostgreSQL pode **abortar** uma transação com erro de serialização, código `40001`. O programa deve então repetir a transação inteira, desde o `BEGIN`.

### Resolver o caso do ingresso

**Opção 1: um comando atômico.** A verificação e a mudança acontecem juntas:

```sql
CREATE TABLE evento (id integer PRIMARY KEY, vagas integer NOT NULL);
INSERT INTO evento VALUES (1, 1), (2, 30);

UPDATE evento SET vagas = vagas - 1
WHERE id = 1 AND vagas > 0;
```

No nível padrão do PostgreSQL, a segunda sessão espera a primeira terminar, reavalia a condição e altera **zero** linhas. O programa confere a quantidade de linhas alteradas: se for zero, esgotou. É a melhor opção quando cabe em um comando.

**Opção 2: bloqueio pessimista.** Se há lógica entre ler e gravar, reserve a linha ao ler:

```sql
BEGIN;
SELECT vagas FROM evento WHERE id = 2 FOR UPDATE;
-- aqui o programa confere as vagas e aplica as outras regras
UPDATE evento SET vagas = vagas - 1 WHERE id = 2;
COMMIT;
```

Quem executar o mesmo `SELECT ... FOR UPDATE` espera até o `COMMIT`.

**Opção 3: bloqueio otimista.** Uma coluna `versao` detecta se alguém mudou a linha desde a leitura: `UPDATE ... SET ..., versao = versao + 1 WHERE id = 1 AND versao = 7`. Zero linhas alteradas significa conflito, e o programa lê de novo ou avisa a pessoa. É adequada para telas de edição, em que ninguém pode segurar um bloqueio enquanto alguém toma café.

### Como o SGBD controla a concorrência

**Bloqueios.** Há bloqueio **compartilhado**, para ler, que convive com outros iguais, e **exclusivo**, para gravar, que não convive com nenhum. No protocolo de **bloqueio em duas fases**, a transação só adquire bloqueios em uma primeira fase e só libera na segunda. Isso garante serializabilidade.

**Versões múltiplas (MVCC).** O PostgreSQL, o Oracle e o InnoDB mantêm versões das linhas. Quem lê vê a versão adequada ao seu momento, sem esperar quem grava. Leituras comuns não bloqueiam gravações, e vice-versa. Duas **gravações** na mesma linha continuam se bloqueando.

### Impasse (deadlock)

A sessão A bloqueia a conta 1 e quer a 2. A sessão B bloqueia a 2 e quer a 1. As duas esperam para sempre. O SGBD detecta o ciclo e aborta uma delas, com erro.

A prevenção é simples: **acessar os recursos sempre na mesma ordem**. Se toda transferência bloquear primeiro a conta de menor número, o ciclo não se forma. Transações curtas também reduzem a chance. Ainda assim, o programa deve estar pronto para repetir uma transação abortada.

### Recuperação de falhas

Gravar no disco a cada alteração, no lugar definitivo, seria lento. O SGBD usa o **registro antecipado** (_write-ahead log_, WAL): antes de alterar os arquivos de dados, grava a descrição da mudança em um registro sequencial. O `COMMIT` só é confirmado depois que o registro está em disco.

Após uma queda, a recuperação lê o registro:

- **Refazer** (_redo_): reaplica mudanças que podem não ter chegado aos arquivos de dados.
- **Desfazer** (_undo_): elimina o efeito das transações sem `COMMIT`.

De tempos em tempos, um **ponto de verificação** (_checkpoint_) grava no lugar definitivo o que está em memória e limita quanto do registro precisa ser relido. No PostgreSQL, a etapa de desfazer é diferente: como há versões, as linhas de transações não confirmadas simplesmente são ignoradas e limpas depois.

### Pontos de salvamento

`SAVEPOINT` permite desfazer só uma parte:

```sql
BEGIN;
UPDATE conta SET saldo = saldo - 50 WHERE id = 1;
SAVEPOINT antes_do_bonus;
UPDATE conta SET saldo = saldo + 999 WHERE id = 2;
ROLLBACK TO SAVEPOINT antes_do_bonus;
COMMIT;

SELECT id, saldo FROM conta ORDER BY id;
```

```text
id | saldo
1 | 350
2 | 300
```

## Erros comuns

### Achar que BEGIN e COMMIT bastam

Colocar o "ler e depois gravar" dentro de uma transação, no nível padrão, **não** impede a venda dupla. A transação garante atomicidade, mas as duas sessões ainda leem 1. É preciso o comando atômico, o bloqueio ou o nível serializável.

### Calcular no programa e gravar o resultado

`UPDATE conta SET saldo = 400` grava uma conta feita com um valor que pode estar velho. Prefira `saldo = saldo - 100`, que usa o valor atual no momento da gravação.

### Esperar algo externo com a transação aberta

Chamar um serviço de pagamento entre o `BEGIN` e o `COMMIT` segura bloqueios por segundos, ou mais se o serviço travar. Faça a chamada fora e use estados, como `pendente` e `confirmado`, para ligar as etapas.

### Ignorar o erro de serialização

O erro `40001` não é um defeito: é o SGBD avisando que aquela ordem não era segura. O programa deve repetir a transação completa, com um limite de tentativas, e não apenas o último comando.

## No dia a dia das empresas

**Pagamento em dobro.** A pessoa clica duas vezes em "pagar". Além de desabilitar o botão, o time cria uma chave única para cada pagamento, a mesma nos dois cliques. A segunda inclusão viola a unicidade, e o sistema devolve o resultado da primeira.

**Edição simultânea.** Duas pessoas editam o mesmo cadastro, e a segunda apaga as mudanças da primeira sem saber. Com uma coluna de versão, o sistema avisa: "este registro foi alterado, recarregue antes de salvar".

**Fila de tarefas.** Vários processos retiram tarefas de uma mesma tabela. Com `SELECT ... FOR UPDATE SKIP LOCKED`, cada um pega uma tarefa livre e pula as que já estão com outro, sem formar fila de espera.
