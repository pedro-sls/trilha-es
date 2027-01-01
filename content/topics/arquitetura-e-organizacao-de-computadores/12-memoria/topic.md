---
title: Memória
summary: Por que existem vários tipos de memória, como a cache aproveita o comportamento dos programas e como medir seu efeito.
estimatedMinutes: 60
requires:
  - arquitetura-e-organizacao-de-computadores/unidade-central-de-processamento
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
---

## Explicação

Você estuda em uma mesa. O livro aberto está à sua frente, outros dez estão na estante do quarto e o resto, na biblioteca da cidade. Ninguém mantém a biblioteca inteira sobre a mesa, porque não cabe, nem vai à biblioteca a cada frase, porque demora. O computador tem o mesmo problema e adota a mesma solução: pouca coisa muito perto, muita coisa mais longe.

### Posições e endereços

A memória principal é uma sequência de posições numeradas. Na maioria dos computadores, cada posição guarda 1 byte, e o número dela é o **endereço**. Com $$n$$ bits de endereço, alcançam-se $$2^n$$ posições. Com 32 bits, são $$2^{32}$$ bytes, ou 4 GiB. Esse é o limite de endereços de um programa de 32 bits.

São duas operações. A **leitura** recebe um endereço e devolve uma cópia do conteúdo. A **escrita** recebe endereço e valor, e apaga o que havia antes.

### Tipos de memória

| Tipo            | Mantém sem energia? | Uso típico                            |
| --------------- | ------------------- | ------------------------------------- |
| SRAM            | Não                 | Memória cache                         |
| DRAM            | Não                 | Memória principal, os "pentes de RAM" |
| ROM             | Sim                 | Programas fixos gravados de fábrica   |
| Flash           | Sim                 | SSD, cartões de memória, firmware     |
| Disco magnético | Sim                 | Armazenamento de grande volume        |

**RAM** significa memória de acesso aleatório: qualquer endereço pode ser acessado diretamente, sem passar pelos anteriores. A **SRAM** guarda cada bit em um pequeno circuito de vários transistores. É rápida, mas cara e volumosa. A **DRAM** guarda cada bit como carga elétrica em um componente minúsculo, o capacitor. Cabe muito mais por área, mas a carga escapa e precisa ser renovada (_refresh_) muitas vezes por segundo.

Memória que perde o conteúdo sem energia é **volátil**. É por isso que um texto não salvo se perde na queda de luz.

### A hierarquia

Rapidez, capacidade e preço baixo não vêm juntos na mesma tecnologia. A saída é organizar as memórias em níveis:

| Nível              | Capacidade comum        | Tempo de acesso (ordem de grandeza)  |
| ------------------ | ----------------------- | ------------------------------------ |
| Registradores      | Centenas de bytes       | Menos de 1 nanossegundo              |
| Cache (L1, L2, L3) | De KiB a dezenas de MiB | De 1 a dezenas de nanossegundos      |
| Memória principal  | Gigabytes               | Cerca de 100 nanossegundos           |
| SSD                | Centenas de GB ou mais  | Dezenas a centenas de microssegundos |
| Disco magnético    | Terabytes               | Alguns milissegundos                 |

Os valores variam com o equipamento. O que importa é a proporção. Se um acesso à cache levasse 1 segundo, um acesso ao disco magnético levaria mais de um mês.

### Por que a cache funciona

A cache guarda cópias de trechos da memória principal. Se o dado procurado está lá, há um **acerto** (_hit_). Se não está, há uma **falha** (_miss_): busca-se na memória principal, e uma cópia fica na cache.

Isso só compensa porque os programas não acessam endereços ao acaso. Eles apresentam **localidade**:

- **Temporal**: o que foi usado há pouco tende a ser usado de novo. É o caso do contador de um laço.
- **Espacial**: quem usou um endereço tende a usar os vizinhos. É o caso de percorrer um vetor.

Por causa da localidade espacial, a cache não copia um byte só, mas um **bloco** inteiro, muitas vezes de 64 bytes. O lugar da cache que recebe um bloco é uma **linha**.

### Mapeamento direto

Onde guardar cada bloco? Na regra mais simples, o **mapeamento direto**, cada bloco só pode ficar em uma linha:

$$
\text{bloco} = \left\lfloor \frac{\text{endereço}}{\text{tamanho do bloco}} \right\rfloor \qquad \text{linha} = \text{bloco} \bmod \text{número de linhas}
$$

Como vários blocos disputam a mesma linha, a cache guarda junto uma **etiqueta** (_tag_), que identifica qual deles está lá.

Considere uma cache vazia de 4 linhas com blocos de 4 bytes e os acessos 0, 1, 2, 16 e 0:

| Endereço | Bloco | Linha | Resultado | Por quê                      |
| -------- | ----- | ----- | --------- | ---------------------------- |
| 0        | 0     | 0     | falha     | Cache vazia                  |
| 1        | 0     | 0     | acerto    | Veio junto com o endereço 0  |
| 2        | 0     | 0     | acerto    | Mesmo bloco                  |
| 16       | 4     | 0     | falha     | Expulsa o bloco 0            |
| 0        | 0     | 0     | falha     | O bloco 0 tinha sido expulso |

A última falha é um **conflito**: havia linhas livres, mas a regra não permitia usá-las. Caches **associativas por conjunto** reduzem o problema ao dar a cada bloco algumas linhas possíveis. Quando todas estão ocupadas, uma política escolhe quem sai, em geral um bloco que não é usado há mais tempo.

### Dividir o endereço em campos

Quando os tamanhos são potências de 2, não é preciso dividir. Os próprios bits do endereço respondem:

```text
| etiqueta | linha | deslocamento no bloco |
```

Uma cache de mapeamento direto com 64 linhas e blocos de 16 bytes usa 4 bits de deslocamento, pois $$2^4 = 16$$, e 6 bits de linha, pois $$2^6 = 64$$. Se o endereço tem 16 bits, sobram 6 para a etiqueta.

### Tempo médio de acesso

$$
\text{tempo médio} = \text{tempo do acerto} + \text{taxa de falhas} \times \text{penalidade da falha}
$$

Com acerto em 1 ns, 5% de falhas e penalidade de 60 ns, a média é $$1 + 0{,}05 \times 60 = 4$$ ns. Reduzir as falhas para 2% baixa a média para 2,2 ns. Uma diferença pequena na taxa de falhas pesa muito, porque a penalidade é grande.

### Escritas

Quando o programa altera um dado que está na cache, há duas estratégias. Na **escrita direta** (_write-through_), a memória principal é atualizada na mesma hora. Na **escrita de volta** (_write-back_), a alteração fica só na cache, e a memória principal é atualizada quando o bloco sai. A segunda faz menos acessos, mas exige controle para que ninguém leia o valor antigo.

### Memória virtual

O sistema operacional dá a cada programa a impressão de ter uma memória só sua. Os endereços que o programa usa são **virtuais**, e o hardware os traduz em endereços físicos, em pedaços chamados **páginas**. Isso isola os programas uns dos outros. Também permite deixar no SSD páginas pouco usadas quando falta RAM. Se faltar demais, o sistema passa o tempo trocando páginas, e tudo fica lento.

## Erros comuns

### Confundir memória com armazenamento

"Meu celular tem 128 GB de memória" quase sempre se refere ao armazenamento flash, que é permanente. A memória principal do mesmo aparelho tem alguns gigabytes e é volátil. Apagar fotos libera a primeira, não a segunda.

### Achar que a cache aumenta a capacidade da memória

Ela contém **cópias**. Um computador com 16 GiB de RAM e 8 MiB de cache continua com 16 GiB para programas. O ganho é de tempo.

### Desprezar taxas de falha pequenas

De 1% para 3% parece pouco. Com acerto de 1 ns e penalidade de 100 ns, a média vai de 2 ns para 4 ns, o dobro. Compare taxas de **falha**, não de acerto: 99% e 97% parecem iguais.

### Supor que o endereço se perde em uma falha

Uma falha de cache não é um erro. O programa recebe o valor correto, só que mais tarde. Nada precisa ser tratado no código.

## No dia a dia das empresas

**Cache em sistemas.** A mesma ideia aparece em software: guardar em memória o resultado de uma consulta frequente ao banco de dados. Surgem também os mesmos problemas, como decidir o que descartar e evitar dados antigos depois de uma alteração.

**Vazamento de memória.** Um serviço usa cada vez mais RAM ao longo dos dias, porque guarda dados que nunca descarta. O sistema começa a trocar páginas com o disco e fica lento, ou encerra o programa. Acompanhar o gráfico de memória permite agir antes.

**Percorrer dados na ordem certa.** Em linguagens que guardam as linhas de uma matriz em sequência, como C, percorrer linha por linha aproveita cada bloco trazido à cache. Percorrer por colunas, em uma matriz grande, pode ser bem mais lento, com o mesmo número de operações.
