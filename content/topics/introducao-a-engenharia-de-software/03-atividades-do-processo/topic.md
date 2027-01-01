---
title: Atividades do processo de software
summary: O que se faz em especificação, projeto e implementação, validação e evolução, e que atividades de apoio sustentam o trabalho.
estimatedMinutes: 40
requires:
  - introducao-a-engenharia-de-software/modelos-de-ciclo-de-vida
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
---

## Explicação

Uma loja pede: "Queremos que o cliente possa cancelar a compra pelo site." Parece uma tarefa de uma tarde. Aí surgem as perguntas. Até quando pode cancelar? E se o produto já saiu para entrega? O dinheiro volta como? Quem confere se funciona? E quando a transportadora mudar o sistema dela? Cada pergunta pertence a uma atividade do processo de software.

Os modelos de ciclo de vida dizem **quando** as atividades acontecem. Este tópico trata de **quais** são elas e do que cada uma produz. Todo processo, sequencial ou em ciclos curtos, passa por quatro atividades fundamentais.

### 1. Especificação

A **especificação** define o que o sistema deve fazer e sob quais restrições. Envolve estudar o problema, conversar com os interessados, resolver contradições e registrar o que foi combinado.

No cancelamento, a equipe descobre com a loja que:

- o cliente pode cancelar enquanto o pedido não tiver sido despachado;
- o valor volta pelo mesmo meio de pagamento;
- o estoque deve ser reposto.

O resultado pode ser um documento, uma lista de histórias ou exemplos escritos em um quadro. A forma varia. O que não pode faltar é o entendimento comum.

### 2. Projeto e implementação

O **projeto**, chamado em inglês de _design_, decide **como** o sistema atenderá ao que foi especificado. A **implementação** transforma as decisões em código. As duas costumam se misturar no tempo, mas respondem a perguntas diferentes.

| Decisão de projeto       | No cancelamento                                                              |
| ------------------------ | ---------------------------------------------------------------------------- |
| Estrutura geral          | O site pede o cancelamento ao servidor, que concentra as regras              |
| Dados                    | O pedido ganha a situação `cancelado` e a data do cancelamento               |
| Interface com o usuário  | Um botão no detalhe do pedido, com confirmação                               |
| Interface entre sistemas | Chamada ao serviço de pagamento para devolver o valor                        |
| Falhas                   | Se o serviço de pagamento não responder, o pedido fica em `estorno pendente` |

Repare na última linha. Boa parte do trabalho de projeto é pensar no que acontece quando algo dá errado.

### 3. Verificação e validação

Aqui a equipe procura evidências de que o sistema está adequado. Há duas perguntas distintas:

- **Verificação**: construímos o produto corretamente? Compara o sistema com a especificação.
- **Validação**: construímos o produto certo? Compara o sistema com a necessidade real de quem usa.

Um sistema pode passar na primeira e falhar na segunda. Suponha que a especificação diga "cancelar antes do despacho" e o código obedeça. A verificação está certa. Só que os clientes, na prática, querem cancelar quando a entrega atrasa, ou seja, depois do despacho. A validação revela que a especificação não atendia à necessidade.

Testar é a técnica mais conhecida, mas não é a única. Revisar um documento de requisitos ou o código de um colega também encontra defeitos, e sem executar nada.

### 4. Evolução

Depois da entrega, o sistema muda. A **manutenção** costuma ser dividida em quatro tipos:

| Tipo       | Motivo                                     | Exemplo na loja                                        |
| ---------- | ------------------------------------------ | ------------------------------------------------------ |
| Corretiva  | Corrigir um defeito                        | O estoque não era reposto quando havia dois itens      |
| Adaptativa | Acompanhar uma mudança do ambiente         | O serviço de pagamento lançou uma nova versão          |
| Evolutiva  | Atender a uma necessidade nova ou melhorar | Permitir cancelar só um item do pedido                 |
| Preventiva | Reduzir problemas futuros                  | Reorganizar um código confuso antes que cause defeitos |

A manutenção evolutiva também é chamada de **perfectiva** em muitos livros. Cada mudança repete, em escala menor, o caminho inteiro: entender, projetar, programar e verificar.

### Atividades de apoio

Algumas atividades não pertencem a uma fase. Elas acompanham o projeto todo:

- **Gerência de projeto**: planejar, estimar, acompanhar prazos e tratar riscos.
- **Gerência de configuração**: controlar versões do código e dos documentos e saber qual versão está em uso.
- **Garantia da qualidade**: definir padrões e conferir se o próprio processo está sendo seguido.
- **Documentação**: registrar o que será necessário para usar, operar e manter o sistema.

### Um processo descrito por completo

Dizer "a gente testa antes de entregar" descreve pouco. Uma atividade fica clara quando você informa seis elementos:

| Elemento            | Exemplo: revisão de código                        |
| ------------------- | ------------------------------------------------- |
| Entrada             | Alteração pronta, com testes passando             |
| Responsável         | Uma pessoa da equipe que não escreveu a alteração |
| Passos              | Ler, comentar, pedir ajustes ou aprovar           |
| Saída               | Alteração aprovada e integrada                    |
| Condição de início  | Os testes automáticos passaram                    |
| Condição de término | Todos os comentários foram resolvidos             |

Com isso, uma pessoa nova sabe o que fazer, e a equipe tem o que discutir quando algo falha.

### As atividades nos modelos

Na cascata, cada atividade ocupa um período longo e acontece, em princípio, uma vez. No desenvolvimento em ciclos, todas aparecem em cada ciclo, em porções menores:

```text
Cascata:  EEEEE PPPPP IIIII VVVVV
Ciclos:   EPIV  EPIV  EPIV  EPIV  EPIV
```

As letras são especificação, projeto, implementação e validação. Trabalhar em ciclos **não elimina** nenhuma atividade. Só muda o tamanho e a frequência.

## Erros comuns

### Deixar os testes para o fim

Quando o prazo aperta, a última atividade é a primeira a ser cortada. Além disso, um engano de especificação encontrado no teste final obriga a refazer projeto e código. Verifique em cada etapa: revise requisitos, revise código e teste cada parte assim que ela ficar pronta.

### Confundir verificação com validação

"Está tudo de acordo com o documento, logo o cliente vai gostar." O documento pode estar errado. Além de comparar com a especificação, coloque o sistema na frente de quem vai usá-lo.

### Pular o projeto porque a mudança é pequena

O cancelamento parecia um botão. Sem pensar no estorno e no estoque, o pedido some da tela e o dinheiro não volta. Projetar não exige um documento longo. Para mudanças pequenas, dez minutos de conversa e um rascunho podem bastar.

### Chamar toda manutenção de correção de defeito

Se um pedido novo é registrado como defeito, parece que a equipe erra muito, e ninguém percebe que o produto está crescendo. Classifique as demandas: isso muda a prioridade, o orçamento e a conversa com o cliente.

## No dia a dia das empresas

**Uma tarefa atravessa todas as atividades.** Em um quadro de tarefas, o cartão "cancelar pedido" passa por colunas como "a definir", "em desenvolvimento", "em revisão", "em teste" e "em produção". As colunas são o processo da equipe desenhado na parede.

**Correção urgente.** O site caiu em um sábado. A equipe corrige o problema com um caminho mais curto, mas ainda registra a alteração, pede que outra pessoa a revise e publica pelo procedimento normal. Na segunda-feira, investiga a causa e cria um teste para que o defeito não volte.

**Contrato de manutenção.** Uma empresa cobra a correção de defeitos de um jeito e as novas funções de outro. Saber classificar cada pedido evita discussão, e a especificação registrada mostra o que havia sido combinado.
