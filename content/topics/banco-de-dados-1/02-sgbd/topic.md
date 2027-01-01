---
title: Sistemas de Gerenciamento de Bancos de Dados (SGBDs)
summary: O que um SGBD faz por você, como ele separa a visão dos usuários do armazenamento e quem trabalha com ele.
estimatedMinutes: 40
requires:
  - banco-de-dados-1/conceitos-basicos
references:
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: DATE, C. J.
    title: Introdução a sistemas de bancos de dados
    publisher: GEN LTC
    year: 2004
---

## Explicação

Imagine que você decidiu guardar as contas de um banco digital em um arquivo de texto. Uma transferência de R$ 100 exige duas mudanças: tirar de uma conta e colocar na outra. A energia cai entre a primeira e a segunda. Os R$ 100 sumiram.

Você poderia escrever código para detectar e desfazer operações pela metade. Depois, código para que duas transferências ao mesmo tempo não se atropelem. Depois, código para que cada pessoa só veja a própria conta. Um **SGBD** é o software que já resolve esses problemas, comuns a quase todo sistema, para que o seu programa cuide só das regras do negócio.

### O que um SGBD oferece

- **Definição da estrutura.** Você declara tabelas, tipos e regras, e ele guarda essa descrição.
- **Consulta e alteração por uma linguagem.** Você diz o que quer, não como percorrer o arquivo.
- **Integridade.** Ele recusa dados que violam as regras declaradas, venham de onde vierem.
- **Controle de concorrência.** Muitas pessoas usam o banco ao mesmo tempo sem estragar o trabalho umas das outras.
- **Recuperação de falhas.** Depois de uma queda, o banco volta a um estado correto.
- **Segurança.** Cada usuário recebe permissão só para o que precisa.

Concorrência e recuperação giram em torno da **transação**: um conjunto de operações tratado como uma unidade. Ou tudo acontece, ou nada acontece. Na transferência, se a energia cair no meio, o SGBD desfaz a retirada ao voltar.

### Por dentro, em linhas gerais

Quando seu programa envia uma consulta, ela passa por algumas partes do SGBD:

1. O **analisador** confere se o comando está bem escrito e se as tabelas existem.
2. O **otimizador** compara caminhos possíveis e escolhe um plano. Para achar um tutor pelo código, ele pode ler a tabela inteira ou usar um índice.
3. O **executor** segue o plano e pede os dados.
4. O **gerenciador de armazenamento** traz os blocos do disco e mantém na memória os mais usados.

Para conferir se a tabela existe, o analisador consulta o **catálogo**: o lugar onde o SGBD guarda dados sobre os dados, ou **metadados**. Nomes de tabelas, tipos de colunas, regras e permissões estão lá. O catálogo é o que permite a um SGBD ser genérico: o mesmo programa serve à clínica e ao banco digital, porque a estrutura não está escrita no código dele.

### Três níveis de visão

A mesma base pode ser vista de três formas:

| Nível          | O que descreve                                 | Exemplo na clínica                           |
| -------------- | ---------------------------------------------- | -------------------------------------------- |
| **Externo**    | A parte que interessa a cada grupo de usuários | A recepção vê a agenda, sem os valores pagos |
| **Conceitual** | A estrutura completa do banco                  | Todas as tabelas, colunas e regras           |
| **Interno**    | Como os dados ficam guardados                  | Arquivos, blocos e índices                   |

Não confunda este "conceitual" com o modelo conceitual do projeto, aquele das conversas com o cliente. Aqui, a palavra indica o esquema completo do banco, já expresso em tabelas.

A separação existe para que uma mudança em um nível não quebre os outros. Isso se chama **independência de dados**:

- **Independência física:** mudar o nível interno sem alterar o esquema. Criar um índice ou trocar o disco não obriga ninguém a reescrever consultas.
- **Independência lógica:** mudar o esquema sem afetar os programas que não usam a parte alterada. Acrescentar a coluna `peso` em `consulta` não deveria quebrar a tela da agenda.

A independência lógica é mais difícil de alcançar. Se você remover uma coluna que um programa lê, ele vai falhar.

### As linguagens

Nos SGBDs relacionais, a linguagem é a **SQL**. Costuma-se dividi-la pelo papel dos comandos:

| Sigla   | Papel                | Comandos                     |
| ------- | -------------------- | ---------------------------- |
| **DDL** | Definir a estrutura  | `CREATE`, `ALTER`, `DROP`    |
| **DML** | Manipular os dados   | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** | Consultar            | `SELECT`                     |
| **DCL** | Controlar permissões | `GRANT`, `REVOKE`            |
| **TCL** | Controlar transações | `COMMIT`, `ROLLBACK`         |

Essa divisão é didática, e os autores variam. Muitos livros incluem `SELECT` na DML.

A SQL é **declarativa**. Você escreve o resultado que quer, e o SGBD descobre como obtê-lo:

```sql
SELECT nome FROM animal WHERE especie = 'gato';
```

Nada aí diz para abrir um arquivo ou fazer um laço. Por isso a mesma consulta pode ficar mais rápida depois da criação de um índice, sem mudar uma letra.

### Cliente-servidor ou embutido

PostgreSQL, MySQL, Oracle e SQL Server funcionam no modelo **cliente-servidor**. O SGBD é um processo separado, e os programas se conectam a ele, em geral pela rede, com usuário e senha.

O SQLite é **embutido**: é uma biblioteca dentro do próprio programa, e o banco inteiro costuma ser um único arquivo. Não há servidor nem usuários. Ele é ótimo em aplicativos de celular, programas de mesa e testes. Quando muitas máquinas precisam gravar no mesmo banco ao mesmo tempo, um servidor é a escolha natural.

Nesta matéria, o texto usa o PostgreSQL como referência, e os exercícios de SQL rodam em SQLite dentro do navegador. Quando os dois se comportarem de forma diferente, você será avisado.

### Quem trabalha com o banco

- **Usuário final:** usa telas e relatórios, sem ver o SGBD.
- **Pessoa desenvolvedora:** escreve consultas e transações dentro da aplicação.
- **Projetista de dados:** decide a estrutura e as regras.
- **Administrador de banco de dados (DBA):** cuida de instalação, permissões, cópias de segurança e desempenho.

Em equipes pequenas, a mesma pessoa pode ocupar três desses papéis.

## Erros comuns

### Deixar toda regra só na tela

A tela impede cadastrar consulta sem animal, e o time considera o assunto resolvido. Meses depois, um script de importação grava direto no banco e cria consultas órfãs. A tela melhora a experiência de uso, mas a regra que precisa valer sempre deve estar também no SGBD, por onde todos passam.

### Pensar que o SGBD só guarda dados

Quem pensa assim lê a tabela inteira e filtra no programa. O SGBD foi feito para filtrar, ordenar e somar perto dos dados. Trazer um milhão de linhas pela rede para usar dez desperdiça tempo dos dois lados.

### Acreditar que transação substitui cópia de segurança

A recuperação de falhas traz o banco de volta após uma queda. Ela não desfaz um `DELETE` errado que foi confirmado, pois para o SGBD aquela era a sua vontade. Para isso existe a cópia de segurança.

### Escolher o SGBD antes de conhecer o problema

"Vamos usar o banco X porque é rápido" ignora a pergunta principal: rápido para quê? Um sistema de caixa precisa de transações confiáveis. Um aplicativo para uma pessoa pode viver bem com SQLite. Comece pelas necessidades.

## No dia a dia das empresas

**Regra garantida em dois lugares.** O formulário avisa que o e-mail já está em uso, e o banco tem uma regra de unicidade. Se duas pessoas enviarem o mesmo e-mail no mesmo instante, a verificação da tela pode deixar passar as duas, mas o SGBD aceita só uma.

**Um usuário para cada sistema.** O sistema de relatórios conecta com um usuário que só pode ler. Assim, um defeito nele não consegue apagar pedidos.

**Mudança sem parada.** Uma consulta ficou lenta. O time cria um índice, e a tela melhora sem nova versão da aplicação. É a independência física funcionando.
