---
title: Requisitos de software
summary: O que é um requisito, como diferenciar requisitos funcionais, não funcionais e regras de negócio e como escrever um que possa ser verificado.
estimatedMinutes: 45
requires:
  - introducao-a-engenharia-de-software/atividades-do-processo
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
---

## Explicação

Um restaurante pede "um sistema rápido e fácil para reservas". A equipe entrega uma página que abre em 1 segundo e aceita reservas. O dono reclama: grupos de 15 pessoas reservam sem falar com ele, e o garçom não consegue ver a lista no tablet. Ninguém mentiu nem trabalhou mal. As expectativas do dono não tinham virado requisitos.

### O que é um requisito

Um **requisito** descreve algo que o sistema deve fazer ou uma condição que ele deve respeitar para atender às necessidades de alguém. As pessoas e organizações que afetam o sistema ou são afetadas por ele são os **interessados**, ou _stakeholders_. No restaurante: clientes, dono, garçons e quem fará a manutenção do sistema.

Um requisito diz **o que** é necessário. O **como** pertence ao projeto. "O cliente deve receber a confirmação da reserva" é um requisito. "Gravar a confirmação em uma tabela chamada `confirmacoes`" é uma decisão de projeto.

### Dois níveis de detalhe

O mesmo requisito pode ser escrito para leitores diferentes:

- **Requisito de usuário**: em linguagem natural, para quem pediu. "O cliente pode cancelar a reserva pela página."
- **Requisito de sistema**: mais detalhado, para quem vai construir e testar. "Ao abrir o link recebido na confirmação, o cliente vê os dados da reserva e um botão para cancelar. O cancelamento é aceito até 2 horas antes do horário reservado. Depois disso, o sistema mostra o telefone do restaurante."

### Funcionais, não funcionais e regras de negócio

| Tipo                 | O que descreve                                                 | No restaurante                                                              |
| -------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Funcional**        | Um serviço ou comportamento do sistema                         | O garçom consulta as reservas do dia                                        |
| **Não funcional**    | Uma qualidade ou restrição sobre o sistema                     | A lista do dia deve aparecer em até 2 segundos com 200 reservas cadastradas |
| **Regra de negócio** | Uma política da organização, que existiria mesmo sem o sistema | Grupos com mais de 8 pessoas só são aceitos com aprovação do dono           |

Os requisitos não funcionais tratam de desempenho, segurança, usabilidade, disponibilidade, acessibilidade, compatibilidade e restrições legais, entre outros. O nome engana, porque parece que são secundários. Um sistema com todas as funções que expõe os telefones dos clientes, ou que cai toda sexta à noite, não serve.

As regras de negócio costumam dar origem a requisitos funcionais. Da regra do grupo grande nasce: "Quando a reserva tiver mais de 8 pessoas, o sistema deve registrá-la como pendente e avisar o dono."

A fronteira entre os tipos nem sempre é nítida. "Só usuários autorizados acessam a lista" é uma preocupação de segurança que gera funções, como a tela de login. O importante é que o requisito seja registrado e verificado, qualquer que seja a gaveta.

### Transformar desejo em requisito verificável

Um requisito é **verificável** quando duas pessoas, olhando o sistema, chegam à mesma conclusão sobre ele ter sido atendido. Compare:

| Desejo                    | Requisito verificável                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| O sistema deve ser rápido | A lista do dia aparece em até 2 segundos em 95% das consultas, com 200 reservas cadastradas                   |
| Deve ser fácil de usar    | Em um teste com 10 clientes que nunca usaram a página, ao menos 9 concluem uma reserva sem ajuda em 3 minutos |
| Deve ser seguro           | Só o dono e os garçons, identificados por senha, veem o telefone dos clientes                                 |

Os números não saem da imaginação da equipe. Eles são negociados com os interessados, porque exigências maiores custam mais.

### Histórias de usuário

Equipes ágeis costumam registrar necessidades como **histórias de usuário**, frases curtas em um formato conhecido:

> Como **garçom**, quero **ver as reservas do dia por horário** para **preparar as mesas antes de os clientes chegarem**.

A história tem quem precisa, o que precisa e por quê. O "por quê" é a parte mais esquecida e uma das mais úteis: se o objetivo é preparar mesas, talvez a lista também precise mostrar o número de pessoas.

A história é um lembrete para conversar, e não uma especificação completa. Os detalhes combinados viram **critérios de aceite**, condições que precisam ser verdadeiras para a história ser aceita:

- as reservas aparecem em ordem de horário;
- cada linha mostra nome, horário e número de pessoas;
- reservas canceladas não aparecem;
- sem reservas no dia, aparece a mensagem "Nenhuma reserva para hoje".

O último critério trata do caso vazio. Situações vazias, de limite e de erro costumam ser as que ninguém menciona.

### Exemplo resolvido: do pedido aos requisitos

O dono diz: "Quero que o cliente não me deixe na mão." O caminho até algo que se possa construir passa por perguntas:

1. **O que acontece hoje?** Clientes reservam e não aparecem, e a mesa fica vazia.
2. **O que resolveria?** Saber antes quem não vem.
3. **O que o sistema pode fazer?** Pedir uma confirmação no dia.

Resultado:

- Funcional: às 10h, o sistema deve enviar uma mensagem a cada cliente com reserva para o dia, com as opções de confirmar ou cancelar.
- Funcional: a lista do dia deve indicar quais reservas foram confirmadas.
- Regra de negócio: reserva não confirmada até as 17h é liberada.
- Não funcional: 95% das mensagens devem ser enviadas até as 10h15.

O pedido original era uma queixa. Os requisitos só apareceram depois que se entendeu o problema por trás dela.

## Erros comuns

### Escrever a solução no lugar da necessidade

"O sistema deve ter um botão verde que abre um calendário." E se a melhor saída for uma lista de horários? Pergunte para que serve o botão e registre a necessidade: "O cliente deve escolher a data e o horário entre os disponíveis." A aparência fica para o projeto da interface.

### Usar adjetivos que ninguém consegue medir

Palavras como "intuitivo", "moderno", "robusto" e "amigável" parecem um acordo, e cada pessoa imagina uma coisa. Troque o adjetivo por um número, um exemplo ou uma situação observável.

### Juntar vários requisitos em uma frase

"O garçom consulta, altera e cancela reservas e imprime a lista." Se três das quatro ações estiverem prontas, o requisito foi atendido? Separe-as, para poder priorizar, testar e acompanhar cada uma.

### Lembrar do não funcional só no fim

Descobrir na véspera que o sistema precisa funcionar sem internet pode obrigar a refazer a estrutura toda. Pergunte cedo sobre volume de uso, segurança, aparelhos e horários críticos.

## No dia a dia das empresas

**Refinamento.** Antes de programar, a equipe lê a história com a pessoa responsável pelo produto e pergunta: "E se o pagamento falhar? E se não houver itens?" Meia hora de conversa evita dias de retrabalho.

**Aceite da entrega.** O cliente diz que falta uma função. A equipe abre os critérios de aceite combinados e confere. Se estava combinado, corrige. Se não estava, vira um novo pedido, sem discussão sobre quem tem razão.

**Meta técnica com impacto no negócio.** O time comercial promete a um cliente que o sistema ficará disponível 99,9% do tempo. Em um mês de 30 dias, isso permite cerca de 43 minutos fora do ar. A equipe técnica precisa participar da promessa, porque ela influencia servidores, plantão e custo.
