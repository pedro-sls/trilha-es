---
title: "TCP: estabelecimento de conexão"
summary: Como duas máquinas abrem e fecham uma conexão TCP, o que significam os números de sequência e como ler os estados para achar defeitos.
estimatedMinutes: 55
requires:
  - redes-de-computadores/camada-de-transporte
references:
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
---

## Explicação

Um programa tenta conectar e recebe "conexão recusada" na hora. Outro tenta conectar e fica parado por dois minutos até desistir. Os dois "não conectam", mas as causas são opostas: no primeiro caso alguém respondeu que não, no segundo ninguém respondeu. Para entender a diferença, você precisa saber o que o TCP faz antes de enviar o primeiro byte de dados.

O **TCP** entrega um fluxo de bytes confiável sobre uma rede que perde pacotes. Para isso, as duas pontas precisam combinar um ponto de partida para numerar os bytes e guardar informações sobre a conversa. Esse estado compartilhado é a **conexão**. Ela existe só nas pontas. Os roteadores do caminho não precisam saber dela.

### O cabeçalho TCP

| Campo                     | Bits     | Para que serve                                    |
| ------------------------- | -------- | ------------------------------------------------- |
| Porta de origem e destino | 16 cada  | identificar os programas                          |
| Número de sequência       | 32       | posição do primeiro byte de dados deste segmento  |
| Número de confirmação     | 32       | **próximo** byte que se espera receber            |
| Tamanho do cabeçalho      | 4        | em palavras de 4 bytes; o mínimo é 5, ou 20 bytes |
| Sinalizadores             | 8        | SYN, ACK, FIN, RST, PSH e outros                  |
| Janela                    | 16       | quanto o receptor ainda aceita                    |
| Soma de verificação       | 16       | detectar erro no cabeçalho e nos dados            |
| Opções                    | variável | MSS, escala de janela e outras                    |

Os sinalizadores principais: **SYN** inicia a numeração, **ACK** indica que o campo de confirmação vale, **FIN** avisa que não haverá mais dados, e **RST** aborta a conexão.

### Aperto de mão em três vias

Cada lado escolhe um **número de sequência inicial**. No exemplo, o cliente escolhe 1000, e o servidor, 5000:

| Passo | De → para          | Sinalizadores | Sequência | Confirmação |
| ----- | ------------------ | ------------- | --------- | ----------- |
| 1     | cliente → servidor | SYN           | 1000      |             |
| 2     | servidor → cliente | SYN, ACK      | 5000      | 1001        |
| 3     | cliente → servidor | ACK           | 1001      | 5001        |

O SYN consome um número de sequência, embora não carregue dados. Por isso a confirmação do 1000 é 1001.

**Por que três mensagens?** Cada lado precisa informar seu número e receber a confirmação do outro. Isso daria quatro mensagens, mas o servidor junta o seu SYN com o ACK. Duas não bastam: um SYN antigo, atrasado na rede, poderia chegar ao servidor e abrir uma conexão que o cliente não pediu. Com a terceira mensagem, o cliente pode rejeitá-la, enviando um RST.

**Por que não começar sempre do zero?** Segmentos atrasados de uma conexão anterior, com os mesmos endereços e portas, poderiam ser confundidos com os da nova. Além disso, um número previsível facilitaria a um atacante forjar segmentos. Por isso, o valor inicial é escolhido de forma difícil de adivinhar.

O aperto de mão custa uma ida e volta antes do primeiro pedido. Com 100 ms de ida e volta, são 100 ms de espera em cada conexão nova. É a razão de reutilizar conexões.

### Trocar dados

Continuando o exemplo, o cliente envia 300 bytes e o servidor responde com 500:

| De → para          | Sequência | Confirmação | Dados | Significado                          |
| ------------------ | --------- | ----------- | ----- | ------------------------------------ |
| cliente → servidor | 1001      | 5001        | 300   | bytes 1001 a 1300                    |
| servidor → cliente | 5001      | 1301        | 500   | "recebi até 1300"; envia 5001 a 5500 |
| cliente → servidor | 1301      | 5501        | 0     | "recebi até 5500"                    |

A regra: confirmação = sequência recebida + quantidade de bytes. SYN e FIN contam como um byte cada.

### Fechar

A conexão tem dois sentidos, e cada um é fechado em separado:

| Passo | De → para          | Sinalizadores | Sequência | Confirmação |
| ----- | ------------------ | ------------- | --------- | ----------- |
| 1     | cliente → servidor | FIN, ACK      | 1301      | 5501        |
| 2     | servidor → cliente | ACK           | 5501      | 1302        |
| 3     | servidor → cliente | FIN, ACK      | 5501      | 1302        |
| 4     | cliente → servidor | ACK           | 1302      | 5502        |

Entre os passos 2 e 3, o servidor ainda pode enviar dados. Se não tiver nada a enviar, costuma juntar os dois em um só segmento.

### Os estados

| Estado                 | Quem está nele                                                        |
| ---------------------- | --------------------------------------------------------------------- |
| LISTEN                 | servidor à espera de conexões                                         |
| SYN-SENT               | cliente que enviou SYN e aguarda resposta                             |
| SYN-RECEIVED           | servidor que respondeu e aguarda o ACK final                          |
| ESTABLISHED            | conexão aberta nos dois lados                                         |
| FIN-WAIT-1, FIN-WAIT-2 | quem fechou primeiro e aguarda o outro lado                           |
| CLOSE-WAIT             | recebeu FIN, e o **programa local ainda não fechou**                  |
| LAST-ACK               | fechou por último e espera a confirmação                              |
| TIME-WAIT              | quem fechou primeiro, já com tudo confirmado, esperando por segurança |

O **TIME-WAIT** dura duas vezes a vida máxima de um segmento na rede. Ele permite reenviar o último ACK, se ele se perder, e deixa os segmentos antigos desaparecerem antes que a mesma combinação de endereços e portas seja reutilizada. A especificação adota 2 minutos como vida máxima, o que daria 4 minutos. O Linux usa 60 segundos no total.

### Três formas de não conectar

| Sintoma                   | O que ocorreu na rede               | Onde procurar                                  |
| ------------------------- | ----------------------------------- | ---------------------------------------------- |
| Recusa imediata           | o SYN teve um **RST** como resposta | nenhum programa escuta nessa porta             |
| Demora e tempo esgotado   | o SYN não teve resposta             | firewall que descarta, máquina desligada, rota |
| Conecta e cai logo depois | RST ou FIN com a conexão aberta     | aplicação, limite, equipamento intermediário   |

### Ataque de SYN

O servidor guarda informações ao receber um SYN. Um atacante pode enviar milhares, com origens falsas, sem nunca completar o terceiro passo, e encher essa memória. Uma defesa é o **SYN cookie**: o servidor codifica os dados no próprio número de sequência inicial e só reserva memória quando o ACK final volta com um valor coerente.

## Erros comuns

### Ler a confirmação como "último byte recebido"

O número de confirmação é o do **próximo** byte esperado. ACK 1301 significa que tudo até 1300 chegou.

### Esquecer que SYN e FIN ocupam um número

Quem ignora isso erra todas as contas seguintes por 1. O ACK puro, sem dados, não consome número nenhum.

### Tratar TIME-WAIT como defeito

É o funcionamento normal de quem fecha primeiro. Se há dezenas de milhares, a causa costuma ser abrir uma conexão para cada pedido. A correção é reutilizar conexões, e não eliminar o estado.

### Ignorar o acúmulo de CLOSE-WAIT

Esse estado só termina quando o programa local fecha o soquete. Se a quantidade cresce sem parar, há um vazamento no código, e reiniciar a máquina só adia o problema.

## No dia a dia das empresas

**Conjunto de conexões com o banco.** Abrir uma conexão a cada consulta soma o aperto de mão do TCP, o do TLS e a autenticação. A aplicação mantém um conjunto de conexões abertas (_pool_) e as reutiliza.

**Serviço que para depois de alguns dias.** O número de arquivos abertos chega ao limite. O `ss -tan state close-wait` mostra milhares de conexões. A equipe encontra um caminho de erro do código que não fechava o soquete.

**Conexão ociosa que morre.** Um firewall esquece conexões paradas por muito tempo. O programa só descobre ao tentar usá-la. Mensagens periódicas de verificação ou um limite de ociosidade menor que o do firewall evitam a surpresa.
