---
title: Processos da Engenharia de Testes
summary: Como planejar, projetar, executar e encerrar os testes, em quais níveis testar e como acompanhar um defeito até a correção.
estimatedMinutes: 50
requires:
  - verificacao-validacao-e-teste-de-software/introducao-a-engenharia-de-testes
references:
  - author: MALDONADO, José C.; DELAMARO, Márcio E.; JINO, Mario
    title: Introdução ao teste de software
    publisher: Campus
    year: 2007
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson
    year: 2018
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
---

## Explicação

Faltam três dias para a entrega de um aplicativo de consultas médicas. Cinco pessoas "testam o sistema" ao mesmo tempo. Todas experimentam o cadastro, ninguém experimenta o cancelamento, e duas relatam o mesmo problema com nomes diferentes. Quando alguém pergunta se já dá para entregar, não há como responder. Faltou processo: combinar o que testar, como, com quais dados e quando parar.

### As atividades

As equipes adaptam nomes e formalidade, mas as atividades são parecidas:

| Atividade     | Pergunta que responde                          | Resultado                           |
| ------------- | ---------------------------------------------- | ----------------------------------- |
| Planejamento  | O que testar, com que profundidade e por quem? | plano de teste                      |
| Análise       | Que condições precisam ser verificadas?        | lista de condições de teste         |
| Projeto       | Com que casos vamos verificá-las?              | casos de teste e dados              |
| Implementação | O que é preciso para executar?                 | scripts, ambiente, dados carregados |
| Execução      | O que aconteceu de fato?                       | resultados e registros de falhas    |
| Encerramento  | O que concluímos e aprendemos?                 | relatório e melhorias               |

Ao longo de todas, há **monitoramento e controle**: comparar o andamento com o plano e ajustar.

Elas não formam uma fila rígida. Em um projeto com entregas quinzenais, acontecem várias vezes, em ciclos curtos e com documentos leves. Em um equipamento médico, os registros são detalhados porque precisam ser auditados. Há também normas sobre o assunto, como a família ISO/IEC/IEEE 29119, que descreve processos em três camadas: a da organização, a do gerenciamento e a dos testes dinâmicos.

### Planejar pelo risco

Nunca há tempo para testar tudo com a mesma profundidade. O **risco** ajuda a distribuir o esforço. Ele combina a chance de algo dar errado com o tamanho do prejuízo:

| Função                  | Chance de falhar | Impacto    | Prioridade |
| ----------------------- | ---------------- | ---------- | ---------- |
| Agendar consulta        | média            | alto       | alta       |
| Calcular dose sugerida  | baixa            | muito alto | alta       |
| Trocar a foto do perfil | média            | baixo      | baixa      |

Um plano curto e útil registra: o escopo e o que fica **fora** dele, os riscos, os tipos de teste, o ambiente, os responsáveis, e os critérios de entrada e de saída.

- **Critério de entrada:** o que precisa estar pronto para começar. Exemplo: a versão está instalada no ambiente de teste, e os testes de unidade passaram.
- **Critério de saída:** o que permite parar. Exemplo: todos os casos de prioridade alta foram executados, e não há falha grave em aberto.

"Parar quando acabar o prazo" não é um critério. Quando o prazo obriga a parar antes, o critério mostra o que ficou pendente, e a decisão é tomada com informação.

### Níveis de teste

Um sistema é montado por partes, e o teste acompanha essa montagem:

| Nível          | O que examina                                      | Exemplo no aplicativo                          |
| -------------- | -------------------------------------------------- | ---------------------------------------------- |
| **Unidade**    | uma função ou classe isolada                       | calcular a idade a partir do nascimento        |
| **Integração** | a comunicação entre partes                         | o agendamento grava e lê do banco corretamente |
| **Sistema**    | o produto completo, no ambiente mais real possível | a pessoa agenda, recebe o aviso e cancela      |
| **Aceitação**  | se o produto serve a quem vai usá-lo               | a recepção da clínica usa por um dia e aprova  |

Cada nível acha problemas que os outros não acham. Duas funções podem estar certas isoladamente e falhar juntas, porque uma envia a data como dia/mês e a outra espera mês/dia. Só a integração mostra isso.

O **modelo V** relaciona cada nível de teste a uma fase de desenvolvimento:

```text
requisitos ------------------------------- teste de aceitação
   \                                           /
   especificação do sistema ------- teste de sistema
       \                                   /
       projeto das partes ---- teste de integração
           \                           /
           projeto detalhado -- teste de unidade
                 \               /
                   programação
```

A ideia aproveitável, em qualquer processo, é que os testes podem ser **projetados** assim que a informação do lado esquerdo existe, bem antes de poderem ser executados.

### Rastreabilidade

A **matriz de rastreabilidade** liga cada requisito aos casos que o verificam:

| Requisito            | Casos      | Situação      |
| -------------------- | ---------- | ------------- |
| R1 agendar consulta  | CT01, CT02 | aprovado      |
| R2 cancelar consulta | nenhum     | **sem teste** |
| R3 avisar na véspera | CT05       | reprovado     |

Ela responde a duas perguntas: "o que ainda não foi testado?" e, quando um requisito muda, "quais testes preciso rever?".

### O ciclo de vida de um defeito

Quando um teste falha, registra-se a ocorrência, que passa por estados:

```text
novo -> confirmado -> em correção -> corrigido -> reteste -> fechado
          |                                          |
          v                                          v
      rejeitado (não é defeito, ou é repetido)     reaberto
```

Um bom registro permite que outra pessoa repita a falha sem perguntar nada: título específico, versão e ambiente, passos, dados usados, resultado obtido, resultado esperado e evidência, como uma imagem ou um trecho do registro de execução.

Dois conceitos se confundem aqui:

- **Severidade** é o tamanho do dano causado pela falha.
- **Prioridade** é a urgência da correção.

O nome da empresa escrito errado na tela inicial tem severidade baixa e prioridade alta. Uma falha grave em uma função que será removida na semana que vem pode ter prioridade baixa.

Depois da correção, há duas verificações. O **reteste** repete o caso que falhou, para confirmar o conserto. O **teste de regressão** repete outros casos, para descobrir se o conserto quebrou algo que funcionava.

### Encerrar

O relatório final diz o que foi testado, o que não foi, quais falhas continuam abertas e qual risco elas representam. A equipe também pergunta o que o processo deixou escapar. Se muitos defeitos de cálculo só apareceram no teste de sistema, talvez faltem testes de unidade.

## Erros comuns

### Deixar os testes para uma fase no fim

Se o desenvolvimento atrasa, o teste perde o tempo que tinha. Além disso, os defeitos de requisito aparecem quando tudo já foi construído. Planeje e projete os casos desde o começo, e teste cada parte quando ela ficar pronta.

### Fazer só o reteste

Confirmar que o caso corrigido passa é metade do trabalho. Uma mudança no cálculo da data pode consertar o agendamento e quebrar o aviso. Execute também a regressão nas partes relacionadas.

### Registrar falhas sem como reproduzir

"O cancelamento não funciona" faz a pessoa desenvolvedora tentar adivinhar. Compare com "Ao cancelar uma consulta marcada para o mesmo dia, o botão não responde. Versão 2.3, navegador X. Esperado: mensagem de confirmação".

### Confundir severidade com prioridade

Usar um só campo para as duas ideias faz a equipe discutir sem se entender. Quem testa avalia bem o dano. A urgência depende também do negócio e deve ser decidida com quem conhece as prioridades do produto.

## No dia a dia das empresas

**Critérios na tarefa.** Muitas equipes escrevem critérios de aceite em cada tarefa e só a consideram pronta quando os testes deles passam. É um critério de saída em escala pequena.

**Triagem de defeitos.** Uma ou duas vezes por semana, desenvolvimento, testes e produto examinam as ocorrências novas, juntam as repetidas, recusam as que não são defeitos e definem a ordem de correção.

**Homologação com o cliente.** Antes de uma mudança grande, algumas pessoas do cliente usam a versão nova em um ambiente separado, com roteiros combinados. Os problemas que surgem ali costumam ser de validação: o sistema funciona, mas a rotina real tem um passo que ninguém havia contado.
