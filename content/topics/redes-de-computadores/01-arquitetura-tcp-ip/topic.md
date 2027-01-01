---
title: Arquitetura TCP/IP
summary: Como as camadas dividem o trabalho de levar dados entre programas e o que acontece com uma mensagem em cada uma delas.
estimatedMinutes: 45
references:
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
---

## Explicação

Você abre o aplicativo do banco no celular, e o saldo aparece. O pedido saiu pelo Wi-Fi, passou pela fibra da operadora, por vários equipamentos de fabricantes diferentes e chegou a um servidor que nunca tinha "conversado" com o seu aparelho. Ninguém programou o aplicativo para saber o que é Wi-Fi ou fibra. Como isso funciona?

A resposta é dividir o problema em **camadas**. Cada camada resolve uma parte, oferece um **serviço** à camada de cima e usa o serviço da camada de baixo. As regras da conversa entre duas máquinas em uma mesma camada formam um **protocolo**: que mensagens existem, em que formato, em que ordem e o que fazer quando algo falha.

### As camadas

| Camada     | Pergunta que resolve                                 | Exemplos           | Unidade de dados                  |
| ---------- | ---------------------------------------------------- | ------------------ | --------------------------------- |
| Aplicação  | o que os programas dizem um ao outro?                | HTTP, DNS, SMTP    | mensagem                          |
| Transporte | a qual **programa** entregar, e com que garantias?   | TCP, UDP           | segmento (TCP) ou datagrama (UDP) |
| Rede       | como chegar à **máquina** de destino, em outra rede? | IP, ICMP           | datagrama ou pacote               |
| Enlace     | como passar ao **próximo equipamento** nesta rede?   | Ethernet, Wi-Fi    | quadro                            |
| Física     | como representar bits no meio?                       | cabo, fibra, rádio | bits                              |

Muitos autores juntam enlace e física em uma só camada, chamada de "acesso à rede", e contam quatro. O **modelo OSI**, outra referência famosa, tem sete: ele separa apresentação e sessão, que no TCP/IP ficam a cargo da aplicação. É por isso que se ouve falar em "problema de camada 7" para um defeito na aplicação e "camada 3" para um na rede.

### Encapsulamento

Ao descer pelas camadas, a mensagem recebe em cada uma um **cabeçalho** com as informações de que aquela camada precisa. Isso se chama **encapsulamento**. No destino, cada camada lê e retira o seu cabeçalho e entrega o resto para cima.

Considere uma requisição HTTP de 100 bytes, sobre TCP, IPv4 e Ethernet, com cabeçalhos sem opções:

| Camada     | Acrescenta                                         | Tamanho resultante |
| ---------- | -------------------------------------------------- | ------------------ |
| Aplicação  |                                                    | 100 bytes          |
| Transporte | cabeçalho TCP: 20 bytes                            | 120 bytes          |
| Rede       | cabeçalho IPv4: 20 bytes                           | 140 bytes          |
| Enlace     | cabeçalho Ethernet: 14 bytes; verificação: 4 bytes | 158 bytes          |

Só 100 dos 158 bytes são dados da aplicação, cerca de 63%. Com 1460 bytes de dados, o quadro teria 1518 bytes, e o aproveitamento subiria para 96%. Mensagens muito pequenas saem caras.

O quadro Ethernet comum carrega no máximo 1500 bytes de conteúdo. Esse limite é a **MTU** (_Maximum Transmission Unit_) do enlace.

### Três endereços, três alcances

| Endereço | Exemplo           | Identifica                      | Muda no caminho?  |
| -------- | ----------------- | ------------------------------- | ----------------- |
| Porta    | 443               | o programa dentro da máquina    | não               |
| IP       | 203.0.113.5       | a interface de rede da máquina  | não               |
| MAC      | 02:00:5e:10:00:01 | a placa de rede no enlace local | sim, a cada salto |

A coluna da direita vale para o caso puro. Um equipamento com tradução de endereços (**NAT**), comum em casa, altera IP e porta de origem de propósito. Ele será visto com o endereçamento.

### O que cada equipamento lê

Entre o seu computador e o servidor há equipamentos que não olham para tudo:

- o **comutador** (_switch_) trabalha no enlace: lê o endereço MAC e escolhe a porta física de saída;
- o **roteador** trabalha na rede: retira o quadro, lê o IP de destino, escolhe o próximo salto e monta **um novo quadro** para o enlace seguinte;
- só as **pontas** processam transporte e aplicação.

```text
Computador            Roteador             Servidor
aplicação  <----------------------------->  aplicação
transporte <----------------------------->  transporte
rede       <------->  rede      <-------->  rede
enlace     <------->  enlace    <-------->  enlace
```

O TCP do seu computador conversa com o TCP do servidor, e nenhum roteador precisa participar. Essa é uma decisão de projeto da Internet: o miolo da rede é simples, e a inteligência fica nas pontas.

### A ampulheta

No desenho da arquitetura, há muitas aplicações em cima, muitos tipos de enlace embaixo e, no meio, praticamente um protocolo: o IP. É o ponto comum. Uma tecnologia de enlace nova só precisa saber transportar IP para que todas as aplicações existentes funcionem nela. Um aplicativo novo só precisa usar TCP ou UDP sobre IP para rodar em qualquer enlace.

O IP foi mantido simples: ele se esforça para entregar, mas não garante. Um pacote pode se perder, chegar fora de ordem ou duplicado. É o **melhor esforço**. Quem precisa de garantia usa o TCP, que a constrói nas pontas.

### Diagnóstico por camadas

A divisão ajuda a encontrar defeitos. Quando "a Internet não funciona", teste de baixo para cima:

```bash
ip addr                       # tenho endereço IP nesta interface?
ping 192.168.1.1              # alcanço o roteador local?
ping 203.0.113.5              # alcanço uma máquina de fora?
getent hosts www.example.com  # o nome vira endereço?
curl -I https://www.example.com  # a aplicação responde?
```

Troque os dois endereços: o primeiro pelo do seu roteador, e o segundo, que é só um exemplo e não responde, pelo de uma máquina de fora. O primeiro teste que falha indica onde procurar. Se o endereço de fora responde e o nome não resolve, o problema está no DNS, e não no cabo. Uma ressalva: muitas redes bloqueiam o `ping`, portanto a falta de resposta a ele, sozinha, não prova que a máquina esteja fora do ar.

### Quem define as regras

Os protocolos da Internet são publicados em documentos chamados **RFC** (_Request for Comments_), abertos a qualquer pessoa. Uma RFC nunca é alterada: quando muda, sai outra, que a substitui ou atualiza. O TCP, definido em 1981 na RFC 793, hoje está na RFC 9293. Ao consultar uma, veja se ela foi tornada obsoleta.

## Erros comuns

### Achar que o roteador muda o IP de destino a cada salto

O roteador muda o **quadro**, com novos endereços MAC. O IP de destino continua o da máquina final, pois é ele que orienta todos os roteadores.

### Confundir a Web com a Internet

A Internet é a interligação de redes por IP. A Web é uma das aplicações que rodam sobre ela, com HTTP. E-mail, jogos e chamadas de vídeo usam a mesma Internet.

### Culpar a rede por qualquer falha

Um "erro 500" veio de uma aplicação que recebeu o pedido e respondeu. Enlace, rede e transporte funcionaram. Identifique a camada mais alta que respondeu antes de abrir chamado para a equipe de redes.

### Tratar as camadas como leis

São um modo de organizar. Há protocolos que ficam entre duas delas, como o TLS, e outros que juntam funções, como o QUIC, que reúne transporte e criptografia. Pergunte que problema o protocolo resolve antes de discutir o número da camada.

## No dia a dia das empresas

**Chamado de lentidão.** Um cliente diz que o sistema está lento. A equipe mede em partes: tempo para resolver o nome, para conectar e para o servidor responder. Os dois primeiros são de milissegundos, e o terceiro leva quatro segundos. A busca passa da rede para a consulta ao banco de dados.

**Aplicação em outro ambiente.** O mesmo serviço roda no computador de quem desenvolve, em contêineres e na nuvem sem mudar o código de rede, porque depende só de TCP e IP, e não do tipo de enlace.
