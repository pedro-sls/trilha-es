---
title: Especificação e documentação textual e visual de processos
summary: Como combinar diagrama, texto, regras e responsabilidades em uma documentação curta, consistente e fácil de manter.
estimatedMinutes: 50
requires:
  - gestao-de-processos-de-negocio/bpmn-elementos-essenciais
references:
  - author: "VALLE, Rogério; BARBARÁ, Saulo (Org.)"
    title: "Análise e modelagem de processos de negócios: foco na notação BPMN (Business Process Modeling Notation)"
    publisher: "Atlas"
    year: 2016
  - author: "BALDAM, Roquemar et al."
    title: "Gerenciamento de processos de negócios: BPM – Business Process Management"
    publisher: "Érica"
    year: 2014
  - author: "CRUZ, Tadeu"
    title: "Manual para gerenciamento de processos de negócio: metodologia DOMP: documentação, organização e melhoria de processos"
    publisher: "Atlas"
    year: 2015
---

## Explicação

O diagrama da devolução de produtos mostra a tarefa "Avaliar item" e, depois dela, a pergunta "Devolução aceita?". Uma funcionária nova olha para o desenho e pergunta: aceita segundo qual critério? Em quanto tempo? E se o cliente perdeu a nota? O desenho está correto e não responde, porque não é esse o papel dele.

**Especificar** um processo é descrevê-lo com precisão suficiente para que outra pessoa o execute, audite ou automatize sem perguntar ao autor. Para isso, texto e desenho se dividem:

| Informação                             | Melhor lugar                |
| -------------------------------------- | --------------------------- |
| Ordem, paralelismo, desvios, passagens | diagrama                    |
| Critérios de decisão                   | tabela de regras            |
| Passo a passo de uma tarefa            | texto numerado              |
| Quem executa, aprova e é avisado       | matriz de responsabilidades |
| Campos, formatos, validações           | tabela de dados             |
| Objetivo, limites, indicadores         | ficha do processo           |

O critério é evitar a repetição. Se o prazo aparece no desenho, no texto e na ficha, um dia os três serão diferentes. Escolha um lugar e aponte para ele nos demais.

### A ficha do processo

É a primeira página. Exemplo:

| Campo     | Conteúdo                                                             |
| --------- | -------------------------------------------------------------------- |
| Nome      | Devolver produto                                                     |
| Objetivo  | Resolver o pedido de devolução com restituição ou recusa justificada |
| Dono      | Coordenação de atendimento                                           |
| Início    | Pedido de devolução recebido                                         |
| Fins      | Valor restituído; devolução recusada                                 |
| Entradas  | Pedido, nota fiscal, produto                                         |
| Saídas    | Comprovante de restituição ou justificativa da recusa                |
| Indicador | Percentual de pedidos resolvidos em até 5 dias úteis                 |
| Versão    | 1.2, com data e autor da última mudança                              |

### A descrição de cada tarefa

Use sempre o mesmo formato, para que o leitor saiba onde procurar:

> **T3. Avaliar item**
>
> **Executor:** estoque. **Prazo:** 1 dia útil após a chegada.
>
> **Entrada:** produto e pedido. **Saída:** laudo preenchido.
>
> **Passos:**
>
> 1. Localizar o pedido pelo número na etiqueta.
> 2. Conferir se o item é o mesmo da nota fiscal.
> 3. Registrar o estado do item conforme a regra RN02.
> 4. Concluir o laudo.
>
> **Exceção:** se o item não corresponder à nota, registrar "divergente" e avisar o atendimento.

O identificador T3 é o mesmo do diagrama. É ele que une texto e desenho.

Frases de instrução têm um verbo de ação, uma pessoa responsável e um resultado verificável. Compare: "O item deverá ser devidamente analisado" e "O estoque compara o item com a nota e registra o estado no laudo". Só a segunda pode ser cobrada.

Quando a descrição de como executar uma tarefa vira um documento próprio, recebe em muitas empresas o nome de **POP**, procedimento operacional padrão.

### Regras de negócio em separado

Uma **regra de negócio** é uma condição ou restrição definida pela organização ou pela lei. Escreva cada uma com identificador e, quando houver combinação de condições, use uma **tabela de decisão**. Regra RN02, hipotética, de uma loja:

| Dentro do prazo? | Item com defeito? | Sinais de uso? | Decisão                     |
| ---------------- | ----------------- | -------------- | --------------------------- |
| sim              | sim               | qualquer       | aceitar e restituir o frete |
| sim              | não               | não            | aceitar                     |
| sim              | não               | sim            | recusar                     |
| não              | qualquer          | qualquer       | encaminhar à coordenação    |

Para conferir se a tabela está completa, conte as combinações. Três perguntas de sim ou não geram $$2^3 = 8$$. As linhas cobrem, na ordem, 2, 1, 1 e 4 combinações, que somam 8. Nenhum caso ficou de fora e nenhum aparece duas vezes.

A tabela separada tem outra vantagem: a regra muda sem mexer no diagrama. Em um caso real, a empresa ainda precisa conferir se a regra respeita a legislação do consumidor.

### Matriz de responsabilidades

A matriz **RACI** cruza tarefas e papéis com quatro letras:

- **R** (_responsible_): executa.
- **A** (_accountable_): responde pelo resultado. Há exatamente um por tarefa.
- **C** (_consulted_): opina antes.
- **I** (_informed_): é avisado depois.

| Tarefa           | Atendimento | Estoque | Financeiro | Coordenação |
| ---------------- | ----------- | ------- | ---------- | ----------- |
| Registrar pedido | R           | I       |            | A           |
| Avaliar item     | I           | R       |            | A           |
| Restituir valor  | I           |         | R, A       | I           |

A mesma pessoa pode acumular R e A. A raia do diagrama já mostra o R. A matriz acrescenta quem responde, opina e é avisado.

### Uniformidade no diagrama

Combine convenções antes de desenhar em grupo:

- tarefas com verbo no infinitivo e objeto; eventos com o fato no particípio, como "Pedido recebido";
- gateways de decisão com pergunta, e respostas nas saídas;
- leitura da esquerda para a direita, com poucas linhas cruzadas;
- diagrama em uma página; o que não couber vira subprocesso;
- o mesmo termo em todo lugar: se é "cliente" no texto, não é "comprador" no desenho.

Um **glossário** curto resolve o último item.

### Manter viva

Documentação desatualizada engana mais do que a falta dela. Defina quem atualiza, registre a versão e o motivo da mudança e marque uma data de revisão. Guarde o arquivo editável, e não só a imagem.

Para validar, entregue o documento a alguém que não participou e peça que trate um caso real seguindo só o que está escrito. Cada pergunta dessa pessoa é um defeito a corrigir.

## Erros comuns

### Repetir o diagrama em prosa

"Depois da tarefa A vem a tarefa B, depois vem um gateway" não acrescenta nada e dobra o trabalho de manutenção. O texto deve dizer o que o desenho não mostra: critérios, prazos, exceções.

### Colocar dois "A" na mesma tarefa

Quando duas pessoas respondem, cada uma supõe que a outra cuidou. Escolha uma e marque a outra como consultada ou informada.

### Esconder regras dentro do texto

"O estoque avalia, lembrando que itens usados não são aceitos, salvo defeito" mistura regra e instrução. Quem precisa mudar a regra não a encontra. Dê a ela um identificador e um lugar.

### Escrever para impressionar

Voz passiva e palavras como "devidamente" e "oportunamente" escondem quem faz e quando. Troque por sujeito, verbo e prazo.

## No dia a dia das empresas

**Procedimento de incidente.** Às três da manhã, quem está de plantão precisa saber o que fazer quando o sistema cai. Um texto numerado, com comandos e critério para chamar outra pessoa, vale mais do que dez páginas de explicação.

**Regras que viram testes.** A tabela de decisão entregue pela área de negócio é transformada em casos de teste, um para cada linha. Quando a regra muda, a equipe sabe quais testes revisar.

**Auditoria.** Um cliente pede provas de que toda mudança em produção é aprovada por alguém diferente do autor. O processo documentado, com versões e responsáveis, aponta onde está o registro de cada aprovação.
