---
title: Cursores
summary: Como percorrer o resultado de uma consulta linha a linha e por que isso deve ser exceção.
estimatedMinutes: 45
requires:
  - banco-de-dados-2/transacoes-e-concorrencia
references:
  - author: RAMAKRISHNAN, Raghu; GEHRKE, Johannes
    title: Sistemas de gerenciamento de banco de dados
    publisher: Artmed
    year: 2008
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
---

## Explicação

Uma empresa tem R$ 1.000 para pagar faturas em atraso, começando pela mais antiga, e só paga faturas inteiras. A decisão sobre cada fatura depende do que sobrou depois das anteriores. Um `UPDATE` trata as linhas como um conjunto, todas de uma vez. Aqui, a lógica é **uma linha após a outra**, com memória entre elas.

Um **cursor** é um ponteiro para uma posição no resultado de uma consulta. Com ele, você abre a consulta, busca uma linha, decide o que fazer, busca a próxima e, no fim, fecha.

O SQLite não tem cursores em SQL. Os exemplos são do PostgreSQL e usam **PL/pgSQL**, a linguagem procedural dele, que acrescenta variáveis, condições e laços ao SQL. O bloco `DO` executa um trecho avulso, sem criar nada no banco.

```sql
CREATE TABLE fatura (
  id         integer PRIMARY KEY,
  fornecedor text NOT NULL,
  vencimento date NOT NULL,
  valor      integer NOT NULL,
  paga       boolean NOT NULL DEFAULT false
);

INSERT INTO fatura (id, fornecedor, vencimento, valor) VALUES
  (1, 'Luz', '2026-03-10', 400),
  (2, 'Papel', '2026-03-05', 300),
  (3, 'Móveis', '2026-03-20', 500),
  (4, 'Internet', '2026-04-01', 200);
```

### O ciclo de vida

```sql
DO $$
DECLARE
  pendentes CURSOR FOR
    SELECT id, valor FROM fatura WHERE NOT paga ORDER BY vencimento, id;
  f    record;
  saldo integer := 1000;
BEGIN
  OPEN pendentes;
  LOOP
    FETCH pendentes INTO f;
    EXIT WHEN NOT FOUND;

    IF f.valor <= saldo THEN
      UPDATE fatura SET paga = true WHERE id = f.id;
      saldo := saldo - f.valor;
    END IF;
  END LOOP;
  CLOSE pendentes;
  RAISE NOTICE 'Sobrou %', saldo;
END;
$$;
```

As etapas:

1. **`DECLARE`** associa o cursor a uma consulta. Nada é executado ainda.
2. **`OPEN`** inicia a consulta e posiciona o cursor antes da primeira linha.
3. **`FETCH`** traz a próxima linha para uma variável. A variável especial `FOUND` diz se veio alguma.
4. **`CLOSE`** libera os recursos.

Faça o teste de mesa:

| Fatura   | Valor | Saldo antes | Paga? | Saldo depois |
| -------- | ----- | ----------- | ----- | ------------ |
| Papel    | 300   | 1000        | sim   | 700          |
| Luz      | 400   | 700         | sim   | 300          |
| Móveis   | 500   | 300         | não   | 300          |
| Internet | 200   | 300         | sim   | 100          |

A mensagem mostra `Sobrou 100`. O `$$` apenas delimita o texto do bloco, no lugar de aspas.

### O laço FOR cuida do cursor

Para percorrer tudo do começo ao fim, o `FOR` do PL/pgSQL é mais curto. Ele abre, busca e fecha sozinho, usando um cursor por baixo:

```sql
DO $$
DECLARE
  f record;
BEGIN
  FOR f IN SELECT fornecedor, valor FROM fatura WHERE NOT paga ORDER BY id LOOP
    RAISE NOTICE 'Pendente: % (%)', f.fornecedor, f.valor;
  END LOOP;
END;
$$;
```

Prefira essa forma. O cursor explícito fica para quando você precisa controlar a busca: parar e continuar depois, saltar linhas ou alternar entre dois cursores.

### Alterar a linha atual

Com `FOR UPDATE` na consulta, as linhas ficam bloqueadas ao serem buscadas, e `WHERE CURRENT OF` se refere à linha em que o cursor está:

```sql
DO $$
DECLARE
  c CURSOR FOR SELECT * FROM fatura WHERE paga FOR UPDATE;
BEGIN
  FOR f IN c LOOP
    UPDATE fatura SET fornecedor = upper(f.fornecedor) WHERE CURRENT OF c;
  END LOOP;
END;
$$;
```

Esse exemplo só mostra a sintaxe. Um `UPDATE fatura SET fornecedor = upper(fornecedor) WHERE paga` faz o mesmo em uma linha.

### Cursores fora do PL/pgSQL

O próprio SQL do PostgreSQL tem cursores, úteis para um programa que lê um resultado enorme em partes:

```sql
BEGIN;
DECLARE leitura CURSOR FOR SELECT id, valor FROM fatura ORDER BY id;
FETCH 2 FROM leitura;
FETCH 2 FROM leitura;
CLOSE leitura;
COMMIT;
```

Cada `FETCH 2` devolve as duas linhas seguintes. O programa trata um lote por vez, sem carregar milhões de linhas na memória. Muitas bibliotecas oferecem isso com o nome de cursor do lado do servidor ou leitura em fluxo.

Por padrão, o cursor só existe até o fim da transação. `WITH HOLD` o mantém depois do `COMMIT`, ao custo de guardar o resultado inteiro no servidor. Ao ler com `SCROLL`, é possível voltar, com `FETCH PRIOR`.

Atenção ao vocabulário: em bibliotecas de programação, como as de Python, "cursor" é o objeto que executa comandos. Ele não é, necessariamente, um cursor no servidor.

### Linha a linha é a exceção

O banco foi construído para trabalhar com conjuntos. Compare dar 10% de desconto às faturas do fornecedor X com um cursor e com `UPDATE`. No cursor, cada linha exige uma busca e um comando separado. No `UPDATE`, há um plano só para todas. A diferença cresce com a quantidade de linhas.

Até o problema do início, que parece exigir memória entre linhas, tem parentes que saem com **funções de janela**. Elas calculam sobre as linhas vizinhas sem agrupar. O total acumulado por vencimento:

```sql
SELECT fornecedor, valor,
       SUM(valor) OVER (ORDER BY vencimento, id) AS acumulado
FROM fatura
ORDER BY vencimento, id;
```

```text
fornecedor | valor | acumulado
PAPEL | 300 | 300
LUZ | 400 | 700
Móveis | 500 | 1200
INTERNET | 200 | 1400
```

Se a regra fosse "pague em ordem e **pare** na primeira que não couber", bastaria filtrar `acumulado <= 1000` em uma consulta externa. A regra original, que pula Móveis e ainda paga Internet, depende de cada decisão anterior. É um dos casos em que percorrer é razoável.

| Situação                                                  | Escolha              |
| --------------------------------------------------------- | -------------------- |
| A mesma mudança em muitas linhas                          | `UPDATE` ou `DELETE` |
| Total acumulado, posição, comparação com a linha anterior | Função de janela     |
| Cada decisão depende das anteriores de forma irregular    | Laço com cursor      |
| Executar um procedimento para cada linha                  | Laço com cursor      |
| Exportar um resultado enorme em lotes                     | Cursor no servidor   |

## Erros comuns

### Usar cursor por hábito de programação

Quem vem de outras linguagens pensa primeiro no laço. Antes de escrever `LOOP`, tente dizer a mudança em uma frase sem "para cada". Se conseguir, provavelmente cabe em um comando só.

### Testar FOUND no lugar errado

`FOUND` é alterada por vários comandos, inclusive `UPDATE`. Se o teste de saída ficar depois do `UPDATE`, ele avalia a atualização e não a busca. Coloque `EXIT WHEN NOT FOUND` logo após o `FETCH`.

### Percorrer sem ORDER BY

Quando a ordem interfere no resultado, como no pagamento das faturas, uma consulta sem ordenação pode pagar faturas diferentes a cada execução. Acrescente também um desempate.

### Segurar um cursor aberto por muito tempo

O cursor mantém a transação aberta. Se o programa demora entre um lote e outro, por exemplo porque chama um serviço externo, a transação longa atrapalha a limpeza de versões antigas e pode manter bloqueios.

## No dia a dia das empresas

**Rotina noturna lenta.** Um procedimento antigo percorre 300 mil clientes com cursor para recalcular uma categoria. Alguém percebe que a categoria depende só do total de compras e troca o laço por um `UPDATE` com subconsulta. Horas viram minutos.

**Exportação sem estourar a memória.** Um programa gera um arquivo com milhões de linhas. A primeira versão carregava tudo antes de escrever e era encerrada por falta de memória. Com um cursor no servidor, ele lê e escreve em lotes de mil.

**Correção em lotes.** Uma mudança em dez milhões de linhas, em um único `UPDATE`, seguraria bloqueios por muito tempo. O time a divide em lotes de alguns milhares, com confirmação entre eles. Aqui o laço é por lote, não por linha.
