---
title: Metodologias, técnicas e ferramentas de apoio à modelagem
summary: Como conduzir uma iniciativa de melhoria, da coleta de informações à análise de gargalos, e que tipo de ferramenta usar em cada etapa.
estimatedMinutes: 55
requires:
  - gestao-de-processos-de-negocio/introducao-a-modelagem
references:
  - author: "DUMAS, Marlon et al. (Ed.)"
    title: "Fundamentals of business process management"
    publisher: "Springer"
    year: 2018
  - author: "BALDAM, Roquemar et al."
    title: "Gerenciamento de processos de negócios: BPM – Business Process Management"
    publisher: "Érica"
    year: 2014
  - author: "VALLE, Rogério; BARBARÁ, Saulo (Org.)"
    title: "Análise e modelagem de processos de negócios: foco na notação BPMN (Business Process Modeling Notation)"
    publisher: "Atlas"
    year: 2016
---

## Explicação

Uma empresa quer reduzir o prazo de aprovação de crédito. Alguém sugere comprar um sistema, outro sugere contratar, um terceiro quer desenhar tudo. São três palpites. Falta um caminho que leve da queixa a uma mudança que se possa medir.

Três palavras organizam esse caminho. A **metodologia** define as etapas e a ordem. A **técnica** é o modo de executar uma etapa, como uma entrevista. A **ferramenta** é o programa que apoia a técnica. A ordem importa: escolher a ferramenta primeiro é responder antes de conhecer a pergunta.

### Um roteiro de trabalho

O ciclo de BPM serve como metodologia. Para cada etapa há técnicas próprias:

| Etapa      | Pergunta                         | Técnicas                                      |
| ---------- | -------------------------------- | --------------------------------------------- |
| Delimitar  | de onde até onde vai?            | SIPOC                                         |
| Descobrir  | como acontece hoje?              | documentos, observação, entrevista, oficina   |
| Analisar   | o que está errado e quanto pesa? | valor agregado, 5 porquês, Pareto, capacidade |
| Redesenhar | como deveria ser?                | eliminar, juntar, paralelizar, automatizar    |
| Implantar  | como mudar sem parar?            | piloto, treinamento                           |
| Acompanhar | melhorou?                        | indicadores, mineração de processos           |

Outras abordagens têm ênfases diferentes. O **Lean** busca eliminar desperdícios. O **Six Sigma** busca reduzir defeitos e variação, com o ciclo DMAIC (definir, medir, analisar, melhorar, controlar). Elas podem ser combinadas.

### SIPOC: delimitar em uma página

SIPOC vem de _suppliers, inputs, process, outputs, customers_. Para o crédito:

| Fornecedores             | Entradas                        | Processo                                        | Saídas             | Clientes        |
| ------------------------ | ------------------------------- | ----------------------------------------------- | ------------------ | --------------- |
| Cliente, birô de crédito | proposta, documentos, histórico | Receber, conferir, analisar, aprovar, comunicar | decisão comunicada | Cliente, vendas |

São poucas etapas, de propósito. O SIPOC fecha o escopo antes do diagrama detalhado.

### Descobrir: combine técnicas

| Técnica    | Ponto forte                          | Limite                                  |
| ---------- | ------------------------------------ | --------------------------------------- |
| Documentos | barato, prepara as perguntas         | pode estar desatualizado                |
| Observação | mostra o que as pessoas não contam   | quem é observado pode agir diferente    |
| Entrevista | detalha motivos e exceções           | cada um conhece só a sua parte          |
| Oficina    | resolve divergências na hora         | exige reunir todos e um bom facilitador |
| Registros  | mostra o que ocorreu em muitos casos | só enxerga o que passou por sistemas    |

A última linha é a base da **mineração de processos**. Um **registro de eventos** precisa de, no mínimo, três colunas: identificador do caso, atividade e data e hora.

| Caso | Atividade | Data e hora |
| ---- | --------- | ----------- |
| 101  | Receber   | 03/03 09:00 |
| 101  | Conferir  | 03/03 11:30 |
| 102  | Receber   | 03/03 11:40 |
| 101  | Analisar  | 05/03 10:00 |

Ordenando por caso e hora, a ferramenta reconstrói o caminho de cada um, encontra variações e calcula as esperas. O caso 101 esperou quase dois dias entre conferir e analisar.

### Analisar: valor agregado

Classifique cada etapa:

- **Agrega valor ao cliente**: ele pagaria por ela. Exemplo: analisar o crédito.
- **Necessária ao negócio**: o cliente não pediu, mas a empresa precisa, por lei ou controle. Exemplo: registrar a decisão para auditoria.
- **Não agrega**: espera, transporte, redigitação, correção de erros. É candidata à eliminação.

### Analisar: 5 porquês

Pergunte "por quê?" até chegar a uma causa sobre a qual se possa agir. Cinco é uma referência, não uma regra.

> A proposta volta para o vendedor. Por quê? Falta o comprovante de renda. Por quê? O vendedor não pediu. Por quê? O formulário não avisa que ele é obrigatório.

A ação deixa de ser "cobrar o vendedor" e passa a ser "corrigir o formulário".

### Analisar: Pareto

O gráfico de Pareto ordena as causas pela frequência e acumula os percentuais. Em 200 devoluções:

| Causa               | Casos | %   | Acumulado |
| ------------------- | ----- | --- | --------- |
| Falta comprovante   | 110   | 55% | 55%       |
| Assinatura ausente  | 50    | 25% | 80%       |
| Endereço divergente | 24    | 12% | 92%       |
| Outros              | 16    | 8%  | 100%      |

Duas causas respondem por 80% das devoluções. Comece por elas, a não ser que uma causa rara tenha custo muito maior.

### Analisar: gargalo

O **gargalo** é a etapa de menor capacidade em relação à demanda que recebe. Ela limita o processo inteiro. Para cada etapa:

$$
\text{capacidade por dia} = \frac{\text{pessoas} \times \text{minutos disponíveis}}{\text{minutos por caso}}
$$

| Etapa    | Pessoas | Minutos disponíveis por pessoa | Minutos por caso | Capacidade |
| -------- | ------- | ------------------------------ | ---------------- | ---------- |
| Conferir | 1       | 480                            | 15               | 32 por dia |
| Analisar | 2       | 480                            | 40               | 24 por dia |
| Aprovar  | 1       | 120                            | 6                | 20 por dia |

A aprovação é a tarefa mais rápida e, ainda assim, é o gargalo, porque quem aprova só dedica duas horas por dia a isso. Com 22 propostas por dia, a fila da aprovação cresce em 2 por dia. Contratar mais um analista não mudaria nada.

### Redesenhar

Perguntas úteis, nesta ordem: a etapa pode ser **eliminada**? Pode ser **unida** a outra, evitando uma passagem? Pode correr em **paralelo**? Pode valer só para **alguns casos**? Pode ser **automatizada**?

Se 40% das propostas, de valor baixo, forem aprovadas por regra, a gerência só recebe 60% delas. Ela passa a suportar $$20 / 0{,}6 \approx 33$$ propostas totais por dia. O gargalo muda para a análise, com 24, que já atende à demanda de 22. Sempre recalcule: resolver um gargalo revela o próximo.

### Ferramentas por finalidade

| Finalidade         | O que procurar                                           | Exemplos                                 |
| ------------------ | -------------------------------------------------------- | ---------------------------------------- |
| Descobrir em grupo | quadro, notas adesivas                                   | quadro branco físico ou digital          |
| Modelar em BPMN    | símbolos da notação, arquivo `.bpmn` exportável          | bpmn.io, Camunda Modeler, Bizagi Modeler |
| Documentar         | histórico de versões, comentários                        | wiki, repositório Git                    |
| Executar           | motor que conduz cada caso pelo modelo, lista de tarefas | Camunda, Flowable                        |
| Minerar            | importa registros de eventos                             | PM4Py, ProM                              |

Um editor de desenho genérico produz imagens. Um editor BPMN produz um modelo em XML padronizado, que outra ferramenta compatível consegue abrir. Nem todo editor aponta os erros de notação, então a revisão continua sendo sua.

## Erros comuns

### Começar pela ferramenta

Comprar um sistema antes de saber onde está o atraso leva a automatizar a etapa errada. Meça primeiro.

### Confundir a tarefa mais demorada com o gargalo

No exemplo, analisar leva 40 minutos e aprovar leva 6. O gargalo é aprovar. Compare capacidade com demanda, e não a duração das tarefas.

### Entrevistar só a chefia

A gerência descreve o processo como foi planejado. Quem executa conhece os desvios. Ouça os dois e observe ao menos um caso real.

### Parar os porquês em uma pessoa

"Porque o João esqueceu" não é uma causa tratável. Pergunte o que no processo permite que um esquecimento chegue até o cliente.

## No dia a dia das empresas

**Fila de revisão de código.** A equipe acha que precisa de mais desenvolvedores. Os registros da ferramenta de repositório mostram que as alterações esperam revisão, feita por uma só pessoa. Mais desenvolvedores aumentariam a fila. Dividir a revisão resolve.

**Retrabalho por requisito incompleto.** Um Pareto dos motivos de devolução dos testes mostra que a maioria vem de critérios de aceite ausentes. A equipe passa a só iniciar histórias com critérios escritos.

**Modelos no repositório.** Os arquivos `.bpmn` ficam no Git junto do código. A mudança no processo passa pela mesma revisão que a mudança no sistema.
