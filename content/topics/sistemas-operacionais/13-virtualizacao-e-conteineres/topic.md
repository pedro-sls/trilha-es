---
title: Virtualização e conteinerização
summary: Como uma máquina física vira várias, o que um contêiner realmente é e quando escolher cada opção.
estimatedMinutes: 65
requires:
  - introducao-a-sistemas-abertos/maquina-virtual
  - sistemas-operacionais/protecao-e-seguranca
  - sistemas-operacionais/sistemas-operacionais-de-rede
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Arquitetura de sistemas operacionais
    publisher: LTC
    year: 2013
---

## Explicação

Uma empresa tem dois sistemas. Um exige uma versão antiga de uma biblioteca, e o outro, a versão nova. Instalar as duas na mesma máquina causa conflito. Comprar um servidor para cada um resolve, mas os dois ficam quase sempre ociosos. A saída é dividir uma máquina em ambientes isolados, e há duas maneiras de fazer isso.

### Máquinas virtuais

Uma **máquina virtual** (VM) é um computador simulado por software, com CPU, memória, disco e placa de rede virtuais. Dentro dela, instala-se um sistema operacional completo, o **convidado**. Quem cria e controla as VMs é o **hipervisor**.

| Tipo de hipervisor | Onde executa                        | Exemplos                       |
| ------------------ | ----------------------------------- | ------------------------------ |
| Tipo 1             | Diretamente sobre o hardware        | VMware ESXi, Xen, Hyper-V      |
| Tipo 2             | Como programa de um SO já instalado | VirtualBox, VMware Workstation |

O KVM não se encaixa bem na divisão, porque transforma o próprio núcleo Linux em hipervisor.

O núcleo do convidado acredita controlar a máquina e tenta executar instruções privilegiadas. Se elas chegassem ao hardware, ele poderia interferir nas outras VMs. Os processadores atuais têm **suporte à virtualização**: o convidado executa quase tudo na velocidade normal, e as operações sensíveis passam o controle ao hipervisor.

Cada VM tem o próprio núcleo. Assim, uma máquina com Linux pode executar uma VM com Windows. O preço é que cada VM ocupa memória e disco com um sistema inteiro e precisa iniciá-lo.

### Contêineres

Um **contêiner** é um grupo de processos comuns, isolados do restante pelo núcleo do SO. Não há hardware simulado nem segundo núcleo. No Linux, o isolamento vem principalmente de duas funções do núcleo:

**Namespaces** limitam o que o processo **vê**:

| Namespace | O que fica separado                                   |
| --------- | ----------------------------------------------------- |
| PID       | Numeração de processos: o primeiro do contêiner é o 1 |
| Network   | Interfaces, portas e rotas                            |
| Mount     | Pontos de montagem, isto é, a árvore de arquivos      |
| UTS       | Nome da máquina                                       |
| IPC       | Filas e memória compartilhada                         |
| User      | Numeração de usuários e grupos                        |

**Cgroups** limitam quanto o processo **usa**: memória, CPU, quantidade de processos e acesso a disco.

O Linux tem ainda outros namespaces, como os de cgroup e de tempo. Mas a ideia central é esta: o processo do contêiner aparece na lista de processos da máquina hospedeira como qualquer outro, com outro PID.

### VM ou contêiner

| Aspecto    | Máquina virtual    | Contêiner                                   |
| ---------- | ------------------ | ------------------------------------------- |
| Núcleo     | Um por VM          | Compartilhado com o hospedeiro              |
| Início     | Segundos a minutos | Em geral, menos de alguns segundos          |
| Espaço     | Sistema completo   | Programa e suas dependências                |
| Isolamento | Mais forte         | Mais fraco: uma falha do núcleo afeta todos |
| Outro SO   | Sim                | Não, precisa ser compatível com o núcleo    |

As duas opções convivem. É comum executar contêineres dentro de VMs: a VM separa clientes, e os contêineres separam as partes de cada sistema. No Windows e no macOS, o Docker Desktop usa uma VM com Linux para executar contêineres Linux.

### Imagens e camadas

Uma **imagem** é o modelo a partir do qual contêineres são criados: arquivos, configurações e o comando inicial. Ela é formada por **camadas** que não mudam, empilhadas. Cada instrução que altera arquivos cria uma camada com as diferenças.

Ao iniciar um contêiner, acrescenta-se uma camada fina de **escrita**. Se ele altera um arquivo da imagem, o arquivo é antes copiado para essa camada. É a **cópia na escrita** (_copy-on-write_). Dez contêineres da mesma imagem compartilham as camadas e só guardam o que mudaram.

A camada de escrita é apagada junto com o contêiner. Dados que devem permanecer, como os de um banco, ficam em um **volume**, um armazenamento separado, com vida própria.

### Um Dockerfile comentado

O **Dockerfile** é a receita da imagem. Para uma aplicação Python que escuta na porta 8000:

```dockerfile
FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd --create-home loja
USER loja
EXPOSE 8000
CMD ["python", "app.py"]
```

- `FROM` escolhe a imagem de partida.
- `WORKDIR` define a pasta de trabalho.
- `requirements.txt` é copiado antes do resto por causa do **cache**: uma camada só é refeita se algo mudou nela ou antes dela. Mudar o código não obriga a reinstalar as bibliotecas.
- `USER` faz a aplicação executar sem ser administradora.
- `EXPOSE` apenas documenta a porta. Ele não a publica.
- `CMD` é o comando inicial. Na forma de lista, o programa é executado diretamente, sem um shell no meio, e pode tratar os sinais de encerramento.

Para construir e executar:

```bash
docker build -t loja:1.0 .
docker run -d --name loja -p 127.0.0.1:8080:8000 --memory=256m --cpus=0.5 -v dados-loja:/dados loja:1.0
docker logs loja
docker stats --no-stream loja
```

O `-p` liga a porta 8080 da máquina, só no loopback, à 8000 do contêiner. O `--memory` define o máximo de memória, e o `--cpus`, o máximo de CPU, aqui meio processador. O `-v` monta o volume `dados-loja` em `/dados`. Sem `--memory` e `--cpus`, o contêiner não tem limite próprio e pode usar tudo o que o núcleo permitir. O usuário `loja` precisa ter permissão de escrita na pasta do volume, o que se prepara na imagem.

Dentro do contêiner, a aplicação deve escutar em `0.0.0.0`. O `127.0.0.1` de lá é o loopback do próprio contêiner, e a porta publicada não o alcança.

### Muitos contêineres

Com dezenas deles em várias máquinas, surgem perguntas: onde executar cada um? O que fazer se um parar? Como trocar a versão sem sair do ar? Um **orquestrador**, como o Kubernetes, responde a partir de uma descrição do estado desejado, como "três cópias da versão 1.2", e age para mantê-lo.

## Erros comuns

### Tratar o contêiner como uma VM pequena

Entrar no contêiner e instalar pacotes à mão funciona até ele ser recriado, quando tudo se perde. Mude o Dockerfile, gere uma nova imagem e substitua o contêiner.

### Guardar dados na camada de escrita

O banco funciona bem durante semanas. Na atualização, o contêiner é removido, e os dados vão com ele. Use um volume desde o começo e faça backup dele. O volume protege contra a troca do contêiner, e não contra a perda do disco.

### Apagar um segredo em uma camada posterior

Copiar uma chave com `COPY` e apagá-la com `RUN rm` esconde o arquivo na camada de cima, mas ele continua na de baixo. Quem tem a imagem consegue recuperá-lo. Não coloque segredos na imagem: entregue-os na execução ou use o recurso de segredos da construção.

### Achar que o contêiner isola tudo

O núcleo é compartilhado. Executar como administrador, usar `--privileged` ou montar o socket do Docker dentro do contêiner enfraquece muito o isolamento. Quem controla o serviço do Docker, na instalação comum, tem na prática poder de administrador sobre a máquina.

## No dia a dia das empresas

**Ambiente igual para todos.** Uma pessoa nova na equipe leva dois dias para configurar banco, cache e bibliotecas. Com um arquivo do Docker Compose no repositório, ela inicia tudo com um comando, nas mesmas versões usadas pelos colegas.

**Contêiner que reinicia sozinho.** A aplicação é encerrada várias vezes ao dia. O `docker inspect` mostra que ela ultrapassou o limite de memória. A equipe mede o consumo, corrige um vazamento e ajusta o limite com base nos números, em vez de apenas removê-lo.

**Volta rápida à versão anterior.** A versão 1.8 apresenta um defeito logo após a publicação. Como a imagem 1.7 continua guardada, a equipe a coloca de volta em minutos. Para isso funcionar, as mudanças no banco de dados também precisam ser compatíveis com a versão anterior.
