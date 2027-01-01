---
title: Modelagem de processos e o desenvolvimento de software
summary: Como um modelo de processo vira requisitos, histórias, regras, dados e critérios de aceite, sem perder a ligação entre eles.
estimatedMinutes: 50
requires:
  - engenharia-de-requisitos-de-software/requisitos-em-projetos-ageis
  - gestao-de-processos-de-negocio/introducao-a-modelagem
references:
  - author: "DUMAS, Marlon et al. (Ed.)"
    title: "Fundamentals of business process management"
    publisher: "Springer"
    year: 2018
  - author: "VALLE, Rogério; BARBARÁ, Saulo (Org.)"
    title: "Análise e modelagem de processos de negócios: foco na notação BPMN (Business Process Modeling Notation)"
    publisher: "Atlas"
    year: 2016
  - author: "LARMAN, Craig"
    title: "Utilizando UML e padrões: uma introdução à análise e ao projeto orientados a objetos e ao desenvolvimento iterativo"
    publisher: "Bookman"
    year: 2007
---

## Explicação

A equipe entregou no prazo um sistema de pedidos com todas as telas combinadas. Na primeira semana, o depósito continuou usando papel. O motivo: quem separa a mercadoria trabalha em pé, com luvas, longe do computador. Nenhum requisito mencionava isso, porque os requisitos foram escritos como uma lista de telas. Ninguém percorreu o trabalho do pedido até a entrega.

Modelar o processo antes de listar funções responde a uma pergunta que a lista de telas não responde: **em que momento do trabalho, por quem e com que informação o software será usado?**

### Onde a modelagem entra

| Etapa do desenvolvimento | O que o modelo de processo oferece                         |
| ------------------------ | ---------------------------------------------------------- |
| Entender o problema      | processo atual, dores e indicadores com valores de partida |
| Definir o escopo         | quais atividades serão apoiadas ou automatizadas           |
| Especificar requisitos   | atividades, regras, dados e exceções                       |
| Projetar                 | fronteiras entre sistemas, integrações, permissões         |
| Testar                   | caminhos completos, do início a cada fim                   |
| Implantar                | o que muda no trabalho de cada pessoa                      |

Isso vale para modelos sequenciais e para métodos ágeis. Em um time ágil, o modelo é curto e revisto a cada incremento.

### Traduzindo elementos em requisitos

Use este processo de autorização de compra de uma empresa, já no formato to-be:

1. Início: solicitação enviada pelo funcionário.
2. O sistema verifica o orçamento do setor.
3. Sem orçamento, o sistema avisa o solicitante. Fim: solicitação recusada.
4. Com orçamento, a gerência avalia a solicitação.
5. Se aprovada, o sistema envia o pedido ao fornecedor. Fim: pedido enviado. Se não, avisa o solicitante. Fim: solicitação recusada.

Cada tipo de elemento aponta para um tipo de artefato:

| No processo                     | No software                        | No exemplo                                            |
| ------------------------------- | ---------------------------------- | ----------------------------------------------------- |
| Atividade de pessoa com sistema | caso de uso ou história de usuário | avaliar solicitação                                   |
| Atividade só do sistema         | serviço ou rotina                  | verificar orçamento                                   |
| Mensagem a outra organização    | integração                         | envio do pedido ao fornecedor                         |
| Participante                    | perfil de acesso                   | funcionário, gerência                                 |
| Decisão                         | regra de negócio                   | valor cabe no saldo do setor                          |
| Documento ou dado               | entidade e atributos               | Solicitação: item, valor, setor, estado               |
| Evento de tempo                 | tarefa agendada                    | não há; poderia ser cobrar a avaliação após dois dias |
| Fim                             | estado final e pós-condição        | recusada, enviada                                     |

A tradução não é automática. Uma atividade pode gerar várias histórias, e uma atividade manual pode não gerar nenhuma. A tabela serve para você não esquecer nada.

### Uma história com origem

> Como gerente, quero avaliar as solicitações do meu setor, para liberar ou recusar a compra.

Os critérios de aceite saem do processo:

- A gerência só vê solicitações que já passaram pela verificação de orçamento (passo 2 antes do 4).
- Ao aprovar, o pedido é enviado e a solicitação muda para "enviada".
- Ao recusar, o motivo é obrigatório, e o solicitante recebe o aviso.

Registre de onde cada requisito veio. Essa ligação se chama **rastreabilidade**. Na tabela, RF quer dizer requisito funcional:

| Requisito                | Origem no processo |
| ------------------------ | ------------------ |
| RF01 Enviar solicitação  | passo 1            |
| RF02 Verificar orçamento | passo 2            |
| RF03 Avaliar solicitação | passo 4            |
| RF04 Enviar pedido       | passo 5            |
| RF05 Avisar a recusa     | passos 3 e 5       |

Se a política da empresa mudar no passo 4, você sabe que o RF03 e seus testes são afetados. Se um requisito não tem origem, pergunte por que ele existe. Se um passo não tem requisito, confirme se ele é mesmo manual.

### Processo, caso de uso e atividade: não é tudo igual

O **processo** atravessa várias pessoas e pode durar dias. O **caso de uso** é um objetivo que um ator cumpre com o sistema, em geral em uma sessão. O processo de compra contém os casos de uso "solicitar compra" e "avaliar solicitação". Entre um e outro há uma espera, que o modelo de processo mostra e o caso de uso não.

Essa espera tem consequência técnica: o sistema precisa **guardar o estado** da solicitação e deixá-la na lista de pendências da gerência. Um diagrama de estados simples ajuda:

```text
em verificação -> aguardando avaliação -> enviada
em verificação -> recusada
aguardando avaliação -> recusada
```

### Testes a partir dos caminhos

O processo de exemplo tem três caminhos, e cada um vira ao menos um teste de ponta a ponta: sem orçamento; com orçamento e recusada; com orçamento e aprovada. Percorra os fins e volte até o início: você garante que nenhum resultado ficou sem teste.

### O desenvolvimento também é um processo

Uma demanda chega, é priorizada, desenvolvida, revisada, testada e publicada. Há filas, retrabalho e decisões. Tudo o que você aprende nesta matéria se aplica ao trabalho da própria equipe. Tempo de ciclo, nesse contexto, pode ser medido do início do desenvolvimento até a publicação.

## Erros comuns

### Automatizar o processo ruim como ele está

Se a empresa exige cinco aprovações para comprar uma caneta, digitalizar as cinco só torna o exagero mais rápido. Questione cada etapa no to-be antes de escrever requisitos.

### Tratar o diagrama como a especificação inteira

O diagrama mostra a ordem do trabalho. Ele não diz quais campos existem, que mensagem aparece quando falta orçamento ou quanto tempo a resposta pode demorar. Complete com regras, dados e requisitos de qualidade.

### Criar um requisito por caixa, sem pensar

"Conversar com o fornecedor" pode continuar sendo uma ligação. Transformar toda atividade em tela aumenta o custo sem ganho. Marque cada atividade como manual, apoiada pelo sistema ou automática, com um motivo.

### Esquecer a espera entre as etapas

Quem programa testa "solicitar" e "avaliar" em seguida e não nota que, na vida real, o orçamento pode mudar entre as duas. Pergunte o que pode acontecer durante a espera e se alguma verificação precisa ser refeita.

## No dia a dia das empresas

**Reunião de refinamento.** Uma história diz "exportar relatório de pedidos". Ao olhar o processo, a equipe descobre que o relatório é baixado só para ser enviado ao financeiro. A história muda para uma integração, e o relatório deixa de ser necessário.

**Análise de impacto.** O cliente avisa que compras acima de certo valor passarão a exigir duas aprovações. Com a rastreabilidade, a equipe localiza em minutos a regra, a tela, a permissão e os testes afetados, e estima com mais segurança.

**Implantação.** Antes de ligar o sistema, a equipe compara as-is e to-be com os usuários e lista o que muda para cada papel. O treinamento sai dessa lista.
