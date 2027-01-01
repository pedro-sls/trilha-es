---
title: Processos, estados, threads e escalonamento
summary: O que é um processo, por quais estados ele passa, quando usar threads e como o sistema escolhe quem recebe a CPU.
estimatedMinutes: 65
requires:
  - algoritmos-e-estruturas-de-dados/filas
  - sistemas-operacionais/introducao-e-historia
  - sistemas-operacionais/tipos-de-sistemas-operacionais
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2011
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
---

## Explicação

Você abre duas janelas do mesmo editor e escreve textos diferentes em cada uma. O programa no disco é um só, mas há duas execuções dele, cada uma com seus dados. Enquanto isso, o navegador baixa um arquivo e a música toca. Se a CPU tiver poucos núcleos, alguém precisa decidir quem usa cada um a cada instante.

### Processo: um programa em execução

Um **programa** é um arquivo com instruções. Um **processo** é uma execução desse programa, com tudo de que ela precisa:

- o espaço de endereços, com código, dados, _heap_ e pilha;
- os valores dos registradores, inclusive o contador de programa, que indica a próxima instrução;
- os recursos abertos, como arquivos e conexões;
- a identificação: um número (PID), o dono e a prioridade.

O núcleo guarda essas informações em uma estrutura chamada **bloco de controle de processo** (PCB). Para passar a CPU de um processo a outro, ele salva os registradores do primeiro no PCB dele e carrega os do segundo. Isso é a **troca de contexto**. Ela não faz nenhum trabalho útil para os programas, por isso trocar com frequência exagerada desperdiça CPU.

### Os estados de um processo

| Estado     | Significado                                        |
| ---------- | -------------------------------------------------- |
| Novo       | Está sendo criado                                  |
| Pronto     | Poderia executar, mas a CPU está com outro         |
| Executando | Está com a CPU                                     |
| Bloqueado  | Espera um evento, como a chegada de dados do disco |
| Terminado  | Acabou, e seus recursos estão sendo liberados      |

As mudanças de estado seguem regras:

- **Pronto para executando:** o escalonador escolheu o processo.
- **Executando para pronto:** a fatia de tempo acabou ou chegou alguém mais prioritário.
- **Executando para bloqueado:** o processo pediu algo que demora.
- **Bloqueado para pronto:** o que ele esperava aconteceu.

Não há passagem direta de bloqueado para executando. Quando os dados chegam, o processo volta à fila de prontos e disputa a CPU com os outros.

### Threads: várias execuções no mesmo processo

Uma **thread** é uma linha de execução dentro de um processo. Todo processo tem ao menos uma. As threads do mesmo processo compartilham código, dados globais, _heap_ e arquivos abertos. Cada uma tem a própria pilha, os próprios registradores e o próprio estado.

| Aspecto              | Vários processos                     | Várias threads em um processo        |
| -------------------- | ------------------------------------ | ------------------------------------ |
| Memória              | Separada                             | Compartilhada                        |
| Troca de dados       | Exige um mecanismo do SO             | Direta, com cuidado na sincronização |
| Criação              | Mais cara                            | Mais barata                          |
| Uma falha de memória | Em geral, derruba só aquele processo | Em geral, derruba o processo inteiro |

Um editor pode usar uma thread para a interface e outra para salvar, e assim a tela não congela durante a gravação. Navegadores costumam separar sites em processos distintos, para que a falha ou a invasão de um não alcance os demais.

### Escalonamento: quem recebe a CPU

O **escalonador** escolhe um processo da fila de prontos. Para comparar algoritmos, usamos três medidas:

- **Tempo de retorno:** do instante de chegada até o término.
- **Tempo de espera:** quanto tempo ficou na fila de prontos. Se o processo só usa CPU, é o retorno menos a duração.
- **Tempo de resposta:** da chegada até receber a CPU pela primeira vez.

Vamos usar estes processos, que só fazem cálculos, e desprezar o custo da troca de contexto:

| Processo | Chegada | Duração |
| -------- | ------- | ------- |
| P1       | 0       | 5       |
| P2       | 1       | 3       |
| P3       | 2       | 1       |

**FCFS (o primeiro a chegar é o primeiro a ser atendido).** Não há preempção:

```text
P1: 0 a 5 | P2: 5 a 8 | P3: 8 a 9
```

P3 precisava de 1 unidade e esperou 6, preso atrás de processos longos.

**SJF (o mais curto primeiro).** Quando a CPU fica livre, entra o menor dos que estão prontos:

```text
P1: 0 a 5 | P3: 5 a 6 | P2: 6 a 9
```

P1 começa porque, no instante 0, só ele existe. A espera média cai. A versão preemptiva, chamada **SRTF**, compara os tempos restantes e troca quando chega alguém mais curto:

```text
P1: 0 a 1 | P2: 1 a 2 | P3: 2 a 3 | P2: 3 a 5 | P1: 5 a 9
```

**Round robin (RR, ou revezamento).** Cada processo recebe uma fatia de tempo, chamada _quantum_. Se não terminar, vai para o fim da fila. Com quantum 2:

```text
P1: 0 a 2 | P2: 2 a 4 | P3: 4 a 5 | P1: 5 a 7 | P2: 7 a 8 | P1: 8 a 9
```

No instante 2, P2 e P3 já estão na fila e P1 entra atrás deles. No RR há um empate possível: alguém chega no instante exato em que a fatia de outro termina. Aqui, quem chega entra primeiro. Em uma prova, confira qual regra foi adotada.

| Algoritmo     | Retorno médio | Espera média | Resposta média |
| ------------- | ------------- | ------------ | -------------- |
| FCFS          | 6,33          | 3,33         | 3,33           |
| SJF           | 5,67          | 2,67         | 2,67           |
| SRTF          | 4,67          | 1,67         | 0              |
| RR, quantum 2 | 6,33          | 3,33         | 1              |

Confira uma linha à mão. No SRTF, P1 termina em 9, P2 em 5 e P3 em 3. Os retornos são 9 - 0 = 9, 5 - 1 = 4 e 3 - 2 = 1. As esperas são 9 - 5 = 4, 4 - 3 = 1 e 1 - 1 = 0, com média 5/3, ou 1,67.

### O que cada escolha custa

O SJF e o SRTF dão ótimas médias de espera, mas exigem conhecer a duração futura, que na prática só pode ser estimada. Além disso, um processo longo pode nunca ser atendido se sempre chegarem outros curtos. Esse adiamento sem fim é a **inanição** (_starvation_).

No **escalonamento por prioridade**, entra o mais importante, e a inanição também pode ocorrer. O remédio usual é o **envelhecimento**: a prioridade de quem espera sobe aos poucos.

No RR, o tamanho do quantum pesa. Se for grande demais, o RR vira FCFS. Se for pequeno demais, a CPU passa muito tempo trocando de contexto. Com quantum de 4 ms e troca de 1 ms, 20% do tempo é perdido.

Os sistemas reais combinam ideias. O Windows usa 32 níveis de prioridade e faz revezamento entre as threads do nível mais alto que estão prontas. O Linux procura dar a cada tarefa uma parte justa da CPU, conforme seu peso. Desde a versão 6.6 do núcleo, ele vem adotando para isso o algoritmo EEVDF no lugar do CFS.

## Erros comuns

### Confundir pronto com bloqueado

O processo pronto só precisa da CPU. O bloqueado não teria o que fazer com ela, pois espera um dado ou evento. Um programa parado em `input()` está bloqueado e não consome CPU.

### Aplicar o SJF como se todos já tivessem chegado

É tentador colocar P3 no começo por ser o mais curto. No instante 0, porém, ele ainda não existe. A cada decisão, considere só os processos que já chegaram.

### Calcular a espera a partir do instante zero

A espera de um processo que chegou em 2 e começou em 8 é 6, e não 8. Desconte sempre a chegada. No RR, use retorno menos duração, porque a espera se divide em vários trechos.

### Supor que mais threads sempre aceleram

Em um cálculo puro, criar mais threads do que núcleos aumenta as trocas e não a velocidade. Threads extras ajudam quando boa parte delas fica bloqueada, esperando rede ou disco.

## No dia a dia das empresas

**Servidor com CPU baixa e respostas lentas.** O painel mostra 10% de CPU, mas os clientes reclamam. As threads estão quase todas bloqueadas, à espera do banco de dados. Uma CPU mais rápida não resolveria. A equipe investiga as consultas.

**Tamanho do conjunto de threads.** Um serviço mantém um grupo fixo de threads para atender pedidos. A equipe mede: se o trabalho é cálculo, o número fica próximo ao de núcleos. Se é espera por outros serviços, pode ser maior. O limite evita que um pico de acessos esgote a memória.

**Tarefa pesada em segundo plano.** A compactação de backups deixa a aplicação lenta. No Linux, a equipe passa a iniciá-la com `nice`, que reduz sua prioridade. Ela aproveita a CPU que sobra e atrapalha menos os clientes.
