---
title: Uso e modificação de um sistema operacional open source
summary: Como preparar um ambiente seguro, acrescentar uma chamada de sistema ao xv6, carregar um módulo no Linux e propor uma mudança a um projeto aberto.
estimatedMinutes: 70
requires:
  - introducao-a-sistemas-abertos/software-livre
  - sistemas-operacionais/virtualizacao-e-conteineres
  - sistemas-operacionais/estudo-de-caso-unix-linux-windows-macos
references:
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
---

## Explicação

Você já sabe que `getpid` é uma chamada de sistema. Mas e se quiser uma que ainda não existe, como "quantos bytes de memória tem o meu processo"? Em um sistema fechado, a história acaba aí. Em um sistema aberto, você lê o código, acrescenta a chamada, compila e executa. É o que faremos.

### Escolher por onde começar

| Sistema | Tamanho e objetivo                                   | Bom para                              |
| ------- | ---------------------------------------------------- | ------------------------------------- |
| xv6     | Pequeno, feito pelo MIT para ensino                  | Ler inteiro e modificar o núcleo      |
| MINIX 3 | Micronúcleo, ligado ao livro de Tanenbaum e Woodhull | Estudar servidores em modo usuário    |
| Linux   | Milhões de linhas, usado no mundo todo               | Módulos, configuração e contribuições |

Comece pelo xv6. O escalonador dele cabe em uma tela.

### Preparar um ambiente seguro

Um erro no núcleo não gera uma mensagem amigável: ele trava ou corrompe o sistema. Por isso:

- execute o núcleo modificado em um **emulador** (QEMU) ou em uma **máquina virtual**, nunca no computador de trabalho;
- crie um _snapshot_ da VM antes de cada experiência com o Linux;
- use Git desde o início, com uma mudança por commit;
- mude pouco e teste sempre.

O xv6 atual usa a arquitetura RISC-V. É preciso ter um compilador cruzado, que gera código RISC-V no seu computador, e o QEMU para RISC-V. Os pacotes de cada distribuição estão na página de ferramentas do curso 6.1810 do MIT. Com eles instalados:

```bash
git clone https://github.com/mit-pdos/xv6-riscv.git
cd xv6-riscv
git switch -c memsize
make qemu
```

O xv6 inicia no próprio terminal, com um shell simples. Teste `ls` e `echo oi`. Para sair do QEMU, pressione Ctrl+A, solte e pressione X.

### Seguir uma chamada que já existe

Antes de criar, leia. Procure `uptime` no código:

```bash
grep -rn "uptime" user kernel --include='*.h' --include='*.c' --include='*.pl'
```

A busca mostra os lugares que formam uma chamada de sistema:

| Arquivo            | Papel                                                              |
| ------------------ | ------------------------------------------------------------------ |
| `user/user.h`      | Declara a função para os programas                                 |
| `user/usys.pl`     | Gera o trecho que põe o número em um registrador e executa `ecall` |
| `kernel/syscall.h` | Define o número da chamada                                         |
| `kernel/syscall.c` | Associa o número à função do núcleo                                |
| `kernel/sysproc.c` | Contém a função que faz o trabalho                                 |

É o mesmo caminho que você viu no começo da matéria: a biblioteca, a instrução especial, a tabela e a função.

### Acrescentar a chamada memsize

A nova chamada devolve o tamanho da memória do processo. Essa informação já existe: é o campo `sz` da estrutura `struct proc`.

**1. O número**, em `kernel/syscall.h`. Use o próximo livre. Se o último for 22:

```c
#define SYS_memsize 23
```

**2. A função**, no fim de `kernel/sysproc.c`:

```c
uint64
sys_memsize(void)
{
  return myproc()->sz;
}
```

**3. A tabela**, em `kernel/syscall.c`. Declare a função junto das outras e acrescente uma linha ao vetor:

```c
extern uint64 sys_memsize(void);

  [SYS_memsize] = sys_memsize,
```

**4. O lado do usuário.** Em `user/user.h`, a declaração:

```c
int memsize(void);
```

Em `user/usys.pl`, o gerador:

```text
entry("memsize");
```

**5. Um programa de teste**, em `user/memtest.c`:

```c
#include "kernel/types.h"
#include "kernel/stat.h"
#include "user/user.h"

int
main(void)
{
  int antes = memsize();
  sbrk(8192);
  int depois = memsize();
  printf("cresceu %d bytes\n", depois - antes);
  exit(0);
}
```

Em seguida, acrescente `$U/_memtest\` à lista `UPROGS` do `Makefile`, com um Tab no começo da linha, como nas outras. Execute `make qemu` e, no shell do xv6, `memtest`. A saída esperada é:

```text
cresceu 8192 bytes
```

O `sbrk` pede mais memória ao núcleo. A diferença comprova que a chamada lê o valor real. Por fim, execute `usertests -q` no xv6, para verificar se nada do que existia quebrou.

### Um módulo no Linux

Para experimentar com o Linux, não é preciso recompilar o núcleo. Um **módulo** é um trecho de código carregado com o sistema em funcionamento. Faça isto só em uma máquina virtual. Arquivo `ola.c`:

```c
#include <linux/init.h>
#include <linux/module.h>
#include <linux/printk.h>

static int __init ola_init(void)
{
	pr_info("ola: carregado\n");
	return 0;
}

static void __exit ola_exit(void)
{
	pr_info("ola: removido\n");
}

module_init(ola_init);
module_exit(ola_exit);

MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("Primeiro modulo");
```

O arquivo `Makefile`, na mesma pasta, tem uma linha:

```text
obj-m := ola.o
```

Com o compilador e os cabeçalhos do núcleo em uso instalados:

```bash
make -C /lib/modules/$(uname -r)/build M=$PWD
sudo insmod ola.ko
sudo dmesg | tail -n 5
sudo rmmod ola
```

As mensagens vão para o log do núcleo, e não para o terminal, porque o módulo não pertence a nenhum programa. Dentro dele não existe `printf` nem a biblioteca padrão de C. Se o carregamento for recusado em uma máquina com Secure Boot, a causa provável é a falta de assinatura do módulo.

### Propor uma mudança a um projeto aberto

Ter o código permite modificar sua cópia. Para que a mudança entre no projeto, é preciso seguir as regras dele. O roteiro comum é:

1. Ler o guia de contribuição e a licença.
2. Procurar uma discussão ou um relato sobre o assunto.
3. Fazer uma mudança pequena, com um só objetivo.
4. Testar e descrever o problema, a solução e como você verificou.
5. Responder à revisão e ajustar.

Muitos projetos recebem pull requests. O núcleo Linux recebe **patches por e-mail**: o script `scripts/checkpatch.pl` confere o estilo, `scripts/get_maintainer.pl` indica quem deve receber, e a linha `Signed-off-by` declara que você tem o direito de enviar aquele código. Corrigir a documentação é uma boa primeira contribuição.

A licença também importa. O Linux usa a GPLv2: quem distribui uma versão modificada deve oferecer o código-fonte correspondente sob a mesma licença. O xv6 usa uma licença permissiva, no estilo MIT, que exige manter o aviso de direitos autorais.

## Erros comuns

### Testar no computador principal

Um ponteiro errado em um módulo pode travar a máquina e danificar arquivos abertos. Use uma VM com _snapshot_ ou o QEMU. Voltar ao estado anterior leva segundos.

### Esquecer um dos lugares da chamada de sistema

Sem a linha em `usys.pl`, o erro aparece ao ligar o programa, com uma referência indefinida a `memsize`. Sem a entrada na tabela, tudo compila, mas o núcleo mostra `unknown sys call` e devolve -1. A mensagem indica qual parte falta.

### Confiar em ponteiros vindos do usuário

Uma chamada que recebe um endereço não pode usá-lo diretamente. O programa pode passar um endereço inválido ou da memória do núcleo. No xv6, use `copyin` e `copyout`. No Linux, `copy_from_user` e `copy_to_user`. Elas conferem o endereço antes.

### Começar por uma mudança enorme

Reescrever o escalonador na primeira semana costuma terminar em um sistema que não inicia e em nenhuma pista do motivo. Faça uma mudança pequena que funcione, registre no Git e avance a partir dela.

## No dia a dia das empresas

**Defeito em uma biblioteca aberta.** A equipe encontra a causa de um erro no código de uma dependência. Em vez de manter uma cópia alterada para sempre, envia a correção ao projeto, com um teste. Enquanto ela não é aceita, a cópia fica registrada, com o motivo e o link da proposta.

**Produto com Linux embarcado.** Uma empresa vende um equipamento com um núcleo Linux modificado. Antes do lançamento, ela organiza a entrega do código-fonte correspondente a quem recebe o produto, como a GPLv2 exige. A equipe jurídica participa da revisão.

**Atualização de núcleo planejada.** O servidor precisa de um núcleo novo por causa de uma falha de segurança. A equipe testa em homologação, mantém o núcleo anterior disponível na inicialização, atualiza uma máquina por vez e acompanha os erros antes de seguir.
