---
title: Conceitos básicos e modelos de bancos de dados
summary: O que é um banco de dados, que problemas ele resolve e como os modelos descrevem os dados em níveis diferentes.
estimatedMinutes: 40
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

Uma clínica veterinária controla tudo em planilhas. A recepção tem uma, com animais e tutores. O financeiro tem outra, com pagamentos e, de novo, nome e telefone dos tutores. Um dia, Marta muda de telefone e avisa a recepção. O financeiro continua ligando para o número antigo.

O problema não é falta de cuidado. É a organização dos dados: o mesmo fato, "o telefone de Marta é tal", está guardado em dois lugares, e nada garante que os dois concordem.

### Dado, informação e banco de dados

Um **dado** é um fato registrado, como `38.9`. Ele vira **informação** quando ganha contexto e serve para alguém: "a temperatura do gato Miau na consulta de ontem foi 38,9 °C".

Um **banco de dados** é um conjunto de dados relacionados entre si, organizado para atender às necessidades de um grupo de usuários. Ele representa uma parte do mundo real, chamada de **minimundo**. No minimundo da clínica existem tutores, animais e consultas. A cor da parede da recepção também existe no mundo real, mas não interessa a ninguém que usa o sistema, então fica de fora.

O programa que cria, consulta e protege o banco é o **sistema de gerenciamento de banco de dados**, ou **SGBD**. PostgreSQL, MySQL, Oracle e SQLite são SGBDs. Guarde a diferença: o banco são os dados da clínica, e o SGBD é o software que cuida deles.

### O que dá errado com arquivos soltos

| Problema                | Como aparece na clínica                                                      |
| ----------------------- | ---------------------------------------------------------------------------- |
| Redundância             | O telefone de Marta está na planilha da recepção e na do financeiro          |
| Inconsistência          | As duas planilhas mostram telefones diferentes                               |
| Falta de integridade    | Uma consulta foi lançada para um animal que não está cadastrado              |
| Acesso simultâneo ruim  | Duas pessoas salvam o mesmo arquivo, e a segunda apaga a mudança da primeira |
| Segurança insuficiente  | Quem precisa ver a agenda também consegue ver os pagamentos                  |
| Dependência do programa | Mudar a ordem das colunas quebra o script que lia "a terceira coluna"        |

Redundância e inconsistência não são sinônimos. Redundância é a repetição do fato. Inconsistência é a consequência possível: cópias que se contradizem. Às vezes a redundância é proposital, para ganhar velocidade, mas então alguém precisa manter as cópias iguais.

### Esquema e instância

O **esquema** é a descrição da estrutura: quais tabelas existem, quais colunas elas têm e quais regras valem. A **instância** é o conteúdo em determinado momento.

Esquema:

```text
animal (codigo, nome, especie, nascimento)
```

Instância hoje:

| codigo | nome | especie | nascimento |
| ------ | ---- | ------- | ---------- |
| 1      | Miau | gato    | 2021-03-10 |
| 2      | Rex  | cão     | 2019-07-22 |

Cadastrar um terceiro animal muda a instância. Criar a coluna `peso` muda o esquema. A instância muda o tempo todo. O esquema muda raramente e com planejamento, porque programas dependem dele. É parecido com a relação entre o tipo de uma variável e o valor que ela guarda agora.

### Três níveis de modelo

Um **modelo de dados** é uma descrição dos dados feita com um conjunto definido de conceitos. Projetar um banco é passar por três modelos, do mais próximo das pessoas ao mais próximo da máquina.

1. **Modelo conceitual.** Diz o que existe no minimundo, sem falar de tabelas. "Um tutor possui animais. Cada animal tem um tutor responsável." Serve para conversar com a clínica.
2. **Modelo lógico.** Descreve a estrutura no tipo de banco escolhido. No relacional, são tabelas, colunas e chaves: `animal (codigo, nome, especie, codigo_tutor)`.
3. **Modelo físico.** Acrescenta detalhes de um SGBD específico: tipo exato de cada coluna, índices, forma de armazenamento.

A ordem importa. Se você começa pela tabela, tende a discutir tipos de coluna antes de descobrir que um animal pode ter dois tutores.

### Tipos de banco quanto ao modelo lógico

O modelo lógico depende da forma como o SGBD organiza os dados:

- **Hierárquico:** registros em árvore, em que cada filho tem um só pai. Foi muito usado nos primeiros SGBDs de grande porte.
- **Em rede:** registros ligados por ponteiros, em que um filho pode ter vários pais. O programa navega de registro em registro.
- **Relacional:** dados em tabelas, ligadas por valores em comum. O programa declara o que quer, e o SGBD decide como buscar. É o modelo desta matéria.
- **Orientado a objetos e objeto-relacional:** o primeiro guarda objetos como os da programação. O segundo estende o relacional com tipos mais ricos. O PostgreSQL costuma ser classificado como objeto-relacional.
- **NoSQL:** nome dado a várias famílias que não usam o relacional como base, como as de documentos, de chave-valor, de colunas largas e de grafos.

Compare a ligação entre animal e tutor em dois modelos. No relacional, a ligação é um valor repetido:

| animal.nome | animal.codigo_tutor |     | tutor.codigo | tutor.nome |
| ----------- | ------------------- | --- | ------------ | ---------- |
| Miau        | 7                   |     | 7            | Marta      |

Em um banco de documentos, os animais poderiam vir dentro do tutor:

```json
{
  "nome": "Marta",
  "animais": [{ "nome": "Miau", "especie": "gato" }]
}
```

O documento entrega tudo de um tutor em uma leitura. Em troca, perguntas que partem do outro lado, como "quais gatos nasceram em 2021?", exigem olhar dentro de cada tutor. Nenhum modelo é melhor em tudo. A escolha depende das perguntas que o sistema precisa responder e das regras que precisa garantir.

## Erros comuns

### Chamar o SGBD de banco de dados

"Nosso banco de dados é o PostgreSQL" é uma frase comum, mas mistura dois conceitos. O PostgreSQL é o SGBD, e um mesmo servidor pode manter vários bancos. A confusão atrapalha na hora de entender um erro: "o banco não existe" é diferente de "o servidor não respondeu".

### Achar que toda redundância é erro

Um relatório com totais mensais prontos repete algo que poderia ser calculado, e isso pode ser uma boa decisão. O erro é a redundância **sem controle**, em que ninguém sabe qual cópia vale nem quem deve atualizá-las.

### Confundir mudança de dados com mudança de esquema

Cadastrar uma nova espécie de animal deveria ser só mais uma linha. Se cada espécie nova exige criar uma coluna, como `eh_gato` e `eh_cao`, o esquema foi feito para uma instância específica. Informação que varia deve estar nos dados, não na estrutura.

### Pular o modelo conceitual

Criar tabelas direto parece mais rápido. O custo aparece quando a clínica diz "ah, mas às vezes a consulta é feita por dois veterinários" e o sistema já tem dados reais. Corrigir uma frase em um diagrama é barato. Corrigir tabelas em uso não é.

## No dia a dia das empresas

**Uma conversa antes do código.** Ao iniciar um módulo de agendamento, alguém do time desenha entidades e ligações em um quadro com a pessoa que conhece o processo. É o modelo conceitual, mesmo que ninguém use esse nome. Boa parte das regras esquecidas aparece nessa conversa.

**Dois sistemas, duas verdades.** O sistema de vendas e o de suporte guardam o e-mail do cliente. O time precisa decidir qual deles é a fonte oficial e como o outro recebe as mudanças. É a planilha da clínica em escala maior.

**Mudança de esquema com revisão.** Alterar dados faz parte do uso normal. Alterar o esquema passa por um arquivo versionado, chamado de migração, revisado por colegas e aplicado primeiro em um ambiente de testes.
