---
title: Serviços e funcionalidades da camada de transporte
summary: Como portas e soquetes levam os dados ao programa certo e que garantias o transporte pode acrescentar ao IP.
estimatedMinutes: 45
requires:
  - redes-de-computadores/protocolos-de-inter-rede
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

No seu computador, ao mesmo tempo, o navegador tem dez abas abertas, o editor sincroniza arquivos e uma chamada de vídeo está em curso. Todos os pacotes chegam ao mesmo endereço IP. O IP entrega na máquina, como um carteiro que deixa a correspondência na portaria. Falta alguém que leve cada carta ao apartamento certo. E falta decidir o que fazer se uma carta se perder.

São esses os dois papéis da **camada de transporte**: ligar **processos**, isto é, programas em execução, e não só máquinas; e, quando for preciso, transformar o serviço incerto do IP em algo mais confiável.

### Portas

A **porta** é um número de 16 bits, de 0 a 65535, que identifica uma ponta da comunicação dentro da máquina. Todo segmento TCP e todo datagrama UDP leva uma porta de origem e uma de destino.

| Faixa         | Nome                  | Uso                                                              |
| ------------- | --------------------- | ---------------------------------------------------------------- |
| 0 a 1023      | de sistema            | serviços conhecidos: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS |
| 1024 a 49151  | de usuário            | serviços registrados, como 5432 do PostgreSQL                    |
| 49152 a 65535 | dinâmicas ou efêmeras | sugeridas para clientes, por tempo curto                         |

O servidor usa uma porta conhecida, para que o cliente saiba aonde ir. O cliente recebe do sistema operacional uma **porta efêmera** livre, e muitos sistemas usam uma faixa um pouco diferente da sugerida. A porta é uma convenção: nada impede um servidor Web de usar a 8080, desde que o cliente saiba disso.

As portas do TCP e do UDP são independentes. A 53 do TCP e a 53 do UDP podem ser atendidas por programas diferentes.

### Multiplexar e demultiplexar

**Multiplexar** é juntar, na saída, os dados de vários programas no mesmo IP, marcando cada um com suas portas. **Demultiplexar** é o inverso, na chegada: entregar cada segmento ao **soquete** correto. O soquete é a ponta pela qual um programa envia e recebe.

O critério é diferente nos dois protocolos:

- **UDP**: o soquete é escolhido, em geral, pelo IP e porta **de destino**. Dois clientes diferentes que enviam à porta 53 chegam ao mesmo soquete, e o programa olha a origem para saber a quem responder.
- **TCP**: a conexão é identificada por **quatro valores**: IP e porta de origem, IP e porta de destino.

Veja três conexões com o mesmo servidor 203.0.113.5:443:

| Origem             | Destino         | Conexão               |
| ------------------ | --------------- | --------------------- |
| 198.51.100.7:50001 | 203.0.113.5:443 | aba 1 do computador A |
| 198.51.100.7:50002 | 203.0.113.5:443 | aba 2 do computador A |
| 198.51.100.9:50001 | 203.0.113.5:443 | computador B          |

As três usam a mesma porta do servidor e não se misturam, porque nenhum conjunto de quatro valores se repete. O servidor tem um soquete que **escuta** novas conexões e outro para **cada** conexão estabelecida.

### Que garantias são possíveis

O IP pode perder, duplicar, reordenar ou corromper. O transporte pode tratar disso ou deixar para a aplicação:

| Função                           | UDP                 | TCP                           |
| -------------------------------- | ------------------- | ----------------------------- |
| Portas                           | sim                 | sim                           |
| Detectar erro nos dados          | soma de verificação | soma de verificação           |
| Confirmar e retransmitir         | não                 | sim                           |
| Entregar em ordem, sem repetição | não                 | sim                           |
| Controle de fluxo                | não                 | sim: não afoga o **receptor** |
| Controle de congestionamento     | não                 | sim: não afoga a **rede**     |
| Preservar o limite das mensagens | sim                 | não: é um fluxo de bytes      |
| Conexão prévia                   | não                 | sim                           |

Nenhum dos dois promete velocidade mínima ou atraso máximo, porque a rede embaixo não oferece essa garantia. E nenhum deles cifra os dados: a criptografia vem de uma camada adicional, o **TLS**, sobre o TCP.

### Como construir confiabilidade sobre o que falha

Você pode deduzir os mecanismos do TCP a partir dos problemas:

1. **O dado pode corromper-se.** Acrescente uma soma de verificação e descarte o que não confere.
2. **O dado pode perder-se.** O receptor **confirma** (ACK) o que recebeu, e o emissor **retransmite** se a confirmação demorar.
3. **A confirmação pode perder-se.** O emissor reenvia algo que já chegou. Para reconhecer a repetição, numere os dados.
4. **Esperar uma confirmação para cada envio é lento.** Permita vários envios pendentes, dentro de uma **janela**.

O quarto ponto faz enorme diferença. Suponha pacotes de 1500 bytes, um enlace de 100 Mbps e 40 ms de ida e volta. Transmitir um pacote leva $$1500 \times 8 / 10^8 = 0{,}12$$ ms. Enviando um por vez e esperando, sai um pacote a cada 40,12 ms, cerca de 0,3 Mbps em um enlace de 100. Com muitos pacotes em trânsito, o mesmo enlace pode ser ocupado por inteiro.

### Fluxo de bytes ou mensagens

O UDP entrega datagramas inteiros: cada recebimento traz exatamente um envio. O TCP entrega uma **sequência de bytes**. Se o programa envia "bom" e depois "dia", o outro lado pode receber "bomdia" de uma vez, ou "bo" e "mdia". Cabe à aplicação marcar onde cada mensagem termina, com um delimitador ou informando o tamanho antes.

### Ver isso na sua máquina

No Linux, o comando `ss` lista soquetes: `-t` para TCP, `-u` para UDP, `-l` só os que escutam, `-a` todos, `-n` com números, `-p` com o processo. Um trecho da saída de `ss -tan`, com menos colunas:

```text
State   Local Address:Port     Peer Address:Port
LISTEN  0.0.0.0:443            0.0.0.0:*
LISTEN  127.0.0.1:5432         0.0.0.0:*
ESTAB   203.0.113.5:443        198.51.100.7:50001
```

A primeira linha aceita conexões por qualquer interface. A segunda só aceita conexões da própria máquina, pois escuta em 127.0.0.1. A terceira é uma conexão aberta.

## Erros comuns

### Achar que cada conexão ocupa uma porta do servidor

Um servidor atende milhares de conexões na porta 443. O que limita é memória, processamento e quantidade de arquivos abertos, e não as 65 536 portas.

### Confundir controle de fluxo com controle de congestionamento

O de fluxo protege o receptor lento. O de congestionamento protege a rede entre os dois. Uma transferência pode estar limitada por um, pelo outro ou pela própria aplicação.

### Tratar um recebimento TCP como uma mensagem

O programa funciona no teste local, em que tudo chega junto, e falha em produção. Leia até completar a mensagem, conforme o formato combinado.

### Escutar em 127.0.0.1 e esperar acesso externo

O serviço responde na própria máquina e recusa os demais. Verifique o endereço de escuta antes de mexer no firewall.

## No dia a dia das empresas

**Porta em uso.** Ao iniciar o servidor de desenvolvimento, aparece "endereço já em uso". Outro processo já escuta naquela porta. O `ss -ltnp` mostra qual é, e a pessoa decide encerrá-lo ou usar outra.

**Serviço em contêiner inacessível.** A aplicação funciona dentro do contêiner e não responde fora dele, porque escuta em 127.0.0.1, que ali é o próprio contêiner. Mudar para 0.0.0.0 e publicar a porta resolve.

**Banco exposto.** Uma revisão encontra o banco de dados escutando em todas as interfaces de um servidor público. A equipe o restringe à rede interna, pois só a aplicação precisa alcançá-lo.
