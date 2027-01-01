---
title: Proteção e segurança
summary: Como o sistema decide quem pode fazer o quê, como ler e definir permissões e quais defesas limitam um ataque.
estimatedMinutes: 55
requires:
  - introducao-a-sistemas-abertos/permissoes
  - sistemas-operacionais/introducao-e-historia
  - sistemas-operacionais/sistemas-de-arquivos
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
  - author: DEITEL, Harvey M.; DEITEL, Paul J.; CHOFFNES, David R.
    title: Sistemas operacionais
    publisher: Pearson Prentice Hall
    year: 2005
---

## Explicação

Um servidor hospeda o site de uma empresa e guarda os backups dela. Alguém descobre uma falha no site e consegue executar comandos por meio dele. Em um servidor, o estrago para na pasta do site. Em outro, o invasor lê os backups e apaga tudo. O site era o mesmo. O que mudou foi o que o sistema operacional permitia ao programa invadido.

### Proteção e segurança

**Proteção** é o conjunto de mecanismos internos que controlam o acesso de processos e usuários aos recursos. **Segurança** é um objetivo mais amplo: manter o sistema confiável diante de erros e ataques, o que inclui pessoas, senhas, atualizações e rede. Ela costuma ser descrita por três propriedades:

- **Confidencialidade:** só lê quem pode ler.
- **Integridade:** só altera quem pode alterar.
- **Disponibilidade:** quem tem direito consegue usar quando precisa.

Um bom projeto segue o **princípio do menor privilégio**: cada usuário e cada programa recebe só as permissões necessárias à sua tarefa.

### Autenticar e autorizar

**Autenticação** responde "quem é você?", com algo que a pessoa sabe (senha), tem (celular, chave física) ou é (digital). **Autorização** responde "você pode fazer isto?". Um usuário autenticado pode muito bem não estar autorizado.

Um sistema bem projetado não guarda a senha em si. Ele guarda o resultado de uma função de _hash_, que não pode ser invertida na prática, calculada sobre a senha e um **sal**, um valor aleatório diferente para cada conta. No login, repete o cálculo e compara. O sal impede que duas senhas iguais tenham o mesmo resultado e inutiliza tabelas prontas. A função deve ser lenta de propósito, para encarecer a tentativa de adivinhar.

### A matriz de acesso

Podemos representar a autorização como uma tabela:

|       | `folha.csv`   | `site.log` | impressora |
| ----- | ------------- | ---------- | ---------- |
| Ana   | ler, escrever | ler        | usar       |
| Bruno |               | ler        | usar       |
| Site  |               | escrever   |            |

A tabela completa seria enorme e quase vazia. Há dois modos de guardá-la:

- **Por coluna:** cada recurso tem uma **lista de controle de acesso** (ACL), com quem pode o quê.
- **Por linha:** cada processo carrega **capacidades** (_capabilities_), como chaves que dão direito a certos recursos. Um descritor de arquivo aberto se parece com isso.

### Permissões no Unix

O modelo clássico do Unix é uma ACL resumida em três classes: o **dono**, o **grupo** e os **outros**. Cada classe pode ter leitura (`r`), escrita (`w`) e execução (`x`).

```text
-rw-r----- 1 ana financeiro 2048 mar 10 09:00 folha.csv
```

O primeiro caractere indica o tipo (`-` para arquivo comum, `d` para diretório). Depois vêm três grupos de três: Ana lê e escreve, o grupo `financeiro` só lê, e os outros não fazem nada.

Em números, `r` vale 4, `w` vale 2 e `x` vale 1. Somam-se os valores de cada classe:

| Texto       | Conta           | Número |
| ----------- | --------------- | ------ |
| `rw-r-----` | 4+2, 4, 0       | 640    |
| `rwxr-xr-x` | 4+2+1, 4+1, 4+1 | 755    |
| `rw-------` | 4+2, 0, 0       | 600    |

O sistema escolhe **uma única classe**, nesta ordem: se o processo é do dono, vale a classe do dono; senão, se pertence ao grupo, vale a do grupo; senão, a dos outros. As permissões das classes não se somam. Em um arquivo `r--rw----`, o dono não consegue escrever, mesmo que esteja no grupo. Ele pode, contudo, mudar a permissão, porque é o dono.

O administrador (`root`) passa por quase todas essas conferências.

### Diretórios têm outro significado

| Permissão | Em um arquivo      | Em um diretório                             |
| --------- | ------------------ | ------------------------------------------- |
| `r`       | Ler o conteúdo     | Listar os nomes                             |
| `w`       | Alterar o conteúdo | Criar, renomear e apagar entradas (com `x`) |
| `x`       | Executar           | Atravessar: chegar ao que está dentro       |

Apagar um arquivo altera o **diretório**, e não o arquivo. Quem tem `w` e `x` no diretório pode apagar até um arquivo que não consegue ler. A exceção são os diretórios com o _sticky bit_, como o `/tmp`: neles, só o dono do arquivo, o dono do diretório ou o administrador pode apagar.

### Exemplo resolvido: uma pasta de equipe

A pasta `/srv/projeto` deve ser usada só pelo grupo `dev`, e os arquivos criados nela devem pertencer a esse grupo. Os comandos abaixo mudam permissões e exigem privilégio de administrador. Pratique em uma máquina virtual ou em uma pasta de teste:

```bash
sudo mkdir /srv/projeto
sudo chgrp dev /srv/projeto
sudo chmod 2770 /srv/projeto
ls -ld /srv/projeto
```

O 770 dá tudo ao dono e ao grupo e nada aos outros. O 2 na frente liga o **setgid**: em um diretório, ele faz os novos arquivos herdarem o grupo da pasta. A saída começa com `drwxrws---`, em que o `s` no lugar do `x` do grupo indica o setgid.

As permissões de um arquivo novo dependem da **umask**, que diz o que retirar. Arquivos costumam ser criados com o pedido 666. Com umask 022, o resultado é 644, e o grupo só lê. Para que os colegas possam escrever, a umask da equipe deve ser 007, que resulta em 660.

### Defesas do próprio sistema

Um ataque clássico é o **estouro de buffer**: um programa em C copia dados além do espaço reservado e sobrescreve informações de controle, o que pode desviar a execução. O SO e o processador dificultam o ataque:

- **Páginas não executáveis:** dados na pilha não podem ser executados como código.
- **ASLR:** a posição da pilha, do heap e das bibliotecas é sorteada, e o atacante não sabe para onde desviar.
- **Controle de acesso obrigatório:** no Linux, SELinux e AppArmor aplicam regras do administrador que nem o dono do arquivo pode afrouxar.
- **Isolamento:** o programa executa em um ambiente restrito, que enxerga só o que precisa.

Nenhuma delas substitui a correção do programa. São camadas: se uma falhar, a próxima ainda segura.

## Erros comuns

### Resolver tudo com chmod 777

O comando permite que qualquer conta da máquina altere ou execute o arquivo. O problema some, e a proteção também. Descubra qual usuário executa o programa e ajuste o dono, o grupo ou a permissão que falta.

### Esquecer o x no caminho

O arquivo está com 644, e mesmo assim aparece "Permission denied". Para chegar a `/home/ana/site/index.html`, é preciso ter `x` em todos os diretórios do caminho. No Linux, confira cada um com `namei -l /home/ana/site/index.html`.

### Somar as permissões das classes

Se o dono tem `r--` e o grupo tem `rw-`, o dono não ganha o `w` do grupo. O sistema para na primeira classe que se aplica.

### Usar criptografia no lugar de hash para senhas

O que foi criptografado pode ser decifrado por quem obtiver a chave. Para senhas, use uma função própria e lenta, como Argon2 ou bcrypt, de uma biblioteca conhecida. Não invente a sua.

## No dia a dia das empresas

**Aplicação com conta própria.** O serviço executa como o usuário `loja`, sem senha de login e sem acesso às pastas dos outros serviços. Uma falha na aplicação não dá acesso aos backups.

**Chave no repositório.** Alguém envia para o Git um arquivo com a senha do banco. Apagar o arquivo não basta, pois ele continua no histórico. A equipe troca a senha imediatamente e passa a guardar segredos fora do código, em arquivos com permissão 600 ou em um cofre próprio.

**Saída de um funcionário.** No último dia, as contas são desativadas a partir de uma lista. Com permissões dadas por grupo, e não pessoa por pessoa, basta retirar a conta dos grupos para encerrar os acessos.
