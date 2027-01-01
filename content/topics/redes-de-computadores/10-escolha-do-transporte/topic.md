---
title: Escolha do protocolo de transporte conforme os requisitos da aplicação
summary: Um roteiro para decidir entre TCP, UDP e QUIC a partir do que a aplicação tolera em perda, atraso e ordem.
estimatedMinutes: 45
requires:
  - redes-de-computadores/udp
  - redes-de-computadores/extensoes-do-tcp
references:
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
---

## Explicação

Um grupo está fazendo um jogo on-line. Com TCP, tudo funciona nos testes. Em uma rede móvel, o personagem dos outros jogadores congela por meio segundo e depois salta. Um pacote se perdeu, e o TCP segurou todas as posições seguintes até recuperar uma posição que já não interessava. Por outro lado, o mesmo jogo vende itens, e ali nenhuma mensagem pode sumir. O protocolo certo depende da **mensagem**, e não da aplicação como um todo.

### As perguntas que decidem

1. **Perda**: um dado perdido faz falta, ou o próximo o substitui?
2. **Prazo**: um dado que chega tarde ainda tem valor?
3. **Ordem**: tudo precisa seguir uma única sequência, ou há partes independentes?
4. **Volume e duração**: é uma pergunta curta ou uma transferência longa?
5. **Destinos**: é um só ou são muitos?
6. **Ambiente**: há firewalls ou navegadores que restringem a escolha?

As duas primeiras respondem à maioria dos casos:

| O dado perdido... | Chegando tarde, ainda serve | Chegando tarde, não serve     |
| ----------------- | --------------------------- | ----------------------------- |
| faz falta         | **TCP** ou QUIC             | redundância, ou rever o prazo |
| não faz falta     | TCP, pela simplicidade      | **UDP**                       |

### O que o TCP cobra pela confiança

**Abertura.** São necessárias idas e voltas antes do primeiro pedido:

| Pilha                | Antes do primeiro pedido | Com RTT de 100 ms |
| -------------------- | ------------------------ | ----------------- |
| UDP puro             | 0                        | 0 ms              |
| TCP                  | 1 RTT                    | 100 ms            |
| TCP com TLS 1.3      | 2 RTT                    | 200 ms            |
| QUIC, já com TLS 1.3 | 1 RTT                    | 100 ms            |

**Bloqueio no início da fila** (_head-of-line blocking_). O TCP entrega os bytes em ordem. Se o segmento 2 se perde, o 3 e o 4 esperam na memória do receptor, mesmo que tratem de outro assunto. A espera dura ao menos uma ida e volta.

**Ritmo imposto.** O controle de congestionamento reduz a taxa quando há perda. Isso protege a rede de todos, mas uma chamada de voz não pode simplesmente falar mais devagar.

### QUIC: outra combinação

O **QUIC**, padronizado na RFC 9000, roda **sobre UDP** e oferece, por cima dele, entrega confiável, controle de fluxo e de congestionamento e criptografia obrigatória. A diferença principal está nos **fluxos** independentes: a perda de um pacote só atrasa os fluxos que tinham dados nele. Além disso, a conexão é identificada por um número próprio, e não por IP e porta. Assim, ela sobrevive quando o celular passa do Wi-Fi para a rede móvel.

O HTTP/3 usa QUIC. O UDP serve de base porque atravessa os equipamentos existentes, o que um protocolo de transporte novo, direto sobre o IP, dificilmente conseguiria.

### Casos comuns

| Aplicação                         | Escolha usual                     | Motivo                                                      |
| --------------------------------- | --------------------------------- | ----------------------------------------------------------- |
| Páginas e APIs                    | TCP (HTTP/1.1 e 2), QUIC (HTTP/3) | tudo precisa chegar                                         |
| Banco de dados                    | TCP                               | nenhum dado pode faltar, conexões longas                    |
| E-mail                            | TCP                               | integridade vale mais que rapidez                           |
| Consulta DNS                      | UDP, com TCP quando preciso       | pergunta curta; respostas grandes passam para o TCP         |
| Voz e vídeo ao vivo entre pessoas | UDP                               | áudio atrasado não serve                                    |
| Filme sob demanda                 | TCP ou QUIC                       | há segundos de vídeo já guardados, dá tempo de retransmitir |
| Posição em jogo                   | UDP                               | a próxima posição substitui a anterior                      |
| Descoberta na rede local          | UDP                               | precisa de difusão ou multicast                             |

Repare nos dois casos de vídeo. A diferença é o **prazo**, e não o tipo de conteúdo. Um filme pode guardar dez segundos à frente. Uma conversa fica desagradável com meio segundo de atraso.

### Fazer a conta de uma chamada de voz

Uma codificação de voz comum gera 160 bytes a cada 20 ms, o que dá 50 pacotes por segundo. Somam-se 12 bytes do RTP (protocolo de mídia que numera e marca o tempo), 8 do UDP e 20 do IPv4:

$$
(160 + 12 + 8 + 20) \times 50 \times 8 = 80\,000 \text{ bps} = 80 \text{ kbps}
$$

Só 64 kbps são voz. Juntar 40 ms em cada pacote reduz o custo dos cabeçalhos, mas aumenta o atraso e faz cada perda tirar o dobro de som. É esse tipo de troca que se decide com números.

### Misturar é normal

Uma aplicação pode usar os dois. No jogo do início:

- posições por UDP, com número de sequência, descartando as antigas;
- compras e conversa por TCP;
- um mesmo identificador de sessão ligando os dois canais.

### Um roteiro

1. Liste os tipos de mensagem.
2. Responda às seis perguntas para cada um.
3. Comece com TCP, ou com HTTP, sobre TCP ou QUIC. É o mais simples e atende à maioria.
4. Escolha UDP só quando uma resposta apontar um problema concreto do TCP.
5. Se escolher UDP, prefira algo pronto, como QUIC, RTP ou WebRTC (voz e vídeo entre navegadores), antes de criar o seu.
6. Meça com perda e atraso simulados, e não só na rede do escritório.

## Erros comuns

### Escolher UDP "porque é mais rápido"

Se tudo precisa chegar, você terá de refazer confirmação, retransmissão e controle de ritmo, com menos testes que o TCP. A vantagem do UDP está em **não** precisar dessas funções.

### Decidir pela aplicação inteira

"Jogo usa UDP" esconde a compra de itens. Classifique as mensagens, uma a uma.

### Ignorar o congestionamento

Um programa que envia por UDP em ritmo fixo, sem observar perdas, prejudica todos no mesmo enlace, inclusive a si mesmo. Quem usa UDP deve medir as perdas e reduzir o envio.

### Testar só na rede local

Com atraso quase nulo e sem perdas, TCP e UDP parecem iguais. Simule 100 ms de atraso e 2% de perda. No Linux, o comando `tc` com `netem` faz isso.

## No dia a dia das empresas

**Notificações em um painel.** A equipe cogita UDP para "tempo real". As perguntas mostram que cada aviso precisa chegar e que um atraso de um segundo é aceitável. Um WebSocket, que usa TCP, resolve com pouco código e funciona no navegador.

**HTTP/3 com alternativa.** Uma empresa ativa o HTTP/3, e parte dos clientes está em redes que bloqueiam UDP. O navegador tenta e volta ao HTTP/2 sobre TCP. A equipe mantém os dois e acompanha quanto do tráfego usa cada um.
