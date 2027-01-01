---
title: "Protocolos de aplicação: DNS e DHCP"
summary: Como nomes viram endereços, como uma máquina recebe sua configuração de rede e como diagnosticar falhas nos dois serviços.
estimatedMinutes: 65
requires:
  - redes-de-computadores/udp
  - redes-de-computadores/enderecamento-e-roteamento-ip
  - introducao-a-programacao/strings
references:
  - author: "MOCKAPETRIS, P. V."
    title: "Domain names: implementation and specification (RFC 1035)"
    publisher: "IETF"
    year: 1987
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

Você liga o notebook em um café, conecta ao Wi-Fi e abre um site. Duas coisas aconteceram antes da primeira página. O notebook, que não sabia nada sobre aquela rede, recebeu um endereço, uma máscara, o roteador e o servidor de nomes. Esse é o trabalho do **DHCP**. Depois, o nome digitado foi convertido em um endereço IP. Esse é o trabalho do **DNS**. Quando um deles falha, a impressão é de que "a Internet caiu", com o cabo e o sinal perfeitos.

### DNS: um banco de dados distribuído

Um único computador com todos os nomes do mundo seria lento, frágil e impossível de atualizar. O DNS (_Domain Name System_) divide a responsabilidade em uma **árvore**. Leia `www.example.com.` da direita para a esquerda:

| Parte     | Nível                  | Quem responde                                          |
| --------- | ---------------------- | ------------------------------------------------------ |
| `.`       | raiz                   | servidores raiz: sabem quem cuida de `com`             |
| `com`     | domínio de topo        | servidores de `com`: sabem quem cuida de `example.com` |
| `example` | domínio                | servidores de `example.com`: sabem os dados finais     |
| `www`     | nome dentro do domínio | os mesmos servidores do domínio                        |

O servidor que detém os dados oficiais de uma parte da árvore é **autoritativo** para ela. A parte administrada em conjunto é uma **zona**.

### O caminho de uma consulta

Seu computador não percorre a árvore. Ele pergunta a um **resolvedor recursivo**, do provedor, da empresa ou público, que faz o trabalho:

1. Computador → resolvedor: "qual é o IP de www.example.com?"
2. Resolvedor → raiz: "não sei, pergunte aos servidores de `com`".
3. Resolvedor → `com`: "não sei, pergunte aos servidores de `example.com`".
4. Resolvedor → `example.com`: "é este endereço".
5. Resolvedor → computador: a resposta.

A primeira pergunta é **recursiva**: quer a resposta pronta. As do resolvedor são **iterativas**: cada servidor indica o próximo.

Quase nunca é preciso fazer tudo isso, porque cada resposta é guardada em **cache** pelo tempo indicado no campo **TTL**, em segundos. Ele não tem relação com o TTL do IP, que conta saltos. Até a resposta "esse nome não existe" fica guardada por um tempo.

### Tipos de registro

| Tipo  | Conteúdo                            | Exemplo de uso                       |
| ----- | ----------------------------------- | ------------------------------------ |
| A     | endereço IPv4                       | `www` → 203.0.113.5                  |
| AAAA  | endereço IPv6                       | `www` → 2001:db8::5                  |
| CNAME | outro nome, que é o verdadeiro      | `loja` → `cliente7.provedor.example` |
| MX    | servidor de e-mail, com preferência | `10 mx1.example.com`                 |
| NS    | servidores autoritativos da zona    | delegação                            |
| TXT   | texto livre                         | SPF, comprovação de posse do domínio |
| PTR   | do endereço para o nome             | consulta reversa                     |

Um nome com CNAME não pode ter outros registros de dados. Por isso, ele não serve para o topo do domínio (`example.com`), que precisa ter registros NS e SOA (este com os dados administrativos da zona).

### A mensagem

O DNS usa a porta **53**. A maioria das consultas vai por **UDP**. Se a resposta não cabe, vem marcada como truncada, e o cliente repete por **TCP**, que também deve estar liberado no firewall. O limite original era de 512 bytes, e a extensão **EDNS** permite anunciar tamanhos maiores.

Os nomes não são enviados com pontos. Cada parte, ou **rótulo**, vem precedida de um byte com seu tamanho, e um zero marca a raiz:

```text
03 77 77 77 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00
 3  w  w  w  7  e  x  a  m  p  l  e  3  c  o  m  fim
```

Um rótulo tem no máximo 63 bytes, e o nome completo, 255.

As consultas comuns não são cifradas. **DNS sobre TLS** e **DNS sobre HTTPS** escondem a pergunta de quem observa a rede. O **DNSSEC** resolve outro problema: assina os dados, para que se possa detectar uma resposta falsa. Ele não esconde nada.

### Investigar com dig

```bash
dig www.example.com A          # consulta ao resolvedor configurado
dig @192.0.2.53 www.example.com  # pergunta a um servidor específico (troque o IP)
dig +trace www.example.com     # percorre a árvore a partir da raiz
```

Na resposta, observe o estado: `NOERROR`, `NXDOMAIN` (o nome não existe) ou `SERVFAIL` (o resolvedor não conseguiu obter a resposta). `NOERROR` com zero respostas significa que o nome existe, mas não tem registro do tipo pedido.

### DHCP: receber a configuração

O **DHCP** (_Dynamic Host Configuration Protocol_) resolve um paradoxo: como pedir um endereço pela rede sem ter um endereço? A resposta é usar **difusão** e o endereço provisório 0.0.0.0. Ele roda sobre UDP: servidor na porta **67**, cliente na **68**. No IPv6, que não tem difusão, os mecanismos são outros.

| Mensagem | De → para          | Significado                                    |
| -------- | ------------------ | ---------------------------------------------- |
| DISCOVER | cliente → todos    | "há algum servidor DHCP aqui?"                 |
| OFFER    | servidor → cliente | "posso oferecer 192.168.10.70"                 |
| REQUEST  | cliente → todos    | "aceito a oferta do servidor X"                |
| ACK      | servidor → cliente | "confirmado, por 8 horas", mais a configuração |

O REQUEST vai em difusão para que outros servidores que fizeram ofertas saibam que não foram escolhidos e liberem seus endereços.

Junto vêm as **opções**: máscara, roteador padrão, servidores DNS e o tempo de concessão.

### Concessão e renovação

O endereço é emprestado por um prazo, a **concessão** (_lease_). Para um prazo de 8 horas, com os valores padrão:

- na **metade** (4 h), o cliente pede renovação ao mesmo servidor, diretamente;
- em **87,5%** (7 h), sem resposta, pede a qualquer servidor, em difusão;
- no fim (8 h), deve parar de usar o endereço e recomeçar.

Prazos curtos servem a redes com muita rotatividade, como a de um café. Prazos longos diminuem o tráfego e toleram melhor uma queda do servidor.

A difusão não atravessa roteadores. Para não ter um servidor em cada sub-rede, o roteador pode atuar como **agente de retransmissão** (_relay_) e encaminhar os pedidos a um servidor central, informando de qual sub-rede vieram.

Servidores e impressoras precisam de endereço previsível. A **reserva** associa um endereço fixo ao MAC, mantendo a configuração centralizada.

### Quando ninguém responde

Sem DHCP, muitos sistemas adotam um endereço em **169.254.0.0/16**. Ele permite falar com vizinhos no mesmo enlace, mas não com a Internet. Ver esse endereço é um diagnóstico quase pronto: o pedido não teve resposta.

## Erros comuns

### Dizer que o DNS "se propaga"

Ninguém empurra a mudança pelo mundo. Os resolvedores mantêm a resposta antiga até o TTL dela vencer. Quem não tinha nada guardado já recebe a nova. Por isso, dá para prever a espera.

### Diminuir o TTL na hora da mudança

O TTL antigo já foi entregue. Se era de um dia, a cópia pode durar um dia. Diminua com essa antecedência.

### Testar só com ping

O `ping` mistura DNS, rede e ICMP. Use `dig` para testar o nome e `ping` com um endereço IP para testar a rede.

### Ligar um roteador doméstico na rede da empresa

Ele traz um servidor DHCP ativo e começa a responder pedidos com endereços e roteador errados. Parte das máquinas perde acesso, de modo aparentemente aleatório. Comutadores gerenciáveis podem bloquear respostas DHCP de portas não autorizadas.

## No dia a dia das empresas

**Troca de servidor sem interrupção.** Dois dias antes, a equipe reduz o TTL de um dia para 5 minutos. No dia, altera o registro e mantém o servidor antigo no ar até o tráfego sumir. Depois, volta ao TTL maior.

**Subdomínio esquecido.** Um CNAME aponta para um serviço de hospedagem que foi cancelado. Outra pessoa registra aquele nome no provedor e passa a publicar conteúdo sob o domínio da empresa. Ao desativar um serviço, remova também o registro.

**Aplicação com endereço antigo.** O DNS já mudou, e um serviço continua usando o IP anterior, porque o programa resolveu o nome uma vez, ao iniciar. A solução é respeitar o TTL no código ou renovar as conexões de tempos em tempos.
