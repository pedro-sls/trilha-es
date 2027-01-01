---
title: Gestão de requisitos
summary: Como controlar versões, rastrear ligações, avaliar o impacto de mudanças e decidir com transparência o que entra.
estimatedMinutes: 45
requires:
  - engenharia-de-requisitos-de-software/especificacao
  - engenharia-de-requisitos-de-software/requisitos-e-projeto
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

Em uma escola, a média para aprovação era 6. No meio do desenvolvimento, a direção pede: "Mudem para 7, é só um número." Um programador altera o boletim. Dois meses depois, o histórico escolar aprova quem o boletim reprova, os alunos do ano anterior aparecem reprovados e ninguém lembra quem pediu a mudança. O número era um só, mas estava ligado a muita coisa.

A **gestão de requisitos** mantém os requisitos confiáveis enquanto tudo em volta se move. Ela responde a quatro perguntas: qual é a versão atual? Por que mudou? O que a mudança afeta? Em que situação está cada requisito?

### Por que requisitos mudam

- **O ambiente muda**: uma lei, um concorrente, um fornecedor.
- **O entendimento melhora**: ao ver o sistema, a pessoa percebe o que faltou dizer.
- **As prioridades mudam**: o orçamento diminui, ou uma área passa a ter urgência.
- **Houve engano**: o requisito foi mal compreendido.

Mudar é normal. O que causa dano é a mudança **invisível**, feita sem avaliação nem registro.

### Atributos

Além do texto, cada requisito carrega informações que ajudam a administrá-lo:

| Atributo      | Exemplo                                      | Para que serve                 |
| ------------- | -------------------------------------------- | ------------------------------ |
| Identificador | RF-12                                        | Citar sem confusão             |
| Situação      | Proposto, aprovado, implementado, verificado | Acompanhar o andamento         |
| Origem        | Coordenação pedagógica                       | Saber a quem perguntar         |
| Motivo        | Nova norma interna de avaliação              | Decidir se ainda vale          |
| Prioridade    | Alta                                         | Ordenar o trabalho             |
| Versão        | 2                                            | Saber qual texto está em vigor |

Escolha poucos. Atributo que ninguém consulta logo deixa de ser preenchido.

### Versões e linha de base

Cada alteração de um requisito gera uma nova **versão**, com data, autor e motivo. Em certos momentos, a equipe marca um conjunto de versões como referência comum: é a **linha de base**, ou _baseline_. "A entrega 1 atende a RF-01 na versão 2, RF-02 na versão 1 e RF-05 na versão 3." A partir daí, há um acordo com o qual comparar qualquer pedido de mudança.

### Rastreabilidade

**Rastreabilidade** é a capacidade de seguir as ligações de um requisito nos dois sentidos: para trás, até a origem e o objetivo, e para a frente, até o projeto, o código e os testes.

```text
Norma de avaliação --> RN-03 média mínima --> RF-12 situação no boletim --> cálculo --> teste T-31
                                          \-> RF-19 histórico escolar --> relatório --> teste T-44
```

Ela costuma ser mostrada em uma **matriz**:

| Requisito             | RN-03 | T-31 | T-32 | T-44 |
| --------------------- | ----- | ---- | ---- | ---- |
| RF-12 Boletim         | X     | X    | X    |      |
| RF-19 Histórico       | X     |      |      | X    |
| RF-23 Aviso à família | X     |      |      |      |

A leitura da matriz já traz duas descobertas. A mudança em RN-03 afeta três requisitos, e não só o boletim. E RF-23 não tem teste nenhum.

Manter ligações custa trabalho. Rastreie o que ajuda a decidir, em geral requisito e teste, regra e requisito. Em muitos times, basta citar o código da tarefa no commit e no teste para que a ferramenta monte a ligação.

### O caminho de uma mudança

1. **Registrar** o pedido, com autor e motivo.
2. **Analisar o impacto**: requisitos, código, testes, dados, prazo e custo.
3. **Decidir**: aceitar, recusar, adiar ou trocar por outra coisa.
4. **Atualizar** requisitos, plano e testes.
5. **Comunicar** a quem é afetado.
6. **Verificar** se foi feita como combinado.

O tamanho desse caminho deve acompanhar o risco. Em contratos grandes, um comitê decide. Em um time ágil, a pessoa de produto compara o pedido com o backlog, e os passos ocorrem em uma conversa. Eles continuam existindo.

### Exemplo resolvido: a média 7

**Pedido.** A direção quer a média mínima 7 no lugar de 6, para acompanhar a nova norma da escola.

**Impacto.** Pela matriz: boletim, histórico e aviso à família. Conversando com a equipe, aparecem outros pontos:

| Item                                           | Esforço |
| ---------------------------------------------- | ------- |
| Permitir uma média mínima para cada ano letivo | 2 dias  |
| Ajustar boletim, histórico e aviso             | 2 dias  |
| Atualizar testes e criar os do aviso           | 1 dia   |
| **Total**                                      | 5 dias  |

A primeira linha veio de uma pergunta: a regra vale para os anos anteriores? A direção respondeu que não. Logo, trocar o número em um lugar só reprovaria alunos já aprovados. O sistema precisa saber qual média vale em cada ano.

**Decisão.** A capacidade do ciclo já está ocupada. Para a mudança entrar, a exportação de horários, de 5 dias, fica para o próximo. A direção aceita.

**Registro.** `RN-03, versão 2: a média mínima é 7 a partir do ano letivo seguinte e 6 nos anteriores. Motivo: nova norma. Decisão: direção.`

"É só um número" virou 5 dias. A análise não serviu para recusar o pedido. Serviu para que a decisão fosse tomada com o custo à vista.

### Acompanhar a estabilidade

Uma medida simples mostra o quanto os requisitos se movem:

$$
\text{volatilidade} = \frac{\text{incluídos} + \text{alterados} + \text{removidos}}{\text{total no início do período}}
$$

Com 40 requisitos no início do mês, 3 incluídos, 6 alterados e 1 removido, temos $$10 / 40 = 25\%$$. O número sozinho não é bom nem ruim. Em um produto novo, pode ser aprendizado. Perto de uma entrega com data fixa, é um alerta. Olhe a tendência e **quais** requisitos mudam: se são sempre os da cobrança, talvez falte entender esse assunto.

## Erros comuns

### Aceitar mudanças pelo corredor

Um pedido rápido, feito a quem programa, não passa por análise. O trabalho planejado atrasa sem explicação. Agradeça, registre o pedido e leve-o a quem decide. Um registro de duas linhas é suficiente.

### Usar o processo para impedir mudanças

Formulários longos e aprovações demoradas empurram as pessoas para o atalho do corredor. O processo existe para decidir bem, e não para vencer pelo cansaço. Se ele for mais trabalhoso que a mudança, simplifique.

### Avaliar só o tempo de programar

A análise esquece dados antigos, testes, manuais, treinamento e outros sistemas. Use uma lista de verificação curta e pergunte sempre: "O que acontece com o que já está gravado?"

### Atualizar o código e esquecer o requisito

O documento diz 6, e o sistema usa 7. A próxima pessoa pode "corrigir" o código de volta. Considere a mudança concluída só quando requisito, código e teste disserem a mesma coisa.

## No dia a dia das empresas

**"O que muda nesta versão?"** O suporte precisa responder antes da atualização. Se cada mudança tem registro e motivo, a lista de novidades fica pronta em minutos.

**Auditoria.** Em áreas reguladas, pede-se a prova de que determinado requisito foi testado. Com a rastreabilidade, basta seguir as ligações. Sem ela, alguém passa dias reconstruindo a história.

**Troca às claras.** No meio do ciclo, chega um pedido do maior cliente. A pessoa de produto mostra o impacto e o que sairia do plano. Às vezes, ao ver a troca, o próprio cliente decide esperar.
