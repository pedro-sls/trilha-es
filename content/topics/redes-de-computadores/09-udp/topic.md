---
title: Protocolo UDP
summary: O que o UDP acrescenta ao IP, como calcular sua soma de verificação e o que a aplicação precisa fazer quando o usa.
estimatedMinutes: 50
requires:
  - arquitetura-e-organizacao-de-computadores/aritmetica-binaria
  - redes-de-computadores/camada-de-transporte
  - introducao-a-programacao/funcoes
references:
  - author: "POSTEL, J."
    title: "User Datagram Protocol (RFC 768)"
    publisher: "IETF"
    year: 1980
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

Para descobrir o endereço de um site, seu computador envia uma pergunta de poucas dezenas de bytes e recebe uma resposta quase do mesmo tamanho. Com TCP, haveria três mensagens para abrir a conexão antes da pergunta e outras para fechá-la depois da resposta. Mais cerimônia do que conteúdo. Se a pergunta se perder, basta fazê-la de novo.

O **UDP** (_User Datagram Protocol_) atende esse tipo de situação. Ele é quase o IP puro, com duas adições: **portas**, para chegar ao programa certo, e uma **soma de verificação**, para detectar erros. Foi definido em 1980, na RFC 768, em três páginas.

### O que ele faz e o que não faz

O programa entrega ao UDP uma mensagem. O UDP coloca o cabeçalho e a passa ao IP, na hora. Do outro lado, a mensagem chega **inteira ou não chega**.

- Não há conexão, portanto não há espera inicial nem estado a guardar.
- Não há confirmação, retransmissão ou ordenação.
- Não há controle de fluxo nem de congestionamento: o programa envia no ritmo que quiser.
- O limite de cada mensagem é preservado. Dois envios nunca são colados em um recebimento.

Um mesmo soquete UDP pode conversar com muitos parceiros. E, ao contrário do TCP, o UDP pode ser usado para enviar a vários destinos de uma vez, por **difusão** ou **multicast**.

### O cabeçalho

São só 8 bytes:

| Bytes | Campo               | Observação                                     |
| ----- | ------------------- | ---------------------------------------------- |
| 0–1   | porta de origem     | para onde responder                            |
| 2–3   | porta de destino    | programa que recebe                            |
| 4–5   | comprimento         | cabeçalho **mais** dados; mínimo 8             |
| 6–7   | soma de verificação | cobre cabeçalho, dados e parte do cabeçalho IP |

Este datagrama leva o texto "oi" de 192.0.2.10 para 198.51.100.20:

```text
c350 2328 000a bda5 6f69
```

- `c350` = 50000, a porta de origem.
- `2328` = 9000, a porta de destino.
- `000a` = 10 bytes: 8 de cabeçalho e 2 de dados.
- `bda5`: soma de verificação.
- `6f69`: as letras "o" e "i" em ASCII.

### A soma de verificação da Internet

IP, ICMP, TCP e UDP usam o mesmo cálculo:

1. Separe os bytes em palavras de 16 bits. Se sobrar um byte, complete com zero à direita.
2. Some todas as palavras.
3. Se a soma passar de 16 bits, some o excesso de volta ao resultado. É o "vai um" circular.
4. Inverta todos os bits.

Exemplo com `e34f 2396 4427 99f3`:

```text
e34f + 2396 = 106e5
106e5 + 4427 = 14b0c
14b0c + 99f3 = 1e4ff
e4ff + 1 = e500          (o excesso volta)
invertendo e500 = 1aff
```

O emissor grava `1aff` no campo. O receptor soma tudo, inclusive esse campo. Se nada mudou, o resultado é `ffff`: `e500 + 1aff = ffff`.

No UDP e no TCP, a soma inclui também um **pseudocabeçalho**, com os IPs de origem e de destino, o número do protocolo e o comprimento. Ele não é transmitido e serve para detectar um pacote entregue à máquina errada.

A soma encontra muitos erros, mas não todos. Trocar duas palavras de lugar, por exemplo, não altera o resultado. E ela não protege contra alteração proposital, pois quem altera pode recalculá-la. Para isso, é preciso criptografia.

No IPv4, o UDP permite dispensar a soma, gravando zero. No IPv6, ela é obrigatória, com poucas exceções para túneis, porque o cabeçalho IPv6 não tem verificação própria.

### Qual tamanho usar

O campo de comprimento permite até 65 535 bytes. Descontados 8 do UDP e 20 do IPv4, restam 65 507 de dados. Mas um datagrama desses seria dividido em dezenas de fragmentos IP, e a perda de um só inutilizaria todos.

Para não fragmentar em Ethernet com IPv4, o limite é $$1500 - 20 - 8 = 1472$$ bytes. Como o caminho pode ter enlaces menores, muitos protocolos ficam perto de **1200 bytes**, valor que passa na maioria das redes.

### O que sobra para a aplicação

Quem escolhe UDP assume o que ele não faz, na medida da necessidade:

| Problema                              | Solução comum                                          |
| ------------------------------------- | ------------------------------------------------------ |
| A mensagem pode se perder             | limite de tempo e nova tentativa, com espera crescente |
| Resposta atrasada de um pedido antigo | identificador em cada pedido, repetido na resposta     |
| Mensagens fora de ordem               | número de sequência                                    |
| Pedido processado duas vezes          | operação que possa ser repetida sem efeito extra       |
| Excesso de envio                      | limitar o ritmo                                        |
| Privacidade                           | cifrar, por exemplo com DTLS, o TLS para datagramas    |

Se você precisa de todas as linhas da tabela, provavelmente precisa do TCP ou do QUIC, que já resolvem isso.

### O risco da amplificação

Como não há aperto de mão, o servidor não sabe se o IP de origem é verdadeiro. Um atacante pode enviar pedidos pequenos com o endereço da **vítima** como origem, e o servidor manda a ela respostas grandes. Serviços UDP abertos à Internet devem responder pouco a quem não foi verificado e limitar a quantidade de respostas. O QUIC, por exemplo, não envia mais do que três vezes o que recebeu antes de validar o endereço do cliente.

## Erros comuns

### Dizer que o UDP é mais rápido

Os pacotes viajam na mesma velocidade. O UDP evita a espera inicial e não segura dados por causa de uma perda. Para copiar um arquivo grande por completo, um TCP bem ajustado aproveita o enlace, e um UDP ingênuo só causa perdas.

### Supor que na rede local não há perda

Pacotes são descartados também quando o programa não os lê a tempo e a memória do soquete enche. Isso ocorre até entre dois processos da mesma máquina.

### Contar só os dados no comprimento

O campo inclui os 8 bytes de cabeçalho. Um datagrama sem dados tem comprimento 8.

### Esperar para sempre por uma resposta

O programa chama o recebimento sem limite de tempo, a resposta se perde, e ele trava. Defina sempre um limite.

## No dia a dia das empresas

**Métricas de aplicação.** O serviço envia contadores por UDP a um coletor. Se um pacote se perde, o gráfico quase não muda, e a aplicação nunca fica parada à espera do coletor. Para registros de cobrança, a equipe usa outro caminho, porque ali nenhuma perda é aceitável.

**Consulta de nomes intermitente.** Uma em cada tantas requisições demora alguns segundos a mais. O motivo é uma resposta DNS perdida, que só é pedida de novo depois do limite de tempo. Guardar as respostas por mais tempo diminui as consultas e a ocorrência do problema.
