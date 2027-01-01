---
title: Modelagem de software
summary: Para que servem os modelos, quais diagramas da UML respondem a cada pergunta e como ler e criar os mais usados.
estimatedMinutes: 50
requires:
  - introducao-a-engenharia-de-software/requisitos-de-software
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
---

## Explicação

Duas pessoas vão programar o empréstimo de uma biblioteca. Uma imagina que o empréstimo se refere a um título, como _Dom Casmurro_. A outra, a um exemplar, aquele livro físico com etiqueta. A diferença só aparece quando a biblioteca, que tem quatro exemplares do mesmo título, tenta emprestar o segundo. Um desenho de cinco minutos teria mostrado o desencontro antes do código.

### O que é um modelo

Um **modelo** é uma representação simplificada de algo, feita para responder a uma pergunta. O mapa do metrô mostra linhas e estações e ignora distâncias reais. Ele é útil **porque** omite. Essa escolha do que mostrar se chama **abstração**.

Em software, modelos servem para:

- **entender e discutir** o problema antes de construir;
- **decidir** entre alternativas de projeto;
- **registrar** o que não é fácil de perceber lendo o código.

Um bom modelo depende da pergunta. "Que dados existem e como se relacionam?" pede um desenho. "Em que ordem as coisas acontecem?" pede outro.

### UML

A **UML**, sigla em inglês para Linguagem de Modelagem Unificada, é uma notação padronizada para modelar sistemas, mantida pela organização OMG. Seus diagramas se dividem em dois grupos: os **estruturais** mostram as partes do sistema, e os **comportamentais** mostram o que acontece ao longo do tempo.

| Diagrama           | Grupo          | Pergunta que responde                             |
| ------------------ | -------------- | ------------------------------------------------- |
| Classes            | Estrutural     | Que conceitos existem e como se relacionam?       |
| Casos de uso       | Comportamental | Quem usa o sistema e para quê?                    |
| Sequência          | Comportamental | Que mensagens as partes trocam, e em que ordem?   |
| Atividades         | Comportamental | Quais são os passos e as decisões de um processo? |
| Máquina de estados | Comportamental | Por quais situações um objeto passa?              |

Você não precisa usar todos. A maioria das equipes usa poucos, quando há dúvida a resolver.

### Diagrama de casos de uso

Um **caso de uso** é um objetivo que alguém alcança com o sistema. O **ator** é o papel de quem está do lado de fora: uma pessoa ou outro sistema.

```text
Leitor         ---- (Consultar acervo)
Leitor         ---- (Reservar livro)
Bibliotecária  ---- (Registrar empréstimo)
Bibliotecária  ---- (Registrar devolução)
```

No diagrama oficial, o ator é um boneco e o caso de uso fica em uma elipse. Os nomes começam com verbos e descrevem objetivos. "Clicar em salvar" não é um caso de uso, é um passo dentro de algum.

### Diagrama de classes

Uma **classe** representa um tipo de coisa, com **atributos** (dados) e **operações** (comportamentos). As linhas entre classes são **associações**, e os números nas pontas, as **multiplicidades**.

```text
+-------------+ 1      * +--------------+ 1      * +----------------+ *      1 +----------+
|   Título    |----------|   Exemplar   |----------|   Empréstimo   |----------|  Leitor  |
+-------------+          +--------------+          +----------------+          +----------+
| nome        |          | etiqueta     |          | retirada       |          | nome     |
| autor       |          | situação     |          | prazo          |          | contato  |
+-------------+          +--------------+          | devolução      |          +----------+
                                                   +----------------+
```

O asterisco significa "zero ou mais". Leia cada associação nos dois sentidos:

- um título tem zero ou mais exemplares, e um exemplar pertence a um título;
- um exemplar participa de zero ou mais empréstimos ao longo do tempo, e cada empréstimo é de um exemplar;
- um leitor faz zero ou mais empréstimos, e cada empréstimo é de um leitor.

A dúvida do começo está resolvida: o empréstimo se liga ao exemplar. Outras multiplicidades comuns são `0..1` (nenhum ou um) e `1..*` (pelo menos um).

### Diagrama de sequência

Mostra a troca de mensagens, de cima para baixo no tempo. Cada coluna é um participante:

```text
Bibliotecária        Tela              Servidor            Banco
     |                 |                   |                  |
     |--etiqueta------>|                   |                  |
     |                 |--emprestar------->|                  |
     |                 |                   |--busca exemplar->|
     |                 |                   |<--disponível-----|
     |                 |                   |--grava---------->|
     |                 |<--prazo-----------|                  |
     |<--mostra prazo--|                   |                  |
```

Desenhar a sequência obriga a perguntar o que falta. E se o exemplar já estiver emprestado? Quem calcula o prazo, a tela ou o servidor?

### Máquina de estados

Quando um objeto muda de situação e nem toda mudança é permitida, a máquina de estados evita esquecimentos. A bolinha indica o começo, e cada seta traz o evento que causa a transição:

```text
(o) --> Disponível
Disponível --emprestar--> Emprestado
Emprestado --devolver---> Disponível
Emprestado --perder-----> Extraviado
Disponível --baixar-----> Retirado do acervo
```

Repare no que **não** está desenhado. Não há seta de `Extraviado` para `Disponível`. Se um livro perdido for encontrado, o que acontece? O modelo revelou uma pergunta para a biblioteca.

### Quanto modelar

Há três usos bem diferentes:

1. **Rascunho**: um desenho no quadro para pensar em conjunto, que pode ser apagado depois. É o uso mais comum.
2. **Documentação**: diagramas mantidos porque ajudam quem chega depois.
3. **Especificação detalhada**: modelos completos, às vezes usados para gerar código. Aparece em domínios específicos, como sistemas embarcados.

Regra prática: modele enquanto o desenho estiver respondendo a dúvidas. Quando ele só repete o que todos já sabem, pare.

## Erros comuns

### Colocar tudo no mesmo diagrama

Um diagrama com 60 classes e todos os atributos não comunica nada, porque o leitor não sabe para onde olhar. Escolha a pergunta e mostre só o necessário para respondê-la. Se houver outra pergunta, faça outro diagrama.

### Inverter a multiplicidade

É comum colocar o asterisco do lado errado. O número fica junto da classe que está sendo contada. Em "um leitor faz vários empréstimos", o `*` fica ao lado de **Empréstimo**. Leia a frase em voz alta nos dois sentidos para conferir.

### Confundir a coisa com o seu tipo

Título e exemplar parecem sinônimos na conversa. O mesmo ocorre com voo e rota, ou produto e item em estoque. Pergunte: "Se houver dois iguais, preciso distinguir um do outro?" Se a resposta for sim, provavelmente há duas classes.

### Manter diagramas desatualizados

Um diagrama errado é pior que nenhum, pois quem o lê confia nele. Guarde só os que a equipe se compromete a atualizar e apague os rascunhos depois da conversa.

## No dia a dia das empresas

**Quadro branco.** Antes de uma função que envolve três sistemas, duas pessoas desenham a sequência de chamadas. Em quinze minutos, percebem que ninguém tratou a queda do serviço de pagamento. A foto do quadro vai para a tarefa.

**Situações de um pedido.** O suporte recebe reclamações de pedidos cancelados que foram entregues. A equipe desenha a máquina de estados e descobre que o código permitia cancelar depois do envio. A correção é uma transição a menos.

**Chegada de gente nova.** Um diagrama de classes com as dez entidades principais do produto ajuda a pessoa recém-contratada a entender os nomes usados nas reuniões. Ele não mostra tudo, e é por isso que funciona.
