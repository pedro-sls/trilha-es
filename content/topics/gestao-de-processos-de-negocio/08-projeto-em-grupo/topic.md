---
title: Projeto de software em grupo com engenharia de processos
summary: Um roteiro para conduzir em equipe um projeto que vai do processo atual a um software validado, com entregas, papéis e critérios.
estimatedMinutes: 55
requires:
  - gestao-de-processos-de-negocio/modelagem-e-desenvolvimento-de-software
  - gestao-de-processos-de-negocio/especificacao-e-documentacao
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

Cinco pessoas dividem o trabalho da disciplina: uma faz o as-is, outra o to-be, outra os requisitos, outra as telas e a última junta tudo na véspera. O resultado tem três nomes para o mesmo papel, uma tela sem processo e um processo sem tela. Cada parte está bem-feita, e o conjunto não funciona.

Um projeto desse tipo é uma corrente: cada entrega usa a anterior. O grupo precisa combinar **como as partes se ligam** antes de dividir quem faz o quê. Este tópico propõe um roteiro. Adapte-o ao que o professor pedir.

### Escolher um processo do tamanho certo

Um bom candidato:

- tem início e fim claros e se repete com frequência;
- envolve de dois a quatro papéis e ao menos duas decisões;
- tem um problema que as pessoas reconhecem;
- permite conversar com quem executa.

"Gestão da clínica" é grande demais. "Agendar e confirmar consulta" cabe em um semestre. Registre o escopo em três listas: o que entra, o que fica fora e o que é dúvida.

### As etapas e o que cada uma entrega

| Etapa          | Entrega                                 | Está pronta quando                                             |
| -------------- | --------------------------------------- | -------------------------------------------------------------- |
| 1. Delimitar   | ficha do processo e SIPOC               | a pessoa que executa concorda com início e fins                |
| 2. Descobrir   | as-is em BPMN e medidas de partida      | um caso real foi percorrido no modelo                          |
| 3. Analisar    | lista de problemas priorizada           | cada problema tem evidência e causa                            |
| 4. Redesenhar  | to-be em BPMN e regras                  | cada mudança aponta para um problema                           |
| 5. Especificar | histórias com critérios de aceite       | cada atividade está marcada como manual, apoiada ou automática |
| 6. Construir   | incrementos do software                 | os critérios de aceite passam                                  |
| 7. Validar     | roteiro de teste com usuários e medidas | o caso real termina no novo fluxo                              |

A coluna da direita é a **definição de pronto** de cada etapa. Sem ela, "o as-is está quase pronto" pode durar um mês.

As etapas não precisam ser concluídas uma a uma para o processo inteiro. Escolha o caminho principal, leve-o até o software funcionando e depois acrescente exceções. Assim, os erros de entendimento aparecem na terceira semana, e não na última.

### Papéis no grupo

| Papel                  | Cuida de                                   |
| ---------------------- | ------------------------------------------ |
| Contato com o negócio  | agenda, perguntas, validação               |
| Modelagem              | diagramas, convenções, glossário           |
| Requisitos e qualidade | histórias, critérios, testes de aceitação  |
| Desenvolvimento        | arquitetura, código, integração            |
| Coordenação            | prazos, impedimentos, decisões registradas |

Papel não é propriedade. Quem modela também testa, e todos participam de ao menos uma conversa com o usuário. Se só uma pessoa entende o processo, o grupo tem um risco.

### Um fio do começo ao fim

Mantenha uma tabela única que liga tudo. No exemplo da consulta:

| Problema                               | Mudança no to-be                             | Requisito           | Teste                                     | Indicador                 |
| -------------------------------------- | -------------------------------------------- | ------------------- | ----------------------------------------- | ------------------------- |
| P1. Faltas sem aviso                   | lembrete um dia antes, com opção de cancelar | H3 Receber lembrete | lembrete chega; cancelar libera o horário | percentual de faltas      |
| P2. Recepção passa a manhã ao telefone | agendamento pelo site                        | H1 Agendar consulta | horário escolhido some da lista           | agendamentos por telefone |

Leia a linha em voz alta: "Para reduzir P1, mudamos isto, construímos H3, testamos assim e saberemos se funcionou por este número". Se uma coluna ficar vazia, há trabalho faltando ou sobrando.

### Trabalhar juntos no dia a dia

- **Repositório único.** Diagramas `.bpmn`, textos e código no mesmo Git, com revisão por outra pessoa antes de integrar.
- **Um editor por diagrama de cada vez.** Arquivos BPMN são XML, e conflitos neles são difíceis de resolver à mão. Divida o processo em subprocessos, com um arquivo para cada.
- **Quadro de tarefas** com poucas colunas e um limite de itens em andamento. Pela lei de Little, começar menos coisas ao mesmo tempo reduz o tempo para terminar cada uma.
- **Registro de decisões**: data, decisão, motivo. Uma linha basta.
- **Reunião curta com pauta**: o que terminou, o que trava, o que vem depois.

### Revisar um modelo em grupo

Use uma lista de conferência, para que a revisão não dependa do humor de quem revisa:

1. Todo caminho chega a um evento de fim com nome?
2. Onde os caminhos se reúnem, o gateway combina com o da divisão? Paralelo com paralelo, exclusivo com exclusivo. Depois de um gateway baseado em eventos, reúna com o exclusivo.
3. Os nomes seguem a convenção e o glossário?
4. As exceções principais aparecem?
5. Há fluxo de sequência entre piscinas? Não deveria haver.
6. Quem executa o processo já viu esta versão?

### Medir antes e depois

Sem uma medida de partida, o grupo não consegue afirmar que melhorou. Colete algo simples: em uma semana, quantas consultas, quantas faltas, quantos minutos por agendamento. Em um projeto acadêmico, talvez o novo processo não entre em uso. Nesse caso, meça em uma simulação com usuários e **diga que foi simulação**. "Em cinco agendamentos simulados, o tempo mediano caiu de 6 para 2 minutos" é uma afirmação honesta. "O sistema reduz o tempo em 67%" não é.

### Apresentar

Conte a história na ordem do fio: o problema com seu número, o processo antigo, a mudança, a demonstração de um caso completo, o resultado e os limites. Mostre o sistema percorrendo o processo, e não tela por tela.

## Erros comuns

### Dividir por documento e juntar no fim

Cada pessoa cria seus próprios nomes e suposições. Divida por fatia do processo, com o mesmo par levando a fatia do modelo ao teste, e integre toda semana.

### Escolher a solução antes do problema

O grupo decide fazer um aplicativo e depois procura um processo para ele. A análise vira justificativa. Escolha o processo, ouça as pessoas e aceite que a melhor mudança pode incluir pouco software.

### Validar só no final

Na última semana, a usuária diz que o atendimento por ordem de chegada é obrigatório às sextas. Mostre o as-is, o to-be e o primeiro incremento assim que existirem.

### Ignorar o que ficou de fora

Exceções não tratadas não desaparecem. Liste-as como limites conhecidos. Isso conta a favor do projeto, pois mostra que o grupo as viu.

## No dia a dia das empresas

**Início de um projeto com cliente.** Muitas equipes reservam os primeiros dias para percorrer o processo com os usuários antes de estimar. O resultado é um escopo ligado a problemas, e não uma lista de telas.

**Troca de pessoas.** Alguém sai no meio do projeto. Com decisões registradas e uma tabela que liga problema, requisito e teste, quem entra entende por que cada parte existe sem reconstruir a história.
