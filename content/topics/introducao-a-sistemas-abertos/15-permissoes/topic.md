---
title: Propriedades e permissões
summary: Como ler e alterar dono, grupo e permissões de arquivos e diretórios, com letras e com números.
estimatedMinutes: 60
requires:
  - introducao-a-sistemas-abertos/usuarios-e-superusuario
  - introducao-a-sistemas-abertos/arquivos-e-diretorios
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

Você escreve um script, tenta executá-lo e recebe _Permission denied_. O arquivo é seu, está na sua pasta e o código está certo. Em outra máquina, o oposto: um arquivo com senhas pode ser lido por qualquer pessoa com conta no servidor. Os dois casos têm a mesma origem, as permissões, e se resolvem com os mesmos comandos.

### Ler o ls -l

```text
-rwxr-x--- 1 ana projeto 512 mar 15 14:20 copia.sh
```

`ana` é a **dona**, e `projeto`, o **grupo**. Os dez primeiros caracteres se dividem assim:

| Trecho | Significado                                                |
| ------ | ---------------------------------------------------------- |
| `-`    | Tipo: `-` arquivo comum, `d` diretório, `l` link simbólico |
| `rwx`  | Permissões do dono (_user_, `u`)                           |
| `r-x`  | Permissões do grupo (_group_, `g`)                         |
| `---`  | Permissões dos demais (_others_, `o`)                      |

Em cada trio, a ordem é sempre leitura (`r`), escrita (`w`) e execução (`x`). O traço indica ausência. Aqui, Ana pode tudo, os membros de `projeto` podem ler e executar, e os demais não podem nada.

O sistema aplica **um só trio**: o do dono, se você for o dono; senão, o do grupo, se você pertencer a ele; senão, o dos demais. Os trios não se somam. O root não está sujeito às restrições de leitura e escrita.

### O sentido muda em diretórios

| Letra | Em um arquivo      | Em um diretório                                       |
| ----- | ------------------ | ----------------------------------------------------- |
| `r`   | Ler o conteúdo     | Listar os nomes                                       |
| `w`   | Alterar o conteúdo | Criar, renomear e remover itens, se houver também `x` |
| `x`   | Executar           | Entrar e acessar os itens pelo nome                   |

Daí vem um fato que surpreende: **remover um arquivo depende do diretório**, e não do arquivo. Quem tem `w` e `x` no diretório pode remover um arquivo que nem consegue ler, já que remover é tirar um nome da lista.

### chmod com letras

`chmod` altera permissões. Só o dono e o root podem usá-lo em um arquivo. A forma simbólica junta quem, operação e permissão:

```bash
chmod u+x copia.sh
chmod g-w relatorio.txt
chmod o= segredo.txt
chmod u=rw,g=r,o= notas.txt
```

`+` acrescenta, `-` retira e `=` define exatamente. O primeiro comando resolve o caso do script. Depois dele, execute com `./copia.sh`. O `./` é necessário porque o shell não procura programas no diretório atual.

### chmod com números

Cada permissão tem um valor: `r` vale 4, `w` vale 2 e `x` vale 1. Some os valores de cada trio:

| Soma | Letras | Soma | Letras |
| ---- | ------ | ---- | ------ |
| 7    | `rwx`  | 3    | `-wx`  |
| 6    | `rw-`  | 2    | `-w-`  |
| 5    | `r-x`  | 1    | `--x`  |
| 4    | `r--`  | 0    | `---`  |

Um exemplo resolvido: o dono lê e escreve, o grupo só lê, e os demais não acessam. Dono, 4 + 2 = 6. Grupo, 4. Demais, 0. O modo é **640**:

```bash
touch notas.txt
chmod 640 notas.txt
ls -l notas.txt
stat -c '%a %A %n' notas.txt
```

```text
-rw-r----- 1 ana ana 0 mar 15 14:20 notas.txt
640 -rw-r----- notas.txt
```

O `stat` mostra as duas formas lado a lado, ótimo para conferir. Os modos mais comuns são:

| Modo | Uso típico                                         |
| ---- | -------------------------------------------------- |
| 644  | Arquivo que todos podem ler e só o dono altera     |
| 600  | Arquivo privado, como uma chave SSH                |
| 755  | Programa ou diretório aberto para leitura e acesso |
| 750  | Diretório acessível ao dono e ao grupo             |
| 700  | Diretório privado                                  |

### Permissões iniciais: umask

Um arquivo novo parte de 666, e um diretório, de 777. A **umask** indica o que retirar. O comando `umask` mostra o valor atual. Os dois mais comuns são:

| Umask | O que retira                  | Arquivo | Diretório | Quem usa no Debian 13 |
| ----- | ----------------------------- | ------- | --------- | --------------------- |
| 022   | Escrita do grupo e dos demais | 644     | 755       | O root                |
| 002   | Escrita dos demais            | 664     | 775       | Usuários comuns       |

Dar escrita ao grupo não abre seus arquivos a outras pessoas, porque no Debian cada usuário comum tem um grupo só dele. Até o Debian 12, todos usavam 022, valor que você ainda verá em muitos tutoriais.

Repare que 666 não inclui o `x`. É por isso que um script recém-criado não é executável.

### Mudar dono e grupo

```bash
sudo chown bia relatorio.txt
sudo chown bia:projeto relatorio.txt
chgrp projeto relatorio.txt
```

`chown` muda o dono e, com dois-pontos, também o grupo. Só o root pode dar um arquivo a outra pessoa. `chgrp` muda apenas o grupo, e o dono pode usá-lo sem privilégio se pertencer ao grupo de destino.

### Alterar pastas inteiras

**Atenção:** `chmod -R` e `chown -R` alteram tudo que está dentro da pasta, e não há como desfazer, pois os valores antigos não ficam guardados. Confira o caminho antes. Nunca os use em `/`, `/etc`, `/usr` ou outra pasta do sistema: a máquina pode deixar de funcionar.

Mesmo na sua pasta, `chmod -R 644` tira o `x` dos diretórios, e ninguém mais entra neles. Use modos diferentes para cada tipo:

```bash
find site -type d -exec chmod 755 {} +
find site -type f -exec chmod 644 {} +
```

### Pasta compartilhada

Para que os membros de `projeto` trabalhem na mesma pasta, há um recurso extra, o **setgid**, que faz os arquivos novos herdarem o grupo da pasta:

```bash
sudo mkdir /srv/projeto
sudo chown ana:projeto /srv/projeto
sudo chmod 2770 /srv/projeto
```

O 2 na frente liga o setgid, que aparece como `s` no trio do grupo: `drwxrws---`. Ele define o grupo, mas não as permissões, que dependem da umask de quem cria o arquivo. Com 002, os colegas podem alterá-lo. Com 022, ele nasce sem escrita para o grupo, e a equipe precisa ajustar a umask.

Outro recurso, o **sticky bit**, aparece em `/tmp` como o `t` final de `drwxrwxrwt`. Todos podem criar arquivos ali, mas cada um só remove os seus.

## Erros comuns

### Resolver tudo com chmod 777

O erro some, e qualquer conta da máquina passa a poder alterar o arquivo, inclusive a de um serviço invadido. Descubra quem precisa de acesso e ajuste o dono, o grupo ou um só trio.

### Dar permissão ao arquivo e esquecer o caminho

Para abrir `/home/ana/docs/a.txt`, é preciso ter `x` em **todos** os diretórios do caminho. Um arquivo 644 dentro de uma pasta 700 continua inacessível aos demais. `namei -l` seguido do caminho mostra as permissões de cada nível.

### Achar que tirar o w impede a remoção

Um arquivo 444 não pode ser alterado diretamente, mas quem tem escrita no diretório ainda consegue removê-lo. O `rm` só pede uma confirmação. Proteja o diretório.

### Usar sudo para criar arquivos no próprio diretório

Os arquivos nascem pertencendo ao root, e depois o seu editor não consegue gravá-los. Corrija o dono com `sudo chown ana:ana arquivo` e dispense o `sudo` onde ele não é necessário.

## No dia a dia das empresas

**Site que responde "acesso negado".** Após uma publicação, o servidor web não consegue ler os arquivos, criados com modo 600. A equipe corrige para 644, com diretórios 755, e inclui o ajuste no processo de publicação.

**Arquivo de credenciais.** O arquivo com a senha do banco pertence à conta do serviço, com modo 600. Outras contas do servidor não conseguem lê-lo.

**Chave SSH recusada.** O programa `ssh` ignora uma chave privada que outras pessoas possam ler e mostra um aviso de arquivo desprotegido. `chmod 600` na chave resolve, e o aviso é uma boa lição sobre por que não usar 777.
