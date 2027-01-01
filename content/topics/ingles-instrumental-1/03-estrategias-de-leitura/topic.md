---
title: "Estratégias de leitura: dicas tipográficas, cognatos, skimming e scanning"
summary: Como tirar proveito do formato do texto e das palavras parecidas com o português para achar rápido o que você precisa.
estimatedMinutes: 45
requires:
  - ingles-instrumental-1/leitura-e-linguagens
  - ingles-instrumental-1/neologismo-e-niveis-de-compreensao
references:
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
  - author: KLEIMAN, Ângela
    title: "Texto e leitor: aspectos cognitivos da leitura"
    publisher: Pontes
    year: 2000
  - author: BROWN, Ann L.
    title: "Metacognition: the development of selective attention strategies for learning from texts. In: SINGER, Harry; RUDDELL, Robert (Eds.). Theoretical models and processes of reading"
    publisher: International Reading Association
    year: 1985
---

## Explicação

Seu programa parou com uma mensagem de erro e a documentação da biblioteca tem quarenta páginas em inglês. Ler tudo levaria a tarde inteira. Você precisa de duas coisas: descobrir qual página trata do seu problema e achar nela a linha que interessa. Quatro estratégias ajudam.

### Dicas tipográficas

**Dicas tipográficas** são sinais visuais do texto que indicam onde está cada tipo de informação. Elas valem em qualquer língua.

| Sinal                   | O que costuma indicar                            |
| ----------------------- | ------------------------------------------------ |
| Títulos e subtítulos    | O assunto de cada parte                          |
| **Negrito** e _itálico_ | Termo importante, ênfase ou palavra definida ali |
| `Fonte de código`       | Comando, nome de arquivo ou de função            |
| Listas numeradas        | Passos em ordem                                  |
| Listas com marcadores   | Itens sem ordem obrigatória                      |
| Números, datas, `%`     | Dados fáceis de localizar                        |
| LETRAS MAIÚSCULAS       | Siglas, constantes ou avisos                     |
| `<nome>` em um comando  | Parte que você deve substituir                   |

O último item causa muito tropeço. Em `git clone <url>`, os sinais `<` e `>` mostram que você deve pôr ali o endereço do projeto, sem os sinais.

### Cognatos e falsos cognatos

**Cognatos** são palavras de línguas diferentes com origem comum e que, em geral, se parecem na forma e no sentido: _error_, _important_, _function_, _document_, _result_. O inglês recebeu muito vocabulário do latim e do francês, por isso textos técnicos e acadêmicos têm bastante cognato.

**Falsos cognatos** se parecem, mas têm outro sentido. Alguns aparecem o tempo todo na área:

| Palavra      | Parece        | Em geral, significa                  | Para dizer o que parece |
| ------------ | ------------- | ------------------------------------ | ----------------------- |
| _actually_   | atualmente    | na verdade, de fato                  | _currently_             |
| _eventually_ | eventualmente | por fim, mais cedo ou mais tarde     | _occasionally_          |
| _support_    | suportar      | oferecer suporte, ser compatível com | _to bear, to stand_     |
| _library_    | livraria      | biblioteca                           | _bookstore_             |
| _realize_    | realizar      | perceber, dar-se conta               | _carry out_             |
| _pretend_    | pretender     | fingir                               | _intend_                |

Como desconfiar? Teste o sentido na frase. Em _The app actually uses less memory_, "atualmente" até caberia, mas o trecho seguinte pode revelar o contraste: _People expect it to be heavy, but it actually uses less memory than similar apps_. O texto opõe expectativa e realidade: "na verdade".

### Skimming: a visão geral

**Skimming** é a leitura rápida para captar a ideia geral. Você não lê tudo. Você passa por:

1. título e subtítulos;
2. primeiro parágrafo;
3. primeira frase dos demais parágrafos, onde a ideia principal costuma aparecer;
4. palavras em destaque, tabelas e imagens;
5. parágrafo final.

Ao terminar, diga em uma frase do que o texto trata. Se não conseguir, repita com mais calma.

### Scanning: a informação específica

**Scanning** é a busca de um dado definido: um número, um nome, uma data. Antes de olhar o texto, decida **que forma** a resposta tem. Se quer um prazo, procure números perto de _days_ ou _hours_. Se quer um arquivo de configuração, procure fonte de código ou uma extensão como `.json`. Seus olhos percorrem a página e ignoram o resto até bater na forma procurada.

|                 | Skimming                    | Scanning                            |
| --------------- | --------------------------- | ----------------------------------- |
| Pergunta        | Do que se trata?            | Onde está isto?                     |
| Você procura    | A ideia geral               | Um dado que já sabe qual é          |
| Situação típica | Escolher entre três artigos | Achar a porta padrão de um servidor |

As duas se combinam: skimming para escolher a seção, scanning para achar o dado e leitura detalhada só daquele trecho.

### Exemplo resolvido

Leia o texto de um serviço fictício:

> **Uploading files**
>
> You can upload files through the web page or the API. Both methods accept images, documents and compressed files.
>
> **Size limits**
>
> The web page accepts files up to 25 MB. The API accepts files up to 200 MB. Larger files must be divided into parts.
>
> **Common errors**
>
> `413`: the file is too large. Reduce the size or use the API.
>
> `415`: the file type is not supported.

**Skimming.** Os títulos falam de envio de arquivos, limites de tamanho e erros comuns. A primeira frase confirma: é um guia sobre como enviar arquivos.

**Cognatos.** _Accept_, _images_, _documents_, _compressed_, _divided_, _parts_, _errors_. Só com eles já se entende boa parte. Em _not supported_, cuidado: não é "não suportado" no sentido de aguentar, e sim "tipo de arquivo não aceito".

**Scanning.** Pergunta: qual é o tamanho máximo pela API? A resposta tem a forma número + MB. Há dois candidatos, 25 e 200. O sujeito da frase decide: _The API accepts files up to 200 MB_.

**Leitura detalhada.** Você enviou um arquivo de 40 MB pela página e recebeu o erro `413`. O texto oferece duas saídas: reduzir o tamanho ou usar a API, que aceita esse tamanho.

## Erros comuns

### Parar no primeiro número encontrado

No exemplo, quem procura "MB" e para em 25 responde errado. O scanning localiza candidatos. Depois é preciso ler a frase inteira de cada um para saber a que se refere.

### Confiar em todo cognato

_Eventually, the server will respond_ não quer dizer que o servidor responde de vez em quando, e sim que ele acabará respondendo. A diferença muda a decisão: no primeiro sentido há um defeito, no segundo basta esperar.

### Usar skimming em instruções

Ler só o começo de cada parágrafo de um guia de instalação faz perder condições como _only on Windows_. O skimming serve para decidir **se** e **onde** ler, não para executar.

### Copiar a marcação junto com o comando

Digitar `git clone <url>` tal como aparece gera erro. Os sinais `<` e `>` são dica tipográfica para o leitor e não fazem parte do comando.

## No dia a dia das empresas

**Leitura de logs.** Um **log** é o registro do que o sistema fez, muitas vezes com milhares de linhas. Ninguém lê tudo: faz-se scanning por `ERROR`, por um horário ou pelo código do cliente, e só então se leem com atenção as linhas ao redor.

**Pesquisa de um erro.** A busca por uma mensagem devolve vários resultados. Com skimming, você descarta os que tratam de outra versão ou de outro sistema e reserva a leitura detalhada para um ou dois.

**Escrever para quem vai passar os olhos.** Quem documenta um sistema interno sabe que os colegas farão o mesmo. Títulos informativos, listas numeradas para passos e comandos em fonte de código poupam tempo de todos.
