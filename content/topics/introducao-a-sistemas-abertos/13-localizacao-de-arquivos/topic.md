---
title: Localização de arquivos
summary: Como procurar arquivos por nome, tamanho e data com find, por conteúdo com grep e programas com which.
estimatedMinutes: 50
requires:
  - introducao-a-sistemas-abertos/navegacao-em-diretorios
  - introducao-a-sistemas-abertos/filtros-e-redirecionamento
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

O disco do servidor está quase cheio, e alguém gravou um arquivo enorme em algum lugar. Em outro dia, você precisa achar em qual dos cem arquivos do projeto está a função que calcula o total. São buscas diferentes, e cada uma tem sua ferramenta:

| Pergunta                                          | Ferramenta |
| ------------------------------------------------- | ---------- |
| Onde está o arquivo com este nome, tamanho, data? | `find`     |
| Em que arquivo está este texto?                   | `grep`     |
| Que programa é executado quando digito este nome? | `which`    |

### Montar o cenário

```bash
mkdir -p ~/oficina/loja/src ~/oficina/loja/docs ~/oficina/loja/logs
cd ~/oficina
echo "# TODO: validar o valor" > loja/src/venda.py
echo "def total(itens):" >> loja/src/venda.py
echo "    return sum(itens)" >> loja/src/venda.py
echo "# todo: remover acentos" > loja/src/cliente.py
echo "Total de vendas do mês" > loja/docs/manual.txt
touch loja/docs/Notas.TXT
echo "INFO inicio" > loja/logs/app.log
echo "ERRO banco fora" >> loja/logs/app.log
truncate -s 3M loja/logs/antigo.log
touch -d "40 days ago" loja/logs/antigo.log
```

`truncate` cria um arquivo de 3 MiB, e `touch -d` muda a data dele para 40 dias atrás.

### find: procurar pelas características

A estrutura é `find onde critérios`. O `find` percorre o diretório indicado e todos os que estão dentro dele:

```bash
find loja -name '*.txt'
find loja -iname '*.txt'
```

```text
loja/docs/manual.txt
loja/docs/manual.txt
loja/docs/Notas.TXT
```

O primeiro comando encontra só um arquivo, porque `-name` diferencia maiúsculas. O segundo, com `-iname`, encontra os dois. A ordem dos resultados não é garantida. Para uma lista ordenada, acrescente `| sort`.

As **aspas são importantes**. Sem elas, o shell pode trocar `*.txt` pelos arquivos do diretório atual antes de o `find` começar.

| Critério     | Seleciona                                                             |
| ------------ | --------------------------------------------------------------------- |
| `-type f`    | Arquivos comuns                                                       |
| `-type d`    | Diretórios                                                            |
| `-size +1M`  | Mais de 1 MiB                                                         |
| `-mtime -7`  | Conteúdo modificado há menos de 7 dias                                |
| `-mtime +30` | Conteúdo modificado há mais de 30 dias completos, ou seja, 31 ou mais |
| `-empty`     | Arquivos ou diretórios vazios                                         |
| `-user bia`  | Pertencentes a Bia                                                    |

Vários critérios em sequência valem juntos:

```bash
find loja -type f -name '*.log' -size +1M -mtime +30
```

```text
loja/logs/antigo.log
```

Ao procurar fora do seu diretório, surgem mensagens de permissão negada. Descarte-as com `2>/dev/null`:

```bash
find /etc -name '*.conf' 2>/dev/null | head
```

### Agir sobre os resultados

`-exec` executa um comando com os arquivos encontrados:

```bash
find loja -name '*.log' -exec ls -lh {} +
```

As chaves representam os nomes, e o `+` entrega vários de uma vez. A forma com `\;` no lugar do `+` executa o comando uma vez para cada arquivo.

**Atenção:** existe também `-delete`, que apaga tudo o que for encontrado, sem confirmação. Os critérios são avaliados da esquerda para a direita. Se `-delete` vier antes de `-name`, o filtro chega tarde e arquivos errados são apagados. Execute sempre a mesma busca sem ele, leia a lista e só então o acrescente **no fim**.

### grep: procurar pelo conteúdo

O `grep` mostra as linhas que contêm um padrão. Com `-r`, percorre uma pasta inteira:

```bash
grep -rn 'total' loja/src
```

```text
loja/src/venda.py:2:def total(itens):
```

A resposta traz arquivo, número da linha e a linha. As opções mais usadas são:

| Opção | Efeito                                         |
| ----- | ---------------------------------------------- |
| `-r`  | Percorre os subdiretórios                      |
| `-n`  | Mostra o número da linha                       |
| `-i`  | Ignora maiúsculas e minúsculas                 |
| `-l`  | Mostra só os nomes dos arquivos                |
| `-c`  | Conta as linhas encontradas                    |
| `-v`  | Inverte: mostra as linhas que **não** combinam |
| `-w`  | Exige a palavra inteira                        |
| `-F`  | Trata o padrão como texto simples              |

O padrão é uma **expressão regular**, uma linguagem própria, diferente dos metacaracteres do shell. Três símbolos já ajudam muito: `^` indica o começo da linha, `$` indica o fim e `.` vale por qualquer caractere. Assim, `grep '^ERRO' loja/logs/app.log` traz só as linhas que começam com ERRO.

O `*` também muda de sentido. No shell, vale por qualquer sequência. Na expressão regular, significa "zero ou mais do item anterior", e "qualquer sequência" se escreve `.*`.

### which: achar um programa

```bash
which ls
```

```text
/usr/bin/ls
```

O `which` procura nos diretórios do `PATH` e mostra qual arquivo seria executado. Se não achar, não mostra caminho algum. Ele não serve para documentos nem conhece os comandos internos do shell. Para esses, use `type`, visto no tópico sobre terminal.

### find ou locate

O `find` percorre o disco na hora: o resultado é atual, mas a busca em `/` pode demorar. O `locate`, instalado pelo pacote `plocate`, consulta um índice pronto. Responde quase na hora, mas pode não conhecer arquivos recentes nem saber que outros foram apagados. O comando `sudo updatedb` renova o índice.

## Erros comuns

### Esquecer as aspas no padrão

Em um diretório com dois ou mais arquivos `.py`, `find . -name *.py` falha:

```text
find: paths must precede expression: `venda.py'
```

O shell trocou o padrão pelos nomes. Se houvesse um só arquivo, seria pior: o comando funcionaria e procuraria apenas aquele nome. Escreva `'*.py'`.

### Usar find para conteúdo, ou grep para nomes

`find . -name 'total'` procura um arquivo chamado `total`. `grep -r 'venda.py' .` procura arquivos que **mencionam** `venda.py`. Pergunte-se primeiro se a busca é pelo nome ou pelo texto.

### Esquecer que o ponto é especial no grep

`grep '192.168'` também combina com `192a168`. Use `grep -F '192.168'` para texto simples ou `'192\.168'`.

### Buscar em / sem necessidade

A busca atravessa o disco inteiro, inclusive `/proc`, e gera muitas mensagens. Comece pelo diretório mais provável, como `/etc` ou `/var/log`.

## No dia a dia das empresas

**Disco cheio.** `find /var -type f -size +500M`, executado como administrador, aponta os arquivos gigantes. A equipe identifica o programa responsável antes de remover qualquer coisa.

**Mudança segura no código.** Antes de renomear uma função, a desenvolvedora executa `grep -rnw` com o nome antigo e vê todos os lugares que a usam, inclusive em arquivos de configuração que o editor não analisa.

**Versão errada em execução.** Um script usa um Python diferente do esperado. `which python3` mostra que um diretório pessoal vem antes de `/usr/bin` no `PATH`, e a diferença entre as máquinas fica explicada.
