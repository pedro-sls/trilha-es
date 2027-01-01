---
title: Engenharia reversa
summary: Como partir de tabelas ou de documentos existentes e reconstruir o modelo conceitual que está por trás deles.
estimatedMinutes: 45
requires:
  - banco-de-dados-1/do-conceitual-ao-logico
  - banco-de-dados-1/dicionario-de-dados
references:
  - author: HEUSER, Carlos Alberto
    title: Projeto de banco de dados
    publisher: Bookman
    year: 2009
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
---

## Explicação

Uma escola usa há doze anos um sistema de matrículas. Quem o escreveu saiu, não há diagrama, e a direção quer um sistema novo que aproveite os dados. Sobraram as tabelas. A **engenharia reversa** de banco de dados faz o caminho contrário do projeto: parte do modelo lógico, ou de arquivos e documentos, e reconstrói o modelo conceitual.

O objetivo não é copiar o que existe. É entender o que os dados significam, para decidir com segurança o que manter, corrigir ou abandonar.

### De tabelas para o modelo ER

Suponha este esquema recuperado do banco:

```text
aluno     (mat, nome, cod_resp?)       PK: mat           FK: cod_resp -> responsavel
responsavel (cod, nome, fone)          PK: cod
turma     (cod, ano, serie)            PK: cod
matricula (mat, cod_turma, data)       PK: mat, cod_turma
                                       FK: mat -> aluno  FK: cod_turma -> turma
boletim   (mat, cod_turma, bim, nota)  PK: mat, cod_turma, bim
                                       FK: (mat, cod_turma) -> matricula
```

**Passo 1: classifique cada tabela pela chave primária.** É a melhor pista sobre o que a tabela representa.

| Chave primária                                | O que a tabela costuma representar              | Aqui                            |
| --------------------------------------------- | ----------------------------------------------- | ------------------------------- |
| Nenhuma parte é chave estrangeira             | Uma entidade                                    | `aluno`, `responsavel`, `turma` |
| Formada só por chaves estrangeiras diferentes | Um relacionamento n:n                           | `matricula`                     |
| Uma chave estrangeira mais uma coluna própria | Uma entidade fraca ou um atributo multivalorado | `boletim`                       |
| Uma única chave estrangeira                   | Uma especialização ou um 1:1                    | nenhuma                         |

**Passo 2: transforme chaves estrangeiras em relacionamentos.** Cada chave estrangeira que ainda não foi usada no passo 1 vira um relacionamento. `aluno.cod_resp` indica que um responsável tem vários alunos. Se a coluna fosse única, seria 1:1.

**Passo 3: defina as cardinalidades mínimas.** Do lado referenciado, o mínimo é 0 quando a chave estrangeira aceita nulo e 1 quando não aceita. `cod_resp` aceita nulo, então um aluno pode não ter responsável: `(0,1)`. Do lado n, o esquema não informa nada. Assuma 0 e pergunte.

**Passo 4: distribua os atributos.** As colunas que não são chaves estrangeiras viram atributos. `data` pertence ao relacionamento de matrícula.

Resultado:

```text
[RESPONSÁVEL] (0,1) ---- <responde por>   ---- (0,n) [ALUNO]
[ALUNO]       (0,n) ---- <matricula-se em> ---- (0,n) [TURMA]    data
```

Falta o boletim: ele depende da matrícula, e um relacionamento não se liga a outro diretamente. A matrícula passa então a ser tratada como entidade associativa:

```text
[ALUNO]     (1,1) ---- <faz>      ---- (0,n) [MATRÍCULA]   data
[TURMA]     (1,1) ---- <recebe>   ---- (0,n) [MATRÍCULA]
[MATRÍCULA] (1,1) ---- <registra> ---- (0,n) [NOTA BIMESTRAL]   bimestre, nota
```

**Passo 5: confirme com pessoas e dados.** O modelo obtido é uma hipótese. "A nota é uma só por bimestre, sem separar disciplinas?" Pela chave, sim. Só alguém da escola confirma se isso é a regra ou uma limitação do sistema antigo.

### Quando as chaves não foram declaradas

Em bancos antigos, é comum não haver nenhuma restrição declarada. As ligações existem só na cabeça de quem programou. Restam os indícios:

- **Nomes parecidos:** `pedido.cod_cli` e `cliente.cod`.
- **Tipos iguais** e faixas de valores que combinam.
- **Consultas do programa:** as igualdades usadas nas junções revelam as ligações.
- **Os próprios dados:** se todo valor de `cod_cli` existe em `cliente`, a hipótese ganha força.

Os dados podem ser testados. A consulta abaixo lista valores sem correspondência:

```sql
SELECT cod_cli
FROM pedido
WHERE cod_cli IS NOT NULL
  AND cod_cli NOT IN (SELECT cod FROM cliente WHERE cod IS NOT NULL);
```

O último filtro é necessário porque, sem chave declarada, `cod` pode ter nulos. Um único nulo na lista faria o `NOT IN` não devolver nada.

Nenhuma linha no resultado reforça a hipótese, mas não a prova, pois pode ser coincidência. Algumas linhas também não a derrubam: talvez sejam sujeira acumulada por falta da restrição. Em ambos os casos, investigue.

### De documentos para tabelas

Às vezes não há banco, só documentos: notas, fichas, planilhas. O caminho é escrever tudo como uma tabela com grupos aninhados e depois separar os assuntos. Veja este recibo:

```text
Recibo nº 88          Data: 04/05/2026
Cliente: 12 - Oficina Sol     Fone: 3333-0000

Cód.  Peça          Qtd.  Preço
P1    Correia        2    40,00
P7    Filtro         1    25,00
```

Escrito de forma não normalizada, com o grupo que se repete entre parênteses internos:

```text
recibo (numero, data, cod_cliente, nome_cliente, fone_cliente,
        (cod_peca, descricao, quantidade, preco))
```

O grupo interno se repete várias vezes por recibo, sinal de que é outro assunto. Separando cada um:

```text
recibo  (numero, data, cod_cliente)                    PK: numero
cliente (codigo, nome, fone)                           PK: codigo
peca    (codigo, descricao)                            PK: codigo
item    (numero_recibo, cod_peca, quantidade, preco)   PK: numero_recibo, cod_peca
```

O preço ficou no item porque o recibo registra quanto foi cobrado naquele dia. Se ele ficasse só em `peca`, um reajuste mudaria recibos antigos. O nome técnico desse processo de separação é **normalização**, assunto do próximo tópico.

Colete mais de um exemplar de cada documento, incluindo casos incomuns: um recibo cancelado, um sem cliente, um com desconto. Um exemplar só esconde as exceções.

### Ferramentas ajudam até certo ponto

Muitas ferramentas de modelagem leem o catálogo do SGBD e desenham o diagrama. Fazem bem os passos 1 a 4, quando as chaves foram declaradas. Elas não enxergam ligações não declaradas, nem sabem que `status = 9` é "transferido" ou que uma tabela foi abandonada em 2019. Use o diagrama gerado como ponto de partida para a conversa, não como resultado final.

### Um roteiro

1. Reúna as fontes: catálogo, arquivos de criação, código, documentos e pessoas.
2. Liste as tabelas e descarte as temporárias, as cópias e as vazias, depois de confirmar que são mesmo isso.
3. Identifique as chaves primárias e estrangeiras, declaradas ou não.
4. Monte o modelo conceitual.
5. Escreva o dicionário de dados, marcando o que é fato e o que é hipótese.
6. Valide com quem usa o sistema.

## Erros comuns

### Transformar cada tabela em uma entidade

`matricula (mat, cod_turma, data)` parece uma entidade por ser uma tabela, mas pode ser apenas um relacionamento n:n com atributo. Olhe a chave primária antes de decidir.

### Tomar o sistema antigo como verdade

A tabela `aluno` com `fone1` e `fone2` não prova que a escola quer no máximo dois telefones. Pode ter sido uma limitação do programa. Separe a regra do negócio do improviso técnico.

### Confiar apenas nos nomes

`pedido.cod` e `cliente.cod` têm o mesmo nome e não têm ligação. Já `os.resp` pode apontar para `funcionario.id`. O nome levanta a hipótese, e os dados e o código a testam.

### Investigar direto no banco em uso

Consultas pesadas deixam o sistema lento, e um comando errado altera dados reais. Trabalhe em uma cópia, com um usuário que só leia, e com cuidado redobrado se houver dados pessoais.

## No dia a dia das empresas

**Integração com um sistema antigo.** Um cliente contrata a equipe para criar um aplicativo que lê um banco legado sem documentação. Os primeiros dias são de engenharia reversa das poucas tabelas necessárias, e não das trezentas que existem.

**Migração de planilhas.** Uma empresa controla tudo em planilhas e quer um sistema. O time recolhe exemplares, escreve as estruturas não normalizadas e descobre que três planilhas têm versões diferentes do mesmo cadastro de clientes.

**Tabela que ninguém reconhece.** Aparece uma `tmp_cli_2` com dados recentes. Antes de ignorá-la pelo nome, alguém procura no código e descobre que uma rotina noturna grava nela. O temporário virou permanente, e o dicionário passa a dizer isso.
