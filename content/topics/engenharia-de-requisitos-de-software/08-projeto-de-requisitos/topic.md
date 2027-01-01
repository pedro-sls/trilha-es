---
title: Projeto de Engenharia de Requisitos
summary: Como planejar e executar em equipe um processo completo de requisitos, do problema ao projeto inicial, com entregas verificáveis.
estimatedMinutes: 60
requires:
  - engenharia-de-requisitos-de-software/requisitos-em-projetos-ageis
  - engenharia-de-requisitos-de-software/gestao-de-requisitos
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

Seu grupo tem cinco pessoas, dez semanas e um banco de alimentos da cidade disposto a colaborar. Na primeira reunião, alguém abre um editor e começa a desenhar telas. Outra pessoa procura um modelo de documento de 40 páginas. Na quinta semana, há telas e páginas, e ninguém conversou com quem recebe as doações. O grupo conhece todas as técnicas. Faltou decidir quais usar, em que ordem e com que resultado.

Um **projeto de Engenharia de Requisitos** é a execução planejada desse processo em um caso real. O roteiro a seguir usa o banco de alimentos como exemplo e pode ser adaptado ao seu tema.

### Antes de tudo: escolher bem o problema

Um bom tema para um trabalho de grupo tem:

- **pessoas acessíveis**: ao menos três interessados que aceitem conversar mais de uma vez;
- **um processo que já acontece**, mesmo em papel, para poder observar;
- **tamanho limitado**: descreva-o em duas frases. Se precisar de uma página, recorte;
- **risco controlado**: evite depender de dados sigilosos ou de decisões médicas e jurídicas.

"Um sistema para o banco de alimentos" é amplo. "Registrar as doações recebidas e avisar as instituições sobre o que está disponível" cabe em um semestre.

### Um plano por semanas

| Semana | Foco                           | Entrega verificável                                               |
| ------ | ------------------------------ | ----------------------------------------------------------------- |
| 1      | Problema e interessados        | Objetivo mensurável, lista de interessados, diagrama de contexto  |
| 2 e 3  | Primeira elicitação            | Anotações de 3 entrevistas e 1 observação                         |
| 4      | Análise e priorização          | Conflitos resolvidos ou listados, itens priorizados               |
| 5      | Documentação da primeira parte | Histórias ou casos de uso, regras e glossário                     |
| 6      | Validação                      | Protótipo testado com 2 ou 3 interessados e lista de correções    |
| 7 e 8  | Segunda volta e projeto        | Requisitos revistos, classes, sequência e decisões de arquitetura |
| 9      | Verificação do conjunto        | Matriz com requisito, elemento do projeto e caso de teste         |
| 10     | Apresentação                   | Demonstração, decisões e aprendizados                             |

Há duas voltas no plano. A segunda existe porque a validação **vai** encontrar problemas. Um cronograma que valida na última semana só descobre o que não há mais tempo de corrigir.

### Quem faz o quê

Papéis evitam que tudo fique com a mesma pessoa. Todos participam das conversas, e cada um responde por uma frente:

| Papel               | Responde por                                                |
| ------------------- | ----------------------------------------------------------- |
| Coordenação         | Prazos, combinados e contato com o banco de alimentos       |
| Elicitação          | Roteiros, agenda de entrevistas e organização das anotações |
| Documentação        | Especificação, glossário e versões                          |
| Modelagem e projeto | Diagramas e registro das decisões                           |
| Qualidade           | Revisões, protótipo, matriz e casos de teste                |

Troquem os papéis no meio do projeto, para que todos pratiquem mais de uma atividade.

### A primeira volta em ação

Veja como as peças se ligam no banco de alimentos.

**Objetivo.** Reduzir de 80 kg para 20 kg por mês os alimentos que vencem no depósito, em 6 meses. O valor atual veio de um caderno de descartes, encontrado durante a observação.

**Fato descoberto.** A coordenadora disse, na entrevista, que avisa todas as instituições. Na observação, o grupo viu que ela liga para as três que costumam responder, porque são 25 ao todo. Entrevista e observação, juntas, revelaram o problema.

**Conflito.** As instituições querem reservar por mensagem a qualquer hora. A coordenadora teme que alguém reserve e não busque. O interesse comum é que o alimento chegue a tempo. O acordo: a reserva vale por 24 horas.

**História e exemplo.**

> Como **responsável por uma instituição**, quero **reservar um lote disponível** para **buscá-lo sem o risco de perder a viagem**.

```text
Cenário: reserva não retirada
  Dado que a instituição A reservou o lote 15 às 10h de segunda-feira
  E o lote não foi retirado até as 10h de terça-feira
  Quando a instituição B consulta os lotes
  Então o lote 15 aparece como disponível
```

**Requisito não funcional.** Os responsáveis usam o celular, muitas vezes com conexão lenta: a lista de lotes deve aparecer em até 5 segundos em uma conexão 3G (a confirmar).

**Projeto.** Surge a classe `Reserva`, entre `Instituição` e `Lote`, com início e situação. A sequência mostra uma dúvida: e se duas instituições reservarem no mesmo instante? A resposta vira requisito: o sistema deve aceitar só a primeira e informar a outra.

**Ligação.**

| Requisito                 | Projeto                           | Teste                                      |
| ------------------------- | --------------------------------- | ------------------------------------------ |
| RF-04 Reservar lote       | Classe `Reserva`                  | Reservar um lote livre                     |
| RF-05 Liberar em 24 horas | Situação e início da `Reserva`    | Lote volta a aparecer após 24 horas        |
| RF-06 Reserva única       | Verificação no servidor ao gravar | Duas reservas simultâneas: só uma é aceita |

Cada linha pode ser seguida até uma conversa com alguém. É isso que diferencia uma especificação de uma lista de ideias do grupo.

### Riscos do próprio projeto

| Risco                        | Sinal                                     | O que fazer                                                    |
| ---------------------------- | ----------------------------------------- | -------------------------------------------------------------- |
| O interessado some           | Duas mensagens sem resposta               | Ter um segundo contato e agendar as conversas com antecedência |
| O escopo cresce              | "Já que estamos fazendo..."               | Registrar a ideia, comparar com o objetivo e trocar por algo   |
| Partes não combinam          | O mesmo termo com dois sentidos           | Glossário único e revisão cruzada toda semana                  |
| O trabalho se acumula no fim | Entregas da semana sempre "quase prontas" | Critério claro de pronto e reunião curta semanal               |

### Ferramentas

Um editor compartilhado, um quadro de tarefas, um programa de diagramas e um repositório com histórico atendem à maioria dos grupos. Escolham o que todos sabem ou conseguem aprender em um dia. A ferramenta não decide o que perguntar.

### Critério de pronto para o conjunto

Antes de apresentar, respondam com evidências:

- todo requisito tem origem e contribui para o objetivo?
- alguém de fora do grupo leu e entendeu do mesmo jeito?
- pelo menos dois interessados validaram, usando algo e não só lendo?
- cada requisito prioritário tem um caso de teste?
- as suposições e pendências estão visíveis?

Uma pendência declarada é melhor que uma certeza inventada.

## Erros comuns

### Inventar os interessados

Sem tempo para entrevistas, o grupo escreve o que "o usuário provavelmente quer". O trabalho fica coerente e pode estar todo errado. Conversem com pessoas reais. Se um interessado for inacessível, declarem que aquela parte é suposição.

### Dividir o documento e juntar na véspera

Uma pessoa faz os requisitos, outra os diagramas, outra os testes. Na junção, a classe se chama `Pedido`, o requisito fala em `Reserva` e o teste, em `Agendamento`. Revisem juntos toda semana, começando pelos termos.

### Preencher um modelo por obrigação

O modelo pede 12 seções, e o grupo escreve algo em cada uma. Ninguém lê. Mantenham as seções que ajudam alguém a decidir, construir ou testar e retirem as demais.

### Esconder as mudanças

O grupo muda de ideia na semana 6 e refaz tudo como se sempre tivesse sido assim. Perde-se a parte mais rica do aprendizado. Registrem o que mudou e o que levou à mudança, e apresentem isso.

## No dia a dia das empresas

**Fase de descoberta.** Empresas que desenvolvem sob encomenda costumam vender uma etapa curta antes do desenvolvimento. Nela, entrevistam, prototipam e entregam escopo, riscos e estimativa. O cliente decide com mais informação se quer seguir.

**Funcionalidade nova em produto existente.** O mesmo roteiro cabe em duas semanas: um objetivo, cinco conversas, um protótipo e poucas histórias. O tamanho muda, e a sequência de raciocínio é a mesma.

**Conversa de emprego.** Contar como uma observação contradisse a entrevista e mudou o projeto mostra mais do que citar técnicas. Guarde o material do trabalho e retire os dados das pessoas antes de mostrá-lo.
