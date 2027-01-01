---
title: Paginação, segmentação e memória virtual
summary: Como a memória dividida em páginas elimina a exigência de espaço contínuo e permite executar programas maiores que a RAM livre.
estimatedMinutes: 70
requires:
  - sistemas-operacionais/memoria-principal-e-secundaria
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
    title: Arquitetura de sistemas operacionais
    publisher: LTC
    year: 2013
---

## Explicação

A máquina tem 800 KiB livres, mas em pedaços separados, e um processo de 320 KiB não consegue entrar. O problema está na exigência de um trecho contínuo. E se o processo pudesse ser dividido em partes iguais, cada uma guardada onde houver lugar?

### Paginação

A memória do processo é dividida em **páginas** de tamanho fixo. A memória física é dividida em **quadros** (_frames_) do mesmo tamanho. Qualquer página cabe em qualquer quadro. O tamanho mais comum é 4 KiB, ou 4096 bytes.

A **tabela de páginas** de cada processo diz em qual quadro está cada página. Para traduzir um endereço lógico, a MMU o separa em duas partes:

- **número da página** = endereço dividido pelo tamanho da página (parte inteira);
- **deslocamento** = resto dessa divisão, ou seja, a posição dentro da página.

A tabela troca o número da página pelo do quadro. O deslocamento não muda.

$$
\text{endereço físico} = \text{quadro} \times \text{tamanho da página} + \text{deslocamento}
$$

### Exemplo resolvido: traduzir um endereço

Páginas de 4096 bytes e esta tabela:

| Página | Quadro | Presente |
| ------ | ------ | -------- |
| 0      | 9      | sim      |
| 1      | 3      | sim      |
| 2      | 5      | sim      |
| 3      |        | não      |

Qual é o endereço físico do endereço lógico 10000?

1. Página: 10000 ÷ 4096 = 2, com resto 1808.
2. A página 2 está no quadro 5.
3. Endereço físico: 5 × 4096 + 1808 = 22288.

Como 4096 é $$2^{12}$$, a divisão sai de graça em hexadecimal: os três últimos dígitos são o deslocamento. O endereço 10000 é `0x2710`: página 2, deslocamento `0x710`. O físico é `0x5710`, que vale 22288.

A paginação acaba com a fragmentação externa, porque qualquer quadro livre serve. Resta alguma fragmentação interna: um processo de 10000 bytes ocupa 3 páginas, ou 12288 bytes, e perde 2288 na última.

### TLB: a tradução que não atrasa tudo

A tabela de páginas fica na RAM. Sem ajuda, cada acesso exigiria outro acesso, só para consultar a tabela. A **TLB** é uma pequena memória dentro do processador que guarda as traduções recentes. Como os programas usam repetidamente as mesmas páginas, quase toda consulta é resolvida nela.

Suponha 100 ns por acesso à RAM, uma tabela de um só nível, 98% de acertos na TLB e o tempo da TLB desprezível:

$$
0{,}98 \times 100 + 0{,}02 \times 200 = 102 \text{ ns}
$$

O custo médio da tradução cai para 2%.

As tabelas também podem ocupar muito espaço. Com endereços de 32 bits e páginas de 4 KiB, há $$2^{20}$$ páginas. A 4 bytes por entrada, são 4 MiB por processo. Por isso os processadores atuais usam tabelas em **vários níveis**, em que as partes não usadas nem são criadas.

### Segmentação

A paginação corta a memória sem olhar o que há nela. A **segmentação** divide pelo significado: um segmento para o código, um para os dados, um para a pilha. Cada um tem seu tamanho, sua base, seu limite e suas permissões. O endereço é um par (segmento, deslocamento).

Se o segmento 1 tem base 6000 e limite 1500, o endereço (1, 400) corresponde ao físico 6400, e (1, 1500) causa uma exceção.

| Aspecto            | Paginação                    | Segmentação                   |
| ------------------ | ---------------------------- | ----------------------------- |
| Tamanho das partes | Fixo, definido pelo hardware | Variável, conforme o conteúdo |
| Fragmentação       | Interna                      | Externa                       |
| Quem percebe       | O programa não vê a divisão  | A divisão segue a do programa |

Algumas arquiteturas combinam as duas. Nos sistemas de 64 bits atuais, a paginação faz quase todo o trabalho, e a proteção por tipo de conteúdo é marcada em cada página: leitura, escrita e execução.

### Memória virtual

Um programa raramente usa toda a sua memória de uma vez. A **memória virtual** aproveita isso: só as páginas necessárias ficam na RAM, e as outras ficam no disco ou nem foram criadas. Cada entrada da tabela tem um **bit de presença**.

Se o programa acessa uma página ausente, ocorre uma **falta de página** (_page fault_):

1. A MMU gera uma exceção, e o núcleo assume.
2. O núcleo confere se o endereço pertence ao processo. Se não pertence, encerra o programa. É o conhecido _segmentation fault_.
3. Se pertence, ele escolhe um quadro livre. Se não houver, retira uma página da RAM e a grava no disco, caso tenha sido alterada.
4. Lê a página do disco. Enquanto isso, o processo fica bloqueado.
5. Atualiza a tabela, e a instrução é executada de novo.

Faltas que exigem ler o disco são caríssimas. Com RAM de 100 ns e 8 ms por falta, uma única falta a cada 100 mil acessos leva o tempo médio a cerca de 180 ns:

$$
0{,}99999 \times 100 + 0{,}00001 \times 8\,000\,000 \approx 180 \text{ ns}
$$

### Qual página sai?

A escolha da vítima é feita por um **algoritmo de substituição**:

- **FIFO:** sai a que entrou há mais tempo.
- **LRU:** sai a que está há mais tempo sem uso.
- **Ótimo:** sai a que vai demorar mais para ser usada de novo. Exige conhecer o futuro e serve de referência para comparar os outros.

Com 3 quadros e a sequência de acessos 1, 2, 3, 1, 4, 1, 2, 5, 1, 2:

| Acesso | 1   | 2   | 3   | 1   | 4   | 1   | 2   | 5   | 1   | 2   | Faltas |
| ------ | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ------ |
| FIFO   | F   | F   | F   |     | F   | F   | F   | F   |     |     | 7      |
| LRU    | F   | F   | F   |     | F   |     | F   | F   |     |     | 6      |
| Ótimo  | F   | F   | F   |     | F   |     |     | F   |     |     | 5      |

A diferença aparece no acesso à página 4. O FIFO retira a 1, a mais antiga, embora ela tenha acabado de ser usada, e precisa trazê-la de volta logo depois. O LRU retira a 2, sem uso há mais tempo.

O LRU exato exige registrar cada acesso, o que é caro. Os sistemas usam aproximações, apoiadas em um **bit de referência** que o hardware liga quando a página é usada.

O FIFO tem ainda um comportamento estranho. Na sequência 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, ele causa 9 faltas com 3 quadros e 10 com 4. Mais memória, mais faltas: é a **anomalia de Belady**. O LRU e o ótimo não sofrem dela.

### Thrashing

Quando os processos ativos precisam, juntos, de mais páginas do que há de quadros, cada um tira da RAM o que o outro usará em seguida. O sistema passa o tempo trocando páginas e quase não executa nada: é o **thrashing**. Mais processos só pioram. É preciso reduzir o número deles ou aumentar a RAM.

## Erros comuns

### Traduzir também o deslocamento

Só o número da página é trocado pelo do quadro. A posição dentro da página é a mesma dentro do quadro, pois os dois têm o mesmo tamanho.

### Achar que toda falta de página é um erro

Ela faz parte do funcionamento normal. Um programa recém-aberto causa muitas faltas enquanto suas páginas são carregadas. O erro só existe quando o endereço não pertence ao processo.

### Aplicar FIFO e chamar de LRU

No LRU, um acerto também conta: a página usada passa a ser a mais recente. Se um acerto não muda nada na sua tabela, você está fazendo FIFO.

### Esquecer as primeiras faltas

A memória começa vazia, então o primeiro acesso a cada página é sempre uma falta, em qualquer algoritmo. Na dúvida, conte quantas páginas diferentes há na sequência: o total nunca é menor que isso.

## No dia a dia das empresas

**Programa encerrado por falta de memória.** Um serviço some sem mensagem de erro no próprio log. O log do núcleo mostra que o Linux o encerrou para liberar memória. A equipe mede o consumo, encontra um cache que cresce sem limite e define um tamanho máximo.

**Ordem dos laços em uma matriz.** Uma rotina percorre uma matriz enorme por colunas, mas os dados estão guardados por linhas. Cada passo cai em outra página, e a TLB e os caches são mal aproveitados. Trocar a ordem dos laços acelera a rotina sem mudar o resultado.

**Cache com LRU.** A mesma ideia aparece no código da aplicação. Para guardar em memória só as mil consultas mais úteis, a equipe usa um cache que descarta a que está há mais tempo sem uso. Python oferece isso pronto em `functools.lru_cache`.
