---
title: Especificação de requisitos
summary: Como escrever requisitos sem ambiguidade, detalhar casos de uso, tabelas de decisão e requisitos não funcionais e organizar o documento.
estimatedMinutes: 55
requires:
  - engenharia-de-requisitos-de-software/elicitacao
references:
  - author: SOMMERVILLE, Ian
    title: Engenharia de software
    publisher: Pearson
    year: 2019
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2021
  - author: POHL, Klaus
    title: "Requirements engineering: fundamentals, principles, and techniques"
    publisher: Springer
    year: 2010
---

## Explicação

Um requisito diz: "O sistema deve enviar o relatório ao gerente quando ele estiver pronto." Uma pessoa entende que o relatório precisa estar pronto. Outra entende que o **gerente** precisa estar pronto, e cria um botão para ele avisar. Uma terceira pergunta: enviar por onde? A qual gerente? Todas leram a mesma frase.

**Especificar** é registrar os requisitos de modo que leitores diferentes cheguem ao mesmo entendimento. A linguagem natural continua sendo o meio mais usado, porque todos a leem. O trabalho está em controlar suas armadilhas.

### Uma estrutura para as frases

Um molde fixo reduz esquecimentos:

```text
[Quando ou se <condição>], o <sistema> deve <ação> <objeto> [<limite ou detalhe>].
```

Aplicado ao relatório:

> Quando o relatório mensal for concluído, o sistema deve enviá-lo por e-mail ao gerente da filial em até 10 minutos.

Cada parte responde a uma pergunta: quando, quem age, o que faz, com o quê, em que limite. Use sempre a mesma palavra para obrigação, como "deve". Alternar entre "deve", "pode", "deveria" e "irá" deixa dúvidas sobre o que é opcional.

### Fontes de ambiguidade

| Problema               | Exemplo                                          | Melhor                                                         |
| ---------------------- | ------------------------------------------------ | -------------------------------------------------------------- |
| Pronome sem dono claro | O atendente avisa o cliente se ele atrasar       | Se o cliente atrasar, o atendente deve avisá-lo                |
| Voz passiva sem agente | O pedido será aprovado                           | O supervisor deve aprovar o pedido                             |
| Quantidade vaga        | Alguns dias antes                                | 3 dias corridos antes                                          |
| "E" e "ou" misturados  | Idosos e estudantes com carteira pagam meia      | Pagam meia: a) idosos; b) estudantes que apresentem a carteira |
| Lista aberta           | Aceitar Pix, cartão etc.                         | Aceitar Pix, cartão de débito e cartão de crédito              |
| Sinônimos              | Cliente, usuário e comprador para a mesma pessoa | Um termo só, definido no glossário                             |

O **glossário** define os termos do domínio: "Atraso: devolução feita depois das 18h do dia combinado." Parece burocracia até o dia em que duas áreas descobrem que contavam atrasos de formas diferentes.

### Caso de uso textual

O diagrama mostra os objetivos dos atores. A **descrição do caso de uso** detalha a conversa entre ator e sistema:

```text
Caso de uso: Devolver ferramenta
Ator: Atendente
Pré-condição: a ferramenta está emprestada
Fluxo principal:
  1. O atendente informa o código da ferramenta.
  2. O sistema mostra o cliente e a data combinada.
  3. O atendente confirma o estado da ferramenta.
  4. O sistema registra a devolução e mostra o valor a pagar.
Fluxos alternativos:
  2a. Devolução em atraso: o sistema acrescenta a multa ao valor.
  3a. Ferramenta danificada: o atendente descreve o dano, e o sistema
      a marca como indisponível.
Fluxo de exceção:
  1a. Código não encontrado: o sistema informa e volta ao passo 1.
Pós-condição: a ferramenta não está mais emprestada
```

A **pré-condição** é o que precisa ser verdade antes. A **pós-condição**, o que será verdade ao fim. A numeração `2a` indica em que passo o desvio acontece. Percorra cada passo perguntando "o que mais pode ocorrer aqui?", e os desvios aparecem.

### Tabela de decisão

Quando várias condições se combinam, o texto corrido fica confuso. A loja de ferramentas tem estas regras: cliente do clube tem 10% de desconto; aluguel de 7 dias ou mais tem 15%; os descontos não se somam, e vale o maior; quem tem débito não aluga.

São 3 condições de sim ou não, logo $$2^3 = 8$$ combinações. Quem tem débito não aluga, sejam quais forem as outras respostas. O traço marca "tanto faz":

| Condição ou ação       | R1  | R2  | R3  | R4  | R5  |
| ---------------------- | --- | --- | --- | --- | --- |
| Tem débito?            | Sim | Não | Não | Não | Não |
| É do clube?            | -   | Sim | Sim | Não | Não |
| Aluga 7 dias ou mais?  | -   | Sim | Não | Sim | Não |
| **Permitir o aluguel** | Não | Sim | Sim | Sim | Sim |
| **Desconto**           | -   | 15% | 10% | 15% | 0%  |

R1 vale por 4 combinações, e as outras quatro colunas, por uma cada: $$4 + 4 = 8$$. Nenhuma ficou de fora. Cada coluna já é um caso de teste.

### Requisitos não funcionais com cenário

Um número solto, como "resposta em 2 segundos", ainda deixa dúvidas. Descreva a situação completa:

| Parte    | Pergunta             | Exemplo                                            |
| -------- | -------------------- | -------------------------------------------------- |
| Estímulo | O que acontece?      | 50 atendentes consultam ferramentas ao mesmo tempo |
| Ambiente | Em que condição?     | Sábado de manhã, com 20 mil itens cadastrados      |
| Resposta | O que o sistema faz? | Mostra a disponibilidade                           |
| Medida   | Como avaliar?        | Em até 2 segundos em 95% das consultas             |

O percentual importa. "Sempre em até 2 segundos" pode ser impossível de garantir. "Em média 2 segundos" permitiria que várias pessoas esperassem 15.

### Organizar o documento

Uma **especificação de requisitos** costuma conter:

1. objetivo, escopo e o que está fora;
2. interessados e glossário;
3. visão geral e contexto;
4. requisitos funcionais, com identificador, como `RF-07`;
5. requisitos não funcionais, como `RNF-02`;
6. regras de negócio, como `RN-04`;
7. modelos de apoio, suposições e pendências.

O identificador não muda nem é reaproveitado, mesmo que o requisito seja removido. Um item especificado fica assim:

```text
RF-07  Calcular multa por atraso
Descrição: Quando uma ferramenta for devolvida em atraso, o sistema deve
           acrescentar ao valor a multa definida em RN-04.
Origem:    entrevista com a gerente da loja
Prioridade: alta
Aceite:    devolução 2 dias depois, até as 18h, gera multa de 2 diárias;
           devolução às 18h do dia combinado não gera multa.

RN-04  A multa é de 1 diária por dia corrido de atraso, contado o dia iniciado.
```

A regra fica separada para que outros requisitos a citem. Se ela mudar, altera-se um lugar só.

O nível de detalhe depende do contexto. Um contrato entre empresas pede um documento formal. Um time que trabalha junto pode ter o mesmo conteúdo em histórias e exemplos. As armadilhas da linguagem existem nos dois casos.

## Erros comuns

### Achar que mais texto é mais precisão

Páginas de explicação escondem o requisito e aumentam as contradições. Uma frase direta com um exemplo costuma vencer três parágrafos. Se a regra tem combinações, use uma tabela.

### Descrever a tela no caso de uso

"O atendente clica no menu superior e seleciona a segunda opção." O texto fica errado na primeira mudança visual. Descreva a intenção: "O atendente informa o código da ferramenta."

### Escrever só o fluxo principal

É o caminho mais fácil e o que menos gera dúvidas. Os desvios respondem pelas perguntas que o desenvolvedor faria no meio do trabalho. Para cada passo, procure pelo menos um.

### Copiar a mesma regra em vários lugares

A multa aparece em cinco requisitos, muda, e só quatro são atualizados. Escreva a regra uma vez, com identificador, e faça referência a ela.

## No dia a dia das empresas

**Licitação ou contrato.** Quando o fornecedor é escolhido pela especificação, uma frase ambígua vira disputa sobre quem paga a mudança. As revisões procuram termos vagos antes da assinatura.

**Equipe em outra cidade.** Quem programa não pode virar a cadeira e perguntar. Exemplos e tabelas de decisão reduzem as idas e vindas e os dias perdidos esperando resposta.

**Regra com muitos casos.** Uma política de frete explicada em uma página inteira virou uma tabela de seis linhas. A equipe encontrou duas combinações sem resposta antes de programar qualquer uma.
