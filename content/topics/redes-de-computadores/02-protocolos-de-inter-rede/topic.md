---
title: Funções e protocolos de inter-rede
summary: Como IP, ICMP e ARP cooperam para levar pacotes entre redes diferentes, e como ler um cabeçalho IPv4 byte a byte.
estimatedMinutes: 60
requires:
  - arquitetura-e-organizacao-de-computadores/sistemas-de-numeracao
  - redes-de-computadores/arquitetura-tcp-ip
references:
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
---

## Explicação

Um escritório tem Wi-Fi, o servidor está em um centro de dados com fibra, e entre os dois há enlaces com formatos de quadro, velocidades e tamanhos máximos diferentes. Nenhuma dessas tecnologias sabe falar com as outras. A **camada de inter-rede**, que no tópico anterior apareceu como camada de rede, esconde essas diferenças: ela define um pacote único e um endereço único, que valem em qualquer enlace.

O protocolo central é o **IP** (_Internet Protocol_). Ele tem dois ajudantes importantes: o **ICMP**, que avisa sobre problemas, e o **ARP**, que descobre o endereço físico do vizinho.

### O serviço do IP

O IP entrega pacotes **sem conexão**: cada um é tratado de forma independente, e dois pacotes seguidos podem tomar caminhos diferentes. A entrega é por **melhor esforço**: não há garantia contra perda, duplicação ou troca de ordem. O remetente nem sempre é avisado.

### O cabeçalho IPv4

O cabeçalho tem no mínimo 20 bytes, organizados em linhas de 32 bits:

| Bytes | Campo                        | Para que serve                                                     |
| ----- | ---------------------------- | ------------------------------------------------------------------ |
| 0     | versão e IHL                 | 4 bits cada; o IHL é o tamanho do cabeçalho em palavras de 4 bytes |
| 1     | serviços diferenciados e ECN | prioridade e aviso de congestionamento                             |
| 2–3   | comprimento total            | cabeçalho mais dados, em bytes                                     |
| 4–5   | identificação                | igual em todos os fragmentos de um mesmo datagrama                 |
| 6–7   | sinalizadores e deslocamento | controle da fragmentação                                           |
| 8     | TTL                          | limite de saltos                                                   |
| 9     | protocolo                    | quem recebe o conteúdo: 1 ICMP, 6 TCP, 17 UDP                      |
| 10–11 | soma de verificação          | detecta erro **no cabeçalho**                                      |
| 12–15 | endereço de origem           |                                                                    |
| 16–19 | endereço de destino          |                                                                    |

Veja um cabeçalho real em hexadecimal, em que cada par de dígitos é um byte:

```text
4500 003c 1c46 4000 4006 20be c0a8 010a cb00 7105
```

- `45`: versão 4 e IHL 5, ou seja, $$5 \times 4 = 20$$ bytes de cabeçalho.
- `003c`: comprimento total de 60 bytes. Sobram 40 para o conteúdo.
- `4000`: o bit "não fragmentar" (DF) está ligado, e o deslocamento é zero.
- `40`: TTL de 64.
- `06`: o conteúdo é TCP.
- `20be`: soma de verificação.
- `c0a8 010a`: origem. `c0` = 192, `a8` = 168, `01` = 1, `0a` = 10, isto é, 192.168.1.10.
- `cb00 7105`: destino 203.0.113.5.

### TTL: impedir voltas infinitas

Se dois roteadores estiverem mal configurados, um pode mandar o pacote ao outro para sempre. Para evitar isso, cada roteador subtrai 1 do **TTL** (_Time To Live_). Quando chega a zero, o pacote é descartado, e o roteador envia ao remetente uma mensagem ICMP de tempo excedido.

O `traceroute` aproveita essa regra. Ele manda um pacote com TTL 1, que morre no primeiro roteador; outro com TTL 2, que morre no segundo; e assim por diante. Cada aviso ICMP revela um salto do caminho.

Como o TTL muda a cada salto, a soma de verificação do cabeçalho precisa ser atualizada em cada roteador.

### Fragmentação

O que acontece quando um pacote maior que a MTU precisa entrar em um enlace? No IPv4, o roteador pode dividi-lo em **fragmentos**, que só são remontados **no destino**. O deslocamento é contado em unidades de 8 bytes. Por isso, os dados de cada fragmento, exceto o último, devem ser múltiplos de 8.

Exemplo: um datagrama de 3500 bytes (20 de cabeçalho e 3480 de dados) vai atravessar um enlace com MTU de 1400.

1. Cabem $$1400 - 20 = 1380$$ bytes de dados por fragmento.
2. O maior múltiplo de 8 que não passa de 1380 é 1376.
3. $$3480 = 1376 + 1376 + 728$$.

| Fragmento | Dados | Comprimento total | Mais fragmentos (MF) | Deslocamento (÷ 8) |
| --------- | ----- | ----------------- | -------------------- | ------------------ |
| 1         | 1376  | 1396              | 1                    | 0                  |
| 2         | 1376  | 1396              | 1                    | 172                |
| 3         | 728   | 748               | 0                    | 344                |

Se um fragmento se perder, o datagrama inteiro é descartado. Por isso, evita-se fragmentar. O remetente liga o bit DF e, quando um roteador não consegue passar o pacote, recebe um ICMP "fragmentação necessária", que informa a MTU aceita. O processo é a **descoberta da MTU do caminho**. Quando um firewall bloqueia esse ICMP, surge um defeito difícil: mensagens pequenas passam, e as grandes somem.

### ICMP: o mensageiro dos problemas

| Tipo (IPv4) | Significado              | Quem usa                             |
| ----------- | ------------------------ | ------------------------------------ |
| 8 e 0       | pedido e resposta de eco | `ping`                               |
| 3           | destino inalcançável     | rota ausente, porta UDP fechada, MTU |
| 11          | tempo excedido           | `traceroute`                         |

O ICMP viaja dentro do IP, mas não é um protocolo de transporte: ele não leva dados de aplicações. Uma mensagem de erro ICMP nunca é gerada em resposta a outra mensagem de erro ICMP, para evitar uma avalanche.

### ARP: do IP ao endereço físico

O pacote tem um IP de destino, mas o quadro Ethernet exige um MAC. O **ARP** faz a tradução dentro da rede local:

1. "Quem tem 192.168.1.1?" é enviado a **todos** no enlace.
2. O dono do endereço responde com seu MAC.
3. A resposta fica guardada por um tempo na tabela ARP.

Se o destino está em outra rede, o computador não pergunta pelo MAC dele. Pergunta pelo MAC do **roteador**, ao qual entrega o quadro. O IP de destino no pacote continua o da máquina distante.

### IPv6: o que muda

O **IPv6** foi criado porque os cerca de 4,3 bilhões de endereços do IPv4 não bastam. Ele usa endereços de 128 bits e um cabeçalho fixo de 40 bytes. O TTL passou a se chamar _Hop Limit_. Não há soma de verificação no cabeçalho, roteadores não fragmentam, só a origem pode fazê-lo, e o ARP deu lugar à descoberta de vizinhos, feita com ICMPv6. Os dois protocolos convivem hoje na Internet.

## Erros comuns

### Ler o IHL como bytes

O valor 5 não significa 5 bytes, e sim 5 palavras de 4 bytes. O comprimento total, ao contrário, já está em bytes.

### Achar que a soma de verificação do IP protege os dados

Ela cobre só o cabeçalho. A integridade do conteúdo é verificada pelas somas do TCP e do UDP.

### Bloquear todo o ICMP por segurança

Isso quebra a descoberta da MTU e, no IPv6, funções básicas da rede. Filtre por tipo, em vez de bloquear tudo.

### Calcular o deslocamento em bytes

O segundo fragmento do exemplo começa no byte 1376, mas o campo contém 172. Divida por 8 ao preencher e multiplique ao ler.

## No dia a dia das empresas

**Túnel com pacotes que somem.** Depois de ligar uma VPN, o login funciona e o envio de arquivos trava. O túnel acrescenta cabeçalhos e reduz a MTU útil, e o ICMP que avisaria está bloqueado. A equipe libera a mensagem ou ajusta o tamanho máximo dos segmentos.

**Endereço duplicado.** Dois servidores recebem o mesmo IP por engano, e o acesso oscila. A tabela ARP mostra o mesmo IP ora com um MAC, ora com outro, o que denuncia o conflito.
