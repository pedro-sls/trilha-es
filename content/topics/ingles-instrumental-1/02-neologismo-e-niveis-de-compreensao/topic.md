---
title: Neologismo e níveis de compreensão de leitura
summary: Como decifrar palavras novas da tecnologia e escolher entre compreensão geral, de pontos principais e detalhada.
estimatedMinutes: 40
requires:
  - ingles-instrumental-1/leitura-e-linguagens
references:
  - author: GRELLET, Françoise
    title: "Developing reading skills: a practical guide to reading comprehension exercises"
    year: 2003
  - author: KLEIMAN, Ângela
    title: "Texto e leitor: aspectos cognitivos da leitura"
    publisher: Pontes
    year: 2000
  - author: HUTCHINSON, T.; WATERS, A.
    title: English for specific purposes
    publisher: Cambridge University Press
    year: 1987
---

## Explicação

Você encontra esta frase nas notas de um projeto:

> We dockerized the backend and archived the old repo.

Um dicionário comum talvez não traga _dockerized_. A palavra foi criada a partir de Docker, nome de uma ferramenta que empacota programas em contêineres. Quem conhece o nome e reconhece a terminação entende na hora: a equipe passou o backend para o Docker. A tecnologia cria palavras mais rápido do que os dicionários as registram, então vale saber desmontá-las.

### O que é neologismo

**Neologismo** é uma palavra ou expressão nova, ou um sentido novo dado a uma palavra que já existia. O segundo caso é fácil de esquecer: _mouse_ (rato) e _cloud_ (nuvem) são palavras antigas que ganharam sentido novo na computação.

Um neologismo pode deixar de parecer novo. _Software_ já foi novidade, e hoje ninguém estranha.

### Como as palavras novas se formam

| Processo             | Como funciona                   | Exemplos                                          |
| -------------------- | ------------------------------- | ------------------------------------------------- |
| Composição           | Junta palavras inteiras         | _open_ + _source_: _open source_ (código aberto)  |
| Cruzamento (_blend_) | Funde pedaços de palavras       | _malicious_ + _software_: _malware_               |
| Derivação            | Acrescenta prefixo ou sufixo    | _un-_ + _follow_: _unfollow_ (deixar de seguir)   |
| Conversão            | Muda a classe sem mudar a forma | _Google_ (nome) vira _to google_ (pesquisar)      |
| Sigla                | Usa as iniciais                 | _API_: _application programming interface_        |
| Sentido novo         | Reaproveita uma palavra         | _cookie_ (biscoito): dado guardado pelo navegador |

A conversão merece cuidado, porque a palavra não dá pista na forma. Compare:

- _Please **commit** your changes._ É verbo: registre suas alterações.
- _This **commit** fixes the login page._ É substantivo: este registro de alterações.

A posição na frase resolve. Depois de _this_, espera-se um nome. Depois de _please_, um verbo.

### Passo a passo para uma palavra nova

Considere _The endpoint is **rate-limited**._

1. **Separe as partes.** _Rate_ (taxa) + _limited_ (limitado).
2. **Descubra a função.** Vem depois de _is_ e descreve o _endpoint_, o endereço em que um serviço recebe pedidos.
3. **Monte uma hipótese.** O endereço tem limite de taxa, isto é, de quantidade de pedidos em um período.
4. **Teste na frase.** "O endereço tem um limite de pedidos por período." Faz sentido.
5. **Confirme** na própria documentação, que costuma ter uma seção com os limites.

### Três níveis de compreensão

Entender um texto não é tudo ou nada. É útil distinguir três níveis:

| Nível                 | Pergunta que responde                 | Quando basta                             |
| --------------------- | ------------------------------------- | ---------------------------------------- |
| **Compreensão geral** | Do que o texto trata?                 | Decidir se vale continuar a leitura      |
| **Pontos principais** | Quais são as ideias mais importantes? | Resumir para a equipe ou comparar opções |
| **Detalhada**         | O que exatamente diz cada parte?      | Seguir instruções, corrigir um erro      |

Cada nível inclui o anterior. Não dá para entender bem um detalhe sem saber qual é o assunto.

### Exemplo resolvido: um texto, três níveis

Leia a nota de versão de um programa fictício:

> **Version 4.0**
>
> This release focuses on speed. Search is now faster on large projects, and the app starts up more quickly.
>
> We also removed the old export feature. If you still need it, stay on version 3.9 until June 30. After that date, version 3.9 will not receive security updates.

**Compreensão geral.** É o anúncio da versão 4.0 de um programa, com mudanças.

**Pontos principais.** São três: o programa ficou mais rápido, a exportação antiga foi removida, e quem depende dela pode continuar na versão 3.9 por um tempo.

**Compreensão detalhada.** A busca ficou mais rápida especificamente em projetos grandes (_on large projects_). A data limite é 30 de junho. Depois dela, a versão 3.9 não deixa de funcionar: ela deixa de receber atualizações de segurança. Quem lê com pressa conclui "a 3.9 para em 30 de junho", e isso o texto não diz.

### Escolha o nível antes de começar

O nível depende do seu objetivo, não do texto. A mesma nota de versão pede compreensão geral de quem está curioso e detalhada de quem usa a exportação no trabalho. Suba de nível só quando houver motivo: comece pelo geral e aprofunde no trecho que importa para você.

Uma palavra desconhecida também tem peso diferente em cada nível. Se o objetivo é saber o assunto, siga em frente. Se é executar uma instrução, resolva a dúvida antes de agir.

## Erros comuns

### Traduzir o neologismo ao pé da letra

_Cookie_ em _This site uses cookies_ não é biscoito, e _to push_ no Git não é "empurrar" no sentido físico, e sim enviar alterações ao servidor. Quando a tradução literal parecer absurda, suspeite de um sentido próprio da área.

### Achar que a forma indica sempre a mesma classe

Quem aprendeu _build_ como "construir" estranha _The build failed_. Aqui é substantivo: a compilação ou montagem do programa falhou. Verifique a posição: depois de _the_ e antes do verbo há um nome.

### Parar em toda palavra desconhecida

Interromper a leitura a cada termo faz você perder o fio do texto. Marque a palavra, termine o parágrafo e volte. Muitas vezes a frase seguinte explica o termo.

### Agir com compreensão geral

Entender que "o comando limpa alguma coisa" é suficiente para conversar, mas não para executá-lo. Para instruções que apagam, publicam ou cobram, leia em nível detalhado, inclusive as observações.

## No dia a dia das empresas

**Vocabulário da equipe.** Times misturam as línguas: "vou dar um merge", "o deploy quebrou". Ajuda manter um pequeno glossário com o sentido que cada termo tem no projeto. Pessoas novas entendem as conversas mais cedo.

**Triagem de alertas.** Quem recebe avisos de segurança sobre bibliotecas lê primeiro em nível geral: o aviso trata de algo que usamos? Se sim, passa ao nível detalhado e confere versões afetadas e correção. Se não, arquiva.

**Resumo de atualização.** Antes de trocar a versão de uma dependência, alguém lê as notas em inglês e escreve em português três ou quatro linhas para o time. É leitura de pontos principais, com atenção detalhada às mudanças que quebram o código existente.
