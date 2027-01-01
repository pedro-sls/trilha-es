---
title: O que é leitura; linguagem verbal e não verbal
summary: Como você constrói sentido ao ler em inglês e o que layout, ícones e cores informam antes da primeira palavra.
estimatedMinutes: 35
references:
  - author: KLEIMAN, Ângela
    title: "Texto e leitor: aspectos cognitivos da leitura"
    publisher: Pontes
    year: 2000
  - author: KLEIMAN, Ângela
    title: "Leitura: ensino e pesquisa"
    publisher: Pontes
    year: 1996
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
---

## Explicação

Você tenta salvar um arquivo e aparece esta janela:

```text
+--------------------------------------------------+
|  (!)  Unsaved changes                            |
|                                                  |
|  If you leave now, your edits will be lost.      |
|                                                  |
|            [ Stay ]        [ Leave anyway ]      |
+--------------------------------------------------+
```

Talvez você não conheça todas as palavras. Mesmo assim, já sabe bastante: é um aviso, algo pode dar errado e há uma escolha entre dois botões. Você chegou a isso juntando as palavras que reconheceu, o desenho da janela e a sua experiência com programas. Isso é ler.

### Ler é construir sentido

Uma ideia comum é que ler significa decodificar: transformar cada palavra em som ou em tradução. Decodificar faz parte do processo, mas não basta. **Leitura** é a construção de sentido a partir do encontro entre o texto e o que o leitor já sabe. Esse saber anterior se chama **conhecimento prévio** e tem pelo menos três partes:

| Conhecimento | O que é                                      | No aviso acima                                    |
| ------------ | -------------------------------------------- | ------------------------------------------------- |
| Linguístico  | Vocabulário e gramática da língua            | _changes_ é "alterações"; _will be_ indica futuro |
| Textual      | Como cada tipo de texto costuma se organizar | Avisos têm título, explicação e botões            |
| De mundo     | O que você sabe sobre o assunto e a vida     | Fechar um editor sem salvar faz perder o trabalho |

Os três se compensam. Quem tem pouco vocabulário em inglês, mas conhece programação, pode entender melhor a documentação de uma biblioteca do que uma pessoa fluente que nunca programou. É por isso que o **inglês instrumental**, voltado a uma finalidade específica, começa pela leitura de textos da sua área.

### Ler com um objetivo

Quem lê bem não lê tudo do mesmo jeito. Antes de começar, pergunte: _para que estou lendo?_

- Para decidir se uma biblioteca serve, basta a apresentação do projeto.
- Para descobrir a versão mínima do Python, basta localizar um número.
- Para seguir um passo a passo de instalação, cada linha importa.

O objetivo define quanto você precisa entender. Você não precisa conhecer todas as palavras de um texto para usá-lo.

### Linguagem verbal, não verbal e mista

**Linguagem verbal** é a que usa palavras, faladas ou escritas. Atenção: _verbal_ não quer dizer "falada". Um e-mail é linguagem verbal. **Linguagem não verbal** é a que comunica sem palavras: cores, ícones, imagens, gestos, setas, tamanho e posição dos elementos. Quando as duas aparecem juntas, a linguagem é **mista**. Quase todo texto de tela é misto.

| Elemento em uma tela                    | Tipo       | O que comunica                   |
| --------------------------------------- | ---------- | -------------------------------- |
| A frase _Payment declined_              | Verbal     | O pagamento foi recusado         |
| Um X vermelho ao lado da frase          | Não verbal | Algo falhou                      |
| Um botão cinza e apagado                | Não verbal | A ação não está disponível agora |
| Ícone de lixeira com a palavra _Delete_ | Mista      | Excluir, dito de duas maneiras   |

O sentido dos sinais não verbais depende de convenção. O vermelho costuma indicar erro em interfaces, mas em um gráfico pode ser só a cor de uma das séries. Por isso, use o não verbal para formar uma hipótese e as palavras para confirmá-la.

### Exemplo resolvido: ler um README

Leia este trecho de um projeto fictício:

> **photo-sorter**
>
> A small command-line tool that organizes your photos into folders by date.
>
> **Warning:** this tool _moves_ files. It does not create copies. Make a backup before you run it.

Vamos por etapas.

1. **Não verbal.** O nome em destaque é um título. O texto curto logo abaixo costuma ser a descrição do projeto. A palavra em negrito com dois-pontos anuncia algo importante.
2. **Conhecimento textual.** Em um README, a primeira frase responde "o que isto faz?".
3. **Linguístico.** _Tool_ é ferramenta. _Organizes_, _photos_ e _date_ parecem palavras do português. _Folders_ são pastas.
4. **Conhecimento de mundo.** Mover é diferente de copiar: o arquivo sai do lugar de origem. O itálico em _moves_ destaca exatamente isso.

Conclusão: a ferramenta organiza fotos em pastas por data, tira os arquivos do lugar original e pede uma cópia de segurança antes do uso. Note que a informação mais importante para você não está na descrição, e sim no aviso.

### Prever, ler, conferir

Um ciclo simples serve para qualquer texto em inglês:

1. **Prever.** Olhe título, imagens, formato e fonte. Que texto é este? O que ele deve dizer?
2. **Ler.** Procure confirmar ou derrubar a previsão.
3. **Conferir.** Pergunte se o que você entendeu faz sentido com o restante. Se não fizer, volte.

O terceiro passo é acompanhar a própria compreensão, habilidade chamada de **metacognição**. Perceber que não entendeu é parte de ler bem, porque só então você volta ao trecho certo.

## Erros comuns

### Traduzir palavra por palavra

Diante de _If you leave now, your edits will be lost_, traduzir termo a termo é lento e pode travar em uma palavra só. Leia a frase inteira, identifique a ideia (sair agora causa perda) e só depois decida se alguma palavra precisa de consulta.

### Achar que "verbal" significa "oral"

Muita gente classifica um manual impresso como não verbal porque ninguém está falando. O critério é a presença de palavras. Texto escrito e fala são verbais. Um ícone sem legenda é não verbal.

### Ignorar o que não é palavra

Copiar o comando de um tutorial sem notar a caixa amarela com _Deprecated_ (obsoleto) leva você a usar algo que será abandonado. Caixas, cores e destaques foram postos ali para orientar a leitura. Passe os olhos por eles antes de ler o corpo do texto.

### Confiar só na previsão

Você vê um ícone verde, supõe que deu certo e fecha a janela, que dizia _Upload finished with 3 errors_. A previsão é uma hipótese. Confirme-a nas palavras.

## No dia a dia das empresas

**Resultado de testes automáticos.** O painel mostra marcas verdes e vermelhas para cada verificação do código. A cor diz onde olhar, e o texto em inglês ao lado da marca vermelha diz o que falhou. Quem lê só a cor sabe que há um problema, mas não qual.

**Escolha de bibliotecas.** Antes de adotar uma dependência, a equipe abre o README em inglês com perguntas definidas: o que faz, se ainda recebe manutenção, qual é a licença. Ler com objetivo permite comparar três opções sem estudar cada uma por inteiro.

**Telas acessíveis.** Um botão que tem só um ícone não informa nada a quem usa leitor de tela, a menos que haja um texto associado. Combinar linguagem verbal e não verbal faz a mensagem chegar a mais gente.
