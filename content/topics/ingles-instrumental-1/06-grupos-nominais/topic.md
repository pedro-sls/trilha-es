---
title: Grupos nominais
summary: Como achar o núcleo de expressões como user account settings page e ler na ordem certa o que o modifica.
estimatedMinutes: 45
requires:
  - ingles-instrumental-1/inferencia
  - ingles-instrumental-1/elementos-de-referencia
references:
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
  - author: DUDLEY-EVANS, Tony; ST JOHN, Maggie Jo
    title: Developments in English for specific purposes
    year: 2003
---

## Explicação

Compare as duas expressões:

- _a test database_
- _a database test_

As palavras são as mesmas, mas as coisas são diferentes. A primeira é um **banco de dados** usado para testes. A segunda é um **teste** feito em um banco de dados. O que muda é a palavra que vem por último, e entender isso resolve boa parte das dificuldades com textos técnicos em inglês.

### Núcleo e modificadores

**Grupo nominal** é um conjunto de palavras organizado em torno de um nome (substantivo). Esse nome é o **núcleo**: ele diz de que coisa se está falando. As demais palavras são **modificadores**, que especificam o núcleo.

Em português, os modificadores costumam vir depois: "página de configurações". Em inglês, adjetivos e outros nomes costumam vir **antes**: _settings page_. Então, em geral:

> No grupo sem preposição, o núcleo é a **última** palavra. Comece a tradução por ele.

| Grupo em inglês       | Núcleo       | Tradução                 |
| --------------------- | ------------ | ------------------------ |
| _error message_       | _message_    | mensagem de erro         |
| _search button_       | _button_     | botão de busca           |
| _secure connection_   | _connection_ | conexão segura           |
| _open source project_ | _project_    | projeto de código aberto |

### Ler de trás para a frente

Com vários modificadores, encontre o núcleo e volte uma palavra ou um par por vez. Tome _user account settings page_:

1. Núcleo: _page_. É uma página.
2. Que página? _Settings page_, de configurações.
3. Configurações de quê? _Account settings_, da conta.
4. Conta de quem? _User account_, do usuário.

Resultado: página de configurações da conta do usuário.

A leitura de trás para a frente nem sempre é uma fila perfeita, porque algumas palavras formam pares. Em _free disk space_, o núcleo é _space_, e _disk space_ é uma unidade: espaço em disco. _Free_ modifica o conjunto: espaço livre em disco, e não "espaço de disco livre", que sugeriria um disco sem uso.

### O que pode vir antes do núcleo

| Posição e tipo | Exemplos                                   |
| -------------- | ------------------------------------------ |
| Determinantes  | _the, a, this, my, each, some, three_      |
| Advérbios      | _very, highly, fully_                      |
| Adjetivos      | _new, slow, reliable_                      |
| Particípios    | _broken_ (quebrado), _missing_ (que falta) |
| Nomes          | _user, network, file_                      |

Um exemplo com quase todos: _**the** **fully automated** **software** **test**_, o teste de software totalmente automatizado.

Nomes que modificam outros nomes costumam ficar no singular, mesmo quando a ideia é de plural: _user list_ é "lista de usuários", e _file manager_, "gerenciador de arquivos". Há exceções consagradas, como _settings page_ e _sales report_ (relatório de vendas).

### O que vem depois do núcleo

O grupo também pode crescer para a direita, com preposições, relativos e particípios. Nesse caso, a última palavra **não** é o núcleo:

- _the **size** of the file_: o tamanho do arquivo.
- _a **tool** for testing APIs_: uma ferramenta para testar APIs.
- _the **data** stored in the cache_: os dados guardados no cache.
- _the **person** who opened the issue_: a pessoa que abriu a issue.

A regra completa é: localize a primeira preposição, o relativo ou o particípio que abre a parte da direita. O núcleo está logo **antes** dele.

Aplique a _the maximum upload size for free accounts_. A preposição é _for_. Antes dela está _size_, o núcleo. À esquerda, _maximum_ e _upload_. Tradução: o tamanho máximo de envio para contas gratuitas.

### Palavras terminadas em -ing

A terminação _-ing_ pode confundir, porque aparece em funções diferentes:

- Modificador: _a **growing** list_, uma lista que cresce.
- Nome que modifica outro nome: _a **testing** tool_, uma ferramenta de teste.
- Núcleo: _unit **testing**_, teste de unidade.
- Verbo: _The server is **restarting**_, o servidor está reiniciando. Aqui não há grupo nominal: _is_ indica a forma verbal.

### Exemplo resolvido

Leia o título de uma issue fictícia:

> Wrong date format in monthly sales report email

Não há verbo, só um grupo nominal grande.

1. A preposição _in_ divide o título em dois.
2. À esquerda, o núcleo é _format_. _Date format_: formato de data. Com _wrong_: formato de data errado.
3. À direita, o núcleo é _email_. Que e-mail? Do _sales report_, relatório de vendas. _Monthly_: mensal.

Tradução: formato de data errado no e-mail do relatório mensal de vendas. O defeito está no **e-mail**, e não necessariamente no relatório. Quem toma _report_ como núcleo vai procurar no lugar errado.

## Erros comuns

### Traduzir da esquerda para a direita

_Password reset link_ não é "senha de redefinição de link". O núcleo é _link_: link de redefinição de senha. Ache o núcleo antes de escrever qualquer coisa.

### Tomar a última palavra como núcleo mesmo com preposição

Em _the list of blocked users_, o assunto é a lista, e não os usuários. Se houver _of, for, in, with_ ou outra preposição, o núcleo principal está antes dela.

### Ler o modificador no singular como uma coisa só

_Image gallery_ não é a galeria de uma imagem. Em inglês, o nome modificador costuma ficar no singular, e o plural aparece no núcleo: _image galleries_ são várias galerias.

### Confundir nome com verbo

_Backup files_ pode ser "arquivos de cópia de segurança". Já em _Back up files every day_, _back up_ é um verbo, escrito separado: "faça cópia dos arquivos todos os dias". Procure o verbo da frase. Se não houver outro, desconfie de que a primeira palavra seja ele.

## No dia a dia das empresas

**Nomes de variáveis e classes.** Código escrito em inglês segue a mesma ordem: `userEmailAddress` é o endereço de e-mail do usuário, e `emailAddressUser` soaria como um tipo de usuário. Quem domina grupos nominais cria nomes que os colegas entendem na primeira leitura.

**Títulos de issues.** Em _Slow image upload on mobile_, saber que o núcleo é _upload_ mostra que o problema é o envio, e não as imagens nem o celular. Isso ajuda a encaminhar o relato para quem cuida daquela parte.

**Termos de contrato e de painel.** Expressões como _monthly active users_ (usuários ativos no mês) e _average response time_ (tempo médio de resposta) nomeiam medidas. Ler errado o núcleo leva a comparar números que não medem a mesma coisa.
