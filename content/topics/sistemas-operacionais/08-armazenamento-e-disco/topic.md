---
title: Hierarquia de armazenamento e gerenciamento de disco
summary: Por que há tantos tipos de memória, quanto custa um acesso ao disco e como o sistema organiza pedidos e protege dados.
estimatedMinutes: 55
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

Copiar um único vídeo de 1 GB é rápido. Copiar 1 GB formado por 250 mil arquivos minúsculos, no mesmo disco, pode levar muitas vezes mais. A quantidade de dados é igual. Para entender a diferença, é preciso ver o que acontece em cada acesso.

### A hierarquia de armazenamento

Memória rápida é cara e pequena. Memória grande e barata é lenta. O computador combina vários níveis:

| Nível           | Tempo de acesso, em ordem de grandeza | Mantém os dados sem energia |
| --------------- | ------------------------------------- | --------------------------- |
| Registradores   | Menos de 1 ns                         | Não                         |
| Cache           | 1 a dezenas de ns                     | Não                         |
| RAM             | Cerca de 100 ns                       | Não                         |
| SSD             | Dezenas a centenas de µs              | Sim                         |
| Disco magnético | Alguns ms a mais de 10 ms             | Sim                         |

Cada nível guarda cópias do que está em uso no nível de baixo. Isso funciona por causa da **localidade**: quem usou um dado tende a usá-lo de novo em breve (localidade temporal) e a usar os vizinhos (localidade espacial).

O SO aplica essa ideia com o **cache de disco**: usa a RAM livre para guardar blocos lidos. Na segunda leitura do mesmo arquivo, o disco pode nem ser consultado. As gravações também passam por ali, e o SO as envia ao disco um pouco depois. Se a energia cair nesse intervalo, os dados se perdem. Programas que não podem correr o risco, como bancos de dados, pedem a gravação efetiva com a chamada `fsync`.

### O custo de um acesso ao disco magnético

O disco magnético tem pratos que giram e um braço com cabeças de leitura. Cada prato é dividido em **trilhas**, círculos concêntricos, e cada trilha em **setores**. O conjunto das trilhas de mesma posição em todos os pratos é um **cilindro**. O tempo de acesso soma três partes:

- **Busca (_seek_):** mover o braço até a trilha.
- **Latência rotacional:** esperar o setor passar sob a cabeça. Em média, meia volta.
- **Transferência:** ler os dados.

Considere um disco de 7200 rotações por minuto, busca média de 9 ms e transferência de 200 MB/s. Uma volta leva 60000 ÷ 7200 = 8,33 ms, e meia volta, 4,17 ms. Ler um bloco de 4 KiB custa:

$$
9 + 4{,}17 + 0{,}02 = 13{,}19 \text{ ms}
$$

A transferência é a menor parte. O disco faz cerca de 76 leituras aleatórias desse tipo por segundo. Para ler 100 MiB em blocos de 4 KiB espalhados, são 25600 acessos, mais de 5 minutos. Se os mesmos 100 MiB estiverem em sequência, basta pouco mais de meio segundo. Está explicado o caso dos arquivos minúsculos.

### Escalonamento do braço

Vários processos fazem pedidos ao mesmo tempo. Atendê-los em uma boa ordem reduz o movimento do braço. A cabeça está no cilindro 60, os cilindros vão de 0 a 199, e a fila é 20, 150, 75, 35, 190, 110.

| Algoritmo                                     | Ordem de atendimento             | Cilindros percorridos |
| --------------------------------------------- | -------------------------------- | --------------------- |
| FCFS: ordem de chegada                        | 20, 150, 75, 35, 190, 110        | 520                   |
| SSTF: o mais próximo da posição atual         | 75, 110, 150, 190, 35, 20        | 300                   |
| SCAN: sobe até o fim, depois desce            | 75, 110, 150, 190, (199), 35, 20 | 318                   |
| LOOK: como o SCAN, mas volta no último pedido | 75, 110, 150, 190, 35, 20        | 300                   |
| C-LOOK: sobe atendendo, volta direto ao menor | 75, 110, 150, 190, 20, 35        | 315                   |

Veja a conta do LOOK: de 60 sobe até 190, que são 130, e desce até 20, que são 170. O total é 300. O SCAN segue até o cilindro 199 antes de voltar, por isso percorre 18 a mais.

O **SSTF** costuma percorrer pouco, mas pode causar inanição: se sempre chegarem pedidos perto da cabeça, os distantes esperam sem limite. O SCAN, conhecido como **algoritmo do elevador**, evita isso ao varrer o disco inteiro. O C-LOOK atende só na subida, o que deixa o tempo de espera mais uniforme.

### SSDs mudam as regras

O **SSD** guarda dados em memória flash, sem partes móveis. Não há braço nem rotação, e um acesso aleatório custa muito menos. Reordenar pedidos pela posição deixa de fazer sentido. Outros cuidados aparecem:

- A gravação é feita em páginas, mas uma página usada não pode ser sobrescrita. Antes é preciso apagar um **bloco** inteiro, com muitas páginas.
- Cada bloco suporta um número limitado de apagamentos. O controlador espalha as gravações para desgastar todos por igual.
- O comando **TRIM** permite que o SO avise quais blocos lógicos não têm mais dados úteis, o que ajuda o controlador a preparar espaço livre.

### Preparar o disco para uso

Entre o disco novo e os arquivos há três passos:

1. **Particionar:** dividir o disco em regiões independentes.
2. **Formatar:** criar em cada partição as estruturas de um sistema de arquivos.
3. **Montar:** associar o sistema de arquivos a um ponto da árvore de diretórios (Linux e macOS) ou a uma letra (Windows).

No Linux, estes comandos só consultam, sem alterar nada:

```bash
lsblk
df -h
```

O primeiro mostra discos, partições e pontos de montagem. O segundo mostra o espaço usado em cada sistema de arquivos.

### RAID: vários discos como um só

O **RAID** combina discos para ganhar desempenho, tolerar falhas ou ambos. Com 4 discos de 2 TB:

| Nível   | Como funciona                           | Capacidade útil | Falhas que suporta                             |
| ------- | --------------------------------------- | --------------- | ---------------------------------------------- |
| RAID 0  | Divide os dados entre os discos         | 8 TB            | Nenhuma                                        |
| RAID 1  | Copia tudo em todos                     | 2 TB            | 3 discos                                       |
| RAID 5  | Divide, com uma paridade distribuída    | 6 TB            | 1 disco                                        |
| RAID 6  | Divide, com duas paridades distribuídas | 4 TB            | 2 discos                                       |
| RAID 10 | Divide entre pares espelhados           | 4 TB            | 1 com certeza; 2, se forem de pares diferentes |

A **paridade** do RAID 5 usa a operação XOR, que dá 1 quando a quantidade de bits 1 é ímpar. Se três discos guardam `1011`, `0110` e `0001`, a paridade é `1100`. Caso o segundo disco falhe, basta fazer o XOR dos outros: `1011` com `0001` dá `1010`, e com `1100` dá `0110`. O dado perdido foi recuperado.

## Erros comuns

### Tratar RAID como backup

O RAID protege contra a falha de um disco. Se alguém apaga um arquivo ou um vírus o altera, a mudança vai para todos os discos no mesmo instante. Backup é uma cópia separada, de outro momento, guardada em outro lugar.

### Contar o ponto de partida errado no escalonamento

O primeiro deslocamento vai da posição atual da cabeça até o primeiro pedido atendido. Começar a conta no primeiro pedido da lista esquece esse trecho. Escreva a posição inicial no começo da sequência antes de somar as diferenças.

### Usar a velocidade anunciada para prever qualquer acesso

A taxa em MB/s vale para leituras grandes e em sequência. Para muitos acessos pequenos, o que limita é a quantidade de operações por segundo (**IOPS**). No exemplo, o disco de 200 MB/s entrega cerca de 0,3 MB/s em leituras aleatórias de 4 KiB.

### Supor que gravou porque a função retornou

Uma escrita bem-sucedida pode estar só na RAM. Fechar o arquivo não garante que ela chegou ao disco. Quando a perda for inaceitável, use `fsync` (em Python, `flush` no arquivo e depois `os.fsync`) e considere o custo, pois ele obriga o programa a esperar.

## No dia a dia das empresas

**Banco de dados lento em disco magnético.** As consultas fazem muitos acessos aleatórios. A CPU está tranquila, mas a fila do disco cresce. A equipe confirma com `iostat`, cria um índice que reduz as leituras e muda os dados para SSD.

**Disco cheio de madrugada.** Os logs crescem até ocupar todo o espaço, e a aplicação para de gravar. A equipe configura a rotação dos logs, que compacta e apaga os antigos, e cria um alerta para quando o uso passar de um limite.

**Teste de restauração.** O backup é feito toda noite, mas ninguém nunca o restaurou. A equipe agenda um teste periódico em outra máquina. Só ele prova que as cópias servem e mostra quanto tempo a recuperação leva.
