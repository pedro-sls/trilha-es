---
title: "TCP: ACK, retransmissão e cálculo do RTO"
summary: Como o TCP descobre que um segmento se perdeu, por quanto tempo espera antes de reenviar e como calcula essa espera.
estimatedMinutes: 60
requires:
  - redes-de-computadores/tcp-controle-de-fluxo-e-congestionamento
  - introducao-a-programacao/vetores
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

Você envia uma mensagem e não recebe resposta. Ela se perdeu ou a outra pessoa está demorando? Se você reenviar cedo demais, repete algo que já chegou. Se esperar demais, os dois perdem tempo. O TCP enfrenta essa dúvida a cada segmento, em redes em que a resposta leva 1 milissegundo e em outras em que leva 600. Um tempo de espera fixo seria ruim em quase todas.

### Confirmação cumulativa

O número de confirmação informa o próximo byte esperado, o que confirma **tudo antes dele**. Se chega a confirmação 5001, os bytes até 5000 chegaram, mesmo que as confirmações intermediárias tenham se perdido.

A desvantagem aparece quando há uma falha no meio. O receptor guarda o que veio depois, mas só consegue repetir o número do buraco. Veja cinco segmentos de 1000 bytes, com o segundo perdido:

| Enviado (sequência) | Chegou? | Confirmação devolvida |
| ------------------- | ------- | --------------------- |
| 1                   | sim     | 1001                  |
| 1001                | **não** |                       |
| 2001                | sim     | 1001 (1ª duplicada)   |
| 3001                | sim     | 1001 (2ª duplicada)   |
| 4001                | sim     | 1001 (3ª duplicada)   |
| 1001, reenviado     | sim     | 5001                  |

Ao preencher o buraco, a confirmação salta para 5001, porque os outros três já estavam guardados.

### Confirmação atrasada

O receptor não precisa confirmar cada segmento na hora. Ele pode esperar um pouco, sempre menos de 500 ms, para aproveitar uma resposta de dados ou confirmar dois segmentos cheios de uma vez. Quando chega algo fora de ordem, porém, deve confirmar imediatamente, porque o emissor precisa saber.

### Duas formas de detectar a perda

**Tempo esgotado.** O emissor liga um relógio ao enviar. Se ele chega ao **RTO** (_Retransmission Timeout_) sem confirmação, o segmento mais antigo é reenviado. Funciona sempre, mas é lento.

**Retransmissão rápida.** Três confirmações **duplicadas** indicam que segmentos posteriores chegaram e um está faltando. O emissor reenvia na hora, sem esperar o relógio. Por que três, e não uma? Porque a rede pode apenas ter trocado a ordem dos pacotes, e uma duplicada isolada seria um alarme falso frequente.

A retransmissão rápida depende de haver segmentos depois do perdido. Se o último de todos se perde, não há duplicadas, e resta o relógio. Implementações modernas acrescentam técnicas baseadas em tempo para cobrir esse caso.

### Calcular o RTO

O RTO deve ser um pouco maior que o tempo de ida e volta (**RTT**), que varia. O TCP mede e mantém duas estimativas:

- **SRTT**: média suavizada do RTT;
- **RTTVAR**: quanto o RTT costuma se desviar da média.

As regras estão na RFC 6298. Na **primeira** medida $$R$$:

$$
SRTT = R \qquad RTTVAR = \frac{R}{2}
$$

Nas **seguintes**, com a nova medida $$R'$$, calcula-se nesta ordem:

$$
RTTVAR = \frac{3}{4} RTTVAR + \frac{1}{4} |SRTT - R'|
$$

$$
SRTT = \frac{7}{8} SRTT + \frac{1}{8} R'
$$

E, por fim, em ambos os casos:

$$
RTO = SRTT + 4 \times RTTVAR
$$

A regra completa troca o segundo termo pela precisão do relógio, quando esta é maior. Se o resultado for menor que **1 segundo**, a RFC recomenda arredondar para 1 segundo. Muitas implementações usam um mínimo menor. O Linux, por exemplo, adota 200 ms por padrão, mas para o segundo termo, e não para o total: com um RTT estável de 40 ms, o RTO fica perto de 240 ms. Antes de qualquer medida, o RTO é de 1 segundo.

### Exemplo resolvido

Medidas: 400, 600 e 440 ms.

**Primeira, 400.** SRTT = 400, RTTVAR = 200. RTO = 400 + 4 × 200 = **1200 ms**.

**Segunda, 600.**

- RTTVAR = 0,75 × 200 + 0,25 × |400 − 600| = 150 + 50 = 200
- SRTT = 0,875 × 400 + 0,125 × 600 = 350 + 75 = 425
- RTO = 425 + 800 = **1225 ms**

**Terceira, 440.**

- RTTVAR = 0,75 × 200 + 0,25 × |425 − 440| = 150 + 3,75 = 153,75
- SRTT = 0,875 × 425 + 0,125 × 440 = 371,875 + 55 = 426,875
- RTO = 426,875 + 615 = **1041,875 ms**

Quando as medidas ficam estáveis, o RTTVAR encolhe e o RTO se aproxima do SRTT. Quando variam, o RTO se afasta, para não reenviar à toa. Usar só a média não bastaria: um RTT médio de 100 ms com picos de 300 exige mais folga do que um RTT sempre igual a 100.

### Duas regras de prudência

**Não medir o que foi reenviado.** Se um segmento foi enviado duas vezes e chega uma confirmação, ela se refere a qual dos envios? Não há como saber, e a medida seria enganosa. Essa regra, o **algoritmo de Karn**, descarta tais amostras. A opção de carimbos de tempo do TCP elimina a dúvida.

**Recuar.** A cada tempo esgotado, o RTO **dobra**: 1 s, 2 s, 4 s, 8 s... Se a rede está congestionada, insistir no mesmo ritmo a pioraria. O recuo pode ter um teto, de no mínimo 60 segundos. Depois de várias tentativas, o TCP desiste e informa o erro ao programa.

## Erros comuns

### Atualizar o SRTT antes do RTTVAR

O desvio deve usar a média **antiga**. Na segunda medida do exemplo, trocar a ordem daria |425 − 600| = 175 em vez de 200, e o RTO sairia errado.

### Contar a primeira confirmação como duplicada

A confirmação que avança para 1001 é nova. As duplicadas são as repetições. São necessárias quatro confirmações iguais no total para disparar a retransmissão rápida.

### Achar que o receptor joga fora o que chegou fora de ordem

Em geral, ele guarda. Por isso, a confirmação salta de 1001 para 5001 assim que o buraco é preenchido.

### Pôr na aplicação um limite de tempo menor do que a rede precisa

Se a aplicação desiste em 500 ms e o RTO inicial é de 1 s, uma única perda no início da conexão já causa falha, sem que o TCP tenha tido chance de reenviar. Escolha limites que tolerem ao menos uma retransmissão.

## No dia a dia das empresas

**Latência com degraus.** O gráfico mostra a maioria das respostas em 30 ms e algumas em pouco mais de 1 segundo. O valor sugere perda do pacote que abre a conexão, que só é reenviado depois de 1 segundo. A equipe passa a investigar perdas na rede em vez do banco de dados.

**Novas tentativas na aplicação.** A mesma ideia do recuo serve para chamadas a serviços: esperar 1, 2, 4 segundos, com uma variação aleatória para que milhares de clientes não voltem juntos, e parar depois de um limite.
