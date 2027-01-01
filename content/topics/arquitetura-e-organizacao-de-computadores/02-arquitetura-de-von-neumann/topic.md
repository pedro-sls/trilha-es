---
title: Arquitetura de von Neumann e componentes básicos de um computador
summary: Como programa e dados dividem a mesma memória, que papel tem cada componente e onde está o gargalo desse modelo.
estimatedMinutes: 45
requires:
  - arquitetura-e-organizacao-de-computadores/conceitos-e-historia
references:
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
  - author: FOROUZAN, Behrouz; MOSHARRAF, Firouz
    title: Fundamentos da ciência da computação
    publisher: Cengage Learning
    year: 2011
---

## Explicação

Em um mesmo celular, você abre o mapa, depois a calculadora, depois um jogo. O aparelho não mudou por dentro: só passou a executar outro programa. Isso parece óbvio hoje, mas no ENIAC, em 1946, trocar de problema significava mexer em cabos e chaves, trabalho que podia levar dias. A diferença está em uma ideia: **guardar o programa na memória, do mesmo jeito que os dados**.

### O programa armazenado

Em 1945, John von Neumann redigiu um relatório sobre o projeto do computador EDVAC que descrevia essa organização. A ideia foi amadurecida em grupo, com participação de J. Presper Eckert e John Mauchly, mas o relatório circulou só com o nome de von Neumann, e a arquitetura ficou conhecida assim. Em 1948, uma máquina experimental da Universidade de Manchester executou um programa guardado em memória eletrônica.

Uma máquina de von Neumann tem três características:

1. **Instruções e dados ficam na mesma memória**, codificados em bits.
2. **A memória é acessada por endereço**. Cada posição tem um número, e o conteúdo não diz se é instrução ou dado.
3. **A execução é sequencial**: terminada uma instrução, vem a do endereço seguinte, a menos que a própria instrução mande desviar.

A consequência é grande. Como programa é conteúdo de memória, um programa pode ser copiado, baixado da internet e até produzido por outro programa. É isso que faz um **compilador**: ele lê o código escrito por uma pessoa e produz outro programa, feito de instruções da CPU.

### Os componentes

```text
        +-------------------- CPU --------------------+
        |  unidade de controle    registradores       |
        |  unidade lógica e aritmética (ULA)          |
        +----------------------+----------------------+
                               |
      =========================+=========================  barramentos
              |                                |
     memória principal                 entrada e saída
   (instruções e dados)          (teclado, tela, disco, rede)
```

- **Unidade central de processamento (CPU)**: executa as instruções. Dentro dela, a **unidade de controle** busca cada instrução e comanda os demais circuitos. A **unidade lógica e aritmética (ULA)** faz contas e comparações. Os **registradores** são posições de armazenamento minúsculas e muito rápidas, usadas durante a execução.
- **Memória principal**: guarda as instruções e os dados dos programas em execução. É a RAM do seu computador. Perde o conteúdo sem energia.
- **Entrada e saída**: fazem a ligação com o mundo externo. Teclado e sensores são entrada. Tela e alto-falante são saída. Disco, rede e tela sensível ao toque fazem os dois papéis.
- **Barramentos**: os caminhos por onde passam endereços, dados e sinais de controle.

Quando você abre um programa, ele é copiado do SSD para a memória principal, e só então a CPU começa a buscar suas instruções. Disco e memória principal, portanto, não são a mesma coisa.

### Do modelo ao gabinete

| Peça                | Papel no modelo                                              |
| ------------------- | ------------------------------------------------------------ |
| Processador         | CPU, com um ou mais núcleos e memória cache                  |
| Pentes de RAM       | Memória principal                                            |
| SSD ou disco rígido | Armazenamento secundário, tratado como entrada e saída       |
| Placa-mãe           | Suporte físico e ligações entre as peças                     |
| Placa de vídeo      | Processador próprio, especializado em operações paralelas    |
| Placa de rede       | Entrada e saída                                              |
| Fonte               | Alimentação elétrica (fora do modelo, mas nada liga sem ela) |

Em um celular, CPU, processador gráfico e controladores costumam estar no mesmo chip, chamado **SoC** (_system on a chip_). As funções continuam as mesmas.

### Um programa na memória

Imagine uma máquina simples que soma dois números. A memória poderia estar assim:

| Endereço | Conteúdo           | Papel     |
| -------- | ------------------ | --------- |
| 0        | carregar posição 4 | instrução |
| 1        | somar posição 5    | instrução |
| 2        | guardar em 6       | instrução |
| 3        | parar              | instrução |
| 4        | 20                 | dado      |
| 5        | 22                 | dado      |
| 6        | 0                  | dado      |

A CPU começa no endereço 0 e avança. Ao executar "parar", a posição 6 contém 42. A coluna "papel" foi escrita para você: na memória real só há bits. A posição 4 é um dado porque o programa a usa assim. Se um erro fizesse a CPU continuar depois do endereço 3, ela tentaria interpretar o 20 como instrução.

### O gargalo de von Neumann

Instruções e dados vêm pelo mesmo caminho até a CPU. Se a CPU é capaz de executar mais depressa do que a memória entrega, ela espera. Esse limite é o **gargalo de von Neumann**.

Um exemplo com números. Suponha que cada instrução ocupe 4 bytes e que, em média, 40% das instruções leiam ou escrevam 8 bytes de dados. Cada instrução transfere, em média:

$$
4 + 0{,}4 \times 8 = 7{,}2 \text{ bytes}
$$

Se a memória entrega 14,4 GB/s, o máximo sustentado é $$14{,}4 / 7{,}2 = 2$$ bilhões de instruções por segundo, por mais rápida que seja a CPU.

A solução mais usada é a **memória cache**: uma memória pequena e rápida, perto da CPU, que guarda cópias do que foi usado há pouco e evita boa parte das viagens até a memória principal.

### A arquitetura Harvard

Outra saída é separar os caminhos. Na **arquitetura Harvard**, instruções e dados ficam em memórias distintas, com barramentos próprios, e podem ser acessados ao mesmo tempo. Muitos **microcontroladores**, que são chips com CPU, memória e entrada e saída usados dentro de aparelhos, seguem esse modelo: o programa fica em memória flash, que não se apaga sem energia, e os dados ficam em RAM.

| Aspecto           | Von Neumann                      | Harvard                                    |
| ----------------- | -------------------------------- | ------------------------------------------ |
| Memória           | Única para instruções e dados    | Separadas                                  |
| Acesso simultâneo | Não                              | Sim                                        |
| Flexibilidade     | O espaço é dividido como convier | Sobra em uma não serve à outra             |
| Uso típico        | Computadores de uso geral        | Microcontroladores, processadores de áudio |

Os processadores atuais misturam as duas ideias. A memória principal é única, mas a cache mais próxima do núcleo costuma ser dividida em uma parte para instruções e outra para dados.

## Erros comuns

### Chamar o gabinete de CPU

No comércio é comum, mas a CPU é só o processador. A confusão atrapalha um diagnóstico: "a CPU está cheia" pode querer dizer disco sem espaço, memória esgotada ou processador ocupado, três problemas com soluções diferentes.

### Achar que a CPU executa o programa direto do disco

O SSD é entrada e saída no modelo. O programa precisa estar na memória principal para que suas instruções sejam buscadas. Por isso a abertura demora mais do que o uso, e por isso faltar RAM pode travar a máquina mesmo com o disco quase vazio.

### Supor que a memória sabe o que é instrução

A memória guarda bits, sem etiqueta. O que faz de um conteúdo uma instrução é a CPU buscá-lo como tal. Sistemas atuais acrescentam proteções, como marcar regiões que não podem ser executadas, justamente porque o modelo original não faz essa distinção.

### Pensar que Harvard substituiu von Neumann

Cada uma resolve um problema. A memória única é flexível, e a separada permite acesso simultâneo. Os processadores de uso geral combinam as duas: a memória principal é única, e a cache mais próxima do núcleo é dividida.

## No dia a dia das empresas

**Diagnóstico de lentidão.** Um servidor está lento, e a equipe olha quatro medidas: uso de CPU, de memória, de disco e de rede. Cada uma corresponde a um componente do modelo. Comprar mais processador não ajuda quando a CPU passa o tempo esperando o disco.

**Dados tratados como código.** Alguns ataques tentam fazer o programa executar, como instrução, algo que chegou como dado. A defesa inclui validar entradas, usar as proteções de memória do sistema e manter bibliotecas atualizadas.

**Código que respeita a memória.** Em rotinas que percorrem muitos dados, organizar as informações de modo que fiquem próximas na memória pode acelerar o programa sem trocar a máquina. A equipe mede antes e depois, porque o ganho depende do caso.
