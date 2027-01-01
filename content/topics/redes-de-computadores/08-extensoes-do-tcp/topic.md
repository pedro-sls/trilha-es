---
title: Extensões do TCP
summary: Por que o TCP original não aproveita redes rápidas e longas e como as opções de janela, SACK e carimbo de tempo resolvem isso.
estimatedMinutes: 55
requires:
  - redes-de-computadores/tcp-retransmissao-e-rto
references:
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
---

## Explicação

Uma empresa contrata um enlace de 200 Mbps com outro continente, com 100 ms de ida e volta. Uma cópia de arquivo não passa de 5 Mbps. Ninguém está usando o enlace, e os servidores estão ociosos. O culpado é um campo de 16 bits criado em 1981.

O campo de janela do TCP vai até 65 535 bytes. Como o emissor envia no máximo uma janela por ida e volta:

$$
\frac{65\,535 \times 8}{0{,}1} \approx 5{,}24 \text{ Mbps}
$$

Mudar o cabeçalho quebraria todos os sistemas existentes. A saída foi usar o campo de **opções**, previsto desde o início: cada nova função é oferecida na abertura da conexão e só vale se os dois lados a aceitarem. Um sistema antigo simplesmente ignora o que não conhece.

### Quanto cabe no caminho

O **produto banda-atraso** (BDP) é a quantidade de dados que cabe em trânsito:

$$
\text{BDP} = \text{taxa} \times \text{RTT}
$$

No exemplo, $$200 \times 10^6 \times 0{,}1 = 20 \times 10^6$$ bits, ou 2 500 000 bytes. Para manter o enlace ocupado, a janela precisa ter ao menos esse tamanho, quase 40 vezes o máximo original.

### Formato das opções

As opções ficam depois dos 20 bytes fixos do cabeçalho. Como o tamanho total cabe em 4 bits, contando palavras de 4 bytes, o máximo é 60 bytes, e sobram **40 para opções**. Quase todas têm três partes: tipo, tamanho total e valor.

| Tipo | Tamanho  | Nome               | Onde aparece        |
| ---- | -------- | ------------------ | ------------------- |
| 1    | 1        | NOP, preenchimento | qualquer segmento   |
| 2    | 4        | MSS                | só com SYN          |
| 3    | 3        | escala de janela   | só com SYN          |
| 4    | 2        | SACK permitido     | só com SYN          |
| 5    | variável | SACK               | confirmações        |
| 8    | 10       | carimbo de tempo   | todos, se negociado |

### MSS: tamanho máximo do segmento

Cada lado informa o maior segmento, só em dados, que aceita receber. Em Ethernet com IPv4, o valor usual é $$1500 - 20 - 20 = 1460$$. Com IPv6, cujo cabeçalho tem 40 bytes, é 1440. Não é uma negociação de um valor único: cada sentido usa o que o **outro** lado anunciou. Se a opção não vier, supõe-se 536 no IPv4 e 1220 no IPv6.

### Escala de janela

A opção informa um expoente $$S$$, de 0 a **14**. A janela real é o valor do campo multiplicado por $$2^S$$:

$$
\text{janela real} = \text{campo} \times 2^S
$$

Para os 2 500 000 bytes do exemplo: $$2\,500\,000 / 65\,535 \approx 38{,}1$$. A menor potência de 2 que serve é 64, portanto $$S = 6$$. Com o expoente 14, a janela chega a cerca de 1 GiB.

Três cuidados:

- a escala só vale se **os dois** lados enviarem a opção no SYN e no SYN-ACK;
- cada sentido tem seu próprio expoente;
- a janela dos próprios segmentos SYN nunca é multiplicada.

Se você captura o tráfego depois da abertura da conexão, não vê o expoente, e as janelas parecem minúsculas.

### SACK: confirmação seletiva

A confirmação cumulativa só mostra o primeiro buraco. Com janelas grandes, várias perdas podem ocorrer na mesma ida e volta, e o emissor levaria uma rodada para descobrir cada uma. O **SACK** permite ao receptor informar os blocos que já tem:

```text
Enviados:  1  1001  2001  3001  4001  5001     (1000 bytes cada)
Perdidos:     1001        3001
Resposta:  ACK 1001, SACK 4001-6001, 2001-3001
```

O bloco com o segmento mais recente vem primeiro. O fim de cada bloco é o byte **seguinte** ao último recebido. O emissor lê a resposta e sabe que faltam 1001 a 2000 e 3001 a 4000. Reenvia só esses.

Cada bloco ocupa 8 bytes. Nos 40 disponíveis cabem 4 blocos, ou 3 quando os carimbos de tempo também estão em uso. O SACK é uma informação auxiliar: o emissor só apaga os dados quando a confirmação cumulativa os cobre.

### Carimbo de tempo

A opção leva dois valores de 4 bytes: o relógio de quem envia e o eco do último valor recebido. Serve para duas coisas:

1. **Medir o RTT com precisão**, mesmo de segmentos reenviados, pois o eco diz a qual envio a resposta se refere.
2. **Proteger contra números repetidos** (PAWS). O número de sequência tem 32 bits, cerca de 4,3 bilhões de bytes. A 10 Gbps, a contagem dá a volta em $$2^{32} \times 8 / 10^{10} \approx 3{,}4$$ segundos. Um segmento antigo e atrasado poderia parecer novo. O carimbo revela que ele é velho.

O custo é de 12 bytes por segmento, com o preenchimento. Os 1460 bytes de dados passam a 1448.

### Outras extensões

- **ECN**: roteadores marcam pacotes para avisar que a fila cresce, e o receptor repassa o aviso. O emissor reduz a janela sem que nada precise ser descartado.
- **Multipath TCP**: uma conexão usa vários caminhos, como Wi-Fi e rede móvel.
- **TCP Fast Open**: envia dados já no SYN, em conexões repetidas. É experimental e pouco usado, porque muitos equipamentos no caminho não o tratam bem e porque o pedido pode ser recebido em duplicidade.

Essa dificuldade tem nome: **ossificação**. Firewalls e balanceadores que examinam o TCP descartam o que não reconhecem, e assim o protocolo fica difícil de evoluir. Foi um dos motivos para criar o QUIC sobre UDP, com quase tudo cifrado.

### Conferir na prática

No Linux, `ss -ti` mostra o que foi negociado em cada conexão. Este é um trecho, pois a linha completa é bem mais longa:

```text
cubic wscale:7,7 rto:240 rtt:38.5/2.1 mss:1448 cwnd:10
```

`wscale:7,7` são os expoentes dos dois sentidos, e `mss:1448` indica que há carimbo de tempo. Com `ss -tio`, aparecem também `ts` e `sack`, se essas opções estiverem em uso.

## Erros comuns

### Ler o campo janela sem multiplicar

Uma captura mostra janela 502, e alguém conclui que o receptor está sem memória. Com expoente 7, são $$502 \times 128 = 64\,256$$ bytes.

### Supor que uma opção vale porque um lado a ofereceu

Escala, SACK e carimbo de tempo exigem oferta e aceitação. Examine o SYN **e** o SYN-ACK.

### Confundir MSS com MTU

A MTU conta o pacote IP inteiro. O MSS conta só os dados do TCP. Em Ethernet com IPv4, são 1500 e 1460.

### Aumentar a escala e esperar um milagre

A escala permite janelas maiores, mas a memória do receptor, a cwnd e as perdas ainda limitam. Ela remove um teto, e outros continuam lá.

## No dia a dia das empresas

**Equipamento que apaga opções.** Transferências entre filiais ficam presas em poucos megabits por segundo. A captura nas duas pontas mostra que a escala sai em uma e não chega na outra. Um firewall antigo a removia, e atualizá-lo resolve.

**MSS e túneis.** Em uma VPN, a equipe configura o roteador para reduzir o MSS anunciado nos SYN. Os segmentos já nascem menores, cabem no túnel e não dependem de mensagens ICMP que alguém pode ter bloqueado.
