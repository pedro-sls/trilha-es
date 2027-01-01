---
title: Unidade central de processamento e seu funcionamento
summary: O que há dentro da CPU, como registradores, ULA e unidade de controle cooperam e o que de fato define o desempenho.
estimatedMinutes: 55
requires:
  - arquitetura-e-organizacao-de-computadores/arquitetura-de-von-neumann
  - arquitetura-e-organizacao-de-computadores/circuitos-logicos
references:
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
  - author: WEBER, R. F.
    title: Fundamentos de arquitetura de computadores
    publisher: Bookman
    year: 2012
---

## Explicação

Dois notebooks estão em promoção. Um anuncia 3 GHz e o outro, 2 GHz. O segundo termina a mesma tarefa antes. Como pode? Para responder, é preciso abrir a unidade central de processamento, a CPU, e ver o que acontece a cada batida do seu relógio.

### O que a CPU sabe fazer

A CPU não conhece planilhas nem vídeos. Ela executa instruções muito simples: copiar um valor da memória, somar dois números, comparar, desviar para outro ponto do programa. A lista das instruções que um processador entende é o seu **conjunto de instruções** (em inglês, _instruction set_; a sigla ISA vem de _instruction set architecture_). Tudo o que você vê na tela é a combinação de uma quantidade enorme desses passos.

### As três partes

**Unidade lógica e aritmética (ULA).** Faz contas e operações lógicas. É construída com os circuitos que você já conhece: somadores, portas e um seletor que escolhe qual resultado sai. Recebe dois valores e um código de operação.

**Unidade de controle.** Lê a instrução e aciona os sinais que comandam o resto: qual registrador fornece o valor, que operação a ULA faz, se a memória será lida ou escrita. Ela não faz contas. Coordena.

**Registradores.** São posições de armazenamento dentro da própria CPU, poucas e muito rápidas. Alguns têm função fixa:

| Registrador                | Sigla usual | O que guarda                         |
| -------------------------- | ----------- | ------------------------------------ |
| Contador de programa       | PC          | O endereço da próxima instrução      |
| Registrador de instrução   | IR          | A instrução que está sendo executada |
| Endereço de memória        | MAR         | O endereço que se quer acessar       |
| Dados da memória           | MDR         | O valor lido ou que será escrito     |
| Acumulador ou de uso geral | ACC, R0...  | Valores do programa em uso           |
| Estado (_flags_)           | varia       | Informações sobre o último resultado |

O PC começa com o endereço da primeira instrução. A cada busca, avança para a seguinte, a menos que um desvio o altere. Os nomes vêm do inglês: _program counter_, _instruction register_, _memory address register_ e _memory data register_.

### Os bits de estado

Como a CPU executa um `if`? Em duas etapas. Primeiro a ULA faz uma conta, em geral uma subtração, e registra como foi o resultado em bits de estado:

| Bit          | Vale 1 quando                            |
| ------------ | ---------------------------------------- |
| Zero (Z)     | O resultado foi zero                     |
| Negativo (N) | O bit de sinal do resultado é 1          |
| Vai um (C)   | A soma gerou um bit além do tamanho      |
| Estouro (V)  | O resultado não coube na faixa com sinal |

Depois, uma instrução de **desvio condicional** consulta esses bits. Para saber se `a == b`, calcula-se `a - b`. Se Z é 1, eles são iguais.

### Uma CPU de brinquedo

Processadores reais têm centenas de instruções. Vamos usar aqui e no último tópico uma máquina fictícia, a **MiniCPU**. Ela tem um acumulador (ACC) de 8 bits, um PC, um bit Z e memória de 16 posições. Cada instrução ocupa um byte: 4 bits dizem a operação, o **código de operação** (_opcode_), e 4 bits dizem o endereço.

| Código | Nome    | O que faz                                 |
| ------ | ------- | ----------------------------------------- |
| 0001   | `LDA e` | Copia a posição `e` da memória para o ACC |
| 0010   | `STA e` | Copia o ACC para a posição `e`            |
| 0011   | `ADD e` | Soma a posição `e` ao ACC e atualiza Z    |
| 0100   | `SUB e` | Subtrai a posição `e` do ACC e atualiza Z |
| 0101   | `JMP e` | Desvia para o endereço `e`                |
| 0110   | `JZ e`  | Desvia para `e` somente se Z = 1          |
| 1111   | `HLT`   | Encerra a execução                        |

O programa abaixo responde se os valores das posições 8 e 9 são iguais. Ele grava 1 na posição 12 se forem e 0 se não forem. A posição 10 contém 1, e a 11 contém 0.

```text
0: LDA 8
1: SUB 9
2: JZ 5
3: LDA 11
4: JMP 6
5: LDA 10
6: STA 12
7: HLT
```

Com 7 nas posições 8 e 9: o ACC recebe 7, a subtração dá 0 e Z = 1. O `JZ` põe 5 no PC. O ACC recebe 1, que vai para a posição 12. As instruções 3 e 4 nem foram executadas. Um `if` com `else` virou uma conta, um desvio condicional e um desvio simples.

### O relógio e o desempenho

Um sinal que alterna entre 0 e 1 em ritmo constante sincroniza os circuitos: o **clock**. Cada repetição é um **ciclo**. Um processador de 3 GHz tem 3 bilhões de ciclos por segundo.

Um ciclo não é uma instrução. Algumas instruções precisam de vários ciclos, e muitos processadores terminam mais de uma por ciclo. A média de ciclos por instrução é o **CPI**. O tempo de um programa é:

$$
\text{tempo} = \frac{\text{instruções} \times \text{CPI}}{\text{frequência}}
$$

Um programa com 2 bilhões de instruções, CPI de 1,5 e clock de 3 GHz leva:

$$
\frac{2 \times 10^9 \times 1{,}5}{3 \times 10^9} = 1 \text{ segundo}
$$

Agora os notebooks. Se o de 3 GHz tem CPI 2 e o de 2 GHz tem CPI 1, para cada bilhão de instruções do mesmo programa os tempos são $$2 / 3 \approx 0{,}67$$ s e $$1 / 2 = 0{,}5$$ s. O de clock menor vence. Frequência só serve para comparar processadores quando o resto é igual.

### Núcleos

Um processador atual tem vários **núcleos**, cada um com sua ULA, sua unidade de controle e seus registradores. Quatro núcleos executam quatro sequências de instruções ao mesmo tempo. Isso ajuda quando há várias tarefas ou quando um programa foi dividido em partes. Um programa que usa uma só sequência continua limitado pela velocidade de um núcleo.

### RISC e CISC

Há duas tradições de projeto do conjunto de instruções:

| Aspecto          | RISC                                   | CISC                             |
| ---------------- | -------------------------------------- | -------------------------------- |
| Instruções       | Simples, em geral de tamanho fixo      | Variadas, de tamanhos diferentes |
| Acesso à memória | Só em instruções de carregar e guardar | Também em instruções de cálculo  |
| Exemplos         | ARM, RISC-V                            | x86                              |

RISC costuma precisar de mais instruções para a mesma tarefa, mas cada uma é mais fácil de executar depressa. A fronteira hoje é menos nítida: processadores x86 traduzem internamente suas instruções em operações mais simples. Para quem programa, a consequência prática é que um executável feito para uma arquitetura não roda diretamente em outra.

## Erros comuns

### Comparar processadores só pelos gigahertz

O tempo depende de três fatores: quantidade de instruções, CPI e frequência. Modelos de gerações diferentes com o mesmo clock podem ter desempenhos bem distintos. Meça com o programa que você vai usar.

### Achar que o PC guarda a instrução

O PC guarda um **endereço**. A instrução em si vai para o IR. Trocar os dois impede de entender desvios: desviar é apenas escrever outro endereço no PC.

### Pensar que a unidade de controle faz as contas

Ela decide e aciona. Quem calcula e compara é a ULA. Até o endereço de um desvio condicional é escolhido com base em um bit que a ULA deixou.

### Esperar que mais núcleos acelerem qualquer programa

Oito núcleos não deixam um programa de uma só sequência oito vezes mais rápido. É preciso que o trabalho possa ser dividido, e que alguém tenha escrito o programa assim.

## No dia a dia das empresas

**Servidor com CPU em 25%.** Uma rotina está lenta, mas o painel mostra a CPU em apenas 25% em uma máquina de quatro núcleos. Isso combina com um núcleo totalmente ocupado e três parados. A solução é otimizar ou dividir a rotina, e não contratar mais núcleos.

**Imagens para a arquitetura certa.** Uma pessoa gera a imagem de um contêiner, um pacote com o programa e tudo o que ele precisa para rodar, em um notebook com processador ARM, e o servidor x86-64 se recusa a executá-la. A equipe passa a gerar as imagens para as arquiteturas em que o sistema roda.

**Otimizar com medida.** Antes de mexer no código, usa-se um **profiler**, ferramenta que mostra em que funções o tempo é gasto. Reduzir a quantidade de instruções de um trecho quase nunca executado não muda o total.
