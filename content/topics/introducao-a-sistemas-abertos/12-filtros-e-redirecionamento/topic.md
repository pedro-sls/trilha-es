---
title: Paginação, filtros, redirecionamento e pipe
summary: Como ler arquivos longos, filtrar linhas e ligar comandos simples para responder a perguntas sobre os dados.
estimatedMinutes: 60
requires:
  - introducao-a-sistemas-abertos/navegacao-em-diretorios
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
---

## Explicação

O registro de acessos de um sistema tem milhares de linhas, e a pergunta é simples: quem errou mais a senha hoje? Abrir o arquivo e contar com os olhos não funciona. Nenhum comando do Linux responde a isso sozinho. A solução é ligar vários comandos pequenos, cada um fazendo uma parte.

Usaremos um registro curto. Crie-o com o `nano`, em `~/oficina/acessos.log`:

```text
08:01 ana entrada ok
08:03 bruno entrada falha
08:04 bruno entrada falha
08:05 bruno entrada ok
08:10 carla entrada ok
08:12 davi entrada falha
09:00 ana saida ok
09:15 davi entrada ok
09:20 carla saida ok
09:30 davi saida ok
```

### Ver arquivos

| Comando | O que faz                                                       |
| ------- | --------------------------------------------------------------- |
| `cat`   | Mostra tudo de uma vez; com vários arquivos, um depois do outro |
| `tac`   | Mostra as linhas da última para a primeira                      |
| `more`  | Mostra por páginas; espaço avança e `q` sai                     |
| `less`  | Paginador mais completo: avança, volta e busca                  |

`cat` serve para arquivos curtos. Para os longos, use `less`: setas para rolar, `/texto` para buscar, `n` para a próxima ocorrência, `G` para o fim, `g` para o início e `q` para sair. São as mesmas teclas do `man`, que usa o `less`.

### Partes e contagens

```bash
head -n 2 acessos.log
tail -n 2 acessos.log
wc acessos.log
```

```text
08:01 ana entrada ok
08:03 bruno entrada falha
09:20 carla saida ok
09:30 davi saida ok
 10  40 226 acessos.log
```

`head` e `tail` mostram o começo e o fim, com 10 linhas por padrão. `wc` conta linhas, palavras e bytes, nessa ordem, e `wc -l`, só as linhas. `tail -n +2` tem outro sentido: mostra **a partir** da linha 2. `tail -f arquivo` continua aberto e exibe as linhas novas conforme são gravadas. Ctrl+C encerra.

### Entrada, saída e erro

Todo programa começa com três canais:

| Canal          | Número | Padrão  |
| -------------- | ------ | ------- |
| Entrada padrão | 0      | Teclado |
| Saída padrão   | 1      | Tela    |
| Saída de erro  | 2      | Tela    |

**Redirecionar** é trocar o destino ou a origem de um canal por um arquivo:

| Símbolo | Efeito                                                        |
| ------- | ------------------------------------------------------------- |
| `>`     | Grava a saída em um arquivo, **apagando o conteúdo anterior** |
| `>>`    | Acrescenta a saída ao fim do arquivo                          |
| `<`     | Usa o arquivo como entrada                                    |
| `2>`    | Grava as mensagens de erro                                    |
| `2>&1`  | Envia os erros para o mesmo destino da saída                  |

Separar erros de resultados é útil:

```bash
ls acessos.log nada.log > saida.txt 2> erros.txt
cat saida.txt
cat erros.txt
```

```text
acessos.log
ls: cannot access 'nada.log': No such file or directory
```

Nada apareceu na tela durante o `ls`. Para guardar os dois juntos, escreva `comando > tudo.txt 2>&1`, nessa ordem. Para descartar os erros, `2>/dev/null`.

### Pipe: ligar comandos

O **pipe**, escrito `|`, liga a saída de um comando à entrada do próximo:

```bash
tail -n 5 acessos.log | head -n 2
```

```text
08:12 davi entrada falha
09:00 ana saida ok
```

Filtros são comandos que leem linhas, transformam e devolvem linhas. Combinam bem com o pipe:

| Filtro          | O que faz                                     |
| --------------- | --------------------------------------------- |
| `grep texto`    | Mantém as linhas que contêm o texto           |
| `cut -d' ' -f2` | Extrai o campo 2, com o espaço como separador |
| `sort`          | Ordena; `-n` por número, `-r` ao contrário    |
| `uniq`          | Junta linhas iguais **vizinhas**; `-c` conta  |
| `tee arquivo`   | Grava no arquivo e também passa adiante       |

### Resolver a pergunta inicial

Monte a linha aos poucos, conferindo cada etapa:

1. `grep falha acessos.log` deixa só as três linhas com falha.
2. `cut -d' ' -f2` extrai os nomes: `bruno`, `bruno`, `davi`.
3. `sort` coloca os nomes iguais lado a lado.
4. `uniq -c` conta cada grupo.
5. `sort -rn` põe o maior número em cima.

```bash
grep falha acessos.log | cut -d' ' -f2 | sort | uniq -c | sort -rn
```

```text
      2 bruno
      1 davi
```

Bruno errou duas vezes, e Davi, uma. A mesma linha funcionaria com um milhão de registros.

### Espaço em disco e histórico

`du` mede o espaço usado por diretórios. `du -sh ~/oficina` dá o total em formato legível. Para achar os maiores itens da pasta atual, use `du -sh * | sort -rh | head`, em que o `-h` do `sort` entende tamanhos como `12K` e `3M`.

`history` lista os comandos já digitados. Combinado com um filtro, encontra aquele que você não lembra por inteiro: `history | grep tar`. Senhas escritas em uma linha de comando também ficam nesse histórico, por isso não faça isso.

## Erros comuns

### Usar > quando queria >>

`echo "nova linha" > diario.txt` apaga o diário inteiro e grava só a linha nova. Para acrescentar, use `>>`. Em caso de dúvida, faça uma cópia antes. No Bash, `set -o noclobber` faz o `>` se recusar a sobrescrever durante aquela sessão.

### Gravar no mesmo arquivo que está lendo

`sort lista.txt > lista.txt` deixa o arquivo **vazio**. O shell prepara a saída, zerando o arquivo, antes de o `sort` começar a ler. Grave em outro nome ou use `sort -o lista.txt lista.txt`.

### Usar uniq sem sort

`uniq` só compara linhas vizinhas. Com `ana`, `bruno`, `ana`, ele conta Ana duas vezes, uma em cada posição. Ordene antes.

### Ordenar números como texto

`sort` coloca `100` antes de `9`, porque compara caractere a caractere. Use `sort -n`.

## No dia a dia das empresas

**Investigação rápida.** Um site começa a falhar. Com `tail -f` no registro, a equipe acompanha os erros ao vivo e, com `grep`, `sort` e `uniq -c`, descobre que quase todos vêm da mesma página.

**Conferência de arquivos recebidos.** Um parceiro envia um CSV com vendas. Antes de importar, `head` mostra o cabeçalho, `wc -l` confirma a quantidade de linhas e `cut` com `sort -u` lista as categorias, revelando uma grafia errada.

**Tarefa agendada com registro.** Um script noturno é executado com `>> /var/log/copia.log 2>&1`. O histórico se acumula e as mensagens de erro não se perdem.
