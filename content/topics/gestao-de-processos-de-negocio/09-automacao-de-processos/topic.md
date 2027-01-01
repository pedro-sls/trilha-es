---
title: Automação de processos
summary: O que vale a pena automatizar, como funciona um motor de processos e como tratar regras, falhas e pessoas no fluxo automático.
estimatedMinutes: 60
requires:
  - gestao-de-processos-de-negocio/bpmn-elementos-avancados
  - gestao-de-processos-de-negocio/metodologias-tecnicas-e-ferramentas
references:
  - author: "DUMAS, Marlon et al. (Ed.)"
    title: "Fundamentals of business process management"
    publisher: "Springer"
    year: 2018
  - author: "SILVER, B."
    title: "BPMN method and style with BPMN implementer's guide: a structured approach for business process modeling and implementation using BPMN 2"
    publisher: "Cody-Cassidy Press"
    year: 2011
  - author: "OBJECT MANAGEMENT GROUP"
    title: "Business Process Model and Notation (BPMN) specification, version 2.0.2"
    year: 2014
---

## Explicação

Todo dia, uma pessoa abre 30 e-mails com pedidos, copia os dados para o sistema, consulta o crédito em outro site e responde ao vendedor. São 12 minutos por pedido e erros de digitação frequentes. A automação parece óbvia. Mas quem decide quando o crédito está no limite? O que acontece se o site do crédito estiver fora do ar? Se o programa rodar duas vezes, o pedido será criado em dobro?

**Automatizar um processo** é transferir para o software a execução de tarefas, a coordenação entre elas, ou as duas coisas. O trabalho difícil não é o caso comum. É decidir o que fazer com todos os outros.

### Três níveis

| Nível             | O que o software faz                            | Exemplo                                       |
| ----------------- | ----------------------------------------------- | --------------------------------------------- |
| Tarefa            | executa uma atividade isolada                   | gerar o boleto                                |
| Fluxo             | leva o caso de uma etapa a outra e cobra prazos | pôr o pedido na lista da gerência e lembrá-la |
| Processo completo | os casos comuns seguem sem intervenção humana   | pedido padrão aprovado, faturado e enviado    |

Uma empresa pode ganhar muito com o segundo nível, mesmo com todas as decisões nas mãos de pessoas, porque a maior parte do ciclo costuma ser espera.

### O que vale automatizar

Bons candidatos têm volume alto, regras claras, dados já digitais, poucas exceções e um processo estável. Maus candidatos dependem de negociação, mudam todo mês ou acontecem duas vezes por ano.

Faça a conta. São 600 pedidos por mês, a 12 minutos cada:

$$
600 \times 12 = 7200 \text{ min} = 120 \text{ h por mês}
$$

Suponha que 85% sigam sem intervenção. Os 15% restantes, 90 pedidos, exigirão 20 minutos cada, pois são os casos difíceis: 1800 minutos, ou 30 horas. A economia bruta é de 90 horas por mês. Se a manutenção consumir 10 horas por mês e a construção levar 240 horas, o retorno vem em $$240 / (90 - 10) = 3$$ meses.

Dois números costumam ser esquecidos nessa conta: o custo das exceções e o da manutenção.

E lembre-se da ordem: **eliminar, simplificar, só então automatizar**.

### Como funciona um motor de processos

Um **motor de processos** (_process engine_) lê um modelo BPMN executável e conduz cada instância. Ele:

- guarda em banco de dados a posição de cada ficha, para que uma espera de dez dias sobreviva a reinícios;
- chama sistemas nas tarefas de serviço;
- cria pendências para pessoas nas tarefas de usuário;
- dispara eventos de tempo e entrega mensagens à instância certa;
- registra o histórico, que serve para auditoria e mineração.

O conjunto de motor, lista de tarefas, monitoramento e ferramentas de modelagem é chamado de **BPMS** (_Business Process Management System_).

O diagrama feito para conversar não roda sozinho. O modelo executável precisa de dados, expressões nas condições, endereços dos serviços, regras de atribuição das tarefas e tratamento de falhas. "O valor é alto?" vira `valor > 5000`.

**Correlação** é como a mensagem encontra sua instância. Se há 200 pedidos esperando pagamento, o aviso precisa trazer uma chave, como o número do pedido.

### Motor, código, integração ou robô

| Abordagem                | Quando serve                              | Cuidado                                   |
| ------------------------ | ----------------------------------------- | ----------------------------------------- |
| Código na aplicação      | fluxo curto, dentro de um sistema         | esperas e estados acabam espalhados       |
| Motor de processos       | esperas longas, várias pessoas e sistemas | mais uma peça para operar                 |
| Plataforma de integração | ligar serviços por API com pouca lógica   | regras complexas ficam difíceis de testar |
| RPA                      | sistema sem API, só com tela              | quebra quando a tela muda                 |

**RPA** (_Robotic Process Automation_) usa um robô de software que clica e digita como uma pessoa. É útil quando não há outra porta de entrada. Havendo API, prefira a API.

### Decisões fora do fluxo

Regras que mudam com frequência ficam melhor em uma tabela de decisão do que em uma sequência de gateways. A **DMN** (Decision Model and Notation), também do Object Management Group, padroniza essas tabelas. Exemplo com a política **U** (_unique_), na qual só uma linha pode valer para cada caso:

| U   | Valor do pedido        | Cliente com atraso | Decisão        |
| --- | ---------------------- | ------------------ | -------------- |
| 1   | até 1000               | não                | aprovar        |
| 2   | acima de 1000 até 5000 | não                | análise humana |
| 3   | acima de 5000          | não                | gerência       |
| 4   | qualquer               | sim                | análise humana |

No diagrama, isso é uma única tarefa de regra de negócio, seguida de um gateway com três saídas.

### Quando algo falha

Toda chamada a outro sistema pode falhar. Separe dois casos:

- **Falha técnica**: o serviço não respondeu. Tente de novo, com pausas crescentes e um limite. Esgotado o limite, crie uma pendência para uma pessoa.
- **Exceção de negócio**: o serviço respondeu "cliente bloqueado". Tentar de novo não muda nada. O modelo precisa de um caminho para isso.

Há uma situação traiçoeira: a cobrança foi feita, mas a resposta se perdeu. O motor tenta de novo e cobra em dobro. A defesa é a **idempotência**: repetir a operação tem o mesmo efeito que executá-la uma vez. Na prática, envie um identificador único da operação, e o serviço devolve o resultado anterior se já o conhecer.

### Pessoas no circuito

Deixe com pessoas as decisões ambíguas, de alto impacto ou difíceis de reverter. Dê a elas o contexto na mesma tela, um prazo e um substituto. Registre quem decidiu e por quê. Pela Lei Geral de Proteção de Dados (artigo 20), quem é afetado por uma decisão tomada **unicamente** por tratamento automatizado de dados pessoais pode pedir a revisão dela e informações sobre os critérios usados. Preveja esse caminho no modelo.

### Implantar e acompanhar

Comece com uma parte dos casos e compare com o processo manual. Acompanhe a taxa de casos sem intervenção, o tempo de ciclo, as falhas por etapa e a fila de exceções. E defina o que acontece com as instâncias em andamento quando sair uma nova versão do modelo: em geral, as antigas terminam na versão em que começaram.

## Erros comuns

### Automatizar o desperdício

Um relatório que ninguém lê, agora gerado sozinho todo dia, continua inútil. Pergunte quem usa o resultado antes de automatizar.

### Supor que as chamadas sempre funcionam

O protótipo passa nos testes porque os serviços estavam no ar. Para cada tarefa de serviço, defina limite de tempo, número de tentativas e destino da falha.

### Repetir tentativas em erro de negócio

Insistir dez vezes com um CPF inválido não o torna válido e atrasa o aviso. Só repita o que pode ter resultado diferente na próxima vez.

### Esconder as exceções

Quando os casos com erro vão para um arquivo de log, os clientes descobrem antes da equipe. Toda exceção precisa de uma fila visível, com responsável.

## No dia a dia das empresas

**Criação de acessos.** Uma pessoa é contratada, e o fluxo cria e-mail, conta no repositório e pedido de equipamento. Se a conta falha, vira uma pendência para a infraestrutura, e o restante prossegue. No desligamento, o fluxo inverso evita acessos esquecidos.

**Publicação de versões.** Testar, empacotar e publicar o software é um processo automatizado com uma tarefa humana no meio: a aprovação. Falhas técnicas são repetidas, e um teste reprovado interrompe o fluxo.

**Aviso de pagamento repetido.** Serviços de pagamento podem enviar a mesma notificação mais de uma vez. A equipe guarda o identificador de cada uma e ignora as repetidas, para não enviar o produto duas vezes.
