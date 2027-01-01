---
title: Conceitos básicos, histórico e evolução dos computadores
summary: O que são dados, hardware, software, bits e bytes, e como as máquinas foram das válvulas aos circuitos integrados.
estimatedMinutes: 40
references:
  - author: FOROUZAN, Behrouz; MOSHARRAF, Firouz
    title: Fundamentos da ciência da computação
    publisher: Cengage Learning
    year: 2011
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
---

## Explicação

Você compra um SSD de 500 GB, liga o computador e o sistema informa cerca de 465 GB. Contrata internet de 100 mega e o navegador baixa arquivos a uns 12 megabytes por segundo. Ninguém enganou você: as unidades é que são diferentes. Para ler esses números, e para entender o resto da matéria, é preciso combinar o significado de alguns termos.

### Dado, informação e computador

**Dado** é um registro bruto, como `38.7`. **Informação** é o dado interpretado em um contexto: a temperatura do paciente é 38,7 °C, portanto ele tem febre. O computador guarda e transforma dados. O contexto vem de quem projeta o programa e de quem lê o resultado.

Um **computador** é uma máquina que executa sequências de instruções para transformar dados. O caminho básico é sempre o mesmo:

```text
entrada -> processamento -> saída
              |     ^
              v     |
           armazenamento
```

No caixa do supermercado, o leitor de código de barras faz a entrada, o programa busca o preço e soma (processamento), a tela mostra o total (saída) e a venda fica registrada (armazenamento).

| Termo        | O que é                                                      | Exemplo                                  |
| ------------ | ------------------------------------------------------------ | ---------------------------------------- |
| **Hardware** | A parte física                                               | Processador, memória, teclado            |
| **Software** | Os programas e os dados que eles usam                        | Navegador, sistema operacional           |
| **Firmware** | Software gravado no próprio equipamento, que o faz funcionar | O programa que inicia a placa-mãe (UEFI) |

Há dois níveis de olhar para o hardware, e eles dão nome à matéria. A **arquitetura** é o que enxerga quem escreve programas diretamente para o processador: quais instruções existem, quantos bits elas manipulam, como se endereça a memória. A **organização** é como isso foi construído por dentro: que circuitos, que caminhos, que tecnologia de memória. Dois processadores podem ter a mesma arquitetura, e por isso executar os mesmos programas, com organizações e preços bem diferentes.

### Bits, bytes e as unidades que confundem

Um sinal **analógico** varia de forma contínua, como a altura do mercúrio em um termômetro. Um sinal **digital** só assume valores de um conjunto finito. Os computadores atuais são digitais e usam dois valores, 0 e 1, porque é barato e confiável distinguir duas faixas de tensão elétrica.

Um dígito 0 ou 1 é um **bit** (símbolo `b`). Um grupo de 8 bits é um **byte** (símbolo `B`). Para quantidades grandes, há duas famílias de prefixos:

| Prefixo decimal | Valor em bytes | Prefixo binário | Valor em bytes |
| --------------- | -------------- | --------------- | -------------- |
| kB (quilobyte)  | 1.000          | KiB (kibibyte)  | 1.024          |
| MB (megabyte)   | 1.000.000      | MiB (mebibyte)  | 1.048.576      |
| GB (gigabyte)   | 1.000.000.000  | GiB (gibibyte)  | 1.073.741.824  |

O fabricante do SSD usa GB decimal. Alguns sistemas, como o Windows, calculam em GiB, mas escrevem "GB" na tela. Daí a conta do início:

$$
\frac{500 \times 10^9}{2^{30}} \approx 465{,}7
$$

Já a velocidade de rede é medida em **bits** por segundo. Para achar bytes, divida por 8: 100 Mb/s são, no máximo, 12,5 MB/s.

### Antes da eletrônica

A vontade de automatizar cálculos é antiga. Em meados do século XVII, Blaise Pascal construiu uma calculadora mecânica que somava e subtraía com engrenagens. No século XIX, Charles Babbage projetou a **máquina analítica**, que nunca foi concluída, mas já previa uma unidade de cálculo, uma memória e um programa em cartões perfurados. Em 1843, Ada Lovelace publicou notas sobre essa máquina com um procedimento para calcular números de Bernoulli, frequentemente apontado como o primeiro programa publicado.

No censo dos Estados Unidos de 1890, as máquinas de Herman Hollerith contaram dados perfurados em cartões. Era processamento de dados em grande escala, décadas antes do computador eletrônico.

### As gerações

Costuma-se dividir os computadores eletrônicos em gerações, conforme o componente que faz o papel de interruptor. As datas são aproximadas e mudam um pouco de um autor para outro.

| Geração | Período aproximado | Componente                              | Marca da época                                   |
| ------- | ------------------ | --------------------------------------- | ------------------------------------------------ |
| 1ª      | 1945 a 1955        | Válvula                                 | Máquinas que ocupavam salas, como o ENIAC        |
| 2ª      | 1955 a 1965        | Transistor                              | Máquinas menores e mais confiáveis               |
| 3ª      | 1965 a 1980        | Circuito integrado                      | Famílias compatíveis, como o IBM System/360      |
| 4ª      | 1980 em diante     | Integração em escala muito larga (VLSI) | Computador pessoal, celular, computação em nuvem |

O **ENIAC**, apresentado ao público em 1946, tinha cerca de 18 mil válvulas. Válvulas esquentam, gastam muita energia e queimam. O **transistor**, criado nos Bell Labs em 1947, faz o mesmo trabalho de abrir e fechar a passagem de corrente, em um pedaço de material semicondutor, como o silício. No fim da década de 1950 surgiu o **circuito integrado**, que reúne vários transistores e suas ligações em uma única pastilha, o chip.

Em 1971, a Intel lançou o 4004, com cerca de 2.300 transistores. Era um **microprocessador**: a unidade central de processamento (CPU), que é a parte que executa as instruções, inteira em um só chip. Com ele, ficou viável colocar um computador sobre a mesa e, depois, no bolso.

### A lei de Moore

Em 1965, Gordon Moore observou que a quantidade de componentes em um circuito integrado vinha dobrando a cada ano. Em 1975, ele ajustou a previsão para cerca de dois anos. Não é uma lei da física. É uma tendência econômica e industrial, que por décadas serviu de meta aos fabricantes.

Dobrar repetidamente cresce depressa. Dez duplicações multiplicam por $$2^{10} = 1024$$. Em vinte anos, no ritmo de uma duplicação a cada dois anos, a quantidade fica cerca de mil vezes maior.

Mais transistores não significam, sozinhos, um programa mais rápido. Por volta de 2005, aumentar a frequência dos processadores, isto é, quantos passos eles dão por segundo, passou a esbarrar no calor. Os fabricantes usaram os transistores extras para colocar no mesmo chip vários **núcleos**, que são processadores completos. Desde então, parte do ganho de desempenho depende de o software saber dividir o trabalho.

## Erros comuns

### Confundir bit com byte

"Minha internet é de 200 mega, então um arquivo de 200 MB baixa em um segundo." O plano fala em megabits, e o arquivo está em megabytes. São $$200 / 8 = 25$$ MB/s, portanto pelo menos 8 segundos. Confira se o `b` é minúsculo ou maiúsculo.

### Achar que o disco veio com espaço faltando

Os 500 GB estão lá: são 500 bilhões de bytes. O número menor aparece porque a divisão foi feita por $$2^{30}$$, e não por $$10^9$$. A formatação também usa um pouco de espaço, mas não é ela que explica a maior parte da diferença.

### Tratar arquitetura e organização como sinônimos

Se um fabricante aumenta a memória cache, uma memória pequena e rápida que fica junto do processador, a organização muda, mas os programas antigos continuam funcionando sem alteração. Se ele cria instruções novas, a arquitetura mudou. A pergunta que separa os dois é: um programa já compilado, ou seja, traduzido para as instruções do processador, consegue perceber a diferença por meio delas?

### Ler a lei de Moore como "dobro da velocidade"

A observação trata da quantidade de componentes no chip, não da frequência nem do tempo de execução. Um programa que usa um só núcleo pode ganhar pouco em um processador com o dobro de transistores.

## No dia a dia das empresas

**Dimensionar armazenamento e rede.** Antes de copiar um backup de 1 TB para outro servidor, a equipe estima o tempo. Em uma rede de 1 Gb/s são, no melhor caso, 125 MB/s, o que dá 8.000 segundos, pouco mais de duas horas. Quem confunde bit com byte promete menos de vinte minutos.

**Escolher máquinas na nuvem.** Provedores oferecem servidores com processadores de arquiteturas diferentes, como x86-64 e ARM. Um programa compilado para uma não executa diretamente na outra. A troca pode reduzir custos, mas exige gerar e testar uma nova versão.

**Conversar com quem usa o sistema.** O campo `38.7` em uma tabela não diz nada sem a unidade, o paciente e o horário. Boa parte do levantamento de requisitos, a conversa que define o que o sistema precisa fazer, consiste em descobrir o contexto que transforma cada dado em informação.
