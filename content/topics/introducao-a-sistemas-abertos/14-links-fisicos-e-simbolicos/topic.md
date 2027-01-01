---
title: Links físicos e simbólicos
summary: Como um mesmo arquivo pode ter vários nomes, em que os dois tipos de link diferem e quando usar cada um.
estimatedMinutes: 45
requires:
  - introducao-a-sistemas-abertos/arquivos-e-diretorios
  - introducao-a-sistemas-abertos/localizacao-de-arquivos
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

Um servidor guarda três versões de um site: `1.0`, `1.1` e `1.2`. O servidor web precisa sempre da mais nova, em um caminho fixo. Copiar a versão nova por cima da antiga demora e, se algo falhar no meio, deixa uma mistura no ar. Seria melhor ter um nome, `atual`, que apontasse para a versão certa e pudesse ser trocado em um instante. É o que um link faz.

### Nome e conteúdo são coisas separadas

Para entender links, é preciso saber como o Linux guarda um arquivo. Há três partes:

- os **dados**, isto é, o conteúdo;
- o **inode**, um registro numerado com dono, permissões, datas, tamanho e a localização dos dados;
- o **nome**, que fica no diretório e apenas indica o número do inode.

Um diretório é, portanto, uma lista de nomes e números. Nada impede que dois nomes indiquem o mesmo inode.

### Os dois tipos

Um **link físico** (_hard link_) é mais um nome para o mesmo inode. Um **link simbólico** (_symlink_) é um pequeno arquivo próprio, com inode próprio, que guarda um **caminho** para outro arquivo.

```bash
mkdir -p ~/oficina/links
cd ~/oficina/links
echo "versao 1" > original.txt
ln original.txt fisico.txt
ln -s original.txt simbolico.txt
ls -li
```

```text
total 8
131085 -rw-rw-r-- 2 ana ana  9 mar 15 14:20 fisico.txt
131085 -rw-rw-r-- 2 ana ana  9 mar 15 14:20 original.txt
131090 lrwxrwxrwx 1 ana ana 12 mar 15 14:20 simbolico.txt -> original.txt
```

A ordem do `ln` é a mesma do `cp`: primeiro o que existe, depois o nome novo. Os números, as datas e os donos serão outros na sua máquina, e as permissões podem variar. Observe:

- A primeira coluna, mostrada por `-i`, é o inode. `original.txt` e `fisico.txt` têm o **mesmo** número: são dois nomes de um só arquivo. Nenhum dos dois é "o verdadeiro".
- Depois das permissões vem a **contagem de links**, que aqui vale 2.
- `simbolico.txt` começa com `l`, tem outro inode e tamanho 12, a quantidade de caracteres de `original.txt`, o caminho guardado.

### O que acontece ao alterar e ao apagar

```bash
echo "versao 2" >> original.txt
cat fisico.txt
cat simbolico.txt
```

Os dois mostram as mesmas duas linhas, porque todos os caminhos levam aos mesmos dados. A diferença aparece ao remover:

```bash
rm original.txt
cat fisico.txt
cat simbolico.txt
```

```text
versao 1
versao 2
cat: simbolico.txt: No such file or directory
```

O `rm` retira um **nome**. Os dados só são liberados quando a contagem de nomes chega a zero e nenhum programa mantém o arquivo aberto. `fisico.txt` ainda existe, então o conteúdo continua lá. O link simbólico ficou apontando para um caminho que não existe mais: é um **link quebrado**.

Se agora você criar outro `original.txt`, o simbólico voltará a funcionar e mostrará o conteúdo **novo**, porque guarda só o caminho. O físico seguirá com o antigo.

### Comparação

| Característica                         | Físico (`ln`)                 | Simbólico (`ln -s`)             |
| -------------------------------------- | ----------------------------- | ------------------------------- |
| O que é                                | Outro nome para o mesmo inode | Arquivo que guarda um caminho   |
| Pode apontar para diretório            | Não                           | Sim                             |
| Pode ir para outro sistema de arquivos | Não                           | Sim                             |
| Se o nome original for removido        | Continua funcionando          | Fica quebrado                   |
| Fácil de reconhecer em `ls -l`         | Só pela contagem              | Sim, pela letra `l` e pela seta |

O link físico não atravessa sistemas de arquivos porque o número do inode só tem sentido dentro de um deles. Por isso, um arquivo de um pendrive não pode ter um segundo nome no disco interno.

Na dúvida, use o **simbólico**. Ele é visível, funciona com diretórios e é o que você encontrará com mais frequência. O físico serve bem para evitar cópias repetidas de arquivos que não mudam, como fazem algumas ferramentas de cópia de segurança.

### Caminho relativo no link simbólico

O caminho guardado é interpretado a partir do **diretório onde o link está**, e não de onde você estava ao criá-lo:

```bash
mkdir conf ativos
echo "porta=80" > conf/site.conf
ln -s conf/site.conf ativos/site.conf
cat ativos/site.conf
```

O link foi criado sem erro, mas o `cat` falha: o sistema procura `ativos/conf/site.conf`, que não existe. O caminho correto, visto de `ativos`, é `../conf/site.conf`:

```bash
rm ativos/site.conf
ln -s ../conf/site.conf ativos/site.conf
cat ativos/site.conf
```

```text
porta=80
```

A opção `-r` faz essa conta por você: `ln -sr conf/site.conf ativos/site.conf`. Um caminho absoluto também funciona, mas quebra se a pasta inteira for movida.

### Trocar um link e encontrar os quebrados

De volta ao site com versões:

```bash
mkdir -p versoes/1.0 versoes/1.1
ln -s versoes/1.0 atual
readlink atual
ln -sfn versoes/1.1 atual
readlink atual
```

```text
versoes/1.0
versoes/1.1
```

`readlink` mostra o caminho guardado. No segundo `ln`, `-f` substitui o link existente, e `-n` trata `atual` como link, em vez de entrar no diretório apontado.

Para listar links simbólicos quebrados em uma pasta:

```bash
find . -xtype l
```

Para remover um link, use `rm atual`, **sem barra no fim**. O destino não é afetado.

## Erros comuns

### Tratar o link físico como cópia de segurança

São dois nomes para os mesmos dados. Se você alterar ou esvaziar o arquivo por um deles, o outro mostrará a mudança. Ele protege só contra a remoção de um dos nomes. Cópia se faz com `cp`.

### Trocar um link de diretório sem o -n

`ln -sf versoes/1.1 atual` não troca o link: cria `1.1` **dentro** da pasta para a qual `atual` aponta. Use `-sfn` e confira com `readlink`.

### Inverter a ordem dos argumentos

`ln -s atalho.txt original.txt`, com `original.txt` já existente, falha com _File exists_. Se você acrescentar `-f` para "resolver", o original será **apagado** e trocado por um link quebrado. Lembre-se da ordem: destino existente, depois nome do link.

### Achar que as permissões do link valem

`lrwxrwxrwx` não significa acesso liberado. No uso normal, valem as permissões do arquivo apontado.

## No dia a dia das empresas

**Publicação com volta rápida.** Cada versão do sistema fica em sua pasta, e `atual` aponta para a que está no ar. Se a versão nova falhar, basta apontar o link para a anterior e recarregar o serviço.

**Configurações ativadas por link.** No pacote do nginx do Debian, os sites disponíveis ficam em `sites-available`, e os ativos são links em `sites-enabled`. Desativar um site é remover o link, sem perder a configuração.

**Comando com vários programas possíveis.** No Debian, `/usr/bin/editor` é um link que leva ao editor escolhido na máquina. A equipe muda a preferência sem alterar os scripts que chamam `editor`.
