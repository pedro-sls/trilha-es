---
title: Elementos de referência
summary: Como descobrir a que palavras como it, they, this, which e one se referem e não perder o fio do texto.
estimatedMinutes: 45
requires:
  - ingles-instrumental-1/estrategias-de-leitura
references:
  - author: KOCH, Ingedore V.
    title: O texto e a construção dos sentidos
    publisher: Contexto
    year: 1998
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
---

## Explicação

Um guia de instalação traz esta instrução:

> The installer creates a backup file and a log file. Keep the former in a safe place. You can delete the latter.

Qual arquivo você pode apagar? Se trocar um pelo outro, perde a cópia de segurança. _The former_ é o primeiro citado (a cópia), e _the latter_, o último (o log). Você pode apagar o log.

Palavras como essas não têm sentido completo sozinhas. São **elementos de referência**: apontam para outra parte do texto. O trecho apontado é o **referente**. Ler bem inclui responder, o tempo todo, "a que isto se refere?".

### Os elementos mais comuns

| Tipo                        | Palavras                                        | Observação                                                             |
| --------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------- |
| Pronomes pessoais (sujeito) | _he, she, it, they_                             | _It_ para coisas; _they_ para plural e para pessoa sem gênero indicado |
| Pronomes pessoais (objeto)  | _him, her, it, them_                            | Vêm depois do verbo ou de preposição                                   |
| Possessivos                 | _his, her, its, their_                          | Concordam com o dono, não com a coisa possuída                         |
| Demonstrativos              | _this, that, these, those_                      | Podem retomar uma palavra ou uma ideia inteira                         |
| Relativos                   | _who, which, that, whose, where_                | Em geral retomam o que vem imediatamente antes                         |
| Substitutos                 | _one, ones, the former, the latter, both, such_ | _One_ evita repetir um nome                                            |

Duas diferenças em relação ao português pedem atenção.

**O possessivo olha para o dono.** Em _The team finished its report_, _its_ se refere a _team_. Em _Maria sent his files_, os arquivos são de um homem citado antes, e não de Maria. Em português, "seus arquivos" não daria essa pista.

**O sujeito quase sempre aparece.** Em português dizemos "Está lento". Em inglês, _It is slow_. Por isso, _it_ e _they_ são muito frequentes.

### Como encontrar o referente

1. **Número.** _It_ pede singular; _they_, em geral, plural.
2. **Tipo.** _Who_ pede pessoa; _which_, coisa; _where_, lugar.
3. **Proximidade.** Comece pelos nomes mais próximos, em geral antes do elemento.
4. **Substituição.** Ponha o candidato no lugar e leia a frase. Faz sentido?

O quarto passo decide. Veja:

> The server sent the file to the client, but **it** was corrupted.

São singulares e são coisas: _server_, _file_ e _client_. O mais próximo é _client_. Substituindo, "o cliente estava corrompido" soa estranho, e "o arquivo estava corrompido" combina com o verbo _sent_. O referente é _the file_.

### Referência a uma ideia inteira

_This_ e _which_ podem retomar uma frase toda:

> The app saves your password in plain text. **This** is a security risk.

_This_ não é _password_ nem _text_: é o **fato** de o aplicativo salvar a senha em texto puro.

> The tests run in parallel, **which** saves time.

_Which_, depois da vírgula, retoma "os testes rodam em paralelo". É esse fato que poupa tempo.

### Referência para a frente

O referente costuma vir antes, mas pode vir depois:

> Before you publish **it**, test the package on another machine.

_It_ antecipa _the package_. Se nada antes servir, continue lendo.

### Quando it não se refere a nada

Em algumas frases, _it_ só ocupa a posição do sujeito:

- _**It** is important to close the connection._ (É importante fechar a conexão.)
- _**It** takes ten minutes to install._ (Leva dez minutos para instalar.)

O português não usa nenhuma palavra ali. Se você procurar um referente e não achar, verifique se é esse o caso. Do mesmo modo, _that_ nem sempre retoma um nome: em _We know that the test failed_, ele só liga duas orações, como o nosso "que".

### Exemplo resolvido

> Ana and Paulo reviewed the new module. She found two bugs, and he found a slow query. **They** reported **these** in separate issues. The query was the hardest **one** to fix, because **it** depended on a table **whose** structure nobody had documented.

- _They_: Ana e Paulo.
- _These_: os problemas encontrados, isto é, os dois bugs e a consulta lenta.
- _One_: problema (_issue_). A consulta foi o problema mais difícil de corrigir.
- _It_: a consulta (_the query_).
- _Whose_: da tabela. "Uma tabela **cuja** estrutura ninguém tinha documentado."

Com os referentes no lugar, a história fica clara: a dificuldade veio da falta de documentação da tabela.

## Erros comuns

### Escolher sempre o nome mais próximo

A proximidade é só o ponto de partida. Em _The function calls the API and it returns a list_, a frase pode até ser ambígua: _it_ é a função ou a API? Teste cada candidato e procure mais pistas no texto. Se a dúvida persistir e a resposta importar, consulte o código.

### Confundir its com it's

_Its_ é possessivo (dele, dela). _It's_ é _it is_ ou _it has_. Em _It's important to check its size_, a primeira forma é "é", e a segunda, "o tamanho dele". Ao ver o apóstrofo, leia por extenso.

### Ler they sempre como plural

Em _If a user forgets their password, they can reset it_, _they_ retoma _a user_, no singular. O inglês usa _they_ para uma pessoa cujo gênero não se sabe ou não se quer indicar. Traduza por "a pessoa" ou deixe o sujeito oculto.

### Reduzir this a uma palavra

Em _The key was public for two days. This caused the attack_, quem lê "a chave causou o ataque" perde o ponto. A causa foi a chave ter ficado pública. Pergunte se _this_ aponta para um nome ou para um fato.

## No dia a dia das empresas

**Discussões em revisões de código.** Um comentário diz _This breaks the login. Can you revert it?_ Antes de desfazer algo, a pessoa precisa saber se _it_ é a linha comentada ou a alteração inteira. Quando houver dúvida, vale perguntar antes de agir.

**Requisitos ambíguos.** Uma frase como _When the manager approves the order, the system sends it to them_ pode gerar implementações diferentes: quem é _them_? Bons documentos repetem o nome quando há risco de dupla leitura, mesmo que o estilo fique menos elegante.

**Traduções de interface.** Quem traduz textos de tela recebe frases soltas, como _Remove it from the list?_ Sem saber a que _it_ se refere, não há como escolher entre "removê-lo" e "removê-la". Por isso, equipes anexam capturas de tela ou uma nota de contexto.
