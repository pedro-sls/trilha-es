---
title: Comunicação e sincronização de processos
summary: Como processos e threads trocam dados e como evitar que atrapalhem uns aos outros ao usar o mesmo recurso.
estimatedMinutes: 60
requires:
  - sistemas-operacionais/processos-threads-e-escalonamento
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2011
---

## Explicação

Restam 10 ingressos. Duas pessoas compram um cada, no mesmo instante, atendidas por duas threads do mesmo servidor. As duas compras são confirmadas, mas o sistema registra que ainda há 9. Um ingresso foi vendido sem ser descontado. O código estava certo quando testado com uma compra por vez. O que faltou?

### A condição de corrida

Cada thread executa `ingressos = ingressos - 1`. Parece uma ação só, mas são três passos: ler, calcular e gravar. O sistema pode trocar de thread entre eles:

| Passo | Thread A          | Thread B          | `ingressos` |
| ----- | ----------------- | ----------------- | ----------- |
| 1     | lê 10             |                   | 10          |
| 2     |                   | lê 10             | 10          |
| 3     | calcula 9 e grava |                   | 9           |
| 4     |                   | calcula 9 e grava | 9           |

O resultado depende da ordem em que os passos se intercalam. Isso é uma **condição de corrida**. Ela é traiçoeira porque aparece só às vezes, e os testes comuns raramente a provocam.

O trecho que usa o dado compartilhado é a **seção crítica**. Uma solução para protegê-la deve garantir três propriedades:

- **Exclusão mútua:** no máximo uma thread na seção crítica.
- **Progresso:** se a seção está livre e alguém quer entrar, a decisão não pode ser adiada para sempre.
- **Espera limitada:** quem pediu para entrar não pode ser ultrapassado infinitas vezes.

### Mutex: um por vez

O **mutex** é uma trava com duas operações: adquirir e liberar. Quem tenta adquirir uma trava ocupada espera. Em Python:

```python
import threading

ingressos = 10
trava = threading.Lock()


def vender():
    global ingressos
    with trava:
        if ingressos > 0:
            ingressos -= 1
            return True
        return False
```

O `with` libera a trava ao sair do bloco, mesmo se houver um erro. Note que a conferência `ingressos > 0` também está protegida. Se ela ficasse fora, duas threads poderiam ver o último ingresso e vender os dois.

Programar uma trava só com uma variável comum não funciona: duas threads podem ler "livre" ao mesmo tempo. Por isso o hardware oferece **instruções atômicas**, que leem e alteram um valor sem que ninguém interfira no meio. Os mutexes são construídos sobre elas, com ajuda do SO para bloquear quem espera sem gastar CPU.

### Semáforo: um contador que faz esperar

O **semáforo** guarda um número inteiro e tem duas operações atômicas:

- **P** (ou `wait`, `acquire`): se o valor for maior que zero, diminui 1 e segue. Se for zero, bloqueia.
- **V** (ou `signal`, `release`): se houver alguém bloqueado, libera um. Se não houver, soma 1.

Um semáforo iniciado em 1 pode proteger uma seção crítica. Iniciado em 3, permite três usuários simultâneos, como em um conjunto de três conexões. Iniciado em 0, serve para **avisar**: uma thread faz P e espera até que outra faça V.

### Exemplo resolvido: produtor e consumidor

Uma thread produz pedidos e outra os processa. Entre elas há um _buffer_, uma área com N posições. O produtor deve esperar se o buffer estiver cheio, e o consumidor, se estiver vazio. São três semáforos:

| Semáforo | Valor inicial | O que controla               |
| -------- | ------------- | ---------------------------- |
| `vagas`  | N             | Posições livres              |
| `itens`  | 0             | Posições ocupadas            |
| `mutex`  | 1             | Acesso à estrutura do buffer |

```text
Produtor:                  Consumidor:
  produz o item              P(itens)
  P(vagas)                   P(mutex)
  P(mutex)                   retira o item
  insere o item              V(mutex)
  V(mutex)                   V(vagas)
  V(itens)                   consome o item
```

Acompanhe com N = 1. O produtor insere um item: `vagas` vai a 0 e `itens` vai a 1. Ao tentar inserir o segundo, ele bloqueia em `P(vagas)`. O consumidor passa por `P(itens)`, retira o item e faz `V(vagas)`, o que libera o produtor. Cada lado avisa o outro, e nenhum precisa perguntar repetidamente se já pode seguir.

### Monitores e variáveis de condição

Com semáforos, basta esquecer um V para travar tudo. O **monitor** reduz esse risco: é uma construção que reúne os dados e as operações sobre eles e garante que só uma thread esteja ativa ali dentro. Para esperar por algo, ela usa uma **variável de condição**: `wait` libera a trava e bloqueia; `notify` acorda quem espera. Em Java, `synchronized`, `wait` e `notify` seguem essa ideia.

Ao acordar, a thread deve testar a condição outra vez, por isso o `wait` fica dentro de um `while`. Entre o aviso e a retomada, outra thread pode ter levado o item.

### Comunicação entre processos

Threads do mesmo processo já compartilham memória. Processos não, e precisam da ajuda do SO. Há dois modelos:

**Memória compartilhada.** O SO torna uma mesma região visível aos dois processos. É rápido, porque os dados não passam pelo núcleo a cada troca, mas a sincronização fica por conta do programador.

**Troca de mensagens.** Um processo envia, e o outro recebe. O SO copia os dados e bloqueia quem precisa esperar. Os mecanismos mais usados são:

| Mecanismo         | Característica                                                     |
| ----------------- | ------------------------------------------------------------------ |
| Pipe              | Fluxo de bytes em um sentido, em geral entre processos aparentados |
| Fila de mensagens | Mensagens separadas, guardadas até serem lidas                     |
| Socket            | Dois sentidos; funciona também entre máquinas diferentes           |
| Sinal             | Só um aviso, como o pedido de término enviado por `kill`           |

O pipe aparece sempre que você liga comandos no terminal:

```bash
cat acessos.log | grep "erro" | wc -l
```

São três processos. O SO bloqueia o `grep` quando o pipe está vazio e bloqueia o `cat` quando ele está cheio. É o problema do produtor e consumidor, já resolvido para você.

## Erros comuns

### Proteger a escrita e esquecer a leitura

```python
if ingressos > 0:
    with trava:
        ingressos -= 1
```

Duas threads podem passar pelo `if` quando resta 1 ingresso, e o total chega a -1. A decisão e a alteração que depende dela precisam ficar na mesma seção crítica.

### Usar travas diferentes para o mesmo dado

Se a venda usa `trava_venda` e o cancelamento usa `trava_cancelamento`, as duas operações podem ocorrer juntas. A trava protege por acordo: todo código que toca o dado precisa usar a mesma.

### Manter a trava durante uma operação lenta

Chamar um serviço externo dentro da seção crítica faz todas as outras threads esperarem pela rede. Copie o necessário com a trava, libere-a e só então faça a parte demorada.

### Resolver a corrida com uma pausa

Colocar `sleep` muda o momento da troca e pode esconder o defeito nos testes. A corrida continua lá e reaparece com outra carga ou outra máquina. Use um mecanismo de sincronização.

## No dia a dia das empresas

**Estoque em um sistema com vários servidores.** Um mutex como o `threading.Lock` só vale dentro de um processo. Com a loja em três servidores, ele não impede a venda dupla. A equipe passa a proteção para o banco de dados, com um único comando que desconta apenas se houver saldo, e confere quantas linhas foram alteradas.

**Fila entre serviços.** Ao fechar um pedido, o site grava uma mensagem em uma fila, e outro programa envia o e-mail. Se o envio ficar lento, as mensagens se acumulam sem travar a compra. É um produtor e consumidor entre programas.

**Teste que falha de vez em quando.** Um teste automático passa quase sempre. Em vez de repeti-lo até dar certo, a equipe investiga e descobre duas threads alterando a mesma lista. O teste instável era o aviso de um defeito real.
