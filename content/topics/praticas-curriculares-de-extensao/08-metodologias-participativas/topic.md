---
title: Metodologias participativas em Engenharia de Software
summary: Como planejar oficinas, priorizar com a comunidade e trabalhar em ciclos curtos em que as pessoas influenciam o software.
estimatedMinutes: 50
requires:
  - praticas-curriculares-de-extensao/procedimentos-da-pratica-extensionista
references:
  - author: "ARAÚJO FILHO, T.; THIOLLENT, M. J."
    title: "Metodologia para projetos de extensão: apresentação e discussão"
    publisher: "Cubo Multimídia"
    year: 2008
  - author: "BROD, Cesar"
    title: "Scrum: guia prático para projetos ágeis"
    publisher: "Novatec"
    year: 2015
---

## Explicação

A equipe convidou oito moradores para "participar" do projeto. Mostrou as telas prontas por 40 minutos e perguntou se alguém tinha dúvidas. Ninguém falou. A ata registrou: "comunidade validou a solução". Houve presença, não participação. Participar é poder mudar o resultado.

### Graus de participação

| Grau              | O que acontece                           | Exemplo                                          |
| ----------------- | ---------------------------------------- | ------------------------------------------------ |
| **Informar**      | A equipe comunica uma decisão            | "O sistema terá cadastro"                        |
| **Consultar**     | A equipe pergunta e decide sozinha       | Questionário sobre preferências                  |
| **Decidir junto** | A escolha é compartilhada                | Moradores e equipe ordenam as funções            |
| **Conduzir**      | A comunidade lidera, com apoio da equipe | A associação organiza os testes e define ajustes |

Nenhum grau serve para tudo. Informar basta para avisar uma mudança de sala. Para decidir o que o sistema fará, consultar é pouco. O importante é ser honesto: não chame de decisão conjunta aquilo que já está decidido.

### Abordagens úteis

- **Design participativo:** as pessoas que usarão o sistema ajudam a projetá-lo, com papel, cartões e simulações.
- **Pesquisa-ação:** o grupo investiga e age em ciclos, com reflexão a cada volta.
- **Desenvolvimento ágil:** entregas pequenas e frequentes permitem corrigir o rumo. No **Scrum**, o trabalho é dividido em _sprints_, ciclos de até um mês. Uma pessoa no papel de _Product Owner_ ordena o que tem mais valor, e a _Sprint Review_ mostra o resultado e recolhe reações.

Ser ágil não garante participação. Uma equipe pode fazer ciclos perfeitos e nunca ouvir quem usa. A participação vem de trazer essas pessoas para as decisões de cada ciclo.

### Técnicas para uma oficina

| Técnica                  | Para quê                     | Como, em uma frase                                         |
| ------------------------ | ---------------------------- | ---------------------------------------------------------- |
| **Linha do dia**         | Entender a rotina            | O grupo monta, com cartões, as etapas do trabalho          |
| **Mapa do problema**     | Separar causas e efeitos     | O problema no centro, causas à esquerda, efeitos à direita |
| **Votação por pontos**   | Priorizar                    | Cada pessoa distribui a mesma quantidade de adesivos       |
| **Protótipo de papel**   | Testar uma ideia cedo        | Alguém "toca" no desenho e outra pessoa troca a folha      |
| **Ordenação de cartões** | Organizar menus e categorias | Participantes agrupam cartões e dão nome aos grupos        |

### Planejar uma oficina de 90 minutos

Objetivo: escolher, com uma associação, as duas primeiras funções do sistema.

| Tempo  | Atividade                                                           |
| ------ | ------------------------------------------------------------------- |
| 10 min | Boas-vindas, objetivo e combinados                                  |
| 20 min | Linha do dia em grupos pequenos                                     |
| 15 min | Cada pessoa escreve ou diz as maiores dificuldades; a equipe agrupa |
| 15 min | Conversa para esclarecer cada grupo de dificuldades                 |
| 10 min | Votação por pontos, três adesivos por pessoa                        |
| 15 min | Discussão do resultado, viabilidade e decisão                       |
| 5 min  | Resumo das decisões, responsáveis e próxima data                    |

Soma: 10 + 20 + 15 + 15 + 10 + 15 + 5 = 90 minutos. Se o grupo precisar de intervalo, corte uma atividade, não o descanso.

### Exemplo resolvido: interpretar a votação

Nove pessoas, três adesivos cada, 27 votos. Era permitido pôr mais de um na mesma dificuldade:

| Dificuldade                      | Votos |
| -------------------------------- | ----- |
| Saber o que está perto de vencer | 11    |
| Encontrar o cadastro da família  | 9     |
| Fazer o relatório da prefeitura  | 5     |
| Trocar o logotipo                | 2     |

A votação **informa** a decisão, mas não a encerra. A equipe pergunta: "o relatório tem prazo?". A tesoureira explica que, sem ele, a associação perde o repasse do mês seguinte. Só ela conhecia essa consequência, e por isso o item teve poucos votos. O grupo decide começar pela validade e pelo relatório. A ata registra a decisão e o motivo.

### Cuidar de quem participa

- **Equilibre as falas.** Escrita individual antes da conversa e grupos pequenos ajudam quem se cala diante da liderança.
- **Remova barreiras.** Verifique horário, transporte, acessibilidade, leitura e presença de crianças.
- **Use a língua das pessoas.** "O que precisa aparecer aqui?" funciona melhor do que "quais são os requisitos de interface?".
- **Mostre o efeito.** No encontro seguinte, comece por "vocês pediram isto, fizemos assim; este outro ponto não coube, por este motivo".
- **Reconheça a contribuição.** Pergunte se e como as pessoas querem ser citadas.

## Erros comuns

### Levar só a liderança

Quem coordena conhece o panorama, mas pode não saber como a tarefa é feita. Inclua quem executa o trabalho e quem é atendido.

### Fazer oficina para confirmar

Se as funções já estão em desenvolvimento, a dinâmica vira encenação, e as pessoas percebem. Diga o que ainda pode mudar e convide apenas para isso.

### Tratar a maioria como única voz

Uma pessoa cega em um grupo de dez perderá qualquer votação sobre acessibilidade. Necessidades essenciais, segurança e obrigações legais não devem depender do número de adesivos.

### Coletar ideias demais

Cinquenta sugestões sem retorno geram frustração. Avise quantas serão escolhidas e guarde as demais em uma lista visível, com o motivo.

## No dia a dia das empresas

**Revisão com quem usa.** Uma equipe apresenta, ao fim do ciclo, o fluxo de emissão de notas para duas pessoas do setor financeiro. Uma delas mostra um caso que quebra a regra. Corrigir ali custa menos do que descobrir no fechamento do mês.

**Priorização com critérios.** Vendas, suporte e desenvolvimento costumam querer coisas diferentes. Reunir evidências, combinar critérios e registrar a decisão evita que vença apenas quem fala mais alto.
