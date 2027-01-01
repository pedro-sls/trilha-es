---
title: Experiências de extensão em Engenharia de Software
summary: Como analisar experiências extensionistas com software e aproveitar o que elas ensinam sobre escopo, uso e continuidade.
estimatedMinutes: 45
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
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Metodologia de pesquisa para ciência da computação"
    publisher: "Elsevier"
    year: 2014
---

## Explicação

Você assiste ao relato de uma turma anterior: slides bonitos, telas do sistema, foto com a comunidade. Ao final, alguém pergunta: "e hoje, quem usa?". Silêncio. Essa pergunta vale mais do que os slides. Conhecer experiências só ajuda quando sabemos o que procurar nelas.

O plano desta disciplina prevê vivências e conversas com extensionistas. Este texto oferece um roteiro para aproveitá-las. Os casos abaixo são **fictícios**, criados para estudo.

### O que a Engenharia de Software pode oferecer

Software é só uma das contribuições possíveis:

| Tipo de ação                    | Exemplo                                                    | Conhecimentos envolvidos           |
| ------------------------------- | ---------------------------------------------------------- | ---------------------------------- |
| Desenvolver ou adaptar sistemas | Controle de empréstimos de uma biblioteca comunitária      | Requisitos, banco de dados, testes |
| Diagnosticar e assessorar       | Avaliar acessibilidade do site de uma ONG                  | Usabilidade, padrões web           |
| Formar pessoas                  | Oficina de programação com uma escola                      | Lógica, didática                   |
| Organizar processos             | Quadro de tarefas para um coletivo cultural                | Gestão de projetos                 |
| Contribuir com software livre   | Traduzir e documentar uma ferramenta usada por associações | Versionamento, documentação        |

Muitas vezes a melhor resposta é **configurar algo que já existe**. Uma planilha bem feita, que a comunidade domina, supera um sistema próprio que ninguém consegue manter.

### Seis perguntas para analisar uma experiência

1. **Problema:** quem o vivia e como a equipe soube disso?
2. **Participação:** em que decisões a comunidade influiu?
3. **Solução:** por que essa, e que alternativas foram descartadas?
4. **Resultado:** o que mudou e qual é a evidência?
5. **Continuidade:** quem cuida do resultado depois do semestre?
6. **Aprendizado:** o que a equipe faria diferente?

### Caso A: o sistema que parou

Uma turma criou um sistema web para uma associação controlar doações. Fez uma entrevista no começo e uma apresentação no fim. O sistema funcionou nos testes. Dois meses depois, a associação voltou ao caderno.

Investigando, a turma seguinte descobriu:

- o galpão tinha conexão instável, e o sistema dependia da internet;
- a única pessoa treinada mudou de turno;
- a hospedagem estava na conta pessoal de um estudante, que a encerrou.

Nenhuma causa era erro de programação. Faltaram um **requisito de ambiente**, um **plano de capacitação** e um **plano de continuidade**.

### Caso B: a entrega menor que ficou

Outra turma foi à mesma associação. Observou três dias de recebimento e percebeu que o maior problema era saber o que estava perto de vencer. Em vez de um sistema completo, propôs uma planilha que funciona sem internet, com destaque para datas próximas, e uma etiqueta colorida nas caixas.

A cada duas semanas, duas voluntárias usavam a versão nova e apontavam ajustes. No fim, quatro pessoas sabiam operar, e um guia de uma página ficou colado na parede. Os alimentos vencidos passaram de 12 para 5 caixas entre o primeiro e o terceiro mês.

### Comparação

| Critério     | Caso A                 | Caso B                     |
| ------------ | ---------------------- | -------------------------- |
| Diagnóstico  | Uma entrevista         | Três dias de observação    |
| Participação | Início e fim           | A cada duas semanas        |
| Solução      | Sistema completo       | Planilha, etiqueta e guia  |
| Evidência    | "Funcionou nos testes" | 12 para 5 caixas vencidas  |
| Continuidade | Conta de um estudante  | Quatro pessoas capacitadas |

Cuidado ao ler os números do caso B. A queda de 7 caixas é um bom sinal, mas a quantidade recebida pode ter mudado. O relato honesto diz: "os vencimentos caíram durante o projeto; não medimos o volume total recebido".

### O que quase toda experiência ensina

- **O semestre é curto.** Corte o escopo até sobrar algo que possa ser usado, testado e entregue com calma.
- **Uso é diferente de entrega.** Planeje pelo menos uma rodada de uso real antes do fim.
- **Continuidade se decide no começo.** Contas, senhas, domínio, cópias de segurança e manutenção precisam de responsáveis.
- **O registro é parte do trabalho.** Sem ele, a próxima turma recomeça do zero.

### Como aproveitar uma vivência

Antes, leia sobre o projeto e escolha duas perguntas das seis. Durante, escute, anote fatos e peça exemplos. Depois, escreva o que levaria para o seu projeto e o que não se aplica ao seu contexto. Copiar a solução de outra comunidade repete o erro de chegar com a resposta pronta.

## Erros comuns

### Contar só o sucesso

Um relato sem dificuldades não ajuda quem vem depois. Inclua uma decisão que deu errado e como o grupo reagiu.

### Medir a experiência pela tecnologia

"Usamos três frameworks" não diz nada sobre a comunidade. Descreva primeiro o problema e a mudança. A tecnologia entra para explicar uma escolha.

### Prometer manutenção eterna

A disciplina acaba. Diga até quando a equipe dará suporte, o que acontece depois e como a comunidade pode exportar os dados.

### Copiar uma solução de outro lugar

O que serviu a uma associação com voluntárias diárias pode falhar em outra que abre aos sábados. Leve as perguntas, e não a resposta.

## No dia a dia das empresas

**Retrospectiva.** Equipes que usam métodos ágeis reservam um momento para discutir o que funcionou e o que mudar. As seis perguntas cumprem papel parecido e dão melhor resultado quando geram uma ação concreta para o próximo ciclo.

**Passagem para operação.** Um sistema só está bem entregue quando alguém sabe operá-lo, restaurar a cópia de segurança e pedir ajuda. Contas em nome de quem saiu da empresa causam o mesmo problema do caso A.
