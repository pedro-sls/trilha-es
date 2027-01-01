---
title: Usuários e superusuário
summary: Como o Linux representa contas e grupos, como criar e remover usuários e quando usar su ou sudo.
estimatedMinutes: 50
requires:
  - introducao-a-sistemas-abertos/terminal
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

Bia entrou na equipe e precisa usar o mesmo servidor que Ana. Dar a ela a senha de Ana resolveria em um minuto, e criaria outros problemas: ninguém saberia quem fez o quê, e a saída de uma pessoa obrigaria a trocar a senha de todas. O Linux foi feito para várias pessoas na mesma máquina. Cada uma tem sua conta, seus arquivos e seus limites.

### Contas, números e grupos

Para o núcleo, um usuário é um número, o **UID**. O nome existe para facilitar a nossa vida. Um **grupo** reúne usuários que precisam do mesmo acesso e também tem um número, o **GID**. Há três tipos de conta:

| Tipo       | UID no Debian            | Para que serve                                       |
| ---------- | ------------------------ | ---------------------------------------------------- |
| `root`     | 0                        | Superusuário, sem as restrições normais de permissão |
| De sistema | Em geral, abaixo de 1000 | Contas de serviços, como `www-data`, do servidor web |
| Comum      | A partir de 1000         | Pessoas                                              |

O comando `id` mostra os números e os grupos da conta atual. `id bia` consulta outra pessoa.

Serviços têm contas próprias por segurança. Se alguém explorar uma falha no servidor web, obterá os poderes de `www-data`, e não os do root.

### Tornar-se superusuário

Tarefas como instalar programas e criar contas exigem o root. Há dois caminhos.

**`su`** (_substitute user_) abre um shell como outro usuário e pede a senha **dele**:

```bash
su -
```

O prompt passa a terminar em `#`. O traço faz diferença: com ele, o shell começa como em um login do root, com o `PATH` e o diretório dele. Volte com `exit`. `su - bia` abre um shell como Bia.

**`sudo`** executa um comando como root e pede a **sua** senha:

```bash
sudo apt update
```

Só funciona para quem tem permissão. No Debian, os membros do grupo `sudo` podem executar qualquer comando. Depois de digitada, a senha não é pedida de novo por alguns minutos.

| Aspecto          | `su -`                     | `sudo`                                        |
| ---------------- | -------------------------- | --------------------------------------------- |
| Senha pedida     | A do root                  | A do próprio usuário                          |
| Duração          | Até o `exit`               | Um comando                                    |
| Registro         | Indica quem se tornou root | Indica também cada comando chamado com `sudo` |
| Retirar o acesso | Trocar a senha do root     | Tirar a pessoa do grupo                       |

Trabalhe como usuário comum e eleve o privilégio só na tarefa que o exige. Como root, o sistema não impede um comando desastroso.

### Criar uma conta

Os próximos comandos exigem administrador. Pratique na VM.

```bash
sudo adduser bia
```

No Debian, o `adduser` é interativo: cria o usuário, um grupo com o mesmo nome e o diretório `/home/bia`, copia para ele os arquivos-modelo de `/etc/skel` e pede a senha e alguns dados opcionais.

Existe também o `useradd`, mais básico. Sem opções, no Debian, ele não cria o diretório pessoal nem define senha. Para uso manual, prefira o `adduser`.

Para trocar senhas:

```bash
passwd
sudo passwd bia
```

O primeiro muda a sua e pede a atual. O segundo define a de Bia, sem precisar conhecer a antiga.

### Grupos

```bash
sudo adduser bia sudo
```

Com dois nomes, o `adduser` inclui um usuário existente em um grupo. **Cuidado:** este exemplo dá a Bia poder total de administração. O equivalente em outras distribuições é `sudo usermod -aG grupo bia`.

A mudança só vale nas **próximas sessões**. Bia precisa sair e entrar de novo.

### Os arquivos por trás das contas

**`/etc/passwd`** tem uma linha por conta, com sete campos separados por dois-pontos:

```text
bia:x:1001:1001:Bia Rocha,,,:/home/bia:/bin/bash
```

| Campo | Valor          | Significado                   |
| ----- | -------------- | ----------------------------- |
| 1     | `bia`          | Nome                          |
| 2     | `x`            | A senha está em `/etc/shadow` |
| 3     | `1001`         | UID                           |
| 4     | `1001`         | GID do grupo principal        |
| 5     | `Bia Rocha,,,` | Dados descritivos             |
| 6     | `/home/bia`    | Diretório pessoal             |
| 7     | `/bin/bash`    | Shell de login                |

Contas de sistema costumam ter `/usr/sbin/nologin` no último campo, o que impede o login interativo.

**`/etc/shadow`** guarda o **hash** das senhas e as regras de validade. O hash é o resultado de um cálculo feito para não ter volta: o sistema confere a senha digitada repetindo o cálculo, sem armazenar o texto. Usuários comuns podem ler `/etc/passwd`, necessário a muitos programas, mas não `/etc/shadow`, pois hashes copiados permitiriam testar senhas em massa.

**`/etc/group`** lista os grupos, com nome, senha (quase nunca usada), GID e membros:

```text
sudo:x:27:ana,bia
```

Não edite esses arquivos à mão. Um erro de digitação pode impedir todos de entrar. Use os comandos.

### Remover uma conta

**Atenção:** a segunda linha apaga o diretório pessoal, sem volta. Faça antes uma cópia do que interessa.

```bash
sudo userdel bia
sudo userdel -r bia
```

São alternativas, não uma sequência. A primeira remove a conta e mantém `/home/bia`. A segunda remove também o diretório pessoal e a caixa de correio local. O Debian oferece ainda o `deluser`, com `--remove-home` para o mesmo fim.

Os arquivos que sobram pertencem a um UID sem nome, e `ls -l` mostra `1001` no lugar de `bia`. Se uma nova conta receber o número 1001, ela se tornará dona deles.

Para suspender o acesso por um tempo, `sudo passwd -l bia` bloqueia a senha, e `sudo passwd -u bia` a libera. O bloqueio da senha não impede outros meios de entrada, como uma chave SSH já cadastrada.

## Erros comuns

### Usar su sem o traço

No Debian, depois de `su`, o comando `adduser` pode responder _command not found_. O `PATH` continua sendo o do usuário comum, sem `/usr/sbin`. Saia com `exit` e entre com `su -`.

### Esquecer o -a no usermod

`usermod -G docker bia` **substitui** a lista: Bia sai de todos os outros grupos suplementares, inclusive `sudo`. Use sempre `-aG`, em que `a` significa acrescentar.

### Não refazer o login depois de mudar de grupo

`id bia` já mostra o grupo novo, mas a sessão aberta de Bia mantém os antigos. O `id` sem argumentos, executado por ela, revela a diferença. Encerrar a sessão e entrar de novo resolve.

### Trabalhar o tempo todo como root

Além do risco, os arquivos criados pertencem ao root. Mais tarde, o programa que roda como usuário comum não consegue alterá-los.

## No dia a dia das empresas

**Entrada e saída de pessoas.** Cada integrante recebe conta própria e entra nos grupos do seu trabalho. No desligamento, a conta é bloqueada no mesmo dia. Os arquivos são transferidos, e só depois ela é removida.

**Conta para cada serviço.** A aplicação da empresa roda com um usuário de sistema, sem login, dono apenas dos diretórios de que precisa. Uma falha no programa fica contida.

**Registro de ações.** Após uma mudança inesperada em um servidor, a equipe consulta os registros do `sudo` para saber qual conta executou o comando. Isso só funciona se ninguém compartilhar senha.
