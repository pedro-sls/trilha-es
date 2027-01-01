---
title: Terminal e primeiros comandos
summary: Como ler o prompt, montar um comando, pedir ajuda ao sistema e encerrar a sessão ou desligar a máquina com segurança.
estimatedMinutes: 50
requires:
  - introducao-a-sistemas-abertos/instalacao-do-linux
references:
  - author: MOTA FILHO, João Eriberto
    title: "Descobrindo o Linux: entenda o sistema operacional GNU/Linux"
    publisher: Novatec
    year: 2012
  - author: NOAL, Luiz Antonio Jacques
    title: Linux para linuxers
    publisher: Novatec
    year: 2016
  - author: WARD, Brian
    title: "Como o Linux funciona: o que todo superusuário deveria saber"
    publisher: Novatec
    year: 2015
---

## Explicação

O servidor recém-instalado mostra uma linha de texto e um cursor. Não há menu nem botão. Para saber que horas são na máquina, quem está conectado ou como desligá-la, você precisa escrever. A vantagem aparece logo: um comando pode ser anotado, repetido, enviado a uma colega e executado em cem máquinas.

### Terminal, shell e prompt

O **terminal** é a tela de texto, ou a janela que a imita. Dentro dele funciona o **shell**, o programa que lê o que você digita, executa e mostra o resultado. No Debian, o shell padrão dos usuários é o **Bash**.

O **prompt** é o texto que o shell exibe quando está pronto:

```text
ana@debian:~$
```

| Parte    | Significado                                               |
| -------- | --------------------------------------------------------- |
| `ana`    | Usuário da sessão                                         |
| `debian` | Nome da máquina                                           |
| `~`      | Diretório atual; o til representa o seu diretório pessoal |
| `$`      | Usuário comum. Para o superusuário, aparece `#`           |

Leia o prompt antes de cada comando importante. Ele diz quem você é, em qual máquina e em que lugar. Nos exemplos deste curso, os blocos `bash` trazem só o que você digita, sem o prompt, e a saída vem em um bloco separado. As mensagens de erro aparecem em inglês e podem estar em português no seu sistema.

### A forma de um comando

```bash
uname -r
date --utc
ls -l /etc
```

O primeiro termo é o **comando**. Depois vêm as **opções**, que mudam o comportamento, e os **argumentos**, aquilo sobre o que ele age. Opções curtas usam um traço e podem ser agrupadas: `ls -l -a` equivale a `ls -la`. Opções longas usam dois traços, como `--all`. Os espaços separam as partes e são obrigatórios.

O Linux é **sensível a maiúsculas e minúsculas** (_case-sensitive_). `ls` existe, `LS` não:

```text
bash: LS: command not found
```

O mesmo vale para arquivos: `Notas.txt` e `notas.txt` são dois arquivos diferentes.

### Comandos internos e externos

Um comando **interno** faz parte do shell. Um **externo** é um programa em arquivo, que o shell procura nos diretórios da variável `PATH`. O `type` mostra a diferença:

```bash
type cd
type uname
```

```text
cd is a shell builtin
uname is /usr/bin/uname
```

`cd` precisa ser interno: ele muda o diretório do próprio shell, algo que um programa separado não conseguiria fazer por ele.

A distinção importa na hora de pedir ajuda.

### Pedir ajuda

- `help cd`: ajuda dos comandos internos.
- `man uname`: manual dos comandos externos. Use as setas para rolar, `/palavra` para buscar, `n` para a próxima ocorrência e `q` para sair.
- `uname --help`: resumo rápido, disponível em muitos programas.
- `man -k palavra`: busca nas descrições dos manuais.

O manual é dividido em seções. A 1 trata de comandos, a 5 de formatos de arquivo e a 8 de administração. `man passwd` abre o comando, e `man 5 passwd`, o formato do arquivo `/etc/passwd`.

Na linha _SYNOPSIS_ de um manual, colchetes indicam partes opcionais, e reticências, partes que podem se repetir. `ls [OPTION]... [FILE]...` significa que tanto opções quanto arquivos são opcionais e podem ser vários.

### Quem sou eu, onde estou

| Comando    | Mostra                                              |
| ---------- | --------------------------------------------------- |
| `whoami`   | Nome do usuário atual                               |
| `id`       | Números e grupos do usuário                         |
| `tty`      | O terminal em uso, como `/dev/tty1` ou `/dev/pts/0` |
| `who`      | Sessões abertas, com terminal e horário             |
| `users`    | Só os nomes de quem tem sessão aberta               |
| `w`        | Sessões e o que cada pessoa está executando         |
| `hostname` | Nome da máquina                                     |
| `uname -a` | Informações do núcleo e da arquitetura              |
| `date`     | Data e hora                                         |

O `date` aceita um formato, iniciado por `+`:

```bash
date '+%d/%m/%Y %H:%M'
```

```text
15/03/2027 14:20
```

### Trabalhar mais rápido

- **Tab** completa nomes de comandos e arquivos. Dois Tabs mostram as possibilidades.
- **Seta para cima** recupera comandos anteriores, e `history` lista todos.
- **Ctrl+R** busca no histórico enquanto você digita.
- **Ctrl+C** interrompe o programa em execução.
- `clear` ou **Ctrl+L** limpa a tela. Só o texto exibido some: os arquivos e o histórico de comandos continuam como estavam.

### Encerrar a sessão

Uma **sessão** começa no _login_ e termina no _logout_. `exit` encerra o shell atual e funciona sempre. `logout` só funciona no shell aberto pelo login. Em uma janela de terminal do ambiente gráfico, ele costuma responder:

```text
bash: logout: not login shell: use `exit'
```

Encerrar a sessão não desliga a máquina. Os serviços continuam funcionando, e outras pessoas continuam conectadas.

### Desligar e reiniciar

**Atenção:** estes comandos afetam todos os usuários da máquina. Confira no prompt se você está no computador certo e salve seu trabalho.

| Comando           | Efeito                                               |
| ----------------- | ---------------------------------------------------- |
| `poweroff`        | Desliga agora                                        |
| `reboot`          | Reinicia agora                                       |
| `halt`            | Para o sistema, mas pode deixar o equipamento ligado |
| `shutdown now`    | Desliga agora                                        |
| `shutdown -r +10` | Reinicia em 10 minutos, avisando quem está conectado |
| `shutdown 22:30`  | Desliga às 22h30                                     |
| `shutdown -c`     | Cancela o desligamento agendado                      |

Sem horário, `shutdown` agenda para dali a um minuto. Em geral, esses comandos exigem privilégio de administrador, sobretudo por SSH: use `sudo`, ou entre antes com `su -`. Se o shell responder _command not found_ para um usuário comum, é porque o diretório `/usr/sbin` não está no `PATH` dele.

Não corte a energia da máquina, real ou virtual. O desligamento correto encerra os programas e termina as gravações pendentes no disco.

## Erros comuns

### Esquecer os espaços

`ls-l` é procurado como um comando chamado "ls-l", que não existe. Escreva `ls -l`. O mesmo vale para `cd..`, que deve ser `cd ..`.

### Copiar o prompt junto com o comando

Tutoriais mostram `$ date` ou `# apt update`. O `$` e o `#` são o prompt. Copiar o `#` transforma a linha em comentário, e nada acontece. Copiar o `$` causa _command not found_.

### Não saber sair do manual

O `man` abre em um paginador, e Ctrl+C não o fecha. Tecle `q`.

### Reiniciar a máquina errada

Com várias conexões abertas, é fácil digitar `reboot` no servidor em vez da VM de testes. Leia o nome da máquina no prompt ou execute `hostname` antes.

## No dia a dia das empresas

**Reinício programado.** Uma atualização exige reiniciar um servidor. A equipe agenda com `shutdown -r` para um horário de pouco uso, com mensagem de aviso, e sabe cancelar se surgir um imprevisto.

**Instruções reproduzíveis.** Na documentação do projeto, a preparação do ambiente é uma lista de comandos. Quem entra na equipe copia e executa, sem depender de imagens de tela que envelhecem.

**Consulta ao manual da própria máquina.** Uma opção vista na internet pode não existir na versão instalada. `man` e `--help` descrevem exatamente o programa que está naquele servidor.
