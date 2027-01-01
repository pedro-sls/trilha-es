---
title: Dos requisitos ao projeto
summary: Como transformar requisitos em classes, interações e decisões de arquitetura e como o projeto devolve perguntas aos requisitos.
estimatedMinutes: 55
requires:
  - introducao-a-engenharia-de-software/modelagem-de-software
  - introducao-a-engenharia-de-software/arquitetura-de-software
  - engenharia-de-requisitos-de-software/especificacao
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

A especificação de uma oficina mecânica está aprovada: abrir ordem de serviço, incluir peças, pedir autorização ao cliente, calcular o total. Na segunda-feira, alguém precisa decidir quais classes criar, quem calcula o total e o que acontece se a internet cair. Nada disso está no documento, e nem deveria estar. Mas cada resposta precisa vir dele.

O **projeto de software** decide como o sistema será construído para atender aos requisitos. A passagem de um para o outro não é automática: os mesmos requisitos admitem projetos diferentes.

### O que se decide no projeto

| Nível                 | Decisão                           | Na oficina                                            |
| --------------------- | --------------------------------- | ----------------------------------------------------- |
| Arquitetura           | Partes principais e comunicação   | Aplicação web com servidor central                    |
| Dados                 | O que guardar e com que ligações  | A ordem guarda o preço da peça no momento da inclusão |
| Interfaces            | Como pessoas e sistemas interagem | O cliente autoriza por um link recebido no celular    |
| Componentes e classes | Responsabilidades de cada parte   | A ordem de serviço calcula o próprio total            |

A decisão sobre o preço mostra a ligação com o requisito. Se a ordem consultasse sempre o preço atual, um reajuste mudaria orçamentos já autorizados pelo cliente.

### Ida e volta

Costuma-se imaginar uma seta única, dos requisitos para o projeto. Na prática, os dois avançam juntos. O requisito diz: "O cliente deve autorizar o orçamento." Ao projetar, surgem perguntas: ele pode autorizar só uma parte? O orçamento vence? As respostas voltam para os requisitos.

O projeto também mostra o custo. "Mostrar a localização do mecânico em tempo real" pode exigir uma estrutura que a oficina não quer pagar. Com essa informação, o requisito é renegociado.

### Do texto às classes

Um ponto de partida é grifar no texto os **substantivos**, candidatos a classes e atributos, e os **verbos**, candidatos a operações:

> Quando o **mecânico** inclui uma **peça** ou um **serviço** na **ordem de serviço**, o sistema recalcula o **total**. O **cliente** autoriza a ordem antes do início da execução.

Depois, filtre:

- **ordem de serviço**, **cliente**, **peça** e **serviço** têm dados próprios e ficam;
- **mecânico** fica se for preciso saber quem fez o quê;
- **total** é um valor calculado, e não uma classe;
- **sistema** é o que estamos construindo, e não um conceito dentro dele.

Falta algo que o texto não menciona. A mesma peça aparece em muitas ordens, cada vez com uma quantidade e um preço. Esses dados não pertencem à peça nem à ordem, e sim à ligação entre elas. Surge a classe **Item**:

```text
+-----------+ 1     * +------------------+ 1     * +----------------+ *    1 +-------------+
|  Cliente  |---------| Ordem de serviço |---------|      Item      |--------|  Produto    |
+-----------+         +------------------+         +----------------+        +-------------+
| nome      |         | número           |         | quantidade     |        | descrição   |
| telefone  |         | situação         |         | preço cobrado  |        | preço atual |
+-----------+         +------------------+         +----------------+        +-------------+
                      | incluir item     |         | subtotal       |
                      | total            |         +----------------+
                      | autorizar        |
                      +------------------+
```

Peças e serviços foram reunidos em `Produto`, porque o texto os trata do mesmo jeito. Se depois for preciso controlar o estoque só das peças, a separação voltará a fazer sentido.

A análise de substantivos é um começo. Ela não encontra conceitos implícitos, como `Item`, e sugere outros inúteis.

### Quem faz o quê

Uma boa orientação é dar a responsabilidade a quem tem os dados. O `Item` conhece quantidade e preço, então calcula o subtotal. A ordem conhece seus itens, então soma. O diagrama de sequência testa essa divisão:

```text
Mecânico            Tela                Ordem             Item
   |                  |                   |                 |
   |--inclui peça---->|                   |                 |
   |                  |--incluir item---->|                 |
   |                  |                   |--cria---------->|
   |                  |                   |--subtotal------>|
   |                  |                   |<--valor---------|
   |                  |<--novo total------|                 |
   |<--mostra total---|                   |                 |
```

E se a ordem já estiver autorizada? O requisito não diz. Permitir a inclusão mudaria o valor que o cliente aceitou. A pergunta volta para a oficina, e a resposta pode gerar um requisito novo: "Ao incluir um item em uma ordem autorizada, o sistema deve voltar a situação para `aguardando autorização`."

### Requisitos não funcionais moldam a arquitetura

Funções podem ser acrescentadas aos poucos. Qualidades, em geral, dependem da estrutura inteira:

| Requisito                                                            | Consequência possível no projeto                                 |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- |
| O mecânico registra peças mesmo sem internet                         | Guardar dados no aparelho, sincronizar depois e tratar conflitos |
| O cliente só vê as próprias ordens                                   | Verificar a permissão no servidor a cada consulta                |
| Será possível trocar o serviço que envia mensagens                   | Isolar o envio atrás de uma interface                            |
| O histórico de alterações deve ser guardado por 5 anos (a confirmar) | Registrar mudanças em vez de sobrescrever valores                |

O primeiro item é o mais caro. Descobri-lo depois de pronto poderia significar refazer boa parte do sistema. Por isso, leve cedo à conversa as qualidades que mudam a estrutura.

Também há conflitos. Mais verificações de segurança podem aumentar o tempo de resposta. O projeto busca um equilíbrio, e os requisitos dizem até onde se pode ceder.

### Manter a ligação

Para cada decisão importante, anote o requisito que a motivou. Uma tabela pequena já ajuda:

| Requisito                        | Elemento do projeto                | Verificação                             |
| -------------------------------- | ---------------------------------- | --------------------------------------- |
| RF-03 Calcular total             | `Ordem.total` e `Item.subtotal`    | Ordem com 2 itens soma os subtotais     |
| RF-05 Preservar o preço orçado   | Atributo `preço cobrado` em `Item` | Reajuste do produto não altera a ordem  |
| RNF-01 Isolamento entre clientes | Verificação de acesso no servidor  | Cliente A não abre a ordem do cliente B |

A tabela mostra dois tipos de problema: requisito sem elemento é algo esquecido, e elemento sem requisito pode ser algo desnecessário.

## Erros comuns

### Levar decisões de projeto para dentro dos requisitos

"O sistema deve usar uma tabela `itens` com chave numérica." O projetista perde a liberdade de escolher algo melhor, e o cliente aprova o que não entende. Há exceções legítimas: se a empresa já exige uma tecnologia, isso é uma **restrição**, e deve ser registrada como tal.

### Transformar cada substantivo em classe

`Total`, `Sistema` e `Data` viram classes sem comportamento nem dados próprios, e o diagrama incha. Pergunte que informações a classe guarda e que responsabilidade ela tem. Sem resposta, é provável que seja um atributo.

### Preencher a lacuna por conta própria

Quem projeta percebe que falta uma regra e escolhe a que lhe parece lógica. A decisão fica escondida no código. Pergunte. Se não houver resposta a tempo, registre a suposição em um lugar que os interessados vejam.

### Projetar para tudo o que talvez aconteça

"Um dia pode haver oficinas em vários países." Moedas, idiomas e fusos entram no projeto sem requisito nenhum, e cada tela fica mais lenta de construir. Projete para as necessidades conhecidas e isole os pontos em que a mudança é provável.

## No dia a dia das empresas

**Pergunta que surge ao programar.** A pessoa chega ao caso não previsto, consulta a responsável pelo produto e registra a resposta na tarefa. Uma troca de mensagens de cinco minutos evita uma regra inventada.

**Modo sem conexão pedido no fim.** Um cliente avisa, às vésperas da entrega, que os técnicos trabalham em subsolos sem sinal. O que seria uma decisão inicial vira um projeto à parte. As equipes que passaram por isso incluem a pergunta no primeiro roteiro.

**Revisão de projeto.** Antes de uma função grande, a autora apresenta um desenho curto a dois colegas, com os requisitos ao lado. Eles procuram requisitos sem resposta e partes sem motivo.
