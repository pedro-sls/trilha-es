---
title: Modal verbs
summary: Como distinguir obrigação, recomendação, permissão e possibilidade em can, may, must, should e outros modais.
estimatedMinutes: 45
requires:
  - ingles-instrumental-1/tempos-verbais
references:
  - author: DUDLEY-EVANS, Tony; ST JOHN, Maggie Jo
    title: Developments in English for specific purposes
    year: 2003
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
---

## Explicação

A documentação de um serviço fictício diz:

> You **must** send the token in every request. You **should** store it in a safe place. You **may** create more than one token.

São três frases com força diferente. Se você descumprir a primeira, o pedido não funciona. Se descumprir a segunda, corre um risco. A terceira só informa uma opção. O que muda são os **modal verbs**, ou verbos modais: auxiliares que indicam a atitude de quem escreve diante da ação, como obrigação, conselho, permissão ou possibilidade.

### Como reconhecer

Os principais são _can, could, may, might, must, shall, should, will_ e _would_. Todos funcionam do mesmo jeito:

- vêm antes de um verbo na forma básica, sem _to_: _must **send**_;
- não recebem _-s_: _it **can** run_, e não "it cans run";
- formam a negação com _not_: _cannot, should not (shouldn't), must not (mustn't)_;
- formam a pergunta trocando de lugar com o sujeito: _**Can** I use it?_

_Have to_ e _need to_ têm sentido próximo ao dos modais, mas se comportam como verbos comuns: _it has to run_, _you do not have to run it_.

### O que cada um expressa

| Sentido                | Verbos              | Exemplo                                               | Tradução                                           |
| ---------------------- | ------------------- | ----------------------------------------------------- | -------------------------------------------------- |
| Obrigação              | _must, have to_     | _Passwords must have 12 characters._                  | As senhas devem ter 12 caracteres.                 |
| Proibição              | _must not, cannot_  | _You must not share this key._                        | Você não deve compartilhar esta chave: é proibido. |
| Ausência de obrigação  | _do not have to_    | _You do not have to restart._                         | Não é preciso reiniciar.                           |
| Recomendação           | _should_            | _You should test it first._                           | É recomendável testar antes.                       |
| Capacidade             | _can_               | _The app can open large files._                       | O aplicativo consegue abrir arquivos grandes.      |
| Permissão              | _can, may_          | _You may use this code in your project._              | Você pode usar este código no seu projeto.         |
| Possibilidade          | _may, might, could_ | _The first run might take longer._                    | A primeira execução pode demorar mais.             |
| Dedução                | _must_              | _The port is busy. Another program must be using it._ | Outro programa deve estar usando a porta.          |
| Futuro ou consequência | _will_              | _This will delete the folder._                        | Isto vai apagar a pasta.                           |
| Hipótese               | _would_             | _A cache would help._                                 | Um cache ajudaria.                                 |

Repare que o mesmo verbo tem mais de um sentido. O contexto decide: _you may use_ fala de permissão, e _the first run may fail_, de possibilidade.

### A armadilha da negação

_Must_ e _have to_ são próximos na afirmação e muito diferentes na negação:

- _You **must not** close this window._ É proibido fechar.
- _You **do not have to** close this window._ Não é necessário fechar, mas você pode.

Confundir as duas transforma uma dispensa em proibição, ou o contrário, que é pior.

### O "deve" do português é ambíguo

"O servidor deve responder em 2 segundos" pode ser uma exigência, uma recomendação ou uma suposição. O inglês costuma separar:

- _The server **must** respond within 2 seconds._ Exigência.
- _The server **should** respond within 2 seconds._ Recomendação ou expectativa.

Por isso, ao traduzir _should_, prefira "é recomendável", "convém" ou "deveria", conforme o caso. E, em instruções como _You should see a green message_, _should_ indica o resultado esperado: "deverá aparecer uma mensagem verde". Se não aparecer, algo deu errado.

### Modais em especificações

Em especificações técnicas, a escolha do modal é deliberada. Um documento chamado **RFC 2119** define o uso dessas palavras em normas da internet, muitas vezes escritas em maiúsculas:

- **MUST:** exigência absoluta.
- **MUST NOT:** proibição absoluta.
- **SHOULD:** recomendação. Pode haver boas razões para não seguir, desde que se conheçam as consequências.
- **MAY:** opcional.

Se um texto diz que segue a RFC 2119, leia com esse sentido exato os modais em maiúsculas. A **RFC 8174**, de 2017, esclarece que, em minúsculas, eles têm só o sentido comum.

### Exemplo resolvido

> Before you upgrade, you **should** create a backup. The upgrade **can** take up to one hour, and users **will not** be able to log in during this time. You **must not** turn off the server. When the process ends, you **might** see a warning about old plugins. You **do not have to** fix it immediately.

1. Fazer cópia de segurança: recomendado.
2. A duração pode chegar a uma hora: possibilidade.
3. Os usuários não conseguirão entrar: consequência certa. _Be able to_ é "ser capaz de" e completa o sentido de _can_ onde ele não cabe, como depois de _will_.
4. Desligar o servidor: proibido.
5. Talvez apareça um aviso: possibilidade.
6. Corrigir na hora: não é necessário.

Com isso, você planeja: avisa os usuários, faz a cópia, separa uma hora e deixa os plugins para depois.

## Erros comuns

### Ler must not como "não precisa"

_You must not edit this file_ proíbe a edição. "Não precisa" seria _You do not have to edit_ ou _You do not need to edit_. Na dúvida, lembre: _must_ tem força máxima, e com _not_ a força continua máxima, só que para proibir.

### Tratar should como enfeite

Quem pula tudo o que vem com _should_ ignora conselhos que evitam problemas. Recomendação não é obrigação, mas pede uma decisão: sigo ou tenho um motivo para não seguir?

### Entender could sempre como passado

_In 2010, the app could only open small files_ fala do passado: "só conseguia". Já _This could be a network problem_ fala do presente: "pode ser um problema de rede". Procure pistas de tempo antes de decidir.

### Transformar possibilidade em certeza

_The change may break old scripts_ não afirma que vai quebrar. Resumir para a equipe como "a mudança quebra scripts antigos" exagera, e "não quebra nada" também está errado. Escreva "pode quebrar" e proponha um teste.

## No dia a dia das empresas

**Requisitos.** Equipes que escrevem requisitos em inglês combinam o que é _must have_ (indispensável) e _should have_ (importante, mas adiável). Se a leitura for frouxa, o time gasta tempo no adiável e entrega sem o indispensável.

**Licenças de software.** Textos de licença usam _may_, _must_ e _may not_ para dizer o que é permitido, exigido e vedado. Repare que _may not_, nesse contexto, costuma ser proibição, e não "talvez não". Em decisões importantes, a leitura final cabe a quem tem formação jurídica.

**Revisão de código.** _You must handle this error_ e _You could use a shorter name_ não pesam o mesmo. A primeira pede correção antes de aceitar a mudança. A segunda é sugestão. Entender a força evita tanto ignorar um problema quanto discutir uma preferência.
