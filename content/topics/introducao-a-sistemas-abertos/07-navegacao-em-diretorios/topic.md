---
title: Navegação na estrutura de diretórios
summary: Como se deslocar com cd e pwd, escrever caminhos absolutos e relativos e listar arquivos com ls e metacaracteres.
estimatedMinutes: 45
requires:
  - introducao-a-sistemas-abertos/terminal
  - introducao-a-sistemas-abertos/hierarquia-de-diretorios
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

Você baixou um projeto e o guia diz: "entre na pasta `site` e liste as imagens". No gerenciador de arquivos, seriam alguns cliques. No terminal, você precisa saber em que pasta está, como indicar outra e como pedir a lista. O shell está sempre em algum lugar, chamado **diretório atual**, e quase todo comando parte dele.

### Montar o cenário

Estes comandos criam os diretórios e arquivos vazios usados nos exemplos. Você verá em detalhes `mkdir` e `touch` no próximo tópico:

```bash
cd ~
mkdir -p curso/aulas curso/projetos/api
mkdir -p curso/projetos/site/css curso/projetos/site/imagens
touch curso/leia.txt
cd curso/projetos/site
touch index.html sobre.html css/estilo.css
touch imagens/foto1.png imagens/foto2.png imagens/foto10.png imagens/logo.svg
cd ~
```

O resultado é esta árvore:

```text
curso
├── aulas
├── leia.txt
└── projetos
    ├── api
    └── site
        ├── css
        │   └── estilo.css
        ├── imagens
        │   ├── foto1.png
        │   ├── foto10.png
        │   ├── foto2.png
        │   └── logo.svg
        ├── index.html
        └── sobre.html
```

### Saber onde está e mudar de lugar

`pwd` mostra o diretório atual, e `cd` muda para outro:

```bash
cd curso/projetos/site
pwd
```

```text
/home/ana/curso/projetos/site
```

Quando dá certo, `cd` não mostra nada. No Linux, silêncio costuma ser sinal de sucesso.

### Caminho absoluto e relativo

Um **caminho absoluto** começa com `/` e descreve o trajeto desde a raiz. Ele funciona de qualquer lugar: `/home/ana/curso/leia.txt`.

Um **caminho relativo** não começa com `/` e parte do diretório atual. `imagens/logo.svg` só faz sentido para quem está em `site`.

Alguns nomes especiais ajudam:

| Símbolo | Significado                        | Exemplo      |
| ------- | ---------------------------------- | ------------ |
| `/`     | Raiz                               | `cd /`       |
| `~`     | Seu diretório pessoal              | `cd ~/curso` |
| `.`     | Diretório atual                    | `ls .`       |
| `..`    | Diretório superior, um nível acima | `cd ..`      |
| `-`     | Diretório anterior, usado com `cd` | `cd -`       |

`cd` sem argumento também leva ao diretório pessoal.

Um exemplo resolvido: você está em `/home/ana/curso/projetos/site/imagens` e quer ir para `api`. Suba um nível e estará em `site`. Suba outro e estará em `projetos`, que contém `api`:

```bash
cd ~/curso/projetos/site/imagens
cd ../../api
pwd
cd -
```

```text
/home/ana/curso/projetos/api
/home/ana/curso/projetos/site/imagens
```

A segunda linha foi mostrada pelo próprio `cd -`, que informa para onde voltou. Repetir `cd -` alterna entre os dois lugares.

### Listar com ls

```bash
cd ~/curso/projetos/site
ls
ls -F
```

```text
css  imagens  index.html  sobre.html
css/  imagens/  index.html  sobre.html
```

O `-F` marca o tipo: `/` depois de diretórios, `*` depois de executáveis e `@` depois de links. As opções mais úteis são:

| Opção | Efeito                                                 |
| ----- | ------------------------------------------------------ |
| `-l`  | Formato longo: permissões, dono, grupo, tamanho e data |
| `-a`  | Inclui os ocultos, cujos nomes começam com ponto       |
| `-h`  | Com `-l`, mostra tamanhos legíveis, como `4,0K`        |
| `-t`  | Ordena do modificado há menos tempo para o mais antigo |
| `-r`  | Inverte a ordem                                        |
| `-R`  | Lista também os subdiretórios, em todos os níveis      |
| `-d`  | Mostra o próprio diretório, e não o conteúdo dele      |

Não é preciso entrar em um diretório para listá-lo: `ls /etc` funciona de qualquer lugar. O comando `dir` existe no GNU/Linux e é quase igual a `ls`, mas o costume é usar `ls`.

### Metacaracteres

Escrever cada nome cansa. **Metacaracteres** são símbolos que o shell interpreta como padrão e troca pelos nomes que combinam:

| Símbolo | Combina com                                         |
| ------- | --------------------------------------------------- |
| `*`     | Qualquer sequência de caracteres, inclusive nenhuma |
| `?`     | Exatamente um caractere                             |
| `[12]`  | Um caractere da lista                               |
| `[0-9]` | Um caractere do intervalo                           |
| `[!1]`  | Um caractere que não esteja na lista                |

No diretório `imagens`:

```bash
cd ~/curso/projetos/site/imagens
ls foto*.png
ls foto?.png
ls foto[!1].png
```

```text
foto10.png  foto1.png  foto2.png
foto1.png  foto2.png
foto2.png
```

`foto10.png` não aparece na segunda linha porque `?` vale por um só caractere. A ordem entre `foto10.png` e `foto1.png` pode variar conforme o idioma configurado.

Quem faz a troca é o **shell**, antes de executar o comando. O `echo`, que só repete seus argumentos, revela isso:

```bash
echo *.svg
```

```text
logo.svg
```

O `*` ignora arquivos ocultos. E as **chaves**, como em `foto{1,2}.png`, são outro recurso: geram os nomes `foto1.png` e `foto2.png` mesmo que os arquivos não existam.

## Erros comuns

### Esquecer a barra inicial, ou colocá-la sem querer

`cd etc` procura `etc` dentro do diretório atual. `cd /etc` vai ao diretório de configuração do sistema. Se surgir _No such file or directory_, confira com `pwd` de onde o caminho está partindo.

### Escrever ~ no lugar de /

`~/curso` está no seu diretório pessoal, e `/curso` estaria na raiz. Os dois começam a partir de pontos diferentes, embora ambos funcionem de qualquer lugar.

### Achar que o diretório está vazio

`ls` esconde os nomes iniciados por ponto. Antes de concluir que não há nada, use `ls -a`. As entradas `.` e `..` sempre aparecem e representam o próprio diretório e o superior.

### Usar * sem conferir o que ele alcança

Um padrão amplo pode incluir arquivos inesperados. Antes de usá-lo em um comando que apaga ou move, teste o mesmo padrão com `ls` ou `echo`.

## No dia a dia das empresas

**Caminho que só funciona em uma máquina.** Um programa abre `/home/ana/projeto/dados.csv` e falha no servidor, onde Ana não existe. A correção é usar um caminho relativo ao projeto ou ler o local de uma configuração.

**Tarefa agendada que não encontra o arquivo.** Um script funciona quando executado à mão e falha no agendamento, porque nele o diretório atual é outro. Caminhos absolutos, ou um `cd` explícito no início, resolvem.

**Registros por data.** Um servidor gera arquivos como `acesso-2027-03-01.log`. Com `ls acesso-2027-03-*.log`, a equipe seleciona um mês inteiro. Nomes com a data nessa ordem também ficam em ordem cronológica na listagem.
