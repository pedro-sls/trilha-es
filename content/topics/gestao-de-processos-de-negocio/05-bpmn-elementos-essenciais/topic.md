---
title: "Linguagem visual de modelagem: elementos essenciais"
summary: Como ler e construir diagramas BPMN com eventos, atividades, gateways, fluxos, piscinas e raias.
estimatedMinutes: 60
requires:
  - gestao-de-processos-de-negocio/introducao-a-modelagem
references:
  - author: "OBJECT MANAGEMENT GROUP"
    title: "Business Process Model and Notation (BPMN) specification, version 2.0.2"
    year: 2014
  - author: "SILVER, B."
    title: "BPMN method and style with BPMN implementer's guide: a structured approach for business process modeling and implementation using BPMN 2"
    publisher: "Cody-Cassidy Press"
    year: 2011
  - author: "VALLE, Rogério; BARBARÁ, Saulo (Org.)"
    title: "Análise e modelagem de processos de negócios: foco na notação BPMN (Business Process Modeling Notation)"
    publisher: "Atlas"
    year: 2016
---

## Explicação

Um pedido chega, alguém confere o estoque e, ao mesmo tempo, o financeiro cobra. Em um desenho livre, duas setas saindo da mesma caixa podem querer dizer "faça as duas coisas" ou "escolha uma". Quem executa entende de um jeito, quem programa, de outro. A **BPMN** elimina essa dúvida: cada símbolo tem um significado definido em uma especificação pública do Object Management Group, a versão 2.0.2.

A notação tem muitas variações de símbolos, mas um grupo pequeno resolve a maior parte dos diagramas. Os elementos se dividem em cinco categorias: objetos de fluxo, dados, objetos de conexão, raias e artefatos.

### Um modelo mental: a ficha

Imagine uma **ficha** (_token_) que nasce no evento de início e percorre as setas. Cada atividade segura a ficha enquanto executa. Os gateways escolhem, multiplicam ou reúnem fichas. O processo termina quando todas as fichas foram consumidas por eventos de fim. A ficha não aparece no diagrama, mas acompanhá-la com o dedo é a melhor forma de achar erros.

### Eventos: algo que acontece

Eventos são círculos. A borda indica a posição:

| Evento        | Borda       | Exemplo            |
| ------------- | ----------- | ------------------ |
| Início        | fina        | Pedido recebido    |
| Intermediário | linha dupla | Pagamento recebido |
| Fim           | grossa      | Pedido entregue    |

Um ícone no interior indica o tipo. Os dois mais usados são o **envelope** (mensagem) e o **relógio** (tempo). Um início com relógio, por exemplo, representa "toda segunda-feira às 8h". Sem ícone, o evento não especifica o gatilho.

Use um evento de fim para cada resultado diferente e dê nome a cada um: "Pedido entregue", "Pedido recusado".

### Atividades: trabalho realizado

Atividades são retângulos de cantos arredondados. Há duas formas:

- **Tarefa**: trabalho que não será detalhado neste modelo.
- **Subprocesso**: atividade com um processo dentro. Recolhido, mostra um **+** na base.

Um ícone no canto diz quem ou o que executa a tarefa:

| Tipo             | Ícone               | Quando usar                                                |
| ---------------- | ------------------- | ---------------------------------------------------------- |
| Usuário          | pessoa              | alguém executa com apoio de um sistema                     |
| Manual           | mão                 | alguém executa sem apoio do sistema de processos           |
| Serviço          | engrenagens         | um sistema executa sozinho                                 |
| Envio            | envelope preenchido | envia uma mensagem a outro participante                    |
| Recebimento      | envelope vazio      | espera uma mensagem de outro participante                  |
| Regra de negócio | tabela              | aplica regras e obtém uma decisão                          |
| Script           | folha com texto     | o próprio sistema de processos executa um trecho de código |

### Gateways: controle do caminho

Gateways são losangos. Eles não executam trabalho nem tomam decisões por conta própria: encaminham fichas.

| Gateway   | Marcador   | Ao dividir                                  | Ao reunir                               |
| --------- | ---------- | ------------------------------------------- | --------------------------------------- |
| Exclusivo | X ou vazio | segue **um** caminho                        | deixa passar cada ficha que chega       |
| Paralelo  | +          | segue **todos** os caminhos, sem condição   | espera uma ficha de **cada** entrada    |
| Inclusivo | círculo    | segue **um ou mais**, conforme as condições | espera as fichas que ainda podem chegar |

O exclusivo pode aparecer com ou sem o X. Escolha uma forma e mantenha-a no diagrama inteiro.

Nomeie o exclusivo com uma pergunta e escreva as respostas nas saídas: "Há estoque?", com "sim" e "não". Uma saída pode ser marcada como **fluxo padrão**, com um pequeno traço cortando a seta no começo. Ela é seguida quando nenhuma outra condição vale. O paralelo não tem pergunta, pois nada é decidido.

### Conexões

| Conexão            | Desenho                                         | Uso                                        |
| ------------------ | ----------------------------------------------- | ------------------------------------------ |
| Fluxo de sequência | linha contínua, seta preenchida                 | ordem entre elementos da **mesma** piscina |
| Fluxo de mensagem  | linha tracejada, círculo no início e seta vazia | comunicação entre piscinas **diferentes**  |
| Associação         | linha pontilhada                                | liga uma anotação a um elemento            |

A regra mais importante: fluxo de sequência não atravessa a borda de uma piscina, e fluxo de mensagem não liga elementos da mesma piscina.

### Piscinas e raias

A **piscina** (_pool_) representa um participante: uma empresa, um cliente. A **raia** (_lane_) divide a piscina, em geral por papel ou setor. Setores da mesma empresa que executam o mesmo processo ficam em raias, e não em piscinas separadas.

Quando você não conhece ou não quer mostrar o processo do outro participante, desenhe a piscina dele vazia. É a **caixa-preta**: as mensagens chegam à borda dela.

### Dados e anotações

O **objeto de dados** (folha com o canto dobrado) mostra um documento que circula. O **depósito de dados** (cilindro) mostra informação que permanece depois do fim do processo, como um cadastro. A **anotação** acrescenta um comentário. Nenhum deles altera o caminho da ficha.

### Exemplo completo

Piscina "Loja", com as raias Vendas e Depósito. Piscina "Cliente", caixa-preta.

| Id  | Elemento                                 | Raia     | Próximo          |
| --- | ---------------------------------------- | -------- | ---------------- |
| E1  | Início de mensagem: Pedido recebido      | Vendas   | T1               |
| T1  | Tarefa de usuário: Verificar estoque     | Vendas   | G1               |
| G1  | Gateway exclusivo: Há estoque?           | Vendas   | sim: G2; não: T2 |
| T2  | Tarefa de envio: Avisar falta de estoque | Vendas   | F1               |
| F1  | Fim: Pedido recusado                     | Vendas   |                  |
| G2  | Gateway paralelo (divide)                | Vendas   | T3 e T4          |
| T3  | Tarefa de usuário: Emitir nota fiscal    | Vendas   | G3               |
| T4  | Tarefa manual: Embalar produto           | Depósito | G3               |
| G3  | Gateway paralelo (reúne)                 | Depósito | T5               |
| T5  | Tarefa manual: Despachar pedido          | Depósito | F2               |
| F2  | Fim: Pedido despachado                   | Depósito |                  |

Fluxos de mensagem: Cliente → E1 (pedido) e T2 → Cliente (aviso).

Siga a ficha com estoque: E1, T1, G1, G2. Em G2 ela vira duas. T3 e T4 podem terminar em qualquer ordem. G3 espera as duas e solta uma só, que segue até F2. Sem estoque, a ficha vai de G1 a T2 e F1, e nunca chega ao paralelo.

## Erros comuns

### Reunir com paralelo o que foi dividido com exclusivo

O exclusivo solta uma ficha por um só caminho. Um paralelo na reunião espera uma ficha de cada entrada, e a segunda nunca chega. O processo trava, situação chamada de **deadlock**. Reúna com o mesmo tipo usado na divisão.

### Reunir com exclusivo o que foi dividido com paralelo

Aqui ocorre o inverso: cada ficha passa direto, e tudo o que vem depois é executado duas vezes. No exemplo, o pedido seria despachado em dobro. Use o paralelo para sincronizar.

### Colocar o gateway para trabalhar

O losango "Verificar estoque" está errado. Verificar é uma tarefa. O gateway só usa a resposta dela.

### Ligar duas empresas com seta contínua

A loja não controla quando o cliente age, ela só pode enviar e receber mensagens. Entre piscinas, use fluxo de mensagem.

## No dia a dia das empresas

**Integração com outro sistema.** Em uma reunião com a transportadora, o diagrama com duas piscinas mostra exatamente quais mensagens trafegam. Cada fluxo de mensagem vira um item da lista de integrações a construir.

**Defeito encontrado no desenho.** Ao seguir a ficha do processo de cancelamento, a equipe nota que um caminho não chega a nenhum fim. No sistema em produção, era o caso dos pedidos que ficavam para sempre em "processando".
