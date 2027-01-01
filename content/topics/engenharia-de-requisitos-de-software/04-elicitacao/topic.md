---
title: Elicitação de requisitos
summary: Como escolher técnicas para descobrir necessidades, conduzir uma boa entrevista e perceber o que ninguém menciona.
estimatedMinutes: 50
requires:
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

Você entrevista a responsável pelo estoque de uma farmácia. Ela descreve o processo com segurança: o produto chega, é conferido, é registrado e vai para a prateleira. No dia seguinte, você visita o local e vê uma caixa com um bilhete: "não registrar ainda". Ela explica: "Ah, isso é quando a nota vem errada. Acontece toda semana." Por que ela não contou na entrevista? Porque, para ela, é óbvio.

**Elicitar** requisitos é trazer à tona necessidades, inclusive as que ninguém pensa em dizer. A palavra é melhor que "coletar", que dá a ideia de que os requisitos estão prontos, à espera de alguém que os recolha.

### Por que as pessoas não contam tudo

- **Conhecimento tácito**: quem faz algo todos os dias esquece que aquilo precisa ser explicado.
- **Vocabulário**: para o balcão, "cliente" é quem está na loja. Para o financeiro, é quem tem cadastro.
- **Receio**: a pessoa pode temer que o sistema elimine seu trabalho ou exponha uma falha.
- **Imaginação limitada ao que existe**: ela descreve melhorias no processo atual e não sabe que outra forma é possível.

O **modelo de Kano** ajuda a entender o que fica de fora. Ele separa características pelo efeito na satisfação:

| Tipo          | Se estiver presente | Se faltar        | A pessoa menciona?                        |
| ------------- | ------------------- | ---------------- | ----------------------------------------- |
| Básica        | Ninguém nota        | Grande irritação | Raramente, porque a considera óbvia       |
| De desempenho | Quanto mais, melhor | Insatisfação     | Sim, é o que ela pede                     |
| Atrativa      | Surpreende          | Ninguém reclama  | Não, porque não imagina que seja possível |

Na farmácia, respeitar o prazo de validade é básico. Buscar rápido é desempenho. Sugerir a reposição antes de faltar pode ser atrativo. Com o tempo, o que era atrativo vira básico.

### De onde vêm os requisitos

Há três fontes: **pessoas**, **documentos** (formulários, normas, contratos, planilhas) e **sistemas existentes** (telas, relatórios, registros de suporte). Uma planilha cheia de anotações à margem mostra o que o sistema oficial não atende.

### Escolher a técnica

| Técnica               | Boa para                                  | Cuidado                                           |
| --------------------- | ----------------------------------------- | ------------------------------------------------- |
| Entrevista            | Entender motivos, exceções e opiniões     | A pessoa conta o que lembra, e não tudo o que faz |
| Observação            | Ver o trabalho real e os atalhos          | Quem é observado pode mudar o comportamento       |
| Questionário          | Medir algo em muitas pessoas              | Só responde ao que você já soube perguntar        |
| Oficina em grupo      | Resolver divergências e criar visão comum | Vozes fortes dominam se ninguém mediar            |
| Protótipo             | Obter reação a algo concreto              | A conversa pode se prender a cores e detalhes     |
| Análise de documentos | Descobrir regras, campos e termos         | O documento pode não corresponder à prática       |

Combine técnicas, porque uma compensa a outra. Uma sequência que funciona bem: ler documentos para aprender o vocabulário, entrevistar para entender os motivos, observar para ver as exceções e aplicar um questionário para saber quão comuns elas são.

### Preparar e conduzir uma entrevista

**Antes.** Defina o que precisa descobrir, estude o básico do assunto e prepare um roteiro curto. Avise o objetivo e a duração. Peça permissão se quiser gravar.

**Durante.** Comece por perguntas abertas e aproxime o foco. Prefira fatos recentes a opiniões gerais:

| Evite                                  | Prefira                                     | Por quê                                                  |
| -------------------------------------- | ------------------------------------------- | -------------------------------------------------------- |
| Você usaria um aviso de estoque baixo? | Conte a última vez em que faltou um produto | Dizer "usaria" é fácil; o fato mostra o problema         |
| O registro é demorado, não é?          | Como foi o último registro que você fez?    | A primeira pergunta sugere a resposta                    |
| O que o sistema deve ter?              | O que mais toma o seu tempo nesse trabalho? | A pessoa conhece o trabalho, e não o projeto de sistemas |

Quatro perguntas costumam revelar exceções:

- O que acontece quando dá errado?
- Quando foi a última vez que você precisou fazer diferente?
- Você pode me mostrar?
- Quem mais eu deveria ouvir?

Aceite o silêncio. Muitas vezes a informação importante vem depois dele.

**Depois.** Organize as anotações no mesmo dia e envie um resumo: "Entendi que a nota errada impede o registro até o fornecedor corrigir. É isso?" A confirmação já é uma validação.

### Exemplo resolvido: da fala ao requisito

Trecho de entrevista:

> Você: E quando a nota vem errada?
>
> Ela: Eu separo a caixa e ligo para o fornecedor. Se demora, eu anoto no caderno para não esquecer.
>
> Você: O que já aconteceu quando você esqueceu?
>
> Ela: Uma vez o remédio ficou lá, e a gente disse ao cliente que não tinha.

Separe o que foi **dito**, o que você **interpretou** e o que **falta saber**:

- **Fatos**: caixas com nota errada ficam separadas; o controle é em um caderno; já houve venda perdida.
- **Interpretação**: o produto precisa existir no sistema com uma situação intermediária, entre recebido e disponível.
- **A perguntar**: um produto nessa situação pode ser vendido? Quem pode liberá-lo? Que tipos de erro a nota costuma ter?

Requisito candidato: "O sistema deve permitir registrar uma entrada como pendente de correção, com o motivo e a data, e listar as pendências há mais de 2 dias (a confirmar)."

Ele só deixa de ser candidato depois de validado. Repare que a proposta de requisito foi sua, e não dela.

### Ouvir mais de uma pessoa

Uma entrevista mostra um ponto de vista. Compare turnos, lojas e níveis de experiência. Quando duas pessoas descrevem o mesmo processo de forma diferente, não escolha a versão mais bonita: pode haver duas práticas reais, e o sistema terá de lidar com isso ou a empresa terá de unificá-las.

Trate com cuidado o que ouvir. Se alguém contar um atalho que contraria a regra, registre a **prática** sem expor a pessoa. Quem se sente punido para de contar.

## Erros comuns

### Fazer perguntas que já contêm a resposta

"Um relatório diário ajudaria, certo?" Quase todos dirão que sim, e você terá confirmado a própria ideia. Pergunte sobre o que a pessoa faz hoje e deixe a solução para depois.

### Acreditar que o questionário resolve tudo

Ele chega a muita gente, mas não permite perguntar "por quê?". Se a pergunta certa não estava lá, a resposta não aparece. Use entrevistas para descobrir os assuntos e questionários para medi-los.

### Ouvir só o caminho normal

A descrição flui, tudo se encaixa, e você sai satisfeito. As exceções consomem boa parte do desenvolvimento e quase nunca são contadas de forma espontânea. Pergunte por elas e observe o trabalho.

### Anotar a interpretação como se fosse fala

"Ela quer uma tela de pendências" não foi dito. Se a anotação não separa fato de conclusão, a equipe discute semanas depois algo que ninguém pediu. Guarde as frases originais ao lado da sua leitura.

## No dia a dia das empresas

**Um dia no suporte.** Antes de redesenhar uma tela, a equipe lê os chamados dos últimos meses e acompanha alguns atendimentos. Aparecem três dúvidas repetidas que nenhuma reunião havia mencionado.

**Usuário distante.** Em produtos vendidos pela internet, não há um cliente para visitar. A equipe conversa com alguns usuários por vídeo, pede que mostrem a tela enquanto trabalham e compara o que viu com os dados de uso.

**Cliente com pressa.** A pessoa oferece vinte minutos. Vale mais pedir para acompanhar uma tarefa real nesse tempo do que percorrer um roteiro de trinta perguntas.
