---
title: Arquivamento e compactação
summary: Como reunir uma pasta em um só arquivo, reduzir seu tamanho, inspecionar o conteúdo e extrair sem sobrescrever nada.
estimatedMinutes: 45
requires:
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

Você precisa enviar uma pasta com centenas de arquivos para um servidor. Mandar um por um é lento, e é fácil esquecer algum. São dois problemas distintos: juntar tudo em um arquivo só e reduzir o tamanho. No Linux, cada um tem sua ferramenta.

- **Arquivar** é reunir vários arquivos em um, preservando nomes, pastas, permissões e datas. O `tar` faz isso e, sozinho, não diminui nada.
- **Compactar** é codificar os dados de modo a ocupar menos espaço. O `gzip` faz isso, com **um** arquivo de cada vez.

Usados juntos, produzem o conhecido `.tar.gz`, também escrito `.tgz`. Já o `zip`, comum no Windows, arquiva e compacta em um só passo.

### Montar o cenário

```bash
mkdir -p ~/oficina/projeto/src
cd ~/oficina
seq 1 20000 > projeto/dados.txt
echo 'print("oi")' > projeto/src/main.py
echo "Leia antes" > projeto/LEIAME
```

`seq` gera os números de 1 a 20000, um por linha.

### Arquivar e compactar com tar

```bash
tar -czf projeto.tar.gz projeto
```

Leia as letras uma a uma:

| Letra | Significado                                |
| ----- | ------------------------------------------ |
| `c`   | _create_: criar                            |
| `x`   | _extract_: extrair                         |
| `t`   | _list_: listar o conteúdo                  |
| `z`   | Usar gzip                                  |
| `f`   | O nome do arquivo `.tar` vem logo a seguir |
| `v`   | _verbose_: mostrar cada nome processado    |

Como o `f` pede o nome logo depois dele, deixe-o por último no grupo. A ordem do restante é sempre a mesma: primeiro o arquivo a criar, depois o que entra nele. A pasta original permanece intacta.

### Olhar antes de extrair

```bash
tar -tf projeto.tar.gz
```

```text
projeto/
projeto/dados.txt
projeto/LEIAME
projeto/src/
projeto/src/main.py
```

A ordem pode variar. Essa consulta responde a duas perguntas: o que há dentro e se tudo está em uma pasta própria. Alguns pacotes foram criados sem ela e espalham os arquivos no diretório atual.

### Extrair

```bash
mkdir restaurado
tar -xzf projeto.tar.gz -C restaurado
ls restaurado/projeto
```

```text
dados.txt  LEIAME  src
```

**Atenção:** sem `-C`, a extração ocorre no diretório atual e **substitui** arquivos de mesmo nome, sem perguntar. Extrair em uma pasta nova evita a perda.

Para recuperar um só arquivo, escreva o caminho como ele aparece na listagem:

```bash
tar -xzf projeto.tar.gz -C restaurado projeto/LEIAME
```

Na leitura, o `tar` do Linux reconhece sozinho o tipo de compactação, por isso `tar -xf` também funciona.

### gzip e gunzip

```bash
cp projeto/dados.txt copia.txt
gzip copia.txt
ls copia*
gunzip copia.txt.gz
ls copia*
```

```text
copia.txt.gz
copia.txt
```

O `gzip` **substitui** o original pelo compactado, e o `gunzip` faz o inverso. Para manter o original, use `gzip -k`. Em uma pasta, `gzip pasta` não funciona: primeiro é preciso o `tar`.

Para ler um texto compactado sem extrair, use `zcat arquivo.gz` ou, página a página, `zless arquivo.gz`.

### Outros compactadores

O `tar` trabalha com vários algoritmos. Este é o tamanho do nosso exemplo em um teste; os seus valores podem diferir um pouco:

| Comando                            | Tamanho aproximado |
| ---------------------------------- | ------------------ |
| `tar -cf projeto.tar projeto`      | 123 mil bytes      |
| `tar -czf projeto.tar.gz projeto`  | 45 mil bytes       |
| `tar -cjf projeto.tar.bz2 projeto` | 25 mil bytes       |
| `tar -cJf projeto.tar.xz projeto`  | 6 mil bytes        |

Uma sequência de números é muito regular e favorece o `xz`, então não espere essa diferença sempre. Em geral, o `gzip` é rápido e aceito em toda parte, e o `xz` compacta mais e demora mais. Para `bz2` e `xz`, pode ser preciso instalar os pacotes `bzip2` e `xz-utils`.

Fotos JPEG, vídeos e arquivos `.zip` já estão compactados. Compactá-los de novo quase não reduz e pode até aumentar o tamanho.

### zip e unzip

Se o destinatário usa Windows, o `.zip` é o formato mais cômodo. Os programas costumam ser instalados à parte, com `sudo apt install zip unzip`.

```bash
zip -r projeto.zip projeto
unzip -l projeto.zip
unzip projeto.zip -d conferencia
```

O `-r` inclui o conteúdo das pastas. Sem ele, só a pasta vazia entraria. `-l` lista, e `-d` indica onde extrair. Se um arquivo já existir, o `unzip` pergunta o que fazer.

Para trocar dados entre sistemas Linux, prefira o `tar`, que guarda melhor donos, permissões e links.

### Conferir uma cópia

Uma cópia de segurança só tem valor se puder ser restaurada. `gzip -t arquivo.tar.gz` verifica a integridade: se estiver tudo certo, não mostra nada. O teste completo é extrair em outra pasta e comparar:

```bash
diff -r projeto restaurado/projeto
```

Sem diferenças, `diff` também fica em silêncio.

## Erros comuns

### Inverter origem e destino

`tar -czf projeto projeto.tar.gz` manda criar um arquivo chamado `projeto`. Se `projeto` for uma pasta, o comando falha. Se for um arquivo comum, ele é **destruído**. O nome do pacote vem logo depois do `f`.

### Separar o f do nome

Em `tar -cfz projeto.tar.gz projeto`, o que vem depois do `f` é a letra `z`. O tar cria um arquivo chamado `z`, sem compactar, e reclama que `projeto.tar.gz` não existe. Escreva `-czf`.

### Achar que o .tar já está compactado

`tar -cf` só junta. O tamanho fica até um pouco maior que a soma dos arquivos, por causa das informações de controle. Falta o `z` ou outro compactador.

### Salvar o pacote dentro da pasta arquivada

`tar -czf projeto/copia.tar.gz projeto` tenta incluir o próprio pacote enquanto ele cresce. Grave-o fora da pasta, de preferência em outro disco.

## No dia a dia das empresas

**Cópia diária com data.** Um script gera `loja-2027-03-15.tar.gz` todas as noites, envia o arquivo a outro local e apaga os mais antigos conforme uma regra. Uma vez por mês, alguém restaura uma cópia em um ambiente de teste.

**Entrega de versões.** Muitos projetos livres publicam o código como `.tar.gz` ou `.tar.xz`, ao lado do hash, para que se confira o download.

**Registros antigos.** Arquivos de registro têm muito texto repetido e compactam bem. O sistema costuma guardar os recentes em texto e os antigos em `.gz`, que a equipe consulta com `zcat` ou `zgrep`.
