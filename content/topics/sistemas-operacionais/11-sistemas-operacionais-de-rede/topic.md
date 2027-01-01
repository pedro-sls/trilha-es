---
title: "Sistemas operacionais de rede: protocolos e serviços"
summary: O que o sistema faz entre o seu programa e a rede, e como portas, protocolos e serviços se encaixam.
estimatedMinutes: 55
requires:
  - redes-de-computadores/programacao-com-sockets
  - sistemas-operacionais/tipos-de-sistemas-operacionais
  - sistemas-operacionais/comunicacao-e-sincronizacao
references:
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: DEITEL, Harvey M.; DEITEL, Paul J.; CHOFFNES, David R.
    title: Sistemas operacionais
    publisher: Pearson Prentice Hall
    year: 2005
---

## Explicação

Sua aplicação funciona no próprio servidor, mas ninguém consegue abri-la de outro computador. O programa está no ar, a rede está ligada e o endereço está certo. O que falta? A resposta está no que o sistema operacional faz entre o programa e o cabo.

### O que é um sistema operacional de rede

É um SO que, além de cuidar da própria máquina, permite usar e oferecer recursos pela rede: arquivos, impressoras, contas, páginas. Cada máquina continua com seu SO e sua identidade, e o usuário sabe que está acessando outra. Linux, Windows e macOS têm essas funções de fábrica.

O modelo mais comum é o **cliente-servidor**: um processo espera pedidos (servidor), e outro os faz (cliente). Os nomes descrevem papéis de processos, e não tipos de máquina. Seu notebook pode ter um servidor de banco de dados e um cliente dele ao mesmo tempo.

### Protocolos em camadas

Um **protocolo** é um acordo sobre o formato e a ordem das mensagens. Os da internet são organizados em camadas, e cada uma usa os serviços da camada de baixo:

| Camada     | Responsabilidade                               | Exemplos        | Quem costuma cuidar |
| ---------- | ---------------------------------------------- | --------------- | ------------------- |
| Aplicação  | O significado das mensagens                    | HTTP, DNS, SSH  | O programa          |
| Transporte | Entregar ao processo certo                     | TCP, UDP        | O núcleo do SO      |
| Internet   | Levar de uma máquina a outra, por várias redes | IP              | O núcleo do SO      |
| Enlace     | Transmitir em um trecho físico                 | Ethernet, Wi-Fi | O driver e a placa  |

Ao enviar, cada camada acrescenta seu cabeçalho, processo chamado **encapsulamento**. Quem recebe retira os cabeçalhos na ordem inversa.

### Endereço, porta e socket

O **endereço IP** identifica uma interface de rede de uma máquina. Como há muitos processos nela, a **porta**, um número de 0 a 65535, indica para qual deles os dados vão. O **socket** é a abstração que o SO entrega ao programa: um ponto de comunicação, usado quase como um arquivo.

No servidor, o caminho com TCP é este:

```python
import socket

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as servidor:
    servidor.bind(("127.0.0.1", 5000))
    servidor.listen()
    conexao, cliente = servidor.accept()
    with conexao:
        dados = conexao.recv(1024)
        conexao.sendall(dados.upper())
```

1. `socket` pede ao SO um ponto de comunicação.
2. `bind` associa o socket a um endereço e a uma porta. Se outro processo já usa a porta, o SO recusa.
3. `listen` avisa que ele aceitará conexões.
4. `accept` bloqueia o processo até alguém se conectar e devolve um **novo** socket, só para aquele cliente.
5. `recv` e `sendall` trocam os dados.

O cliente é mais simples:

```python
import socket

with socket.create_connection(("127.0.0.1", 5000)) as conexao:
    conexao.sendall(b"bom dia")
    print(conexao.recv(1024).decode())
```

Ele mostra `BOM DIA`. O SO escolhe para o cliente uma porta temporária livre. Uma conexão TCP é identificada por quatro valores: IP e porta de origem, IP e porta de destino. Por isso mil clientes podem usar a porta 443 do mesmo servidor sem se misturar.

### Em quais endereços o servidor escuta

O `bind` acima usou `127.0.0.1`, o endereço de **loopback**, que só existe dentro da própria máquina. Nenhum outro computador alcança esse servidor. Aqui está a causa mais comum do problema do começo.

- `127.0.0.1`: só processos da mesma máquina.
- `0.0.0.0`: todas as interfaces IPv4 da máquina.
- Um IP específico: só aquela interface.

Para ver quem está escutando no Linux:

```bash
ss -tln
```

```text
State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port
LISTEN  0       128           0.0.0.0:22         0.0.0.0:*
LISTEN  0       128         127.0.0.1:5000       0.0.0.0:*
```

A porta 22 aceita conexões de fora, se o firewall deixar. A 5000 atende só a própria máquina. Com `sudo` e a opção `-p`, o comando mostra também os processos. Pense antes de trocar para `0.0.0.0`: o serviço fica exposto a toda a rede.

### TCP ou UDP

| Aspecto          | TCP                               | UDP                                |
| ---------------- | --------------------------------- | ---------------------------------- |
| Conexão          | Sim, estabelecida antes           | Não                                |
| Entrega          | Confirmada, com reenvio           | Sem garantia                       |
| Ordem            | Preservada                        | Pode mudar                         |
| O que transporta | Fluxo contínuo de bytes           | Mensagens separadas                |
| Uso típico       | Páginas, arquivos, banco de dados | Consultas DNS, voz e vídeo ao vivo |

Quem garante a entrega no TCP é o núcleo. Ele numera os bytes, guarda cópia do que enviou e reenvia o que não foi confirmado. Em uma chamada de voz, um trecho atrasado não serve mais, e o UDP evita a espera pelo reenvio. O HTTP/3 usa o QUIC, que funciona sobre UDP e cuida da confiabilidade por conta própria.

### Como um pacote chega ao seu programa

1. A placa de rede recebe os dados, coloca-os na RAM e gera uma interrupção.
2. O driver os entrega à pilha de rede do núcleo.
3. O núcleo confere os cabeçalhos IP e TCP e aplica as regras do firewall.
4. Pela porta e pelos endereços, ele acha o socket e guarda os dados no buffer dele.
5. O processo que estava bloqueado em `recv` passa a pronto e, quando recebe a CPU, copia os dados.

São as mesmas ideias que você já estudou: interrupções, buffers, estados e escalonamento.

### Serviços de rede

| Serviço    | Para que serve                                        | Porta usual                        |
| ---------- | ----------------------------------------------------- | ---------------------------------- |
| DHCP       | Entregar configuração de rede a uma máquina que chega | 67 e 68 (UDP)                      |
| DNS        | Traduzir nomes em endereços                           | 53 (UDP e TCP)                     |
| SSH        | Acesso remoto com criptografia                        | 22 (TCP)                           |
| HTTP/HTTPS | Páginas e APIs                                        | 80 e 443 (TCP; no HTTP/3, 443 UDP) |
| SMB, NFS   | Usar arquivos de outra máquina como se fossem locais  | 445 e 2049 (TCP)                   |

Nos sistemas do tipo Unix, um serviço costuma ser um **daemon**, processo que executa em segundo plano. No Linux, o `systemd` costuma iniciá-los e reiniciá-los em caso de falha.

O DNS usa **cache**: o resultado de uma consulta pode ser guardado por um tempo definido por quem administra o domínio, o **TTL**. Isso reduz as consultas, mas faz com que uma mudança de endereço demore a ser percebida por todos.

## Erros comuns

### Supor que um recv recebe a mensagem inteira

O TCP transporta um fluxo de bytes, sem limites entre mensagens. O que foi enviado de uma vez pode chegar em partes, ou junto com o envio seguinte. O protocolo da aplicação precisa indicar onde cada mensagem termina, com um tamanho no começo ou um separador, e o programa deve ler em um laço.

### Confundir recusa com silêncio

"Connection refused" significa que a máquina respondeu, mas nada escuta naquela porta. Um tempo esgotado (_timeout_) indica que não houve resposta: firewall, rota ou máquina desligada. Cada mensagem leva a uma investigação diferente.

### Chamar a internet sem definir um limite de tempo

Sem limite, um servidor que não responde pode deixar o processo bloqueado por muito tempo. Defina um tempo máximo e decida o que fazer quando ele estourar.

### Achar que UDP é um TCP com defeito

O UDP faz menos de propósito. Para quem prefere o dado novo ao dado atrasado, ou quer controlar a confiabilidade por conta própria, isso é uma vantagem.

## No dia a dia das empresas

**Serviço no ar, mas inacessível.** A equipe verifica, em ordem: o processo está em execução? Escuta em qual endereço e porta (`ss -tln`)? Responde localmente? O firewall permite? O nome aponta para o IP certo? Seguir as camadas evita mudar configurações ao acaso.

**Porta em uso.** O deploy falha com "Address already in use". A versão anterior ainda está em execução e ocupa a porta. A equipe localiza o processo, entende por que ele não terminou e corrige o encerramento, em vez de só trocar o número da porta.

**Mudança de servidor sem surpresa.** Antes de migrar o site, a equipe reduz o TTL do registro DNS e espera o prazo antigo vencer. No dia da troca, os clientes passam a usar o novo endereço em minutos. O servidor antigo fica no ar até as últimas conexões acabarem.
