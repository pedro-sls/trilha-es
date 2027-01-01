---
title: Hierarquia do sistema de arquivos (FHS)
summary: Para que serve cada diretório principal do Linux e como deduzir onde procurar ou guardar um arquivo.
estimatedMinutes: 40
requires:
  - introducao-a-sistemas-abertos/distribuicoes-linux
references:
  - author: MOTA FILHO, João Eriberto
    title: "Descobrindo o Linux: entenda o sistema operacional GNU/Linux"
    publisher: Novatec
    year: 2012
  - author: WARD, Brian
    title: "Como o Linux funciona: o que todo superusuário deveria saber"
    publisher: Novatec
    year: 2015
---

## Explicação

Um servidor web parou, e você recebe acesso a uma máquina que nunca viu. Onde está a configuração? E o registro de erros? Se cada programa escolhesse o próprio lugar, você teria de vasculhar o disco inteiro. No Linux, a resposta provável é `/etc` para a configuração e `/var/log` para os registros, porque quase todas as distribuições seguem a mesma organização.

### Uma única árvore

No Windows, cada disco ganha uma letra, como `C:` e `D:`. No Linux, há uma só árvore de diretórios, que começa na **raiz**, escrita `/`. Um pendrive ou um segundo disco não cria outra árvore: seu conteúdo é **montado**, isto é, passa a aparecer dentro de um diretório que já existe, chamado **ponto de montagem**.

A barra `/` tem dois papéis: sozinha ou no início, é a raiz. No meio, separa os nomes. Em `/etc/ssh`, o diretório `ssh` está dentro de `etc`, que está na raiz.

### O que é o FHS

O **Filesystem Hierarchy Standard** (FHS) é o documento que padroniza a finalidade dos principais diretórios. A versão 3.0 foi publicada em 2015. As distribuições o seguem em grande parte, com pequenas adaptações.

| Diretório        | Conteúdo                                                                |
| ---------------- | ----------------------------------------------------------------------- |
| `/etc`           | Configurações desta máquina, em geral arquivos de texto                 |
| `/home`          | Diretórios pessoais dos usuários, como `/home/ana`                      |
| `/root`          | Diretório pessoal do administrador, o usuário `root`                    |
| `/bin`, `/sbin`  | Comandos essenciais; em `sbin`, os de administração                     |
| `/lib`           | Bibliotecas essenciais e módulos do núcleo                              |
| `/usr`           | A maior parte dos programas, bibliotecas e documentação                 |
| `/usr/local`     | Programas instalados pelo administrador, fora do gerenciador de pacotes |
| `/opt`           | Pacotes adicionais, cada um em seu próprio diretório                    |
| `/var`           | Dados que mudam com o uso: registros, caches, filas, bancos de dados    |
| `/srv`           | Dados servidos pela máquina, como os de um site                         |
| `/tmp`           | Arquivos temporários                                                    |
| `/run`           | Informações do sistema em execução desde a última inicialização         |
| `/boot`          | Arquivos usados para iniciar o sistema, como o núcleo                   |
| `/dev`           | Arquivos que representam dispositivos                                   |
| `/media`, `/mnt` | Pontos de montagem de mídias removíveis e de montagens temporárias      |

No Linux há ainda `/proc` e `/sys`, que não ocupam o disco. O núcleo gera seu conteúdo na hora em que você o lê. `/proc/cpuinfo`, por exemplo, descreve o processador.

### A lógica por trás dos nomes

Decorar a tabela ajuda pouco. Duas perguntas explicam quase tudo.

**O arquivo muda durante o uso normal?** Os programas são estáticos: só mudam em instalações e atualizações. Ficam em `/usr`. O que varia vai para `/var`.

**O arquivo pertence a esta máquina ou veio pronto com o pacote?** O que foi ajustado para esta máquina fica em `/etc`.

Veja como um servidor web se espalha segundo essas perguntas. Os caminhos são os do pacote `nginx` no Debian:

| Parte        | Local                   | Motivo                          |
| ------------ | ----------------------- | ------------------------------- |
| Programa     | `/usr/sbin/nginx`       | Estático, uso administrativo    |
| Configuração | `/etc/nginx/`           | Específica desta máquina        |
| Registros    | `/var/log/nginx/`       | Crescem durante o uso           |
| Documentação | `/usr/share/doc/nginx/` | Estática, igual em toda máquina |

Essa separação tem efeito prático. Para uma cópia de segurança, `/etc`, `/home` e os dados de `/var` e `/srv` são insubstituíveis. O conteúdo de `/usr` pode ser reinstalado.

### Tudo parece um arquivo

O Linux apresenta muitos recursos como arquivos. Em `/dev`, o primeiro disco costuma aparecer como `/dev/sda` ou `/dev/nvme0n1`, e `/dev/null` é um dispositivo que descarta tudo que recebe. Você pode consultar informações do núcleo com o mesmo comando que lê um texto:

```bash
head -n 1 /proc/meminfo
```

```text
MemTotal:        2014364 kB
```

O número depende da memória da sua máquina.

**Cuidado:** gravar diretamente em um disco de `/dev`, como `/dev/sda`, destrói os dados dele. Neste curso, só leia esse diretório.

### /bin dentro de /usr

Em distribuições atuais, como Debian e Fedora, `/bin`, `/sbin` e `/lib` são atalhos para diretórios de mesmo nome em `/usr`. Você pode ver isso listando o próprio diretório, com a opção `-d`:

```bash
ls -ld /bin
```

```text
lrwxrwxrwx 1 root root 7 ago 10  2025 /bin -> usr/bin
```

A letra `l` e a seta indicam um link simbólico, assunto de um tópico adiante. A data será diferente no seu sistema. Assim, `/bin/ls` e `/usr/bin/ls` levam ao mesmo programa.

### Temporário quer dizer temporário

O conteúdo de `/tmp` pode sumir a qualquer reinicialização. No Debian 13, por padrão, `/tmp` fica na memória, e novas instalações ainda apagam arquivos sem uso há dez dias. `/var/tmp` sobrevive à reinicialização, mas também recebe limpezas periódicas. Trabalho que importa fica no seu diretório pessoal.

## Erros comuns

### Confundir / com /root

`/` é a raiz da árvore inteira. `/root` é só o diretório pessoal do administrador. "Vá para o diretório raiz" quer dizer `/`.

### Guardar trabalho em /tmp

O arquivo está lá hoje e desaparece após reiniciar, sem aviso. Use `/tmp` apenas para o que você pode refazer e guarde o resto em `/home`.

### Instalar programas à mão em /usr/bin

Essa área pertence ao gerenciador de pacotes, que pode sobrescrever o seu arquivo em uma atualização. Para programas próprios de toda a máquina, use `/usr/local/bin`.

### Apagar arquivos de /var ou /etc para liberar espaço

Alguns parecem inúteis, mas `/var/lib` guarda, por exemplo, bancos de dados e a lista de pacotes instalados. Descubra primeiro o que ocupa espaço e de quem é o arquivo. Caches de pacotes têm comando próprio de limpeza.

## No dia a dia das empresas

**Diagnóstico em servidor desconhecido.** Quem conhece a hierarquia vai direto aos registros em `/var/log` e à configuração em `/etc`. No Debian atual, parte dos registros do sistema é consultada com `journalctl`, e não em arquivos de texto.

**Disco cheio.** Uma aplicação grava registros sem limite, e `/var` ocupa todo o disco. A equipe configura a rotação dos registros, que compacta e descarta os antigos, e cria um alerta de espaço.

**Onde colocar a aplicação.** Ao preparar um servidor, a equipe combina, por exemplo, o programa em `/opt/loja`, a configuração em `/etc/loja` e os dados em `/var/lib/loja`. A atualização troca o programa sem tocar nos dados.
