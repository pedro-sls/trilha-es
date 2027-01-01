---
title: Memória principal e memória secundária
summary: Como o sistema reparte a memória entre os processos, traduz endereços e lida com os espaços que sobram.
estimatedMinutes: 45
requires:
  - arquitetura-e-organizacao-de-computadores/memoria
  - sistemas-operacionais/processos-threads-e-escalonamento
references:
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2011
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: OLIVEIRA, Rômulo Silva de; CARISSIMI, Alexandre da Silva; TOSCANI, Simão Sirineo
    title: Sistemas operacionais
    publisher: Sagra Luzzatto
    year: 2004
---

## Explicação

Você escreve por uma hora em um editor e a energia cai. O texto que estava na tela se perdeu, mas o arquivo salvo dez minutos antes continua lá. Os dois estavam "na memória" do computador, só que em memórias diferentes.

### Duas memórias com papéis diferentes

A **memória principal** (RAM) guarda o que está em uso agora. A CPU só executa instruções e só opera dados que estejam nela ou, por cópia, nos registradores e caches. Em geral ela é **volátil**: perde o conteúdo sem energia.

A **memória secundária** (SSD, disco magnético) guarda o que deve permanecer. É muito maior e mais barata por byte, mas bem mais lenta, e a CPU não executa instruções diretamente dela.

| Característica    | Memória principal                          | Memória secundária                                      |
| ----------------- | ------------------------------------------ | ------------------------------------------------------- |
| Sem energia       | Perde os dados                             | Mantém os dados                                         |
| Tempo de acesso   | Dezenas a poucas centenas de nanossegundos | Dezenas de microssegundos (SSD) a milissegundos (disco) |
| Unidade de acesso | Bytes, buscados em linhas de cache         | Blocos, em geral de 4 KiB                               |
| Acesso pela CPU   | Direto                                     | Por meio do SO e do dispositivo                         |

Um milissegundo é um milhão de nanossegundos. Por isso o SO tenta manter na RAM o que será usado logo e só vai ao disco quando precisa. Abrir um programa é, em boa parte, trazer seu código da memória secundária para a principal.

### O que o gerente de memória precisa resolver

Com vários processos na RAM, o SO tem três tarefas:

1. **Alocar:** achar espaço para cada processo e recuperar esse espaço no fim.
2. **Traduzir:** permitir que o programa funcione em qualquer posição da memória.
3. **Proteger:** impedir que um processo leia ou altere a memória de outro.

### Endereço lógico e endereço físico

Quando um programa é compilado, ninguém sabe em que parte da RAM ele ficará. Por isso ele usa **endereços lógicos**, que valem só dentro dele. A posição real na RAM é o **endereço físico**. Quem converte um no outro, a cada acesso, é um componente do processador: a **MMU** (unidade de gerenciamento de memória).

O esquema mais simples usa dois registradores, **base** e **limite**. O limite é o tamanho da área do processo. Para cada acesso:

1. Se o endereço lógico for maior ou igual ao limite, a CPU gera uma exceção.
2. Senão, o endereço físico é base + endereço lógico.

Exemplo com base 30000 e limite 12000:

| Endereço lógico | Conferência   | Resultado             |
| --------------- | ------------- | --------------------- |
| 0               | 0 < 12000     | Endereço físico 30000 |
| 5200            | 5200 < 12000  | Endereço físico 35200 |
| 11999           | 11999 < 12000 | Endereço físico 41999 |
| 12000           | não é menor   | Exceção: fora da área |

Se o SO mover o processo, basta mudar a base. O programa não percebe. Na troca de contexto, o núcleo carrega a base e o limite do próximo processo. Alterar esses registradores é uma instrução privilegiada, e é isso que garante a proteção.

### Alocação contígua

Nos esquemas mais antigos, cada processo ocupa um único trecho contínuo.

**Partições fixas.** A memória é dividida de antemão. Um processo de 5 MiB em uma partição de 8 MiB desperdiça 3 MiB. O espaço perdido **dentro** da área entregue é a **fragmentação interna**.

**Partições variáveis.** Cada processo recebe exatamente o que pede. Quando processos terminam, deixam **lacunas** espalhadas. Pode haver 500 KiB livres no total e nenhum trecho contínuo de 200 KiB. O espaço livre, mas picado, é a **fragmentação externa**.

Quando há várias lacunas possíveis, o SO segue um critério:

- **First-fit:** a primeira em que o processo caiba.
- **Best-fit:** a menor em que ele caiba.
- **Worst-fit:** a maior de todas.

### Exemplo resolvido: os três critérios

As lacunas, em ordem, são 300, 120, 500 e 210 KiB. Chegam pedidos de 200, 130 e 320 KiB.

| Pedido | First-fit                | Best-fit                 | Worst-fit                  |
| ------ | ------------------------ | ------------------------ | -------------------------- |
| 200    | usa a de 300, sobram 100 | usa a de 210, sobram 10  | usa a de 500, sobram 300   |
| 130    | usa a de 500, sobram 370 | usa a de 300, sobram 170 | usa uma de 300, sobram 170 |
| 320    | usa a de 370, sobram 50  | usa a de 500, sobram 180 | **não cabe**               |

No worst-fit, restam 170, 120, 300 e 210 KiB: um total de 800 KiB livres, e um pedido de 320 KiB é recusado. Isso é fragmentação externa. Nenhum critério vence sempre, e nos exercícios você verá um caso em que o first-fit é o que falha. Na prática, first-fit e best-fit costumam aproveitar melhor a memória que o worst-fit.

### Reunir os espaços livres

Quando um processo termina ao lado de uma lacuna, o SO **junta** as duas. Se as lacunas estão separadas, há duas saídas:

- **Compactar:** mover os processos para um lado e reunir o espaço livre. Funciona, mas copiar tanta memória é caro.
- **Abandonar a exigência de trecho contínuo:** dividir a memória do processo em pedaços iguais, que podem ficar em qualquer lugar. É a **paginação**, assunto do próximo tópico e base dos sistemas atuais.

### Quando a RAM não basta

O SO pode levar partes da memória para o disco e trazê-las de volta depois. Nos sistemas antigos, ia o processo inteiro, técnica chamada de **swapping**. Hoje costumam ir só as páginas menos usadas. A área do disco reservada para isso é chamada de _swap_ no Linux e de arquivo de paginação no Windows.

No Linux, veja a situação com:

```bash
free -h
```

A coluna `available` estima quanto pode ser entregue a novos programas. A coluna `free` costuma ser pequena, e isso é normal: o SO usa a RAM ociosa para guardar cópias de arquivos lidos e a devolve quando alguém precisa.

## Erros comuns

### Confundir os dois tipos de fragmentação

Na **interna**, o espaço perdido está dentro de uma área já entregue. Na **externa**, está entre as áreas, livre mas em pedaços pequenos demais. Pergunte de quem é o espaço: se pertence a um processo que não o usa, é interna.

### Somar as lacunas para decidir se o processo cabe

Na alocação contígua, o que conta é a maior lacuna, e não o total livre. Com lacunas de 100, 100 e 100 KiB, um pedido de 200 KiB não é atendido.

### Aceitar o endereço lógico igual ao limite

Os endereços começam em 0. Com limite 12000, o último válido é 11999. É o mesmo engano de usar `v[len(v)]` em uma lista.

### Achar que memória livre baixa indica problema

No Linux, `free` perto de zero com `available` alto é uma máquina saudável, que aproveita a RAM como cache. Preocupe-se quando `available` cai e o uso de _swap_ cresce de forma contínua.

## No dia a dia das empresas

**Servidor lento sob carga.** O programa consome mais memória que a disponível, e o SO passa a trocar dados com o disco. Tudo fica lento, até o terminal. A equipe olha `free` e `vmstat`, confirma a troca intensa e reduz o consumo ou aumenta a RAM.

**Arquivo grande demais para a RAM.** Uma rotina lê um arquivo de 20 GB inteiro para uma lista e é encerrada. A correção é processá-lo linha por linha, mantendo na memória principal só o trecho em uso.

**Dados que somem ao reiniciar.** Um serviço guarda as sessões dos usuários em uma variável. A cada atualização, todos precisam entrar de novo. A equipe decide o que pode viver só na RAM e o que deve ir para um armazenamento permanente.
