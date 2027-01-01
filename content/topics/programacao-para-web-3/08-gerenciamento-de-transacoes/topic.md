---
title: Gerenciamento de transações
summary: Como garantir que operações relacionadas aconteçam por inteiro, mesmo com falhas e com acessos simultâneos.
estimatedMinutes: 60
requires:
  - programacao-para-web-3/ciclo-de-vida-de-objetos-persistentes
  - programacao-para-web-3/componentes-de-negocio
references:
  - author: KEITH, Mike; SCHINCARIOL, Merrick; KEITH, Jeremy
    title: "Pro JPA 2: mastering the Java Persistence API"
    publisher: Apress
    year: 2009
  - author: LEONARD, Anghel
    title: "Spring Boot Persistence Best Practices: Optimize Java Persistence Performance in Spring Boot Applications"
    publisher: Apress
    year: 2020
---

## Explicação

Uma transferência de R$ 100 tem dois passos: tirar da conta A e pôr na conta B. O servidor desliga entre um e outro. O dinheiro saiu de A e não chegou a B. Nenhuma linha de código está errada. O que falta é dizer ao banco que os dois passos são uma coisa só.

Uma **transação** é um conjunto de operações tratado como unidade. Ou todas valem (**commit**, a confirmação), ou nenhuma vale (**rollback**, a reversão).

```sql
BEGIN;
UPDATE conta SET saldo_centavos = saldo_centavos - 10000 WHERE id = 1;
UPDATE conta SET saldo_centavos = saldo_centavos + 10000 WHERE id = 2;
COMMIT;
```

### As garantias ACID

- **Atomicidade**: tudo ou nada.
- **Consistência**: ao confirmar, as restrições declaradas no banco estão respeitadas. As regras que você não declarou continuam sendo responsabilidade do código.
- **Isolamento**: transações simultâneas interferem umas nas outras só até o limite permitido pelo nível escolhido.
- **Durabilidade**: depois do commit, os dados sobrevivem a uma queda do sistema.

### Transações em Node.js

Uma transação pertence a uma **conexão**. Como a aplicação usa um conjunto de conexões (_pool_), todos os comandos precisam passar pela mesma. Vale concentrar esse cuidado em uma função:

```javascript
async function emTransacao(pool, trabalho) {
  const conexao = await pool.connect();
  let falhaNaConexao;
  try {
    await conexao.query("BEGIN");
    const resultado = await trabalho(conexao);
    await conexao.query("COMMIT");
    return resultado;
  } catch (erro) {
    try {
      await conexao.query("ROLLBACK");
    } catch (erroNoRollback) {
      falhaNaConexao = erroNoRollback;
    }
    throw erro;
  } finally {
    conexao.release(falhaNaConexao);
  }
}
```

Quem usa a função escreve só a regra:

```javascript
async function transferir(pool, { de, para, centavos }) {
  if (!Number.isSafeInteger(centavos) || centavos <= 0)
    throw new Error("Valor inválido");
  await emTransacao(pool, async (conexao) => {
    const debito = await conexao.query(
      `UPDATE conta SET saldo_centavos = saldo_centavos - $2
       WHERE id = $1 AND saldo_centavos >= $2`,
      [de, centavos],
    );
    if (debito.rowCount !== 1)
      throw new Error("Conta inexistente ou saldo insuficiente");
    const credito = await conexao.query(
      "UPDATE conta SET saldo_centavos = saldo_centavos + $2 WHERE id = $1",
      [para, centavos],
    );
    if (credito.rowCount !== 1) throw new Error("Conta de destino inexistente");
  });
}
```

O valor é verificado antes de tudo, porque um número negativo tiraria dinheiro do destino. Se o destino não existir, o débito já feito é desfeito. O `finally` devolve a conexão ao conjunto em qualquer caso. Se nem o rollback funcionar, a conexão é descartada em vez de reaproveitada.

### Transações declarativas no Spring

Com `@Transactional`, você declara o limite e o contêiner faz o resto: abre a transação antes do método e confirma ou desfaz no fim.

```java
@Service
public class ServicoDeTransferencia {
    private final ContaRepository contas;

    public ServicoDeTransferencia(ContaRepository contas) {
        this.contas = contas;
    }

    @Transactional
    public void transferir(Long de, Long para, BigDecimal valor) {
        Conta origem = contas.findById(de).orElseThrow();
        Conta destino = contas.findById(para).orElseThrow();
        origem.debitar(valor);
        destino.creditar(valor);
    }
}
```

O limite fica no serviço, porque é ele que conhece o conjunto de passos. Se cada repositório abrisse a própria transação, o débito seria confirmado antes do crédito. Ainda falta a esse exemplo uma defesa contra acessos simultâneos, como o campo `@Version` em `Conta`, explicado adiante.

Três comportamentos padrão do Spring surpreendem:

1. O rollback automático ocorre para `RuntimeException` e `Error`. Uma exceção verificada, como `IOException`, leva ao **commit**, a menos que você configure `rollbackFor`.
2. A anotação funciona por meio de um intermediário (_proxy_) que recebe a chamada antes do objeto. Quando um método chama outro **da mesma classe**, a chamada não passa pelo proxy, e o `@Transactional` do segundo é ignorado.
3. Capturar a exceção dentro do método esconde a falha do proxy, que então confirma a transação. Se ela já tiver atravessado outro componente transacional, como um repositório do Spring Data, a transação estará marcada para ser desfeita, e o commit falhará com `UnexpectedRollbackException`.

### Quando duas transações se cruzam

Duas pessoas veem que resta 1 ingresso e compram ao mesmo tempo:

| Momento | Transação A                   | Transação B                   |
| ------- | ----------------------------- | ----------------------------- |
| 1       | lê `estoque = 1`              |                               |
| 2       |                               | lê `estoque = 1`              |
| 3       | grava `estoque = 0`, confirma |                               |
| 4       |                               | grava `estoque = 0`, confirma |

Dois ingressos vendidos, um existente. A gravação de B se baseou em uma leitura velha e encobriu a de A. É a **atualização perdida** (_lost update_). Estar em uma transação não basta para evitá-la: depende do isolamento e da forma de escrever.

O padrão SQL define quatro níveis de isolamento, pelos fenômenos que cada um ainda permite:

| Nível              | Leitura suja | Leitura não repetível | Fantasma |
| ------------------ | ------------ | --------------------- | -------- |
| `READ UNCOMMITTED` | Possível     | Possível              | Possível |
| `READ COMMITTED`   | Não          | Possível              | Possível |
| `REPEATABLE READ`  | Não          | Não                   | Possível |
| `SERIALIZABLE`     | Não          | Não                   | Não      |

**Leitura suja** é ver dados não confirmados. **Leitura não repetível** é ler a mesma linha duas vezes e obter valores diferentes. **Fantasma** é repetir uma busca e encontrar linhas novas. Os bancos podem ser mais rigorosos que o padrão, e o nível inicial varia: no PostgreSQL, é `READ COMMITTED`. Em níveis altos, o banco pode cancelar uma transação por conflito, e a aplicação precisa estar pronta para repeti-la.

### Três defesas contra a atualização perdida

**Atualização condicional.** A verificação e a mudança ficam no mesmo comando, como no `WHERE ... saldo_centavos >= $2` da transferência. Se nenhuma linha for alterada, a condição falhou. É a opção mais simples quando a regra cabe em um `UPDATE`.

**Bloqueio pessimista.** `SELECT ... FOR UPDATE` bloqueia as linhas lidas. Outra transação que queira alterá-las espera. Serve quando conflitos são frequentes, e a transação precisa ser curta.

**Bloqueio otimista.** Ninguém espera. Cada linha tem uma versão, e a gravação só vale se ela não tiver mudado:

```sql
UPDATE evento SET ingressos = 0, versao = 8 WHERE id = 5 AND versao = 7;
```

Zero linhas alteradas significa que alguém passou na frente. Na JPA, basta um campo com `@Version`: a condição é acrescentada sozinha, e o conflito gera `OptimisticLockException`. É a escolha natural para telas de edição, em que a pessoa demora entre ler e gravar. Nesse caso, a versão lida precisa ir com o formulário e ser comparada com a atual ao salvar. Se a segunda requisição apenas buscar a entidade de novo, receberá a versão mais recente, e o conflito passará despercebido.

### Impasse

A transferência de A para B bloqueia A e quer B. Ao mesmo tempo, outra, de B para A, bloqueia B e quer A. As duas esperariam para sempre: é um **impasse** (_deadlock_). O banco o detecta e cancela uma delas. Para reduzir a chance, acesse as linhas sempre na mesma ordem, por exemplo pelo menor `id`, e repita a transação cancelada um número limitado de vezes.

### O que o rollback não alcança

O banco desfaz o que está no banco. Um e-mail enviado ou uma cobrança feita em outro serviço dentro da transação não voltam. Além disso, esperar a rede com a transação aberta mantém bloqueios e ocupa uma conexão.

Uma solução é a **caixa de saída** (_outbox_): na mesma transação, você grava o pedido e uma linha na tabela `mensagem_pendente`. Depois do commit, outro processo lê a tabela e envia. Se ele cair entre enviar e marcar como enviado, a mensagem sairá de novo. Por isso, quem recebe deve ser **idempotente**: tratar a segunda entrega sem repetir o efeito.

## Erros comuns

### Usar o pool dentro da transação

Chamar `pool.query("BEGIN")` e depois `pool.query("UPDATE ...")` pode usar conexões diferentes, e o `UPDATE` fica fora da transação. Reserve uma conexão e use-a em todos os comandos.

### Capturar o erro e continuar

Um `try/catch` que apenas registra o erro "Conta de destino inexistente" deixa a função terminar normalmente, e o débito é confirmado. Relance o erro para que o rollback aconteça.

### Ler, calcular e gravar o valor calculado

Ler o saldo na aplicação, subtrair e gravar o resultado abre a janela da atualização perdida. Prefira `saldo = saldo - x` com condição, um bloqueio ou uma versão.

### Abrir uma transação longa demais

Processar dez mil registros ou chamar serviços externos em uma só transação prende recursos e aumenta os conflitos. Divida em lotes que possam ser repetidos com segurança.

## No dia a dia das empresas

**Compra em dobro.** O cliente clica duas vezes, e dois pedidos são criados. A equipe adiciona ao pedido um identificador da tentativa, com restrição de unicidade. A segunda gravação falha, e o sistema devolve o pedido já criado.

**Edição concorrente.** Dois atendentes abrem o mesmo cadastro. Com `@Version` e a versão enviada junto com o formulário, o segundo a salvar recebe o aviso "os dados mudaram, recarregue a página", em vez de apagar o trabalho do colega.

**Conexões esgotadas.** Em horário de pico, a aplicação para de responder. A investigação mostra uma chamada a um serviço externo lento dentro de uma transação, que segura uma conexão por vários segundos. A chamada vai para depois do commit.
