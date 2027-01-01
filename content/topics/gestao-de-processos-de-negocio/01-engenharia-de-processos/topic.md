---
title: Conceitos sobre engenharia de processos
summary: O que é um processo de negócio, como ele difere de um projeto e de um departamento, e como medir se funciona bem.
estimatedMinutes: 45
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

Uma pessoa pede reembolso de uma viagem. Ela preenche um formulário, o setor financeiro confere os recibos, a gerência aprova e o banco recebe a ordem de pagamento. O dinheiro cai na conta dezoito dias depois. Quando ela reclama, cada setor responde que fez a sua parte em poucos minutos. Todos dizem a verdade. O problema não está em nenhum setor isolado, e sim no caminho entre eles.

Esse caminho é um **processo de negócio**: um conjunto de eventos, atividades e decisões, executado por pessoas e sistemas, que produz um resultado de valor para alguém. A **engenharia de processos** estuda, projeta, mede e melhora esses caminhos com método, em vez de tentativa e erro.

### As partes de um processo

| Elemento            | O que é                                     | No reembolso                      |
| ------------------- | ------------------------------------------- | --------------------------------- |
| Evento de início    | fato que dispara o processo                 | a pessoa envia o pedido           |
| Atividade           | trabalho realizado por alguém ou um sistema | conferir os recibos               |
| Decisão             | ponto em que o caminho se divide            | os recibos estão corretos?        |
| Participante        | quem executa ou interage                    | funcionário, financeiro, gerência |
| Objeto              | documento, dado ou material usado           | formulário, recibos               |
| Resultado           | o que o processo entrega                    | reembolso pago ou pedido recusado |
| Cliente do processo | quem recebe o resultado                     | a pessoa que viajou               |

O cliente pode ser interno, como neste caso. E um processo costuma ter mais de um resultado possível: "pedido recusado" também é um fim legítimo.

Cada execução é uma **instância**. O processo é o de reembolso, e o pedido da Ana, aberto na segunda-feira, é uma instância dele. Quando você mede o tempo médio, está somando instâncias.

### Processo não é projeto nem departamento

Um **projeto** é um esforço temporário que cria algo único, como implantar um novo sistema de reembolso. Um **processo** se repete: todo mês chegam pedidos, e cada um segue regras parecidas. O projeto termina, o processo continua.

Um **departamento** agrupa pessoas por especialidade. O processo atravessa departamentos. Quando a empresa só olha para os setores, cada um melhora o seu número e ninguém cuida das passagens de um para outro, chamadas de **handoffs**. É nelas que o pedido fica parado em uma fila. Por isso, processos importantes têm um **dono do processo**, a pessoa responsável pelo resultado de ponta a ponta.

### Três tipos de processo

- **Primários**: entregam valor diretamente ao cliente externo. Exemplo: vender e entregar um produto.
- **De apoio**: sustentam os primários. Exemplo: contratar pessoas, manter servidores.
- **De gestão**: definem metas, acompanham e corrigem os demais. Exemplo: planejar o orçamento.

A classificação depende do negócio. Manter servidores é apoio em uma padaria e pode ser processo primário em um provedor de hospedagem.

### O ciclo de melhoria

**BPM** (Business Process Management, gestão de processos de negócio) é a disciplina que cuida dos processos de forma contínua. Um ciclo comum tem seis etapas:

1. **Identificação**: listar os processos e escolher quais merecem atenção.
2. **Descoberta**: entender e documentar como o trabalho acontece hoje, o modelo **as-is**.
3. **Análise**: achar problemas e medir seu impacto.
4. **Redesenho**: propor como deveria ser, o modelo **to-be**.
5. **Implementação**: mudar o trabalho das pessoas e os sistemas.
6. **Monitoramento**: medir o novo processo, o que alimenta a próxima volta.

### Medindo: tempo, custo, qualidade e flexibilidade

Essas quatro dimensões puxam umas às outras. Acrescentar uma conferência pode melhorar a qualidade e piorar o tempo. Por isso, defina qual delas importa antes de mudar algo.

Para o tempo, três medidas resolvem a maioria das discussões:

- **Tempo de processamento**: soma do tempo em que alguém trabalha de fato.
- **Tempo de espera**: soma do tempo em que o caso fica parado.
- **Tempo de ciclo**: do início ao fim da instância. Em um processo sequencial, é a soma dos dois anteriores.

A **eficiência do tempo de ciclo** compara o trabalho com o total:

$$
\text{eficiência} = \frac{\text{tempo de processamento}}{\text{tempo de ciclo}}
$$

Veja um reembolso medido em horas de expediente:

| Etapa                 | Processamento | Espera antes da etapa |
| --------------------- | ------------- | --------------------- |
| Preencher formulário  | 10 min        | 0                     |
| Conferir recibos      | 15 min        | 5 h                   |
| Aprovar               | 5 min         | 16 h                  |
| Programar o pagamento | 10 min        | 3 h                   |

O processamento soma 40 minutos. A espera soma 24 horas, ou 1440 minutos. O ciclo dura 1480 minutos, e a eficiência é $$40 / 1480 \approx 2{,}7\%$$.

Se o financeiro ganhar um sistema que confere recibos em 5 minutos em vez de 15, o ciclo cai de 1480 para 1470 minutos, e ninguém percebe. Reduzir pela metade a espera da aprovação corta 480 minutos. A tabela mostra onde agir.

### Quantos casos estão abertos

A **lei de Little** relaciona três médias em um processo estável, no qual os casos terminam no mesmo ritmo em que chegam:

$$
\text{casos em andamento} = \text{taxa de chegada} \times \text{tempo de ciclo}
$$

Se chegam 12 pedidos por dia e cada um leva 3 dias, há em média 36 pedidos abertos. A relação também funciona ao contrário: com 60 pedidos abertos e 12 chegadas por dia, o tempo médio de ciclo é de 5 dias, sem precisar cronometrar ninguém.

## Erros comuns

### Confundir o processo com o sistema

Quem diz "nosso processo é o ERP", o sistema integrado de gestão, descreve a ferramenta. O processo inclui o que acontece fora dela: a ligação para cobrar um recibo, a planilha paralela, a aprovação combinada no corredor. Descreva o trabalho primeiro e depois marque quais partes o sistema apoia.

### Medir só o tempo de trabalho

Dizer que a aprovação "leva 5 minutos" ignora as 16 horas em que o pedido esperou por ela. Quem espera sente o tempo de ciclo. Registre a hora em que o caso chega a cada etapa, e não só a duração da tarefa.

### Otimizar um setor e piorar o todo

Se o financeiro passa a recusar qualquer pedido com dúvida, o número do setor melhora e o retrabalho aumenta para quem pediu. Avalie a mudança pelo resultado de ponta a ponta.

### Chamar de processo qualquer lista de tarefas

"Atividades do suporte" não é um processo, porque não há evento de início nem resultado. "Atender um chamado, do registro à confirmação da solução" é. Se você não consegue dizer o que dispara e o que encerra, ainda não delimitou o processo.

## No dia a dia das empresas

**Chamados de suporte.** Uma equipe de software recebe a queixa de que as correções demoram. Ao medir, descobre que o código fica pronto em horas e espera dias por revisão. A solução foi combinar um horário diário de revisão, e não contratar mais gente para programar.

**Entrada de uma pessoa nova.** Contrato, equipamento, conta de e-mail e acesso ao repositório dependem de setores diferentes. Sem um dono do processo, a pessoa passa a primeira semana sem conseguir trabalhar, embora cada setor tenha cumprido o próprio prazo.

**Antes de programar.** Um cliente pede um sistema para "agilizar o reembolso". Perguntar onde o pedido fica parado evita entregar uma tela mais rápida para uma etapa que não era o problema.
