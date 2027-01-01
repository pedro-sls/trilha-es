---
title: Ciclo de busca, decodificação e execução de instruções
summary: O que a CPU faz a cada instrução, como desvios e pipeline mudam o ritmo, e como um programa vira instruções de máquina.
estimatedMinutes: 65
requires:
  - arquitetura-e-organizacao-de-computadores/unidade-central-de-processamento
  - arquitetura-e-organizacao-de-computadores/memoria
  - introducao-a-programacao/estruturas-de-repeticao
  - introducao-a-programacao/vetores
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

Você escreve `total = a + b`, aperta um botão e o resultado aparece. A CPU, porém, não entende essa linha. Ela só sabe repetir um mesmo ritual: pegar uma instrução na memória, descobrir o que ela manda fazer e fazer. Este tópico acompanha esse ritual por dentro e depois mostra como a sua linha de código chega até lá.

### Os três passos

1. **Busca**: copia da memória a instrução cujo endereço está no contador de programa (PC) e avança o PC.
2. **Decodificação**: separa a instrução em partes e identifica a operação e os operandos, que são os valores ou endereços usados por ela.
3. **Execução**: realiza a operação, o que pode incluir ler ou escrever na memória, usar a ULA ou mudar o PC.

Terminado o terceiro passo, volta-se ao primeiro. O ciclo se repete desde que o computador é ligado.

### Passo a passo nos registradores

Vamos usar a **MiniCPU**, a máquina fictícia do tópico sobre a CPU. Cada instrução tem 8 bits: 4 de código de operação e 4 de endereço.

| Código | Nome    | O que faz                          |
| ------ | ------- | ---------------------------------- |
| 0001   | `LDA e` | ACC recebe a posição `e`           |
| 0010   | `STA e` | A posição `e` recebe o ACC         |
| 0011   | `ADD e` | ACC recebe ACC mais a posição `e`  |
| 0100   | `SUB e` | ACC recebe ACC menos a posição `e` |
| 0101   | `JMP e` | PC recebe `e`                      |
| 0110   | `JZ e`  | PC recebe `e`, se Z = 1            |
| 1111   | `HLT`   | Para                               |

`ADD` e `SUB` atualizam o bit Z, que vale 1 quando o resultado é zero. As outras instruções não mexem nele.

O MAR guarda o endereço a acessar, o MDR guarda o valor que vem da memória ou vai para ela, e o IR guarda a instrução. Escrevendo `M[x]` para "conteúdo da posição x", a **busca** é igual para todas as instruções:

```text
MAR <- PC
MDR <- M[MAR]
IR  <- MDR
PC  <- PC + 1
```

A **execução** depende da instrução. Para `ADD e`:

```text
MAR <- e
MDR <- M[MAR]
ACC <- ACC + MDR
```

Para `JMP e`, um só passo: `PC <- e`. Veja que `ADD` acessa a memória duas vezes, uma para buscar a instrução e outra para buscar o dado. `JMP` acessa uma.

### Acompanhando um programa

O programa soma 5 e 3. Esta é a memória, em hexadecimal:

| Endereço | Conteúdo | Significado |
| -------- | -------- | ----------- |
| 0        | `16`     | `LDA 6`     |
| 1        | `37`     | `ADD 7`     |
| 2        | `28`     | `STA 8`     |
| 3        | `F0`     | `HLT`       |
| 6        | `05`     | dado        |
| 7        | `03`     | dado        |
| 8        | `00`     | resultado   |

O byte `37` é `0011 0111`: código 0011, `ADD`, e endereço 7. O rastreio:

| Ciclo | PC antes | IR   | Decodificação | Efeito         | PC depois |
| ----- | -------- | ---- | ------------- | -------------- | --------- |
| 1     | 0        | `16` | `LDA 6`       | ACC = 5        | 1         |
| 2     | 1        | `37` | `ADD 7`       | ACC = 8, Z = 0 | 2         |
| 3     | 2        | `28` | `STA 8`       | posição 8 = 8  | 3         |
| 4     | 3        | `F0` | `HLT`         | encerra        | 4         |

### Desvios e laços

O PC avança já na busca. Quando a instrução é um desvio, a execução o substitui. Desviar para um endereço **anterior** cria um laço. Um `while` é isto: um teste, um desvio condicional para sair e um desvio de volta ao início.

### Interrupções

Entre uma instrução e a seguinte, a CPU verifica se algum dispositivo pediu atenção. Se pediu, ela guarda o PC e o estado, desvia para a rotina que atende o pedido e depois retoma o programa no ponto em que estava. Com um temporizador que interrompe periodicamente, o sistema operacional consegue alternar entre programas. Essa alternância é tão rápida que todos parecem rodar ao mesmo tempo.

### Pipeline: a linha de montagem

Em uma lavanderia com lavar, secar e passar, ninguém espera a primeira leva ficar passada para começar a lavar a segunda. O processador faz o mesmo. No **pipeline**, enquanto uma instrução é executada, a seguinte é decodificada e outra é buscada:

| Ciclo | 1     | 2      | 3      | 4      | 5     |
| ----- | ----- | ------ | ------ | ------ | ----- |
| I1    | busca | decod. | exec.  |        |       |
| I2    |       | busca  | decod. | exec.  |       |
| I3    |       |        | busca  | decod. | exec. |

Com $$k$$ estágios de um ciclo cada e $$n$$ instruções, sem paradas no fluxo:

$$
\text{ciclos} = k + (n - 1)
$$

Com 3 estágios e 100 instruções são 102 ciclos, contra 300 sem pipeline. Cada instrução continua levando 3 ciclos. O que melhora é a quantidade concluída por ciclo.

O ganho cai quando há dependências. Se I2 precisa do resultado de I1, talvez tenha de esperar. Em um desvio condicional, a CPU ainda não sabe qual instrução buscar. Processadores atuais **preveem** o caminho e, se erram, descartam o que começaram.

### Da linha de código à instrução de máquina

A CPU só executa **código de máquina**, os bytes da tabela acima. A **linguagem de montagem** (_assembly_) usa nomes no lugar dos códigos, como `ADD 7`. Já `total = a + b` está em uma linguagem de alto nível e precisa ser traduzida. Para a MiniCPU, com `a` na posição 6, `b` na 7 e `total` na 8, o resultado seriam as três primeiras instruções do nosso programa.

Há dois modos básicos de executar uma linguagem de alto nível:

| Aspecto            | Compilação                                       | Interpretação                                   |
| ------------------ | ------------------------------------------------ | ----------------------------------------------- |
| O que acontece     | O programa inteiro é traduzido antes de executar | Outro programa lê o código e realiza cada passo |
| O que se distribui | Um executável para uma arquitetura e um sistema  | O código, para quem tiver o interpretador       |
| Velocidade típica  | Maior                                            | Menor, pois há trabalho extra a cada passo      |
| Alterar e testar   | Exige compilar de novo                           | Imediato                                        |

Compilar ou interpretar é característica da **implementação**, não da linguagem, e muitas combinam os dois. A implementação mais usada de Python compila o código para **bytecode**, instruções de uma máquina virtual, e as interpreta. Em Java, o bytecode vai para a máquina virtual, que costuma compilar para código de máquina, durante a execução, os trechos mais usados. É a compilação **JIT** (_just in time_).

Em todos os casos, o que a CPU executa são suas próprias instruções. Quando se interpreta um programa, elas pertencem ao interpretador.

## Erros comuns

### Incrementar o PC no fim do ciclo

O PC avança na busca. Se avançasse depois da execução, um `JMP 5` levaria à posição 6. Ao rastrear, escreva o novo PC logo após a busca e deixe o desvio substituí-lo.

### Confundir o endereço com o conteúdo

`ADD 7` não soma 7. Soma o que está **na posição** 7. Muitas máquinas têm também uma instrução que soma um valor escrito nela própria, o modo imediato, mas é outra instrução, com outro código.

### Achar que o pipeline acelera cada instrução

Uma instrução isolada leva o mesmo tempo, ou um pouco mais. O ganho aparece no conjunto, como em uma linha de montagem: um carro não fica pronto mais depressa, mas saem mais carros por hora.

### Dizer que o interpretador converte o programa em um executável

Quem gera um arquivo executável é o compilador. O interpretador realiza as ações enquanto lê o programa. Por isso, para usar um script Python em outra máquina, o interpretador precisa estar disponível nela.

## No dia a dia das empresas

**Etapa de compilação na entrega.** Em projetos com linguagens compiladas, um servidor gera o executável a cada versão. Erros de tipo e de sintaxe aparecem nessa etapa. Em linguagens interpretadas, a equipe compensa com ferramentas que examinam o código sem executá-lo e com testes automáticos antes de publicar.

**Lentidão no início.** Serviços em Java podem responder mais devagar logo após subir, enquanto a compilação JIT ainda não otimizou os trechos frequentes. Algumas equipes enviam requisições de aquecimento antes de liberar o tráfego real.

**Bibliotecas que tiram o peso do interpretador.** Somar milhões de números em um laço Python é lento, porque cada passo passa pelo interpretador. Bibliotecas como a NumPy fazem o laço em código já compilado. A escolha da biblioteca, nesse caso, pesa mais do que pequenas melhorias no código.
