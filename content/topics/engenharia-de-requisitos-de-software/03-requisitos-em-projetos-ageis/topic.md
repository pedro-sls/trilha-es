---
title: Requisitos em projetos ágeis
summary: Como manter requisitos em um backlog, dividir histórias grandes, detalhar na hora certa e escrever exemplos com Dado, Quando e Então.
estimatedMinutes: 50
requires:
  - introducao-a-engenharia-de-software/scrum-e-xp
  - engenharia-de-requisitos-de-software/processos-e-atividades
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

O backlog de uma empresa de cursos tem 300 histórias. Algumas têm dois anos, várias se repetem e ninguém sabe por onde começar. No topo está: "Como aluno, quero estudar on-line para aprender." A equipe não consegue estimar, dividir nem testar esse item. Usar o formato de história não bastou.

Projetos ágeis fazem Engenharia de Requisitos continuamente. O desafio é ter detalhe suficiente **para agora** sem gastar esforço com o que talvez nunca seja feito.

### Detalhe na hora certa

Pense no backlog como uma estrada vista do carro: o que está perto aparece nítido, e o que está longe, borrado.

| Distância      | Forma                             | Exemplo                              |
| -------------- | --------------------------------- | ------------------------------------ |
| Próximo ciclo  | História pequena, com critérios   | Retomar a aula do ponto em que parei |
| Próximos meses | História maior, sem muito detalhe | Acompanhar meu progresso no curso    |
| Mais adiante   | **Épico**, um assunto amplo       | Certificados                         |

Um épico é grande demais para um ciclo e será dividido quando se aproximar. Detalhar os certificados hoje seria apostar em informações que ainda vão mudar.

O trabalho de aproximar o foco se chama **refinamento**: a equipe e a pessoa de produto esclarecem, dividem e estimam os próximos itens. Muitos times combinam uma **definição de preparado**, uma lista curta do que um item precisa ter para entrar em um ciclo, como objetivo claro, critérios de aceite e dependências conhecidas. Ela não faz parte do Guia do Scrum e deve servir de ajuda, e não de barreira burocrática.

### Cartão, conversa e confirmação

Uma história tem três partes. O **cartão** é a frase curta. A **conversa** é onde surgem os detalhes. A **confirmação** são os critérios de aceite. Quando se guarda só o cartão, a conversa se perde, e cada pessoa preenche as lacunas de um jeito.

### Avaliar histórias com INVEST

INVEST é um conjunto de seis qualidades, cujas iniciais vêm do inglês:

| Letra | Qualidade    | Pergunta                                  |
| ----- | ------------ | ----------------------------------------- |
| I     | Independente | Pode ser feita sem esperar muitas outras? |
| N     | Negociável   | Deixa espaço para discutir a solução?     |
| V     | Valiosa      | Faz diferença para um usuário ou cliente? |
| E     | Estimável    | A equipe entende o bastante para estimar? |
| S     | Pequena      | Cabe com folga em um ciclo?               |
| T     | Testável     | Dá para dizer com clareza se está pronta? |

"Como desenvolvedor, quero criar a tabela de aulas" falha em V: ninguém usa uma tabela. Ela deve ser uma tarefa dentro de uma história que entregue algo.

### Dividir sem perder o valor

Considere a história "Como aluno, quero assistir às aulas em vídeo". Há várias maneiras de dividi-la em fatias úteis:

| Critério de divisão      | Primeira fatia                             | Depois                                     |
| ------------------------ | ------------------------------------------ | ------------------------------------------ |
| Passos do fluxo          | Escolher a aula e assistir                 | Marcar como concluída, ir para a próxima   |
| Regras                   | Aulas liberadas para todos os matriculados | Aulas liberadas conforme a data            |
| Variações de dados       | Vídeo                                      | Vídeo com legendas, áudio                  |
| Caminho comum e exceções | Reproduzir com conexão boa                 | Reduzir a qualidade quando a conexão piora |

Dividir por camada, como "a tela" e "o banco", não gera histórias valiosas.

Quando não se sabe como fazer, a equipe pode reservar um tempo fixo para investigar, por exemplo dois dias para comparar serviços de vídeo. Essa pesquisa é conhecida como _spike_, e o resultado dela é conhecimento para estimar a história.

### Mapa de histórias

Uma lista única esconde a visão do todo. O **mapa de histórias** a organiza em duas dimensões. Na horizontal, as etapas da jornada do usuário. Na vertical, as histórias de cada etapa, das essenciais para as opcionais:

```text
Jornada:    Encontrar curso   Matricular-se      Assistir           Comprovar
            ---------------   ----------------   ----------------   -----------------
Entrega 1   Ver lista         Pagar por Pix      Ver o vídeo        (manual, e-mail)
            ---------------   ----------------   ----------------   -----------------
Entrega 2   Buscar por tema   Pagar com cartão   Retomar a aula     Baixar certificado
            ---------------   ----------------   ----------------   -----------------
Entrega 3   Recomendações     Usar cupom         Baixar material    Validar certificado
```

A primeira linha é uma jornada completa, embora simples. Sem o mapa, seria fácil gastar a primeira entrega aperfeiçoando a busca e não ter como assistir à aula.

### Exemplos com Dado, Quando e Então

Critérios em lista funcionam bem para regras simples. Quando há condições, um **exemplo concreto** evita mal-entendidos. Um formato popular descreve a situação inicial, a ação e o resultado:

```text
Cenário: retomar uma aula interrompida
  Dado que assisti a 12 minutos de uma aula de 30 minutos
  Quando abro essa aula novamente
  Então o vídeo começa em 12 minutos

Cenário: aula praticamente concluída
  Dado que assisti a 29 minutos e 30 segundos de uma aula de 30 minutos
  Quando abro essa aula novamente
  Então o vídeo começa do início
```

O segundo cenário nasceu de uma pergunta: retomar nos últimos segundos faz sentido? Exemplos provocam esse tipo de conversa. Cada um pode virar um teste, inclusive automático, com ferramentas que leem esse formato.

Prefira descrever o **comportamento**. "Quando clico no botão azul do canto" quebra assim que a tela mudar.

### E os requisitos não funcionais?

Eles não se encaixam bem no formato de história e, por isso, são esquecidos. Há três lugares para eles:

- **em uma história**, como critério, se valem só para ela: "a aula começa a tocar em até 3 segundos";
- **na Definição de Pronto**, se valem para todas: "toda tela pode ser usada só com o teclado";
- **como item próprio do backlog**, se exigem trabalho específico: "suportar 2 mil alunos assistindo ao mesmo tempo".

## Erros comuns

### Usar o formato sem um usuário de verdade

"Como sistema, quero validar o CPF para que ele seja válido." O sistema não quer nada. Descubra quem se beneficia: "Como atendente, quero ser avisado de um CPF inválido ao digitá-lo para corrigir com o cliente ainda no balcão."

### Detalhar o backlog inteiro no início

São semanas de trabalho em itens que mudarão ou sairão da lista. Detalhe os próximos e deixe os demais como épicos. Apague sem medo o que ninguém pede há muito tempo. Se for importante, voltará.

### Aceitar histórias grandes porque "está quase"

Uma história que atravessa três ciclos não mostra progresso nem recebe retorno. Se o time não consegue terminá-la com folga em um ciclo, divida-a pelos critérios da tabela.

### Escrever critérios que repetem a história

"História: cancelar matrícula. Critério: o aluno consegue cancelar a matrícula." Não acrescenta nada. O critério deve tratar do que geraria dúvida: até quando, o que ocorre com o pagamento, o que o aluno vê depois.

## No dia a dia das empresas

**Refinamento semanal.** Uma hora por semana, o time examina os itens dos próximos ciclos. Quando uma história gera dez minutos de perguntas sem resposta, ela não entra, e alguém sai com a tarefa de descobrir o que falta.

**Cenário que vira teste.** A pessoa de testes escreve os exemplos junto com o produto, antes do código. Quem programa já sabe o que será verificado, e a discussão "isso é defeito ou é assim mesmo?" diminui.

**Documentação que sobra.** Histórias concluídas contam mudanças, e não o estado atual do sistema. Times maduros mantêm, fora do backlog, um texto curto com as regras em vigor para quem precisar consultá-las.
