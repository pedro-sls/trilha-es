---
title: Modelo lógico relacional
summary: Como tabelas, chaves e restrições de integridade representam dados e impedem estados inválidos.
estimatedMinutes: 45
requires:
  - banco-de-dados-1/conceitos-basicos
references:
  - author: DATE, C. J.
    title: Introdução a sistemas de bancos de dados
    publisher: GEN LTC
    year: 2004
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

Observe estes registros de uma clínica:

| codigo | nome | especie | codigo_tutor |
| ------ | ---- | ------- | ------------ |
| 1      | Miau | gato    | 10           |
| 2      | Rex  | cão     | 11           |
| 2      | Bidu | cão     | 99           |

Dois animais têm o código 2. Se uma consulta foi registrada para o animal 2, de quem ela é? E quem é o tutor 99, se ele não existe no cadastro? Os valores parecem normais quando vistos um a um. O problema está nas relações entre eles. O **modelo relacional** oferece uma estrutura simples, a tabela, e regras que tornam esses estados impossíveis.

### Relação, tupla, atributo e domínio

Proposto por Edgar F. Codd em 1970, o modelo se apoia na ideia matemática de relação. Os termos formais têm equivalentes no uso diário:

| Termo formal | No dia a dia    | Na tabela acima                        |
| ------------ | --------------- | -------------------------------------- |
| Relação      | Tabela          | animal                                 |
| Tupla        | Linha           | (1, Miau, gato, 10)                    |
| Atributo     | Coluna, campo   | especie                                |
| Domínio      | Valores aceitos | textos para nome, inteiros para codigo |

Uma relação é um **conjunto** de tuplas, com três propriedades:

1. **Não há tuplas repetidas.** Um conjunto não contém o mesmo elemento duas vezes.
2. **As tuplas não têm ordem.** Não existe "a terceira linha". Se a ordem importa, ela precisa estar em uma coluna, como uma data.
3. **Cada posição guarda um único valor.** Uma lista de telefones em uma célula foge do modelo.

As tabelas dos SGBDs são um pouco mais permissivas que a teoria. Sem uma chave, elas aceitam linhas repetidas. É mais um motivo para sempre definir uma.

### Chaves

**Superchave** é qualquer conjunto de colunas cujos valores, juntos, não se repetem em duas linhas. Em `tutor (codigo, cpf, nome, telefone)`, são superchaves `{codigo}`, `{cpf}`, `{codigo, nome}` e outras.

**Chave candidata** é uma superchave mínima: se você tirar qualquer coluna, ela deixa de identificar. `{codigo, nome}` não é candidata, porque `{codigo}` já basta. As candidatas são `{codigo}` e `{cpf}`.

**Chave primária** é a candidata escolhida para identificar as linhas e ser usada nas ligações. As outras são **chaves alternativas**.

Uma chave pode ter mais de uma coluna. Em `item_consulta (codigo_consulta, codigo_procedimento, quantidade)`, nenhum dos códigos identifica a linha sozinho, mas o par identifica. É uma **chave composta**.

Ser chave é uma **regra do negócio**, não uma observação. Se hoje não há dois tutores com o mesmo nome, isso é coincidência. Nome não é chave, pois a regra permite repetição.

### Chave estrangeira

Uma **chave estrangeira** é uma coluna, ou um conjunto delas, cujos valores precisam existir na chave de outra tabela. É ela que implementa os relacionamentos.

tutor:

| codigo | nome  | cpf         |
| ------ | ----- | ----------- |
| 10     | Marta | 11111111111 |
| 11     | João  | 22222222222 |

animal:

| codigo | nome | codigo_tutor |
| ------ | ---- | ------------ |
| 1      | Miau | 10           |
| 2      | Rex  | 11           |
| 3      | Mel  | 10           |

O valor 10 pode se repetir em `animal`, porque Marta tem dois animais. O que ele não pode é apontar para um tutor que não existe. A chave estrangeira pode também referenciar a própria tabela, como `codigo_supervisor` em `veterinario`.

### Restrições de integridade

O SGBD recusa operações que violem estas regras:

- **De domínio:** o valor deve ser do tipo e da faixa definidos. Quantidade não é texto nem negativa.
- **De vazio:** diz se a coluna aceita ficar sem valor.
- **De chave:** dois registros não têm a mesma chave.
- **De entidade:** a chave primária não pode ser vazia.
- **Referencial:** todo valor de chave estrangeira existe na tabela referenciada ou é vazio, se isso for permitido.

A integridade referencial pode ser violada por quatro caminhos: incluir um animal com tutor inexistente, alterar o tutor do animal para um inexistente, excluir um tutor que tem animais e alterar o código de um tutor que tem animais. Os dois últimos partem da tabela **referenciada**, e costumam ser esquecidos.

O que deve acontecer ao excluir Marta, que tem animais?

| Ação     | Efeito                                 | Quando faz sentido                     |
| -------- | -------------------------------------- | -------------------------------------- |
| Impedir  | A exclusão é recusada                  | Tutor com animais: o histórico importa |
| Propagar | As linhas ligadas também são excluídas | Pedido e seus itens                    |
| Anular   | A chave estrangeira fica vazia         | Funcionário cujo supervisor saiu       |

A escolha é do negócio. Na dúvida, impedir é a mais segura, pois não apaga nada.

### O valor nulo

**Nulo** indica ausência de valor: desconhecido, ainda não informado ou não se aplica. Nulo não é zero nem texto vazio. Um peso nulo significa que ninguém pesou o animal, e um peso 0 seria um erro.

Como nulo é "não sei", comparar com ele também dá "não sei". O telefone de A, desconhecido, é igual ao de B, desconhecido? Não dá para afirmar. Essa lógica tem consequências nas consultas, que aparecem no estudo de SQL.

### Como escrever um esquema

Usamos uma notação textual curta, com a chave primária e as estrangeiras indicadas:

```text
tutor (codigo, cpf, nome, telefone)
  PK: codigo
  alternativa: cpf

animal (codigo, nome, especie, nascimento?, codigo_tutor)
  PK: codigo
  FK: codigo_tutor referencia tutor
```

PK vem de _primary key_ e FK, de _foreign key_. O `?` marca coluna que aceita nulo. Muitos livros sublinham a chave primária.

### Chave natural ou artificial

O CPF já existe no mundo real: é uma **chave natural**. O código foi inventado pelo sistema: é uma **chave artificial**.

A natural evita uma coluna, mas pode mudar, ser digitada errada ou faltar, como no caso de um tutor estrangeiro. Além disso, seria copiada para todas as tabelas que apontam para tutor, o que é ruim quando se trata de um dado pessoal. A prática comum é usar uma artificial como primária **e** declarar a natural como alternativa, para que o CPF continue sem repetição.

## Erros comuns

### Criar o código e esquecer a chave natural

Com `codigo` gerado automaticamente e nenhuma regra sobre `cpf`, a mesma pessoa pode ser cadastrada cinco vezes, cada uma com um código diferente. A chave artificial distingue linhas, não pessoas. Declare também a chave alternativa.

### Achar que chave estrangeira não se repete

Em um relacionamento 1:n, ela se repete, e é isso que permite a um tutor ter vários animais. Quem não se repete é a chave da tabela referenciada.

### Usar valores especiais no lugar de nulo

Gravar `0` ou `01/01/1900` para "não informado" engana qualquer cálculo. A média de idade, por exemplo, inclui animais com mais de cem anos. Use nulo para ausência e proíba-o onde o dado for obrigatório.

### Deduzir chaves olhando os dados

Uma amostra com cinco linhas pode sugerir que `nome` é único. A amostra pode mostrar que algo **não** é chave, mas nunca provar que é. Pergunte ao negócio.

## No dia a dia das empresas

**Cadastros duplicados.** O suporte descobre que um cliente tem três contas. A causa é a falta de regra de unicidade no e-mail. O time precisa unificar os registros antes de conseguir criar a regra, trabalho que ela teria evitado.

**Exclusão que ninguém esperava.** Um colega apaga uma categoria de teste, e os produtos dela somem, porque a ligação foi criada para propagar exclusões. Depois disso, a revisão passa a perguntar qual ação foi escolhida em cada chave estrangeira.

**Dado pessoal fora da chave.** Na revisão de um projeto, alguém sugere trocar o CPF por um código nas tabelas de pedidos. Assim, o CPF fica em um lugar só, mais fácil de proteger e corrigir.
