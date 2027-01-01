---
title: Introdução à modelagem de processos de negócio
summary: Para que serve um modelo de processo, como escolher o nível de detalhe e como passar do relato das pessoas ao desenho.
estimatedMinutes: 45
requires:
  - gestao-de-processos-de-negocio/engenharia-de-processos
references:
  - author: "DUMAS, Marlon et al. (Ed.)"
    title: "Fundamentals of business process management"
    publisher: "Springer"
    year: 2018
  - author: "VALLE, Rogério; BARBARÁ, Saulo (Org.)"
    title: "Análise e modelagem de processos de negócios: foco na notação BPMN (Business Process Modeling Notation)"
    publisher: "Atlas"
    year: 2016
  - author: "BALDAM, Roquemar et al."
    title: "Gerenciamento de processos de negócios: BPM – Business Process Management"
    publisher: "Érica"
    year: 2014
---

## Explicação

Pergunte a três pessoas da mesma empresa como uma compra é aprovada. Você ouvirá três versões. A primeira pula a cotação porque "isso é óbvio". A segunda descreve a regra de dois anos atrás. A terceira conta só a parte dela. Enquanto a conversa for só falada, ninguém nota a diferença. Quando alguém desenha o caminho em um quadro, as três apontam para o mesmo lugar e dizem: "não é assim".

Um **modelo de processo** é uma representação simplificada de um processo, feita para um propósito. **Modelar** é construir essa representação. O desenho é a parte visível. O valor vem das divergências que ele revela.

### Todo modelo omite algo

Um mapa do metrô não mostra ruas, e por isso serve para quem anda de metrô. Com processos acontece o mesmo. Antes de desenhar, responda a três perguntas:

1. **Para quê?** Treinar pessoas, achar atrasos, escrever requisitos ou automatizar?
2. **Para quem?** Diretoria, equipe que executa, desenvolvedores?
3. **De onde até onde?** Que evento começa e quais resultados encerram?

As respostas definem o que entra. Um modelo para automatizar precisa dos dados de cada decisão. Um modelo para a diretoria fica pior com esses dados.

### Dois retratos: as-is e to-be

O modelo **as-is** mostra como o trabalho acontece hoje, incluindo os atalhos e as gambiarras. O modelo **to-be** mostra como deverá acontecer. A distância entre os dois é a lista de mudanças a fazer.

Não pule o as-is quando o processo já existe. É nele que aparecem as razões de cada etapa estranha: a conferência dupla que parece desperdício pode existir por exigência de uma auditoria. Também não gaste meses detalhando o que será substituído. Detalhe o suficiente para entender os problemas.

### Níveis de detalhe

Processos são modelados em camadas, do geral ao específico:

| Nível       | Mostra                                  | Exemplo                                             |
| ----------- | --------------------------------------- | --------------------------------------------------- |
| Mapa        | os processos da empresa e suas ligações | Vender, Entregar, Cobrar                            |
| Processo    | etapas principais, de 5 a 10            | Cotar, Aprovar, Emitir pedido, Receber              |
| Subprocesso | o interior de uma etapa                 | Aprovar: checar orçamento, checar alçada, registrar |
| Instrução   | como executar uma tarefa                | que botão apertar, que campo preencher              |

Um sinal de que você misturou níveis: a atividade "Fechar contrato" ao lado de "Clicar em salvar". A segunda pertence a uma instrução de trabalho, e não ao diagrama.

### Do relato ao modelo

Considere este relato: "Chega a solicitação de compra. Eu vejo se tem orçamento. Se não tiver, devolvo. Tendo, faço três cotações e mando para a gerente. Ela aprova ou não. Aprovado, emito o pedido."

**Passo 1. Marque os limites.** Início: solicitação de compra recebida. Fins: solicitação devolvida, compra recusada, pedido emitido.

**Passo 2. Extraia as atividades**, sempre como verbo no infinitivo e objeto: verificar orçamento, devolver solicitação, cotar preços, avaliar compra, emitir pedido.

**Passo 3. Extraia as decisões** como perguntas: há orçamento? A compra foi aprovada? Uma decisão usa informação produzida por uma atividade anterior. Quem verifica é a atividade, e o ponto de decisão apenas escolhe o caminho.

**Passo 4. Ligue os elementos na ordem.** Uma tabela já é um modelo e revela lacunas antes de qualquer desenho:

| N.º | Elemento                           | Quem     | Próximo                    |
| --- | ---------------------------------- | -------- | -------------------------- |
| 1   | Início: solicitação recebida       | Compras  | 2                          |
| 2   | Verificar orçamento                | Compras  | 3                          |
| 3   | Decisão: há orçamento?             |          | sim: 5; não: 4             |
| 4   | Devolver solicitação               | Compras  | Fim: devolvida             |
| 5   | Cotar preços com três fornecedores | Compras  | 6                          |
| 6   | Avaliar compra                     | Gerência | 7                          |
| 7   | Decisão: compra aprovada?          |          | sim: 8; não: Fim: recusada |
| 8   | Emitir pedido                      | Compras  | Fim: pedido emitido        |

**Passo 5. Pergunte pelas exceções.** E se só dois fornecedores responderem? E se a gerente estiver de férias? Quem avisa o solicitante da recusa? O relato não disse, e a tabela deixou o buraco à vista.

**Passo 6. Valide.** Percorra o modelo em voz alta com quem executa, usando um caso real da semana anterior. "Verificar" é checar se o modelo respeita a notação. "Validar" é checar se ele corresponde à realidade, e só quem vive o processo pode fazer isso.

### Por que uma notação

Setas e caixas livres funcionam em uma reunião. Semanas depois, ninguém lembra se a seta tracejada era um e-mail ou uma exceção. Uma **notação** fixa o significado de cada símbolo. A mais usada para processos de negócio é a **BPMN** (Business Process Model and Notation), mantida pelo Object Management Group. Existem outras, como o fluxograma e o diagrama de atividades da UML. A BPMN terá tópicos próprios, e o raciocínio dos seis passos vale para qualquer uma.

### Critérios de um bom modelo

- **Correto**: segue as regras da notação.
- **Fiel**: descreve o que acontece, inclusive o que incomoda.
- **Completo para o propósito**: todo caminho chega a um fim.
- **Legível**: cabe em uma página, tem nomes uniformes e fluxo da esquerda para a direita.

## Erros comuns

### Modelar o que deveria acontecer e chamar de as-is

Quem é entrevistado tende a contar a regra oficial. O modelo fica bonito e não explica os atrasos. Peça casos concretos: "me mostre a última solicitação que você tratou, passo a passo".

### Dar nomes vagos às atividades

"Financeiro", "Processamento" e "Sistema" não dizem o que é feito. Use verbo e objeto: "Conferir nota fiscal". Se for difícil achar o verbo, talvez não seja uma atividade.

### Desenhar só o caminho feliz

O modelo em que tudo é aprovado omite recusas, faltas de documento e prazos vencidos, que concentram o trabalho manual. Para cada atividade, pergunte o que acontece se ela não puder ser concluída.

### Detalhar tudo igualmente

Um diagrama com 80 caixas ninguém lê. Agrupe etapas em subprocessos e detalhe apenas os trechos que o propósito exige.

## No dia a dia das empresas

**Levantamento de um sistema novo.** A equipe de desenvolvimento modela com o cliente o processo de matrícula de uma escola. Na validação, a secretária diz que metade das matrículas chega por telefone. O escopo, que previa só um formulário no site, muda antes de existir código.

**Substituição de quem conhece tudo.** Uma única pessoa sabe como a versão é publicada em produção. O modelo do processo, conferido durante uma publicação real, permite que outras assumam a tarefa e mostra dois passos que só existiam na memória dela.
