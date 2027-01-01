---
title: Criação e manipulação de arquivos
summary: Como criar, editar, copiar, mover e remover arquivos e diretórios sem perder dados no caminho.
estimatedMinutes: 55
requires:
  - introducao-a-sistemas-abertos/navegacao-em-diretorios
references:
  - author: MOTA FILHO, João Eriberto
    title: "Descobrindo o Linux: entenda o sistema operacional GNU/Linux"
    publisher: Novatec
    year: 2012
  - author: NOAL, Luiz Antonio Jacques
    title: Linux para linuxers
    publisher: Novatec
    year: 2016
---

## Explicação

Você tem uma pasta com código, imagens e rascunhos misturados e precisa organizá-la antes de entregar o trabalho. No terminal, isso leva poucos comandos, mas há uma diferença séria em relação à área de trabalho: o que você apaga com `rm` **não vai para a lixeira**. Por isso, este tópico ensina os comandos e os cuidados juntos.

Pratique em um diretório separado, como `~/oficina`.

### Criar

`mkdir` cria diretórios. Com `-p`, cria também os intermediários que faltarem:

```bash
mkdir ~/oficina
cd ~/oficina
mkdir a/b/c
mkdir -p a/b/c
```

O terceiro comando falha, porque `a` ainda não existe, e o quarto funciona:

```text
mkdir: cannot create directory 'a/b/c': No such file or directory
```

`touch notas.txt` cria um arquivo vazio. Se ele já existir, só a data de modificação é atualizada, e o conteúdo fica intacto.

Para criar um arquivo com uma linha de texto, você pode usar `echo "Comprar cabo" > notas.txt`. **Cuidado:** o `>` apaga o conteúdo anterior do arquivo, se houver.

### Editar com o nano

O **nano** é um editor simples de terminal, criado como alternativa livre ao editor `pico`:

```bash
nano notas.txt
```

Escreva normalmente. Os atalhos ficam no rodapé, em que `^` representa a tecla Ctrl:

| Atalho   | Ação                                                        |
| -------- | ----------------------------------------------------------- |
| `Ctrl+O` | Gravar. Confirme o nome com Enter                           |
| `Ctrl+X` | Sair. Se houver mudanças, pergunta se grava                 |
| `Ctrl+W` | Buscar. No Debian 13, o rodapé mostra `^F`, que faz o mesmo |
| `Ctrl+K` | Recortar a linha                                            |
| `Ctrl+U` | Colar                                                       |

Para ver o conteúdo sem abrir o editor, use `cat notas.txt`.

### Copiar

`cp origem destino` copia. O efeito depende do destino:

| Comando                  | Resultado                                                 |
| ------------------------ | --------------------------------------------------------- |
| `cp notas.txt copia.txt` | Cria `copia.txt`, ou **substitui** se já existir          |
| `cp notas.txt docs/`     | Copia para dentro do diretório `docs`                     |
| `cp a.txt b.txt docs/`   | Copia vários; o último argumento precisa ser um diretório |
| `cp -r a a-copia`        | Copia um diretório com tudo o que há nele                 |

Sem `-r`, diretórios são ignorados:

```text
cp: -r not specified; omitting directory 'a'
```

Um detalhe engana: se `a-copia` **já existir**, `cp -r a a-copia` cria `a-copia/a`, em vez de atualizar o conteúdo.

### Mover e renomear

`mv` serve para as duas coisas, porque renomear é mudar o caminho do arquivo:

```bash
mkdir docs
mv notas.txt anotacoes.txt
mv anotacoes.txt docs/
ls docs
```

```text
anotacoes.txt
```

`mv` move diretórios sem precisar de `-r`. Assim como `cp`, ele substitui o destino sem perguntar. A opção `-i` pede confirmação antes de sobrescrever, e `-n` nunca sobrescreve.

### Remover

**Atenção: `rm` apaga sem lixeira e sem desfazer.** Antes de usá-lo, confira com `pwd` onde você está e com `ls` o que o seu padrão alcança.

- `rmdir a` remove um diretório, mas só se estiver vazio. É a forma mais segura.
- `rm arquivo` remove um arquivo.
- `rm -i arquivo` pergunta antes de cada remoção.
- `rm -r diretorio` remove o diretório e tudo que está dentro dele.
- `rm -f` não pergunta nada e ignora arquivos inexistentes. Evite combiná-lo com `-r`: um caminho errado some por inteiro.

Uma rotina segura para remover vários arquivos:

```bash
pwd
ls *.tmp
rm -i *.tmp
```

Nunca execute `rm -r` como superusuário em um caminho que você não conferiu letra por letra.

### Nomes com espaços

O shell usa espaços para separar argumentos. Por isso, este comando cria **dois** arquivos, `meu` e `relatorio.txt`:

```bash
touch meu relatorio.txt
```

Para um único nome, use aspas ou uma barra invertida antes do espaço:

```bash
touch "meu relatorio.txt"
touch ata\ final.txt
ls -1
```

```text
a
'ata final.txt'
docs
meu
'meu relatorio.txt'
relatorio.txt
```

As aspas na listagem são só uma ajuda visual do `ls` no terminal e não fazem parte do nome. A tecla Tab completa nomes com espaços já com as barras. Nos seus próprios arquivos, prefira hífen ou sublinhado: `meu-relatorio.txt`.

### Arquivos ocultos

Um arquivo cujo nome começa com ponto é **oculto**: não aparece no `ls` comum. Não há nada mais de especial nele.

```bash
touch .config-local
ls -A
```

O `-A` mostra os ocultos, menos `.` e `..`. Programas usam esses nomes para guardar configurações, como o `~/.bashrc` do Bash. Ocultar **não protege**: quem tem permissão de leitura continua podendo abrir o arquivo.

## Erros comuns

### Sobrescrever sem perceber

`cp novo.txt relatorio.txt` destrói o `relatorio.txt` antigo, sem aviso. Use `cp -i` e `mv -i` quando o destino puder existir.

### Errar o nome do diretório de destino

`mv foto.png imagen`, com o nome escrito errado, não falha: renomeia a foto para `imagen`. Termine o destino com `/`, como em `imagens/`. Se o diretório não existir, o comando avisa em vez de criar um arquivo com outro nome.

### Deixar um espaço no meio do padrão

`rm *.tmp` remove os temporários. `rm * .tmp`, com um espaço a mais, tenta remover **todos** os arquivos do diretório e depois um chamado `.tmp`. Teste com `ls` e releia a linha antes do Enter.

### Tentar remover um arquivo cujo nome começa com traço

Para um arquivo chamado `-r`, o comando `rm -r` interpreta o nome como opção. Use `rm ./-r`, que deixa claro se tratar de um caminho.

## No dia a dia das empresas

**Cópia antes de mudar uma configuração.** Antes de editar um arquivo de `/etc`, a pessoa responsável faz `cp app.conf app.conf.2027-03-15`. Se o serviço não voltar, basta restaurar a cópia.

**Arquivo oculto com segredos.** Projetos guardam senhas de desenvolvimento em um arquivo `.env`. Como ele não aparece no `ls`, alguém pode enviá-lo ao repositório sem notar. A equipe o inclui no `.gitignore` e confere com `ls -A`.

**Remoção em duas etapas.** Em vez de apagar de imediato uma pasta antiga de um servidor, a equipe a renomeia, espera alguns dias para ver se algo reclama e só então a remove.
