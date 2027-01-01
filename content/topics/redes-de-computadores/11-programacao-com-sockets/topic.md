---
title: Programação cliente-servidor e API de sockets com TCP e UDP
summary: Como escrever clientes e servidores em Python com soquetes, separar mensagens em um fluxo e atender vários clientes.
estimatedMinutes: 70
requires:
  - redes-de-computadores/escolha-do-transporte
  - introducao-a-programacao/strings
  - introducao-a-programacao/funcoes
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

Você quer que dois programas em máquinas diferentes troquem mensagens. Nenhum dos dois precisa montar cabeçalhos nem calcular somas de verificação: isso é trabalho do sistema operacional. O programa pede o que precisa por uma interface chamada **API de soquetes** (_sockets_). O **soquete** é a ponta da comunicação que o sistema entrega ao programa, usada de forma parecida com um arquivo aberto.

No modelo **cliente-servidor**, o **servidor** espera em um endereço conhecido, e o **cliente** toma a iniciativa.

### A sequência de chamadas no TCP

| Servidor                     | Cliente                | O que ocorre na rede |
| ---------------------------- | ---------------------- | -------------------- |
| `socket()` cria o soquete    | `socket()`             | nada                 |
| `bind()` escolhe IP e porta  |                        | nada                 |
| `listen()` passa a aceitar   |                        | nada                 |
| `accept()` espera um cliente | `connect()`            | aperto de mão        |
| `recv()` e `sendall()`       | `sendall()` e `recv()` | dados e confirmações |
| `close()`                    | `close()`              | FIN e ACK            |

O `accept` devolve um **novo** soquete, exclusivo daquele cliente. O original continua escutando.

### Um servidor e um cliente TCP

O protocolo é simples: cada mensagem é uma linha de texto, e o servidor a devolve em maiúsculas. Execute cada programa em um terminal, na sua máquina. O navegador não permite abrir soquetes.

```python
# servidor_tcp.py
import socket

ENDERECO = ("127.0.0.1", 5000)

with socket.create_server(ENDERECO) as servidor:
    print("Aguardando em", ENDERECO)
    while True:
        conexao, cliente = servidor.accept()
        with conexao, conexao.makefile("rw", encoding="utf-8", newline="\n") as canal:
            for linha in canal:
                canal.write(linha.strip().upper() + "\n")
                canal.flush()
```

```python
# cliente_tcp.py
import socket

with socket.create_connection(("127.0.0.1", 5000), timeout=5) as conexao:
    with conexao.makefile("rw", encoding="utf-8", newline="\n") as canal:
        canal.write("bom dia\n")
        canal.flush()
        print(canal.readline().strip())
```

```text
BOM DIA
```

- `create_server` reúne `socket`, `bind` e `listen`.
- `makefile` permite ler **linhas completas**, em vez de pedaços.
- `flush` envia o que ainda está na memória do programa. Sem ele, os dois lados podem esperar um pelo outro.
- `with` fecha o soquete mesmo se houver erro.
- O `for` termina quando o cliente fecha a conexão.

### O TCP não conhece mensagens

Este é o ponto que mais causa defeitos. `recv(1024)` significa "me dê **até** 1024 bytes do que já chegou". Pode vir metade de uma mensagem, ou três de uma vez. O que marca o limite é um combinado entre os programas:

**Delimitador**: um caractere que não aparece no conteúdo, como a quebra de linha. O receptor acumula os pedaços e separa as mensagens completas:

```python
def separar(acumulado, pedaco):
    partes = (acumulado + pedaco).split("\n")
    return partes[:-1], partes[-1]


acumulado = ""
for pedaco in ["ola\nbo", "m d", "ia\ntch"]:
    mensagens, acumulado = separar(acumulado, pedaco)
    print(mensagens, repr(acumulado))
```

```text
['ola'] 'bo'
[] 'bom d'
['bom dia'] 'tch'
```

O último item da divisão é sempre o resto incompleto, talvez vazio.

**Tamanho na frente**: um número de bytes fixo informa quanto ler em seguida. Serve para dados binários:

```python
import struct


def receber_exato(conexao, quantidade):
    dados = b""
    while len(dados) < quantidade:
        pedaco = conexao.recv(quantidade - len(dados))
        if not pedaco:
            raise ConnectionError("conexão encerrada no meio da mensagem")
        dados += pedaco
    return dados


def receber_mensagem(conexao):
    (tamanho,) = struct.unpack("!I", receber_exato(conexao, 4))
    if tamanho > 1_000_000:
        raise ValueError("mensagem grande demais")
    return receber_exato(conexao, tamanho)
```

- `recv` devolve `b""` quando o outro lado encerrou o envio. Ignorar isso cria um laço infinito.
- `"!I"` é um inteiro de 4 bytes na **ordem da rede**, com o byte mais significativo primeiro. Máquinas diferentes guardam números em ordens diferentes, e a ordem combinada evita confusão.
- O limite de tamanho impede que um cliente mal-intencionado esgote a memória.

### UDP: cada envio é uma mensagem

Não há conexão, `listen` nem `accept`:

```python
# servidor_udp.py
import socket

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as servidor:
    servidor.bind(("127.0.0.1", 5001))
    while True:
        dados, cliente = servidor.recvfrom(2048)
        servidor.sendto(dados.upper(), cliente)
```

```python
# cliente_udp.py
import socket

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as cliente:
    cliente.settimeout(2)
    for tentativa in range(3):
        try:
            cliente.sendto("bom dia".encode(), ("127.0.0.1", 5001))
            dados, origem = cliente.recvfrom(2048)
            print(dados.decode())
            break
        except OSError:
            print("sem resposta, tentando de novo")
```

`recvfrom` informa quem enviou, para que o servidor saiba a quem responder. O cliente precisa de limite de tempo, porque a mensagem pode se perder. `OSError` cobre tanto o tempo esgotado quanto o erro que alguns sistemas devolvem quando ninguém escuta na porta.

### Atender vários clientes

O servidor TCP mostrado atende um cliente por vez. Enquanto conversa com o primeiro, os outros esperam na fila. Há três caminhos usuais:

| Técnica                | Ideia                                       | Boa para                                 |
| ---------------------- | ------------------------------------------- | ---------------------------------------- |
| Uma thread por cliente | cada conversa roda em sua linha de execução | dezenas ou centenas de clientes          |
| Eventos (`asyncio`)    | um laço atende quem tem dados prontos       | milhares de conexões, na maioria ociosas |
| Vários processos       | o trabalho se divide entre núcleos          | tarefas que ocupam o processador         |

Com threads, a mudança é pequena:

```python
# servidor_threads.py
import socket
import threading


def atender(conexao):
    with conexao, conexao.makefile("rw", encoding="utf-8", newline="\n") as canal:
        for linha in canal:
            canal.write(linha.strip().upper() + "\n")
            canal.flush()


with socket.create_server(("127.0.0.1", 5000)) as servidor:
    while True:
        conexao, cliente = servidor.accept()
        threading.Thread(target=atender, args=(conexao,), daemon=True).start()
```

### Texto vira bytes

A rede transporta bytes. `encode` transforma texto em bytes, e `decode` faz o contrário. Em UTF-8, "olá" tem 3 caracteres e 4 bytes. O tamanho enviado antes da mensagem deve ser o da sequência de **bytes**. E um pedaço recebido pode terminar no meio de um caractere, por isso acumule bytes e só decodifique a mensagem completa.

## Erros comuns

### Supor que um envio corresponde a um recebimento

Funciona na própria máquina, com mensagens curtas, e falha na Internet. Use delimitador ou tamanho e leia até completar.

### Usar send no lugar de sendall

`send` pode enviar só parte dos dados e devolve quantos bytes aceitou. `sendall` repete até terminar.

### Não definir limite de tempo

Sem limite, o programa fica preso se o outro lado some sem fechar a conexão. Use `timeout` no `create_connection` ou `settimeout`.

### Confiar no que chega

Tamanhos absurdos, texto inválido e linhas sem fim são entradas possíveis. Imponha limites e trate o erro encerrando só aquela conexão, e não o servidor inteiro.

## No dia a dia das empresas

**Integração com equipamento.** Uma balança industrial envia o peso por TCP, em linhas de texto. O programa lia blocos de tamanho fixo e às vezes registrava "12" em vez de "1250". Ler até a quebra de linha corrigiu o defeito, que só aparecia com a rede carregada.

**Bibliotecas prontas.** No trabalho diário, você usará HTTP, um cliente de banco ou uma fila de mensagens. Todos usam soquetes por baixo. Conhecer limites de tempo, conexões encerradas e leitura parcial ajuda a configurá-los e a entender suas mensagens de erro.
