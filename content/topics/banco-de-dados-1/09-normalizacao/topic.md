---
title: Dependências funcionais e normalização
summary: Como descobrir que uma tabela mistura assuntos e separá-la sem perder dados, até a terceira forma normal.
estimatedMinutes: 70
requires:
  - banco-de-dados-1/modelo-relacional
references:
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: HEUSER, Carlos Alberto
    title: Projeto de banco de dados
    publisher: Bookman
    year: 2009
  - author: DATE, C. J.
    title: Introdução a sistemas de bancos de dados
    publisher: GEN LTC
    year: 2004
---

## Explicação

Uma papelaria guarda as vendas em uma única tabela, `venda_item`:

| pedido | data  | cliente | cidade | produto | descricao | qtd |
| ------ | ----- | ------- | ------ | ------- | --------- | --- |
| 1      | 03/05 | Ana     | Patos  | P1      | Caderno   | 2   |
| 1      | 03/05 | Ana     | Patos  | P2      | Lápis     | 10  |
| 2      | 04/05 | Bento   | Sousa  | P1      | Caderno   | 1   |
| 3      | 05/05 | Ana     | Patos  | P3      | Régua     | 1   |

Três problemas surgem no uso, chamados de **anomalias**:

- **De alteração:** Ana se muda. É preciso corrigir três linhas, e esquecer uma cria uma contradição.
- **De inclusão:** a papelaria passa a vender borracha. Não há como cadastrá-la antes da primeira venda.
- **De exclusão:** o pedido 2 é apagado, e com ele some a única informação de que Bento mora em Sousa.

A causa é uma só: a tabela fala de pedidos, clientes, produtos e itens ao mesmo tempo. **Normalizar** é separar os assuntos seguindo critérios precisos, e não o gosto de quem projeta.

### Dependência funcional

Dizemos que $$X \to Y$$ ("X determina Y") quando duas linhas com o mesmo valor de X têm obrigatoriamente o mesmo valor de Y. Na papelaria:

- $$\text{pedido} \to \text{data, cliente}$$: cada pedido tem uma data e um cliente.
- $$\text{cliente} \to \text{cidade}$$: cada cliente mora em uma cidade. Supomos que o nome identifica o cliente, para simplificar.
- $$\text{produto} \to \text{descricao}$$.
- $$\text{pedido, produto} \to \text{qtd}$$: a quantidade depende do par.

A dependência é uma regra do negócio. Os dados podem **desmenti-la**, se houver duas linhas com o mesmo X e Y diferentes, mas nunca prová-la. Na tabela acima, cada cidade tem um só cliente. Isso não significa que cidade determina cliente.

### Fecho e chaves

O **fecho** de X, escrito $$X^+$$, é o conjunto de tudo o que X determina, direta ou indiretamente. Para calculá-lo, comece com X e vá acrescentando o que as dependências permitem, até nada mudar.

Fecho de {pedido}:

1. Começa com {pedido}.
2. Por $$\text{pedido} \to \text{data, cliente}$$, vira {pedido, data, cliente}.
3. Por $$\text{cliente} \to \text{cidade}$$, vira {pedido, data, cliente, cidade}.
4. Nenhuma outra se aplica, pois `produto` não está no conjunto.

Como faltam colunas, `pedido` não é chave. O fecho de {pedido, produto} inclui tudo. Como nem {pedido} nem {produto} bastam sozinhos, o par é uma chave candidata. Aqui, é a única.

### Primeira forma normal (1FN)

Uma tabela está na **1FN** quando cada célula tem um único valor, sem listas nem tabelas aninhadas. A nossa já está. Não estaria se guardasse um pedido por linha, com a coluna `produtos` contendo "P1, P2".

### Segunda forma normal (2FN)

Uma tabela na 1FN está na **2FN** quando nenhuma coluna fora das chaves depende de só uma **parte** de uma chave candidata.

A chave é {pedido, produto}, e há duas dependências parciais:

- `data` e `cliente`, e por consequência `cidade`, dependem só de `pedido`;
- `descricao` depende só de `produto`.

Cada parte leva suas dependentes para uma tabela própria:

```text
pedido  (pedido, data, cliente, cidade)   PK: pedido
produto (produto, descricao)              PK: produto
item    (pedido, produto, qtd)            PK: pedido, produto
```

A borracha já pode ser cadastrada. Toda tabela na 1FN cujas chaves têm uma só coluna está automaticamente na 2FN, pois não existe "parte" da chave.

### Terceira forma normal (3FN)

Em `pedido`, a cidade ainda se repete a cada pedido de Ana. Isso acontece porque a cidade depende do cliente, que depende do pedido. É uma **dependência transitiva**: $$\text{pedido} \to \text{cliente} \to \text{cidade}$$.

Uma tabela na 2FN está na **3FN** quando nenhuma coluna fora das chaves depende da chave por intermédio de outra coluna que não é chave. Separamos o intermediário:

```text
cliente (cliente, cidade)                 PK: cliente
pedido  (pedido, data, cliente)           PK: pedido    FK: cliente -> cliente
produto (produto, descricao)              PK: produto
item    (pedido, produto, qtd)            PK: pedido, produto
                                          FK: pedido -> pedido, produto -> produto
```

As três anomalias sumiram. A cidade de Ana está em uma linha, a borracha não precisa de venda, e apagar o pedido 2 preserva Bento.

Uma frase ajuda a lembrar: cada coluna que não é de chave deve depender da chave (1FN), da chave inteira (2FN) e de nada além da chave (3FN).

### Forma normal de Boyce-Codd (FNBC)

A 3FN resolve quase todos os casos. Sobra uma situação rara, com chaves candidatas que se sobrepõem. Suponha `aula (aluno, disciplina, professor)`, em que cada professor ensina uma só disciplina e cada aluno tem um professor por disciplina:

- $$\text{aluno, disciplina} \to \text{professor}$$
- $$\text{professor} \to \text{disciplina}$$

A tabela está na 3FN, porque `disciplina` faz parte de uma chave. Mesmo assim, o fato "Rosa ensina Física" se repete para cada aluno dela. A **FNBC** é mais rígida: em toda dependência não trivial $$X \to Y$$, X precisa ser superchave. Como `professor` não é, a tabela viola a FNBC.

Separando em `(professor, disciplina)` e `(aluno, professor)`, a repetição some, mas a regra "um professor por disciplina para cada aluno" deixa de ser garantida por uma chave. Por isso muitos projetos param na 3FN nesses casos.

### Decompor sem perder

Separar tabelas só é válido se a junção delas reconstruir **exatamente** a original. A regra prática: ao dividir em duas, as colunas em comum devem ser chave de pelo menos uma das partes.

Veja o que ocorre quando ela é ignorada. Separar os pedidos 1 e 3 de Ana em `(pedido, cliente)` e `(cliente, data)`:

| pedido | cliente |     | cliente | data  |
| ------ | ------- | --- | ------- | ----- |
| 1      | Ana     |     | Ana     | 03/05 |
| 3      | Ana     |     | Ana     | 05/05 |

`cliente` não é chave de nenhuma das duas. A junção produz quatro linhas, entre elas "pedido 1 em 05/05", que nunca existiu. A junção trouxe linhas a mais, e a informação de qual data é de qual pedido foi perdida.

### Desnormalizar de propósito

Uma tabela normalizada facilita manter os dados corretos, mas exige junções para ler. Às vezes o time decide repetir algo, como guardar o total do pedido, para acelerar uma consulta muito usada. É uma decisão legítima quando parte de um projeto normalizado, responde a um problema medido e define quem mantém a cópia atualizada.

## Erros comuns

### Deduzir dependências da amostra

Na tabela inicial, cada data aparece com um só cliente. Quem conclui que $$\text{data} \to \text{cliente}$$ cria um modelo em que dois clientes não podem comprar no mesmo dia. Pergunte sempre: "pode acontecer de ser diferente?".

### Verificar a 2FN só com a chave artificial

Se alguém acrescenta um `id` a `venda_item`, a chave passa a ter uma coluna, e parece que a 2FN está garantida. A redundância continua igual. A definição fala de **todas** as chaves candidatas, e {pedido, produto} continua sendo uma. O `id` só esconde o problema.

### Confundir repetição de valor com redundância

O valor `P1` aparece em duas linhas de `item`, e isso é normal: são dois fatos diferentes, vendas diferentes. Redundância é repetir o **mesmo fato**, como a descrição de P1 em cada venda.

### Separar o que não precisava ser separado

Criar uma tabela para `data` porque "ela se repete" não segue nenhuma forma normal. Uma data não determina nada além dela mesma. Sem dependência que justifique, a separação só acrescenta junções.

### Tratar o preço de venda como dependente do produto

$$\text{produto} \to \text{preco}$$ vale para o preço de tabela atual. O preço **cobrado** depende do par pedido e produto, pois muda com o tempo. Retirá-lo do item altera o histórico.

## No dia a dia das empresas

**Planilha que virou tabela.** Uma importação criou uma tabela de 40 colunas idêntica à planilha original. Quando um fornecedor troca de telefone, a correção atinge milhares de linhas. O time lista as dependências e separa `fornecedor` primeiro, por ser o que mais causa erro.

**Contador guardado.** A quantidade de comentários de cada publicação é exibida em toda listagem. Contar sempre ficou caro, e o time passa a guardar o número. A revisão exige que ele seja atualizado na mesma transação que insere ou apaga o comentário.

**Discussão que termina com uma pergunta.** Duas pessoas discordam sobre onde colocar `comissao`. Em vez de debater estilo, perguntam ao negócio: a comissão depende do vendedor, do produto ou de cada venda? A resposta é a dependência funcional, e ela decide a tabela.
