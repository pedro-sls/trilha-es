---
title: Barramentos do sistema
summary: Como processador, memória e periféricos trocam endereços, dados e sinais de controle, e como estimar a vazão dessa troca.
estimatedMinutes: 45
requires:
  - arquitetura-e-organizacao-de-computadores/memoria
references:
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
---

## Explicação

Você liga um SSD externo muito rápido em uma porta USB antiga, e a cópia se arrasta. O SSD está bom, o computador também. O limite está no caminho entre os dois. Um **barramento** é esse caminho: um conjunto de linhas de comunicação e as regras para usá-las.

### Por que compartilhar o caminho

Imagine ligar cada componente a todos os outros com fios próprios. Com 6 componentes, seriam 15 ligações. Com 10, seriam 45. Um barramento compartilhado liga todos ao mesmo conjunto de linhas. Acrescentar um componente exige uma conexão só. O preço é que, em um barramento compartilhado, **um só componente transmite por vez**.

### Endereço, dados e controle

O barramento do sistema costuma ser descrito em três grupos de linhas:

| Grupo    | O que leva                                | Sentido               | A largura determina          |
| -------- | ----------------------------------------- | --------------------- | ---------------------------- |
| Endereço | De onde ler ou onde escrever              | Da CPU para os demais | Quantas posições se alcançam |
| Dados    | O conteúdo                                | Nos dois sentidos     | Quantos bits vão por vez     |
| Controle | Ler, escrever, pronto, interrupção, clock | Depende do sinal      | Não se aplica                |

**Largura** é a quantidade de linhas, ou seja, de bits transmitidos ao mesmo tempo. Com 20 linhas de endereço alcançam-se $$2^{20}$$ posições, 1 MiB se cada uma guarda 1 byte. Dobrar as linhas de dados dobra o que se transfere por vez, mas não muda quantas posições existem.

### Uma leitura passo a passo

A CPU quer o conteúdo do endereço 300:

1. A CPU coloca 300 nas linhas de endereço.
2. A CPU ativa o sinal de leitura nas linhas de controle.
3. A memória reconhece que o endereço é seu, busca o conteúdo e o coloca nas linhas de dados.
4. A memória avisa que o dado está pronto, ou a CPU espera um número combinado de ciclos.
5. A CPU copia o valor para um registrador e libera as linhas.

Na escrita, a CPU coloca endereço **e** dado e ativa o sinal de escrita. A memória só recebe.

Os **periféricos**, que são os dispositivos de entrada e saída, também respondem a endereços. Uma parte da faixa pode ser reservada para eles, na chamada **entrada e saída mapeada em memória**: escrever em certo endereço envia um byte ao dispositivo em vez de guardá-lo na RAM.

### Largura de banda

A **largura de banda** é a quantidade máxima de dados por segundo:

$$
\text{banda} = \frac{\text{largura em bits}}{8} \times \text{transferências por segundo}
$$

Um barramento de 32 bits com 100 milhões de transferências por segundo chega a $$4 \times 100 = 400$$ MB/s.

O número que acompanha as memórias segue essa conta. Em DDR4-3200, são 3.200 milhões de transferências por segundo, em um canal de 64 bits:

$$
8 \times 3200 = 25.600 \text{ MB/s} = 25{,}6 \text{ GB/s}
$$

DDR significa _double data rate_: há duas transferências por ciclo, uma na subida e outra na descida do sinal do clock. O clock real é de 1.600 MHz.

Esses são valores máximos. Na prática, parte do tempo vai para enviar endereços, esperar respostas e alternar entre leitura e escrita. O tempo até chegar o **primeiro** dado é a **latência**, medida diferente da banda. Um caminhão cheio de discos tem uma banda enorme e uma latência péssima.

### Quem fala agora

Se dois componentes quiserem usar o barramento ao mesmo tempo, alguém precisa decidir. Essa decisão é a **arbitragem**. Ela pode ser feita por um circuito central, o árbitro, ou combinada entre os próprios dispositivos. Um critério de prioridade fixa é simples, mas pode deixar um dispositivo esperando demais. O rodízio evita isso.

Quanto à sincronização, em um barramento **síncrono** todos seguem o mesmo clock. Em um **assíncrono**, os dois lados trocam sinais de "pedi" e "está pronto", o que acomoda dispositivos de velocidades diferentes.

### De paralelo a serial

Parece óbvio que mais fios significam mais velocidade. Mas, em frequências muito altas, os bits enviados por fios paralelos chegam em instantes ligeiramente diferentes, e os sinais interferem uns nos outros. Por isso, muitas ligações modernas são **seriais**: poucos fios, um bit atrás do outro, em ritmo altíssimo.

O **PCI Express** (PCIe), usado por placas de vídeo e SSDs, não é um barramento compartilhado. É uma ligação ponto a ponto, formada por uma ou mais **pistas** (_lanes_) seriais. Uma conexão x4 tem 4 pistas, e uma x16 tem 16. Mais pistas, mais banda. USB e SATA, a ligação comum dos discos rígidos, também são seriais.

Assim, o computador atual parece menos uma rua única e mais uma malha: a CPU fala com a memória por canais próprios, com a placa de vídeo por PCIe e com dispositivos lentos por um controlador à parte. A palavra "barramento" continua em uso para várias dessas ligações.

### Como os periféricos chamam a CPU

Uma CPU executa bilhões de ciclos por segundo, e um teclado produz alguns eventos por segundo. Há três formas de lidar com a diferença:

- **Espera ativa** (_polling_): a CPU pergunta repetidamente se há novidade. É simples e desperdiça tempo quando quase nunca há.
- **Interrupção**: o dispositivo ativa um sinal de controle. A CPU guarda onde estava, executa uma rotina para atender o dispositivo e retoma o programa.
- **DMA** (acesso direto à memória): para grandes volumes, um controlador transfere o bloco inteiro entre o dispositivo e a memória. A CPU só inicia a operação e recebe uma interrupção no fim.

| Situação                    | Escolha comum | Motivo                                        |
| --------------------------- | ------------- | --------------------------------------------- |
| Tecla pressionada           | Interrupção   | Evento raro e pequeno                         |
| Ler 1 GB do SSD             | DMA           | Volume grande, uma interrupção por bloco      |
| Sensor lido a cada instante | Espera ativa  | Sempre há dado novo, e o programa só faz isso |

## Erros comuns

### Trocar o papel das larguras

"O barramento de dados tem 64 bits, então a memória pode ter $$2^{64}$$ bytes." A quantidade de posições depende do barramento de **endereço**. O de dados define quanto vai em cada transferência.

### Confundir megahertz com milhões de transferências

Em memórias DDR, o número do nome conta transferências, o dobro do clock. Multiplicar 3.200 por 2 de novo daria uma banda que não existe.

### Somar as bandas do caminho

Um SSD de 3 GB/s ligado a uma porta que entrega 0,5 GB/s funciona a no máximo 0,5 GB/s. Vale o **menor** valor do caminho, não a soma nem a média.

### Pensar que o DMA dispensa a CPU por completo

A CPU programa a transferência e trata o final. Além disso, enquanto o DMA usa a memória, a CPU pode ter de esperar sua vez. O ganho está em não gastar instruções copiando byte por byte.

## No dia a dia das empresas

**Achar o elo mais lento.** Um processo de cópia de segurança não passa de 110 MB/s, apesar dos discos novos. A rede de 1 Gb/s tem máximo teórico de 125 MB/s. Trocar os discos de novo não ajudaria, e o orçamento vai para a rede.

**Programação orientada a eventos.** Servidores e interfaces seguem a lógica da interrupção: em vez de perguntar sem parar se chegou um pedido, registram uma função a ser chamada quando ele chegar. Trocar uma consulta repetida por uma notificação reduz a carga dos dois lados.

**Transferir em blocos.** Gravar mil registros com mil chamadas pequenas ao banco de dados custa bem mais do que enviá-los em lotes. É o mesmo raciocínio do DMA: cada operação tem um custo fixo, e convém dividi-lo entre muitos dados.
