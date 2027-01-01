---
title: Princípios de administração de SGBD relacional
summary: O que manter funcionando em um banco em produção, com cópias de segurança, monitoramento, manutenção e mudanças.
estimatedMinutes: 50
requires:
  - banco-de-dados-2/seguranca-de-dados
references:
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

São 9h de uma segunda-feira, e alguém executou `DELETE FROM cliente` sem `WHERE`. A pergunta que todos fazem é "temos cópia de segurança?". A pergunta certa é outra: "alguém já **restaurou** uma dessas cópias e sabe quanto tempo leva?".

Administrar um banco é preparar respostas para situações assim antes que elas aconteçam. Em empresas grandes, há uma pessoa dedicada, o **DBA** (administrador de banco de dados). Nas menores, o time de desenvolvimento e o serviço de nuvem dividem o trabalho. Os princípios são os mesmos.

As responsabilidades se agrupam assim:

| Área            | Pergunta                                             |
| --------------- | ---------------------------------------------------- |
| Disponibilidade | O banco está no ar e responde?                       |
| Recuperação     | Se os dados se perderem, como voltam?                |
| Desempenho      | Há espaço, memória e índices suficientes?            |
| Segurança       | Quem entra e o que pode fazer?                       |
| Mudança         | Como alterar estrutura e versão sem parar o sistema? |

### Cópias de segurança

Duas medidas guiam a estratégia e devem vir do negócio:

- **RPO** (objetivo de ponto de recuperação): quanto de dado se aceita perder. RPO de uma hora significa voltar, no pior caso, ao estado de uma hora atrás.
- **RTO** (objetivo de tempo de recuperação): em quanto tempo o sistema precisa voltar.

Há dois tipos principais de cópia:

| Tipo       | Como funciona                                                  | Vantagens                                                           | Limites                                                    |
| ---------- | -------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------- |
| **Lógica** | Exporta comandos ou dados que recriam os objetos               | Restaura uma tabela isolada e serve para versões mais novas do SGBD | Lenta em bancos grandes. Só volta ao momento da exportação |
| **Física** | Copia os arquivos do banco e arquiva o registro das alterações | Restaura bancos grandes e permite voltar a um instante escolhido    | Restaura o servidor inteiro, na mesma versão principal     |

No PostgreSQL, a cópia lógica é feita com `pg_dump`:

```bash
pg_dump --format=custom --file=loja.dump loja
createdb loja_teste
pg_restore --dbname=loja_teste loja.dump
```

O `pg_dump` produz um retrato consistente do momento em que começou e não impede leituras nem gravações enquanto trabalha. Ele copia **um** banco. Papéis, por exemplo, pertencem ao servidor e são exportados com `pg_dumpall --globals-only`.

A cópia física usa `pg_basebackup` mais o arquivamento contínuo do **WAL**, o registro em que o PostgreSQL anota cada alteração antes de aplicá-la aos arquivos de dados. Juntos, permitem a **recuperação até um ponto no tempo**: "volte para as 8h59 de segunda". Com uma cópia lógica feita às 2h, tudo o que aconteceu entre 2h e 9h estaria perdido.

Uma boa política responde a cinco perguntas: com que frequência, por quanto tempo guardar, onde, quem é avisado se falhar e quando foi o último teste de restauração. Ao menos uma cópia deve ficar **fora** do servidor e, de preferência, em outro local e com outras credenciais. Uma cópia no mesmo disco some junto com ele.

### Réplica não é cópia de segurança

Uma **réplica** é outro servidor que recebe continuamente as alterações do principal. Ela serve para assumir em caso de queda e para aliviar as leituras. O `DELETE` errado, porém, também é replicado, em geral em instantes. Réplica protege contra falha de máquina. Cópia de segurança protege contra perda e erro humano. São necessárias as duas.

### Monitoramento

O PostgreSQL oferece visões com o estado interno. Quem está executando o quê:

```sql
SELECT pid, usename, state, now() - query_start AS duracao, left(query, 60) AS consulta
FROM pg_stat_activity
WHERE state <> 'idle'
ORDER BY query_start;
```

As maiores tabelas, com seus índices:

```sql
SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) AS tamanho
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(relid) DESC
LIMIT 10;
```

O que acompanhar, com alertas:

- **espaço em disco**, pois um disco cheio impede gravações e pode parar o servidor;
- **conexões abertas** em relação ao limite;
- **consultas longas** e transações abertas e esquecidas;
- **atraso da réplica**;
- **falha ou ausência** da cópia de segurança.

Tão importante quanto o valor atual é a tendência. "Disco em 70%" diz pouco. "Disco em 70%, crescendo 5 pontos por semana" diz que faltam cerca de seis semanas.

A extensão `pg_stat_statements` soma o tempo gasto por tipo de consulta. Uma consulta de 5 milissegundos executada um milhão de vezes por dia pode pesar mais do que um relatório de um minuto.

### Manutenção: VACUUM e ANALYZE

No PostgreSQL, `UPDATE` e `DELETE` não apagam a versão antiga da linha na hora, porque outra transação ainda pode precisar dela. Essas **linhas mortas** se acumulam:

- `VACUUM` marca o espaço delas como reutilizável. Em geral, o arquivo não diminui, mas para de crescer à toa.
- `ANALYZE` atualiza as estatísticas usadas pelo otimizador.
- `VACUUM FULL` reescreve a tabela e devolve espaço ao sistema, mas bloqueia até as leituras enquanto trabalha. Na versão 19, o comando `REPACK` assume esse papel, e a opção `CONCURRENTLY` permite ler e gravar durante quase todo o trabalho.

O **autovacuum** executa os dois primeiros automaticamente e não deve ser desligado. Uma transação esquecida aberta por horas pode impedir a limpeza das linhas que morreram depois que ela começou, e as tabelas incham. Outros SGBDs têm mecanismos diferentes para o mesmo problema.

### Conexões

Cada conexão ao PostgreSQL ocupa um processo e memória no servidor. Abrir uma conexão por requisição é lento e pode esgotar o limite. A solução é um **pool**: um conjunto pequeno de conexões reaproveitadas pela aplicação ou por um programa intermediário, como o PgBouncer.

### Mudanças controladas

- **Estrutura:** alterada por migrações versionadas e testadas em uma cópia de tamanho realista. Um `ALTER TABLE` instantâneo com mil linhas pode bloquear uma tabela enorme por minutos.
- **Configuração:** uma mudança por vez, com registro do valor antigo e do motivo.
- **Versão:** versões menores trazem correções e devem ser aplicadas logo. No PostgreSQL, elas não alteram o formato dos dados. Versões principais exigem `pg_upgrade`, exportação e importação ou replicação lógica, com ensaio antes.

### Banco gerenciado na nuvem

Serviços gerenciados cuidam de instalação, cópias e troca de máquina com defeito. Continuam sendo **seus**: modelo de dados, índices, consultas, permissões, escolha do prazo de retenção e teste da restauração. A responsabilidade é dividida, não transferida.

## Erros comuns

### Nunca testar a restauração

Um arquivo gerado toda noite não prova nada. Ele pode estar vazio, incompleto ou protegido por uma senha que ninguém tem. Restaure periodicamente em outro servidor, confira algumas contagens e anote quanto demorou. Esse tempo é o seu RTO real.

### Aumentar o limite de conexões sem investigar

"Conexões esgotadas" costuma ser sintoma de consultas lentas ou de conexões não devolvidas. Subir o limite consome mais memória e adia o problema. Descubra quem está segurando as conexões.

### Encerrar processos à força

Matar um processo do banco pelo sistema operacional pode derrubar todas as conexões. Use `pg_cancel_backend(pid)`, que cancela a consulta, e só depois `pg_terminate_backend(pid)`, que encerra a conexão.

### Mudar várias coisas de uma vez

Três configurações alteradas juntas, e o sistema melhora. Qual delas resolveu? E, se piorar, qual desfazer? Uma por vez, com medida antes e depois.

## No dia a dia das empresas

**Restauração marcada no calendário.** Uma vez por mês, alguém do time, em rodízio, restaura a última cópia em um ambiente separado seguindo o roteiro escrito. Os pontos confusos do roteiro são corrigidos ali, e não durante uma crise.

**Transação esquecida.** O disco cresce sem explicação. A consulta a `pg_stat_activity` mostra uma sessão parada com uma transação aberta desde sexta-feira, em um programa de administração na máquina de um colega. Encerrada a sessão, a limpeza volta a funcionar.

**Conversa sobre perda aceitável.** O time pergunta à direção quanto de dado se pode perder. A resposta inicial é "nada". Ao ver o custo de cada opção, a direção escolhe cinco minutos. A partir daí, a estratégia técnica tem um alvo claro.
