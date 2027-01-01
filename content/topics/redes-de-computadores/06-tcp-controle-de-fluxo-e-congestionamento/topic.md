---
title: "TCP: controle de fluxo, janela deslizante e controle de congestionamento"
summary: Como o TCP decide quanto pode enviar sem afogar o receptor nem a rede, e como isso define a velocidade de uma transferência.
estimatedMinutes: 65
requires:
  - redes-de-computadores/tcp-conexao
  - introducao-a-programacao/estruturas-de-repeticao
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

Você copia um arquivo de um servidor potente para um celular antigo. O servidor consegue enviar 1 Gbps, e o celular grava muito mais devagar. No meio do caminho, há um enlace compartilhado com centenas de pessoas. Se o servidor enviar no máximo da sua capacidade, o celular descarta o que não cabe, a rede descarta o que não passa, e tudo precisa ser reenviado. A que velocidade ele deve enviar?

Há dois limites diferentes, com duas respostas:

- **Controle de fluxo**: não enviar mais do que o **receptor** consegue guardar.
- **Controle de congestionamento**: não enviar mais do que a **rede** consegue transportar.

### Janela deslizante

Esperar a confirmação de cada segmento desperdiça o enlace. O TCP permite vários bytes **em trânsito**, enviados e ainda não confirmados, até o tamanho de uma **janela**. O emissor divide seus bytes em quatro partes:

```text
... confirmados | enviados, sem confirmação | pode enviar já | ainda não pode ...
                ^ mais antigo pendente      ^ próximo        ^ limite da janela
                |<------------------ janela ---------------->|
```

Quando chega uma confirmação, o início avança, e a janela **desliza** para a direita, liberando novos bytes.

Exemplo: o byte mais antigo sem confirmação é o 1001, o próximo a enviar é o 3001 e a janela é de 4000 bytes.

- O limite é $$1001 + 4000 = 5001$$, ou seja, pode-se enviar até o byte 5000.
- Em trânsito há $$3001 - 1001 = 2000$$ bytes.
- Ainda se pode enviar $$4000 - 2000 = 2000$$ bytes.

Se chega uma confirmação 2001 com a mesma janela, o limite passa a 6001.

### Controle de fluxo: a janela do receptor

O receptor guarda os dados em um espaço de memória até que o programa os leia. Em cada segmento, ele informa no campo **janela** quanto espaço livre resta (**rwnd**). Se o programa lê devagar, a janela diminui. Se o espaço acaba, ela chega a **zero**, e o emissor para.

Quando o espaço volta a existir, o receptor avisa. E se esse aviso se perder? As duas pontas esperariam para sempre. Para evitar isso, o emissor envia de tempos em tempos uma **sonda de janela zero**, que obriga o outro lado a informar o valor atual.

### Controle de congestionamento: a janela da rede

A rede não informa sua capacidade em nenhum campo. O emissor precisa **deduzi-la**. Ele mantém outra janela, a **cwnd** (_congestion window_), que nunca é transmitida, e respeita a menor das duas:

$$
\text{bytes em trânsito} \le \min(\text{cwnd}, \text{rwnd})
$$

A cwnd cresce enquanto as confirmações chegam e diminui quando há sinal de perda, interpretada como fila cheia em algum roteador. O comportamento clássico, chamado de **Reno**, tem três partes. Os valores abaixo estão em segmentos.

**1. Partida lenta.** A cwnd começa pequena e **dobra a cada ida e volta**: 1, 2, 4, 8... O nome engana, pois o crescimento é exponencial. Ele termina ao alcançar um limiar, o **ssthresh**. A especificação permite começar com até 4 segmentos, conforme o tamanho deles, e muitos sistemas atuais começam com 10.

**2. Prevenção de congestionamento.** Acima do limiar, o crescimento é cauteloso: cerca de **1 segmento por ida e volta**.

**3. Reação à perda.** Depende da gravidade do sinal:

| Sinal                          | Interpretação                                  | Reação                                             |
| ------------------------------ | ---------------------------------------------- | -------------------------------------------------- |
| Três confirmações duplicadas   | um segmento se perdeu, mas os seguintes chegam | ssthresh = metade; cwnd = ssthresh; segue linear   |
| Tempo esgotado sem confirmação | quase nada está passando                       | ssthresh = metade; cwnd = 1; volta à partida lenta |

Acompanhe com ssthresh inicial de 16:

| Ida e volta | cwnd | Fase             | O que acontece                          |
| ----------- | ---- | ---------------- | --------------------------------------- |
| 1           | 1    | partida lenta    |                                         |
| 2           | 2    | partida lenta    |                                         |
| 3           | 4    | partida lenta    |                                         |
| 4           | 8    | partida lenta    |                                         |
| 5           | 16   | atingiu o limiar |                                         |
| 6           | 17   | prevenção        |                                         |
| 7           | 18   | prevenção        | três duplicadas: ssthresh = 9, cwnd = 9 |
| 8           | 9    | prevenção        |                                         |
| 9           | 10   | prevenção        | tempo esgotado: ssthresh = 5, cwnd = 1  |
| 10          | 1    | partida lenta    |                                         |
| 11          | 2    | partida lenta    |                                         |
| 12          | 4    | partida lenta    |                                         |
| 13          | 5    | atingiu o limiar | dobrar daria 8, mas o limiar é 5        |

O gráfico da cwnd tem forma de dente de serra: sobe aos poucos e cai pela metade. O esquema se chama **aumento aditivo e diminuição multiplicativa**. Ele leva conexões que disputam o mesmo enlace, em condições parecidas, a uma divisão aproximadamente justa.

### Janela e velocidade

A cada ida e volta, o emissor envia no máximo uma janela:

$$
\text{taxa} \approx \frac{\text{janela}}{\text{RTT}}
$$

Com janela de 64 000 bytes e RTT (tempo de ida e volta) de 20 ms, a taxa é $$64\,000 \times 8 / 0{,}02 = 25{,}6$$ Mbps, mesmo em um enlace de 1 Gbps. Com RTT de 200 ms, cai para 2,56 Mbps. A **distância** limita a velocidade, e não só o enlace.

Isso também explica por que arquivos pequenos não aproveitam enlaces rápidos: eles terminam durante a partida lenta. Com cwnd inicial de 10 segmentos de 1460 bytes, a primeira rodada leva 14 600 bytes, a segunda 29 200. Um arquivo de 40 kB precisa de duas rodadas, por mais rápido que seja o enlace.

### Além do Reno

- **CUBIC**, hoje padronizado e usado como padrão em vários sistemas, faz a janela crescer segundo uma função cúbica do tempo desde a última perda. Recupera-se mais depressa em enlaces rápidos e longos.
- **BBR** estima a capacidade e o RTT do caminho, em vez de usar a perda como sinal principal.
- **ECN** permite que roteadores marquem pacotes antes de precisar descartá-los.

A ideia central é a mesma em todos: sondar, observar o sinal e recuar.

## Erros comuns

### Usar uma janela no lugar da outra

A rwnd é informada pelo receptor, no cabeçalho. A cwnd é calculada pelo emissor e não aparece em nenhuma captura de pacotes. O limite é sempre a menor.

### Achar que partida lenta cresce devagar

Ela dobra a cada ida e volta. É lenta só em comparação com enviar tudo de uma vez. Quem cresce devagar é a prevenção.

### Voltar a cwnd para 1 em qualquer perda

Três confirmações duplicadas mostram que segmentos ainda chegam. Basta reduzir à metade. Só o tempo esgotado leva a cwnd a 1.

### Comprar mais banda para resolver RTT alto

Se a janela limita a transferência a 2,56 Mbps, um enlace dez vezes maior não muda nada. Aproxime o conteúdo do usuário, aumente a janela ou use conexões em paralelo.

## No dia a dia das empresas

**Cópia entre regiões.** O envio de cópias de segurança a outro continente usa uma pequena fração do enlace contratado. A equipe calcula janela dividida por RTT, vê que os números batem e ajusta os limites de memória dos soquetes.

**Consumidor lento.** Um serviço que envia dados em tempo real começa a acumular memória. A captura mostra janela zero: o cliente não lê o que recebe. A solução está no código do cliente, e não na rede.

**Páginas leves.** Reduzir uma página para que o essencial caiba nas primeiras rodadas melhora o tempo de abertura em redes móveis, nas quais o RTT é alto.
