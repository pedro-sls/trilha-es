---
title: Sistemas operacionais distribuídos e sincronização
summary: O que muda quando várias máquinas agem como uma só, e como ordenar eventos, dividir recursos e decidir em conjunto sem memória comum.
estimatedMinutes: 60
requires:
  - sistemas-operacionais/deadlocks
  - sistemas-operacionais/sistemas-operacionais-de-rede
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: DEITEL, Harvey M.; DEITEL, Paul J.; CHOFFNES, David R.
    title: Sistemas operacionais
    publisher: Pearson Prentice Hall
    year: 2005
---

## Explicação

Uma loja tem dois servidores. O servidor A registra um pagamento às 10:00:05. Dois segundos depois, o servidor B registra o cancelamento do mesmo pedido, mas o relógio dele está 4 segundos atrasado e marca 10:00:03. Ao juntar os registros, o cancelamento aparece antes do pagamento. Em qual relógio confiar?

### O que caracteriza um sistema distribuído

É um conjunto de computadores independentes que cooperam, ligados por uma rede, e se apresentam aos usuários como um único sistema. Em um **sistema operacional distribuído**, essa ilusão é criada pelo próprio SO, que decide em qual máquina cada processo executa e onde cada arquivo fica. Sistemas assim foram construídos principalmente em pesquisa. Hoje, o mais comum é ter um SO comum em cada máquina e uma camada de software por cima, chamada **middleware**, que faz a cooperação.

Os motivos para distribuir são dividir a carga, continuar funcionando quando uma máquina falha e ficar mais perto dos usuários.

A ilusão tem um nome, **transparência**, e vários tipos:

| Transparência de | O usuário não percebe             |
| ---------------- | --------------------------------- |
| Localização      | Em qual máquina está o recurso    |
| Migração         | Que o recurso mudou de lugar      |
| Replicação       | Que existem várias cópias         |
| Falha            | Que uma parte parou e foi coberta |

### Por que é mais difícil

Três coisas que existiam em uma máquina desaparecem:

1. **Não há memória comum.** Tudo é feito por mensagens, que podem atrasar ou se perder. Um mutex não alcança a outra máquina.
2. **Não há relógio comum.** Cada máquina tem o seu, e eles se afastam.
3. **As falhas são parciais.** Uma máquina para, e as outras continuam. Pior: quem espera uma resposta não consegue distinguir uma máquina parada de uma máquina lenta ou de uma rede interrompida.

Por causa da terceira, uma chamada sem resposta deixa uma dúvida: o pedido foi executado ou não? Repetir pode cobrar o cliente duas vezes. A saída é tornar a operação **idempotente**: executá-la de novo produz o mesmo efeito que uma vez só. Basta, por exemplo, enviar um identificador do pedido e ignorar os repetidos.

### Acertar relógios físicos

No **algoritmo de Cristian**, o cliente pergunta a hora a um servidor e estima quanto a resposta demorou. Os valores abaixo estão em milissegundos:

1. O cliente envia o pedido quando seu relógio marca 1000.
2. O servidor responde com sua hora, 1500.
3. A resposta chega quando o relógio do cliente marca 1040.

A ida e a volta levaram 40 ms. Supondo que cada trecho levou metade, a hora correta na chegada é 1500 + 20 = 1520. O relógio do cliente, que marca 1040, está 480 ms atrasado. Se a volta não tiver durado exatamente metade, a estimativa erra, mas nunca em mais de 20 ms.

O **NTP**, usado na internet, parte da mesma ideia, com várias medições e vários servidores. Para não causar surpresas aos programas, ajustes pequenos são feitos aos poucos, acelerando ou freando o relógio, em vez de fazê-lo voltar no tempo.

### Relógios lógicos

Muitas vezes, a hora exata não importa. Basta saber o que veio antes. Leslie Lamport definiu a relação **aconteceu antes**: o evento A aconteceu antes de B se ambos estão no mesmo processo e A veio primeiro, ou se A é o envio de uma mensagem e B é o recebimento dela, ou por uma cadeia dessas ligações.

O **relógio de Lamport** é um contador em cada processo, com três regras:

1. Antes de cada evento, some 1 ao contador.
2. Ao enviar uma mensagem, inclua nela o valor do contador.
3. Ao receber, o contador passa a ser o maior entre o seu e o da mensagem, mais 1.

Acompanhe um exemplo com três processos:

| Evento                 | Conta           | Relógio |
| ---------------------- | --------------- | ------- |
| P1 faz algo local      | 0 + 1           | P1 = 1  |
| P1 envia m1            | 1 + 1           | P1 = 2  |
| P2 faz algo local      | 0 + 1           | P2 = 1  |
| P2 recebe m1 (valor 2) | maior(1, 2) + 1 | P2 = 3  |
| P2 envia m2            | 3 + 1           | P2 = 4  |
| P3 recebe m2 (valor 4) | maior(0, 4) + 1 | P3 = 5  |

Se A aconteceu antes de B, o relógio de A é menor. O contrário **não** vale: o evento local de P2, com valor 1, tem relógio menor que o envio de m1, com valor 2, mas nenhum influenciou o outro. Eles são **concorrentes**.

### Exclusão mútua sem memória comum

Só uma máquina pode gerar o relatório do dia. Como garantir?

- **Coordenador central:** todos pedem permissão a um processo, que atende um por vez. É simples, com três mensagens por uso (pedido, concessão e liberação), mas o coordenador é um ponto único de falha.
- **Distribuído:** quem quer entrar pede a todos e espera todas as respostas. Conflitos são decididos pelo relógio lógico. Não há coordenador, mas basta um participante parar de responder para travar os outros.
- **Anel com ficha (_token_):** uma ficha circula, e só quem está com ela pode entrar. É preciso saber recriá-la se ela se perder, sem que apareçam duas.

### Eleger um líder

Se o coordenador falha, os outros precisam escolher um substituto. No **algoritmo do valentão** (_bully_), cada processo tem um número. Quem percebe a falha avisa os de número maior. Se algum responder, ele assume a eleição. Se nenhum responder, quem perguntou se torna o líder. No fim, vence o maior número ativo.

O perigo é a rede se dividir em duas partes que não se falam: cada uma pode eleger seu líder, e os dois passam a dar ordens. Isso se chama _split brain_.

### Decidir por maioria

A defesa é exigir **maioria**: uma decisão só vale com o apoio de mais da metade do total de participantes, contando os que estão fora do ar. Duas maiorias do mesmo grupo sempre têm ao menos um membro em comum, por isso não podem tomar decisões contrárias.

Com N participantes, a maioria é a parte inteira de N ÷ 2, mais 1:

| Participantes | Maioria | Falhas toleradas |
| ------------- | ------- | ---------------- |
| 3             | 2       | 1                |
| 4             | 3       | 1                |
| 5             | 3       | 2                |

O quarto participante não aumenta a tolerância, e é por isso que se usam números ímpares. Algoritmos de **consenso**, como Raft e Paxos, se apoiam em maiorias.

Quando a rede se divide, o lado menor tem de escolher. Se continuar aceitando gravações, permanece disponível, mas as cópias podem divergir. Se recusar, mantém a consistência, mas deixa de atender. Não dá para ter as duas coisas durante a divisão. É o que afirma o **teorema CAP**.

## Erros comuns

### Ordenar eventos de máquinas diferentes pela hora local

Relógios sincronizados ainda diferem um pouco. Para saber se um evento influenciou outro, use relógios lógicos, números de versão ou a ordem definida por um único responsável, como o banco de dados.

### Concluir causa a partir do relógio de Lamport

Relógio menor não prova que um evento veio antes. Ele só garante a ordem quando já existe uma ligação entre os eventos. Para detectar concorrência, existem os **relógios vetoriais**, que guardam um contador por processo.

### Repetir um pedido que não é idempotente

O tempo esgotou, mas o servidor pode ter executado o pedido e só a resposta se perdeu. Antes de criar uma nova tentativa automática, garanta que a repetição não duplique o efeito.

### Calcular a maioria só entre os que respondem

Em um grupo de 5 dividido em 3 e 2, o lado com 2 não pode dizer que tem "2 de 2". A conta é sempre sobre o total. Sem isso, os dois lados decidiriam por conta própria.

## No dia a dia das empresas

**Tarefa agendada em duplicidade.** Com três servidores iguais, o e-mail de cobrança sai três vezes. A equipe faz cada servidor tentar registrar a tarefa do dia no banco, com uma restrição de unicidade. Só um consegue, e é ele que envia.

**Investigação de um pedido.** Um pedido passa por cinco serviços, e os logs têm horários um pouco diferentes. A equipe gera um identificador no primeiro serviço e o repassa aos demais. A busca por ele reconstrói o caminho, sem depender só dos relógios.

**Cópias de leitura atrasadas.** O cliente altera o endereço, recarrega a página e vê o antigo, porque a leitura foi a uma réplica que ainda não recebeu a mudança. A equipe passa a ler do servidor principal logo após uma alteração e aceita o pequeno atraso nas outras telas.
