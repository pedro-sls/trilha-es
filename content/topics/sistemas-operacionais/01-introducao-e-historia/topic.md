---
title: Definições, objetivos, história e evolução dos sistemas operacionais
summary: O que um sistema operacional faz por seus programas, como ele se protege deles e por que ganhou a forma que tem hoje.
estimatedMinutes: 45
requires:
  - arquitetura-e-organizacao-de-computadores/ciclo-de-instrucao
references:
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2011
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
---

## Explicação

Este programa grava uma linha em um arquivo:

```python
with open("notas.txt", "w") as arquivo:
    arquivo.write("Ana 8.5\n")
```

O código não diz em que ponto do disco gravar, não verifica se o disco é SSD ou magnético e não se preocupa com o navegador, que está aberto e usa o mesmo disco. Alguém cuida disso. Esse alguém é o **sistema operacional** (SO): o software que controla o hardware, reparte seus recursos entre os programas e oferece a eles uma forma simples de usá-los.

### Dois objetivos

**Oferecer abstrações.** O SO esconde os detalhes do hardware atrás de conceitos mais fáceis de usar. O disco vira arquivos e diretórios. O processador vira processos, cada um agindo como se tivesse uma CPU própria. A memória física vira um espaço de endereços particular.

**Gerenciar recursos.** CPU, memória, disco e rede são limitados e disputados. O SO decide quem usa o quê, quando e por quanto tempo, e impede que um programa interfira em outro.

Os dois objetivos aparecem juntos. Ao abrir um arquivo, você usa uma abstração, e o SO confere sua permissão e organiza os acessos concorrentes ao disco.

### O núcleo e os dois modos da CPU

A parte central do SO, que fica na memória enquanto a máquina está ligada, é o **núcleo** (_kernel_). Terminal, interface gráfica e utilitários costumam vir na mesma instalação, mas são programas que usam o núcleo.

Para o SO manter o controle, a CPU oferece ao menos dois modos de execução:

| Modo    | Quem executa nele  | O que pode fazer                                               |
| ------- | ------------------ | -------------------------------------------------------------- |
| Núcleo  | O núcleo do SO     | Qualquer instrução, inclusive as que controlam os dispositivos |
| Usuário | Programas em geral | Só instruções comuns; as privilegiadas são recusadas pela CPU  |

Se um programa em modo usuário tenta uma instrução privilegiada, como desligar as interrupções, a CPU gera uma exceção e entrega o controle ao núcleo, que normalmente encerra o programa. A proteção é feita pelo hardware e configurada pelo SO.

### Chamadas de sistema

Como, então, um programa comum grava no disco? Ele pede ao núcleo, por meio de uma **chamada de sistema** (_system call_). O caminho de uma escrita é este:

1. O programa chama uma função de biblioteca, como `write`.
2. A biblioteca coloca o número da chamada e os argumentos em registradores e executa uma instrução especial.
3. A CPU passa para o modo núcleo e desvia para um ponto de entrada definido pelo SO.
4. O núcleo confere os argumentos e as permissões, faz o trabalho e guarda o resultado.
5. A CPU volta ao modo usuário, na instrução seguinte do programa.

O programa não escolhe para onde desviar dentro do núcleo. Ele só informa qual serviço quer, e isso impede que pule a conferência do passo 4.

No Linux, o comando `strace` mostra as chamadas feitas por um programa. Se ele estiver instalado, experimente:

```bash
strace -e trace=openat,read,write,close cat notas.txt
```

Entre as linhas da saída, você verá algo parecido com isto:

```text
openat(AT_FDCWD, "notas.txt", O_RDONLY) = 3
read(3, "Ana 8.5\n", 131072)            = 8
write(1, "Ana 8.5\n", 8)                = 8
read(3, "", 131072)                     = 0
close(3)                                = 0
```

O número 3 é um **descritor de arquivo**: um inteiro que identifica o arquivo aberto dentro daquele processo. Por convenção, 0 é a entrada padrão, 1 é a saída padrão e 2 é a saída de erros. O primeiro número livre costuma ser, portanto, o 3. A segunda leitura devolve 0, o sinal de que o arquivo acabou.

### Interrupções: como o núcleo volta ao comando

Com uma única CPU, enquanto seu programa executa, o núcleo não executa. O controle volta a ele em três situações:

- **Chamada de sistema:** o programa pede um serviço.
- **Exceção:** a instrução atual causou um problema, como o acesso a um endereço de memória inválido.
- **Interrupção:** um dispositivo avisa que algo aconteceu, como a chegada de dados pela rede.

Um dos dispositivos é o relógio, que interrompe a CPU periodicamente. Graças a ele, o núcleo recupera o controle mesmo que um programa fique preso em um laço infinito.

### Uma história guiada por desperdício

A evolução dos sistemas fica mais fácil de entender quando se pergunta o que estava sendo desperdiçado em cada época.

**Sem sistema operacional (anos 1940 e início dos 1950).** O programador reservava a máquina inteira e a operava diretamente. Entre um usuário e outro, um equipamento caríssimo ficava parado.

**Sistemas em lote (anos 1950).** As tarefas eram agrupadas em lotes, e um programa residente carregava uma após a outra. O tempo de preparação caiu, mas a CPU ainda esperava cada leitura de fita ou cartão.

**Multiprogramação (anos 1960).** Vários programas ficam na memória. Quando um espera um dispositivo, a CPU passa a outro. O OS/360, da IBM, é um sistema marcante do período.

**Tempo compartilhado (anos 1960 e 1970).** A CPU alterna tão depressa entre os programas que várias pessoas, cada uma em seu terminal, trabalham ao mesmo tempo. O CTSS, do MIT, foi pioneiro, e o Multics levou a ideia adiante. Da experiência com o Multics nasceu o **Unix**, iniciado em 1969 nos Bell Labs e reescrito em linguagem C em 1973, o que facilitou levá-lo a outras máquinas.

**Computadores pessoais (anos 1980).** Com máquinas baratas, a prioridade passou da CPU para a pessoa. O MS-DOS surgiu em 1981, e o Macintosh popularizou a interface gráfica a partir de 1984. A multitarefa e a proteção dos sistemas grandes chegaram aos PCs aos poucos.

**Software livre, redes e celulares (anos 1990 em diante).** O núcleo Linux foi publicado em 1991 e o Windows NT chegou em 1993. Depois vieram os celulares, com iOS e Android, e os servidores em nuvem, em que vários sistemas dividem uma mesma máquina física.

### Exemplo resolvido: quanto a multiprogramação aproveita

Dois programas iguais precisam de 1 s de CPU, 3 s de disco e mais 1 s de CPU. Cada um usa um disco diferente.

Um depois do outro, eles levam 5 + 5 = 10 s. A CPU trabalha 4 s, ou seja, 40% do tempo.

Com multiprogramação, a linha do tempo muda:

| Intervalo | CPU         | Disco de A | Disco de B |
| --------- | ----------- | ---------- | ---------- |
| 0 a 1     | A           |            |            |
| 1 a 2     | B           | A          |            |
| 2 a 4     | ociosa      | A          | B          |
| 4 a 5     | A (termina) |            | B          |
| 5 a 6     | B (termina) |            |            |

O total cai para 6 s, e o uso da CPU sobe para 4/6, cerca de 67%. Nenhum programa ficou mais rápido sozinho. O ganho veio de preencher as esperas.

## Erros comuns

### Confundir o sistema operacional com a interface gráfica

A área de trabalho é a parte visível, mas muitos servidores funcionam sem nenhuma interface gráfica. O que não pode faltar é o núcleo, que administra os recursos. Trocar o tema ou o gerenciador de janelas não troca o sistema.

### Achar que toda função é uma chamada de sistema

Calcular uma raiz quadrada ou ordenar uma lista na memória não exige o núcleo. Só há chamada de sistema quando o programa precisa de algo que ele não pode fazer sozinho, como usar um arquivo ou a rede. Uma função de biblioteca pode fazer nenhuma, uma ou várias chamadas.

### Pensar que o núcleo é um programa que fica rodando ao lado dos outros

O núcleo não vigia os programas o tempo todo. Ele entra em ação quando ocorre uma chamada, uma exceção ou uma interrupção. É por isso que a interrupção do relógio é tão importante.

### Confundir modo núcleo com usuário administrador

Um programa aberto pelo administrador continua em modo usuário. O administrador tem mais permissões quando pede algo ao núcleo, mas ainda precisa pedir. Modo é um estado da CPU, e administrador é uma identidade reconhecida pelo SO.

## No dia a dia das empresas

**Aplicação lenta sem motivo aparente.** O código parece eficiente, mas grava um registro de log por vez, e cada gravação vira uma chamada de sistema. A equipe observa o programa com `strace`, percebe a quantidade de `write` e passa a juntar várias linhas antes de gravar.

**Erro de excesso de arquivos abertos.** Um serviço funciona por dias e depois passa a falhar com a mensagem "Too many open files". O código abre conexões e esquece de fechá-las em um dos caminhos de erro. Como o SO limita os descritores por processo, o vazamento acaba derrubando o serviço.

**Funciona na minha máquina.** Quem desenvolve usa Windows, e o servidor usa Linux. Diferenças em caminhos, permissões e nomes de arquivos com maiúsculas causam falhas que só aparecem no servidor. Conhecer o que o SO oferece ajuda a localizar esse tipo de defeito.
