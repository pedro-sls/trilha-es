---
title: Inferência contextual e estrutural
summary: Como descobrir o sentido de palavras desconhecidas pelas pistas da frase e pela forma da própria palavra.
estimatedMinutes: 45
requires:
  - ingles-instrumental-1/neologismo-e-niveis-de-compreensao
  - ingles-instrumental-1/estrategias-de-leitura
references:
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
  - author: KLEIMAN, Ângela
    title: "Texto e leitor: aspectos cognitivos da leitura"
    publisher: Pontes
    year: 2000
---

## Explicação

Uma mensagem de um serviço de hospedagem diz:

> Your trial has **lapsed**. To keep using the service, choose a paid plan.

Você não conhece _lapsed_. Antes de abrir o dicionário, olhe em volta. _Trial_ é período de teste. A segunda frase diz o que fazer **para continuar usando** o serviço. Se é preciso agir para continuar, algo acabou. _Lapsed_ deve ser "terminou, expirou". E é.

O que você fez foi uma **inferência**: chegou a uma informação que não estava pronta, a partir de pistas. Há duas fontes de pistas, o contexto e a estrutura da palavra.

### Inferência contextual

A **inferência contextual** usa o que está ao redor da palavra. Estes são os tipos de pista mais úteis:

| Pista          | Como reconhecer                            | Exemplo                                                                            |
| -------------- | ------------------------------------------ | ---------------------------------------------------------------------------------- |
| Definição      | _is, means, that is_, parênteses, vírgulas | _A **stub**, that is, a simple replacement for the real code, is useful in tests._ |
| Exemplo        | _such as, like, for example_               | _Use a **credential**, such as a password or a key._                               |
| Contraste      | _but, however, unlike, instead of_         | _The old menu was **cluttered**, but the new one is clean and simple._             |
| Causa e efeito | _because, so, therefore_                   | _The connection is **flaky**, so the download fails from time to time._            |
| Repetição      | Outra palavra retoma a ideia               | _The page was **sluggish**. Users complained that it was too slow._                |

Aplicando: _stub_ é um substituto simples do código real, usado em testes. _Credential_ é algo que comprova quem você é, como senha ou chave. _Cluttered_ é o oposto de limpo e simples: carregado, bagunçado. _Flaky_ é instável, que falha às vezes. _Sluggish_ é lento.

Você não precisa chegar à tradução exata. "Algo ruim, contrário de limpo" já permite seguir com a leitura.

### Inferência estrutural

A **inferência estrutural** usa a forma da palavra. Muitas palavras inglesas são formadas de uma **raiz**, que traz o sentido básico, com um **prefixo** antes ou um **sufixo** depois.

Prefixos mudam principalmente o sentido:

| Prefixo               | Sentido             | Exemplos                                                         |
| --------------------- | ------------------- | ---------------------------------------------------------------- |
| _un-, in-, im-, dis-_ | negação ou inversão | _unsafe_ (inseguro), _invalid_ (inválido), _disable_ (desativar) |
| _re-_                 | de novo             | _restart_ (reiniciar), _rename_ (renomear)                       |
| _mis-_                | de modo errado      | _misuse_ (usar mal), _misspelled_ (escrito errado)               |
| _over-, under-_       | demais, de menos    | _overload_ (sobrecarregar), _underestimate_ (subestimar)         |
| _pre-_                | antes               | _preview_ (prévia), _preload_ (carregar antes)                   |

Sufixos mudam principalmente a classe:

| Sufixo                | Forma                             | Exemplos                                            |
| --------------------- | --------------------------------- | --------------------------------------------------- |
| _-er, -or_            | nome de quem ou do que faz        | _developer_, _compiler_, _editor_                   |
| _-tion, -ment, -ness_ | nome de ação, resultado ou estado | _validation_, _deployment_, _readiness_ (prontidão) |
| _-able, -ible_        | adjetivo: que pode ser            | _readable_ (legível), _accessible_                  |
| _-less, -ful_         | adjetivo: sem, com                | _useless_ (inútil), _useful_ (útil)                 |
| _-ly_                 | em geral, advérbio de modo        | _safely_ (com segurança), _automatically_           |

### Desmontar uma palavra longa

Tome _unrecoverable_, em _The program stopped because of an unrecoverable error_.

1. Retire o prefixo: _un-_ + _recoverable_.
2. Retire o sufixo: _recover_ + _-able_.
3. A raiz _recover_ lembra "recuperar".
4. Remonte: que pode ser recuperado, e com _un-_, que **não** pode ser recuperado.
5. Confira na frase: o programa parou por causa de um erro irrecuperável. O contexto confirma.

### Juntar as duas fontes

Leia o trecho, no estilo de uma issue:

> The config parser is too **permissive**. It accepts files with missing fields and **mistyped** names, and nobody notices the problem until the app crashes. We should make it **stricter**.

_Permissive_ é cognato: permissivo. A frase seguinte confirma, pois o programa aceita arquivos com campos faltando. _Mistyped_ tem _mis-_ (errado) e _typed_ (digitado): digitado errado. _Stricter_ termina em _-er_, mas aqui não é "quem faz". Depois de _make it_, trata-se de um adjetivo no comparativo, "mais" alguma coisa. O contraste com _too permissive_ entrega o sentido: mais rigoroso.

Conclusão: o autor quer que o leitor de configurações recuse arquivos com erros. Três palavras difíceis e nenhuma consulta.

### Quando consultar o dicionário

A inferência serve para manter o ritmo da leitura. Consulte quando a palavra for decisiva para a sua ação, quando ela se repetir e você ainda não tiver segurança ou quando as pistas apontarem para sentidos diferentes. No dicionário, escolha a acepção que cabe na frase. A primeira da lista nem sempre é a certa.

## Erros comuns

### Ver prefixo onde não há

_Under_ em _understand_ não significa "de menos", e _re-_ em _read_ não é "de novo". Retire o suposto prefixo e veja se sobra uma palavra com sentido relacionado. Se não sobrar, trate a palavra como inteira.

### Achar que todo -er indica quem faz

_Faster_ é "mais rápido", _parser_ é "analisador" e _number_ não tem sufixo de agente nenhum. A posição ajuda: antes de _than_, espera-se um comparativo. Depois de _the_ e antes de um verbo, em geral um nome.

### Inferir e não conferir

Quem supõe que _The build is flaky_ quer dizer "o build é rápido" e segue em frente carrega o erro pelo texto todo. Releia a frase com a sua hipótese no lugar da palavra. Se surgir uma contradição, descarte a hipótese.

### Desprezar uma negação pequena

_The file is readable_ e _The file is unreadable_ diferem em duas letras e dizem o oposto. Ao desmontar uma palavra, comece pelos prefixos de negação.

## No dia a dia das empresas

**Mensagens de erro.** Termos como _unreachable host_ (servidor inalcançável), _malformed request_ (pedido malformado) e _misconfigured_ (mal configurado) se explicam pelas partes. Quem sabe desmontá-los já começa a investigação com uma pista: rede, formato do pedido ou configuração.

**Nomes no código.** Muitas equipes nomeiam funções em inglês. Prefixos e sufixos ajudam a prever o papel delas: `isReadable` deve responder sim ou não, `revalidate` deve validar outra vez, e `dateFormatter` deve ser algo que formata datas.

**Relatos de clientes estrangeiros.** Um usuário escreve _the app has been acting up since yesterday_. A expressão pode ser nova para você, mas, se o restante do texto fala em telas que travam, dá para inferir "está com problemas". Antes de agir, confirme com uma pergunta objetiva.
