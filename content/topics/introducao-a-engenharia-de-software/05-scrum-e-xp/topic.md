---
title: Introdução ao Scrum e ao XP
summary: As responsabilidades, os eventos e os artefatos do Scrum, as práticas técnicas do XP e como os dois se completam.
estimatedMinutes: 50
requires:
  - introducao-a-engenharia-de-software/desenvolvimento-agil
references:
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
---

## Explicação

Sua equipe de projeto decidiu trabalhar em ciclos curtos. Na primeira segunda-feira, surgem as dúvidas. Quem escolhe o que vem primeiro? Quanto cabe em duas semanas? Quando se mostra o resultado? E o que quer dizer "pronto"? O **Scrum** responde principalmente a perguntas de organização do trabalho. O **XP** responde a perguntas de qualidade do código. Muitas equipes usam os dois juntos.

### Scrum em uma visão geral

O Scrum é um _framework_, ou seja, uma estrutura mínima que a equipe completa com as próprias práticas. Ele é descrito no Guia do Scrum, mantido por Ken Schwaber e Jeff Sutherland. Este tópico segue a edição de 2020.

A base é o **empirismo**: decidir com base no que se observa. Isso exige transparência, inspeção e adaptação. O trabalho acontece em **Sprints**, ciclos de duração fixa de até um mês. Uma começa logo após a outra.

```text
Product Backlog -> Sprint Planning -> trabalho com Daily Scrum -> Sprint Review -> Retrospective
       ^                                                                               |
       +------------------------------ próxima Sprint <-------------------------------+
```

### Três responsabilidades

O Scrum Team é pequeno, em geral com até 10 pessoas, e se autogerencia: decide internamente quem faz o quê, quando e como.

| Responsabilidade | Responde por                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------- |
| Product Owner    | Maximizar o valor do produto e ordenar o Product Backlog                                 |
| Developers       | Criar, a cada Sprint, um incremento utilizável, com qualidade                            |
| Scrum Master     | Fazer o Scrum ser entendido e praticado, ajudar a remover impedimentos e melhorar o time |

_Developers_ são todas as pessoas que constroem o incremento, inclusive quem cuida de testes ou de design. O Product Owner é uma pessoa, e não um comitê: várias podem opinar, mas uma decide a ordem.

### Cinco eventos

A própria Sprint é um evento e contém os outros quatro. Os limites abaixo valem para uma Sprint de um mês. Em Sprints menores, os eventos costumam ser mais curtos.

| Evento               | Pergunta que responde                                  | Duração máxima |
| -------------------- | ------------------------------------------------------ | -------------- |
| Sprint Planning      | Por que esta Sprint tem valor? O que será feito? Como? | 8 horas        |
| Daily Scrum          | Estamos avançando para o objetivo? O que ajustar hoje? | 15 minutos     |
| Sprint Review        | O que foi feito, o que mudou e o que fazer em seguida? | 4 horas        |
| Sprint Retrospective | Como podemos trabalhar melhor?                         | 3 horas        |

O Daily Scrum tem 15 minutos em qualquer caso. Não confunda os dois últimos eventos: a Review inspeciona o **produto**, com a participação de interessados. A Retrospective inspeciona o **modo de trabalhar** do time.

### Três artefatos e seus compromissos

| Artefato        | O que é                                                   | Compromisso         |
| --------------- | --------------------------------------------------------- | ------------------- |
| Product Backlog | Lista ordenada do que pode melhorar o produto             | Meta do produto     |
| Sprint Backlog  | Meta da Sprint, itens escolhidos e plano para entregá-los | Meta da Sprint      |
| Incremento      | Resultado utilizável, somado aos anteriores               | Definição de Pronto |

A **Definição de Pronto** é uma lista verificável que vale para todos os itens. Exemplo: código revisado, testes automáticos passando, texto de ajuda atualizado e função disponível no ambiente de homologação. Um item que não a cumpre não faz parte do incremento e não é apresentado como concluído.

### Exemplo resolvido: quanto cabe na Sprint

O Scrum não obriga nenhuma técnica de estimativa. Muitos times usam **pontos**, uma medida relativa de esforço, e observam a **velocidade**, a soma dos pontos dos itens prontos em cada Sprint.

Nas três últimas Sprints, um time concluiu 18, 24 e 21 pontos. A média é:

$$
\frac{18 + 24 + 21}{3} = 21
$$

O backlog, já ordenado, começa assim:

| Ordem | Item                  | Pontos | Soma |
| ----- | --------------------- | ------ | ---- |
| 1     | Agendar consulta      | 8      | 8    |
| 2     | Cancelar consulta     | 5      | 13   |
| 3     | Lembrete por mensagem | 5      | 18   |
| 4     | Relatório de faltas   | 8      | 26   |

Os três primeiros somam 18, dentro da média. Com o quarto, seriam 26, acima até do melhor resultado recente. O time escolhe os três e formula uma meta: "o paciente resolve sua agenda sem telefonar". A média é uma referência, e não uma cota. Se uma pessoa estiver de férias, o time deve prever menos.

Restam 60 pontos no backlog? A cerca de 21 por Sprint, são $$60 / 21 \approx 2{,}9$$, ou seja, por volta de 3 Sprints, se o backlog não mudar.

### XP: Extreme Programming

O **XP**, criado por Kent Beck nos anos 1990, leva boas práticas de programação ao extremo. Se revisar código é bom, revisa-se o tempo todo. Se testar é bom, testa-se antes mesmo de programar. Seus valores são comunicação, simplicidade, _feedback_, coragem e respeito.

Algumas práticas:

- **Programação em pares**: duas pessoas no mesmo código. Uma escreve, a outra revisa e pensa adiante, e elas trocam de papel com frequência.
- **Desenvolvimento guiado por testes**, ou TDD: escrever um teste que falha, fazê-lo passar com código simples e melhorar o código.
- **Refatoração**: melhorar a estrutura do código sem mudar o que ele faz.
- **Integração contínua**: juntar o trabalho de todos várias vezes ao dia, com testes automáticos.
- **Projeto simples**: resolver a necessidade de hoje, sem construir o que talvez seja preciso um dia.
- **Propriedade coletiva**: qualquer pessoa do time pode melhorar qualquer parte do código.
- **Ritmo sustentável**: horas extras constantes são sinal de problema.

As práticas se sustentam mutuamente. Refatorar sem testes é arriscado. Propriedade coletiva sem integração contínua vira conflito de versões.

### Como os dois se completam

O Scrum não diz como programar. Um time pode cumprir todos os eventos e, mesmo assim, acumular código ruim, até que cada Sprint renda menos que a anterior. As práticas do XP cobrem essa lacuna. No outro sentido, o Scrum dá uma cadência clara para priorizar, mostrar resultado e melhorar.

## Erros comuns

### Usar o Daily Scrum como relatório ao chefe

Cada pessoa diz o que fez, olhando para o gerente, e ninguém percebe que duas estão no mesmo problema. O evento é dos Developers, para ajustar o plano do dia em direção à meta. Discussões longas ficam para depois, só com quem precisa.

### Comparar a velocidade de times diferentes

Pontos são relativos a cada time. Se a direção premiar quem faz mais pontos, os números sobem sem que nada mais seja entregue. Use a velocidade só para o próprio time prever o que cabe.

### Aceitar o "quase pronto"

"Falta só testar" significa que não se sabe quanto falta. Contar esse item como pronto esconde trabalho e empurra defeitos para a frente. Siga a Definição de Pronto e devolva o item ao Product Backlog para nova ordenação.

### Pular a retrospectiva quando o prazo aperta

É quando algo vai mal que a equipe mais precisa parar e descobrir a causa. Mantenha o evento e saia dele com uma ou duas mudanças concretas para a Sprint seguinte.

## No dia a dia das empresas

**Papéis acumulados.** Em empresas pequenas, é comum uma pessoa ser desenvolvedora e Scrum Master. Funciona, com um cuidado: na semana corrida, ela tende a programar e deixar os impedimentos de lado.

**Par para ensinar.** Um time usa programação em pares só em partes delicadas e na chegada de pessoas novas. Adotar uma prática do XP onde ela rende mais é uma escolha comum e legítima.

**Product Owner sem autonomia.** A pessoa ordena o backlog, mas toda decisão precisa passar por três diretores. O time espera dias por respostas. Quando se tem esse papel, combinar com a direção o que se pode decidir sozinho vale mais do que qualquer ferramenta.
