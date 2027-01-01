---
title: "Linguagem visual de modelagem: elementos avançados"
summary: Como representar em BPMN prazos, erros, esperas por eventos, repetições e compensações.
estimatedMinutes: 65
requires:
  - gestao-de-processos-de-negocio/bpmn-elementos-essenciais
references:
  - author: "OBJECT MANAGEMENT GROUP"
    title: "Business Process Model and Notation (BPMN) specification, version 2.0.2"
    year: 2014
  - author: "SILVER, B."
    title: "BPMN method and style with BPMN implementer's guide: a structured approach for business process modeling and implementation using BPMN 2"
    publisher: "Cody-Cassidy Press"
    year: 2011
  - author: "DUMAS, Marlon et al. (Ed.)"
    title: "Fundamentals of business process management"
    publisher: "Springer"
    year: 2018
---

## Explicação

O modelo da venda está pronto: cobrar, separar, despachar. Aí vêm as perguntas. E se o cliente não pagar em dois dias? E se o pagamento for recusado no meio? E se ele cancelar enquanto o produto é embalado? Com gateways comuns você acabaria escrevendo decisões estranhas, como "o prazo passou?", que alguém teria de verificar a cada minuto. Os elementos avançados da BPMN descrevem essas situações pelo que elas são: **eventos** que ocorrem enquanto o processo está em andamento.

### Capturar e lançar

Um evento pode ser de **captura** (_catch_), quando o processo espera que algo aconteça, ou de **lançamento** (_throw_), quando o próprio processo provoca o acontecimento. O ícone mostra a diferença: contorno vazio captura, ícone preenchido lança. Eventos de início sempre capturam, e eventos de fim sempre lançam.

| Tipo          | Ícone                           | Significado                                                  |
| ------------- | ------------------------------- | ------------------------------------------------------------ |
| Mensagem      | envelope                        | comunicação com um participante **específico**               |
| Tempo         | relógio                         | data, duração ou ciclo; só captura                           |
| Sinal         | triângulo                       | aviso geral: qualquer processo interessado pode captar       |
| Erro          | raio                            | falha que interrompe a atividade                             |
| Escalonamento | ponta de seta                   | avisa um nível superior, sem obrigar a interrupção           |
| Condicional   | folha pautada                   | uma condição sobre dados se torna verdadeira; só captura     |
| Link          | seta                            | liga dois pontos do mesmo processo, para evitar setas longas |
| Compensação   | dois triângulos para a esquerda | desfaz algo já concluído                                     |
| Terminação    | círculo cheio                   | encerra na hora todas as fichas daquele nível; só no fim     |

### Eventos de borda

Um evento intermediário preso à borda de uma atividade vale **somente enquanto ela está em execução**. Há duas versões:

- **Com interrupção** (borda contínua): a atividade é cancelada, e a ficha sai pelo caminho do evento.
- **Sem interrupção** (borda tracejada): a atividade continua, e uma ficha adicional sai pelo caminho do evento.

Compare dois prazos na tarefa "Analisar proposta":

| Evento de borda                    | Efeito                                                  |
| ---------------------------------- | ------------------------------------------------------- |
| Tempo, 1 dia, **sem** interrupção  | envia um lembrete, e a análise prossegue                |
| Tempo, 3 dias, **com** interrupção | cancela a análise e encaminha a proposta a outra pessoa |

Os dois podem estar na mesma tarefa. O evento de **erro** na borda sempre interrompe: a atividade falhou, então não há como continuá-la.

### Gateway baseado em eventos

O gateway exclusivo decide com dados que já existem. Às vezes a escolha depende do que acontecer primeiro. Para isso existe o **gateway baseado em eventos**: cada saída leva a um evento de captura ou a uma tarefa de recebimento, e o primeiro que ocorrer vence. Os demais são descartados.

| Id  | Elemento                                      | Próximo               |
| --- | --------------------------------------------- | --------------------- |
| T1  | Tarefa de envio: Enviar cobrança              | G1                    |
| G1  | Gateway baseado em eventos                    | I1, I2                |
| I1  | Intermediário de mensagem: Pagamento recebido | T2                    |
| I2  | Intermediário de tempo: 2 dias                | T3                    |
| T2  | Tarefa: Separar produto                       | Fim: Pedido separado  |
| T3  | Tarefa de serviço: Cancelar pedido            | Fim: Pedido cancelado |

As saídas desse gateway não têm condições escritas. Quem decide é o evento, e nunca faltará resposta, porque o relógio garante uma saída.

### Repetições

Três marcadores na base da atividade:

| Marcador                | Nome                           | Exemplo                                                  |
| ----------------------- | ------------------------------ | -------------------------------------------------------- |
| seta em círculo         | laço                           | corrigir documento até ser aceito                        |
| três linhas verticais   | várias instâncias paralelas    | pedir cotação a cada fornecedor da lista, ao mesmo tempo |
| três linhas horizontais | várias instâncias em sequência | entrevistar cada candidato, um após o outro              |

Um laço repete até uma condição. Várias instâncias executam uma vez para cada item de uma coleção.

### Subprocessos especiais

- **Atividade de chamada** (borda grossa): reutiliza um processo definido em outro lugar, como "Autenticar cliente".
- **Subprocesso de evento** (borda pontilhada): fica dentro de um processo, sem setas de entrada ou saída, e começa quando seu evento de início ocorre. Serve para algo que pode acontecer a qualquer momento, como "Cliente pediu cancelamento".
- **Subprocesso ad hoc** (marcador de til): contém atividades sem ordem fixa.
- **Transação** (borda dupla): um conjunto que deve ser concluído por inteiro ou cancelado de forma coordenada.

Para tratar um prazo que cobre várias tarefas, coloque-as em um subprocesso e prenda o evento de tempo à borda dele.

### Compensação: desfazer o que já terminou

O evento de borda comum só age enquanto a atividade executa. Se a cobrança já foi concluída e o envio falha, você precisa de outra ação: estornar. Isso é **compensação**. A tarefa "Cobrar cliente" recebe na borda um evento de compensação, ligado por associação à tarefa "Estornar cobrança". Mais adiante, um evento que lança a compensação dispara o estorno, desde que a cobrança tenha sido concluída.

### Exemplo: erro e prazo na mesma compra

| Id  | Elemento                                          | Próximo |
| --- | ------------------------------------------------- | ------- |
| E1  | Início de mensagem: Pedido recebido               | S1      |
| S1  | Subprocesso: Preparar pedido                      | F1      |
| B1  | Borda de S1, erro, interrompe: Produto danificado | T1      |
| B2  | Borda de S1, tempo de 1 dia, não interrompe       | T2      |
| T1  | Tarefa de envio: Informar o problema ao cliente   | F2      |
| T2  | Tarefa de envio: Avisar atraso                    | F3      |
| F1  | Fim: Pedido preparado                             |         |
| F2  | Fim: Pedido cancelado                             |         |
| F3  | Fim: Atraso avisado                               |         |

Se a preparação levar dois dias, B2 cria uma segunda ficha, que passa por T2 e morre em F3. A primeira continua em S1 e termina em F1. O processo só acaba depois das duas. Se F3 fosse um fim de **terminação**, avisar o atraso encerraria o processo inteiro e a preparação junto.

### Use com parcimônia

A própria especificação define subconjuntos de elementos. Entre eles estão o **descritivo**, para modelos de alto nível, e o **analítico**, mais completo. Para conversar com o negócio, fique perto do descritivo. Um símbolo que o público não conhece precisa de legenda ou de uma anotação.

## Erros comuns

### Usar o gateway exclusivo para esperar

"O cliente respondeu?" logo após o envio da pergunta será avaliado no mesmo instante, quando a resposta ainda não chegou. Use o gateway baseado em eventos, com um prazo em uma das saídas.

### Trocar mensagem por sinal

A mensagem tem destinatário. O sinal é ouvido por todos os que o esperam. Avisar um cliente por sinal não faz sentido, e comunicar "loja fechada por emergência" a vários processos por mensagem exige uma para cada um.

### Escolher mal a interrupção

Um lembrete com borda contínua cancela a tarefa que deveria apenas lembrar. Pergunte: depois deste evento, o trabalho original ainda faz sentido?

### Terminar tudo com terminação

A terminação mata as outras fichas do mesmo nível sem aviso. Use-a só quando os caminhos restantes perdem o sentido. No resto, use o fim comum.

## No dia a dia das empresas

**Pagamentos em lojas virtuais.** A espera pela confirmação com prazo é um gateway baseado em eventos. No código, corresponde a um aviso recebido do serviço de pagamento e a uma rotina que cancela pedidos vencidos. O modelo lembra a equipe de tratar o caso em que os dois quase coincidem.

**Compensação entre serviços.** Quando a compra passa por vários sistemas, não há uma transação única de banco que desfaça tudo. A equipe define uma ação de estorno para cada passo concluído. É a mesma ideia da compensação da BPMN.
