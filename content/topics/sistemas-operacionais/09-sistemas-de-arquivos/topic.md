---
title: "Sistemas de arquivos: acesso, organização, diretórios e alocação"
summary: Como nomes viram blocos no disco, de que formas um arquivo pode ser guardado e o que acontece ao abrir, ligar e apagar arquivos.
estimatedMinutes: 60
requires:
  - introducao-a-sistemas-abertos/hierarquia-de-diretorios
  - introducao-a-sistemas-abertos/links-fisicos-e-simbolicos
  - sistemas-operacionais/armazenamento-e-disco
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Arquitetura de sistemas operacionais
    publisher: LTC
    year: 2013
---

## Explicação

O disco oferece milhões de blocos numerados, todos iguais. Você pede `/home/ana/notas.txt`. Quem sabe que esse nome corresponde aos blocos 812, 813 e 40977? Esse é o trabalho do **sistema de arquivos**: a parte do SO que organiza os blocos em arquivos e diretórios e controla o acesso a eles.

### O que é um arquivo

Um **arquivo** é uma sequência de dados com um nome. Além do conteúdo, o sistema guarda **metadados**: tamanho, dono, permissões, datas e a localização dos blocos.

Para Unix, Linux e Windows, o conteúdo é só uma sequência de bytes. Quem dá sentido a eles é o programa. A extensão `.jpg` é um aviso para pessoas e programas, e mudá-la não converte a imagem.

### Formas de acesso

- **Sequencial:** lê do começo ao fim, em ordem. Serve para um log ou um vídeo.
- **Direto (ou aleatório):** vai a qualquer posição. Serve para um banco de dados.
- **Indexado:** consulta um índice para descobrir a posição e então faz um acesso direto.

O SO mantém, para cada arquivo aberto, uma **posição atual**. Cada leitura avança essa posição, e a operação `seek` a muda. Se os registros têm tamanho fixo de 50 bytes, o de número 20 (contando do 0) começa no byte 1000:

```python
TAMANHO_DO_REGISTRO = 50

with open("clientes.dat", "rb") as arquivo:
    arquivo.seek(20 * TAMANHO_DO_REGISTRO)
    registro = arquivo.read(TAMANHO_DO_REGISTRO)
```

Os 20 primeiros registros não são lidos.

### Diretórios e caminhos

Um **diretório** é um arquivo especial, com uma tabela que associa nomes a arquivos. Como ele também pode conter diretórios, forma-se uma árvore. Um **caminho absoluto** começa na raiz (`/home/ana/notas.txt`). Um **relativo** parte do diretório atual (`notas.txt` ou `../bruno/lista.txt`).

Para abrir `/home/ana/notas.txt`, o sistema lê o diretório raiz, encontra `home`, lê `home`, encontra `ana`, lê `ana` e encontra `notas.txt`. Em cada passo, confere as permissões.

### Inode: os metadados sem o nome

Nos sistemas da família Unix, cada arquivo tem um **inode**, uma estrutura com os metadados e a localização dos blocos. O nome **não** está no inode. Ele fica no diretório, junto do número do inode.

Por isso, dois nomes podem levar ao mesmo arquivo:

- **Link físico** (_hard link_): outra entrada de diretório para o mesmo inode. Não existe original nem cópia.
- **Link simbólico:** um pequeno arquivo que contém um caminho. Se o destino for apagado, o link fica quebrado.

```bash
echo "versao 1" > notas.txt
ln notas.txt fisico.txt
ln -s notas.txt simbolico.txt
rm notas.txt
cat fisico.txt
cat simbolico.txt
```

O primeiro `cat` mostra o texto. O segundo falha, porque `notas.txt` não existe mais:

```text
versao 1
cat: simbolico.txt: No such file or directory
```

O comando `rm` remove um nome. O conteúdo só é liberado quando não resta nenhum link físico e nenhum processo está com o arquivo aberto.

### Métodos de alocação

Como escolher os blocos de um arquivo? Há três métodos clássicos:

**Contígua.** O arquivo ocupa blocos vizinhos. Bastam o início e o tamanho. A leitura é ótima, tanto sequencial quanto direta. Em troca, há fragmentação externa e é difícil fazer o arquivo crescer.

**Encadeada.** Cada bloco indica o próximo. Qualquer bloco livre serve, e crescer é fácil. Para chegar ao bloco 500, porém, é preciso seguir 500 elos. A **FAT** melhora isso ao reunir todos os elos em uma tabela, que pode ficar na RAM.

**Indexada.** Um bloco de índice, ou o inode, guarda os números de todos os blocos do arquivo. O acesso direto é rápido e não há fragmentação externa. O custo é o espaço do índice.

| Método    | Acesso direto         | Crescer | Fragmentação externa |
| --------- | --------------------- | ------- | -------------------- |
| Contígua  | Muito bom             | Difícil | Sim                  |
| Encadeada | Ruim (melhor com FAT) | Fácil   | Não                  |
| Indexada  | Bom                   | Fácil   | Não                  |

Veja um arquivo em uma FAT. O diretório informa que ele começa no bloco 4:

| Bloco   | 2   | 3     | 4   | 5   | 6     | 7   |
| ------- | --- | ----- | --- | --- | ----- | --- |
| Próximo | 5   | livre | 7   | fim | livre | 2   |

Seguindo a tabela: 4, 7, 2, 5 e fim. O arquivo ocupa quatro blocos, nessa ordem.

### Exemplo resolvido: até onde vai um inode

No esquema clássico do Unix, o inode tem 12 ponteiros diretos, um indireto simples, um duplo e um triplo. O **indireto simples** aponta para um bloco cheio de ponteiros. O **duplo** aponta para um bloco que aponta para blocos de ponteiros, e assim por diante.

Com blocos de 4 KiB e ponteiros de 4 bytes, cada bloco de ponteiros guarda 4096 ÷ 4 = 1024 deles:

| Parte            | Blocos de dados    | Alcance |
| ---------------- | ------------------ | ------- |
| 12 diretos       | 12                 | 48 KiB  |
| Indireto simples | 1024               | 4 MiB   |
| Indireto duplo   | 1024 × 1024        | 4 GiB   |
| Indireto triplo  | 1024 × 1024 × 1024 | 4 TiB   |

Arquivos pequenos, que são a maioria, usam só os diretos e não gastam blocos extras. Sistemas modernos, como o ext4, preferem **extents**: em vez de listar cada bloco, anotam "a partir do bloco X, N blocos seguidos".

### Espaço livre e quedas de energia

O sistema também precisa saber quais blocos estão livres. Um jeito comum é o **mapa de bits**, com um bit por bloco.

Criar um arquivo altera várias estruturas: o mapa de bits, o inode e o diretório. Se a energia cair no meio, elas ficam incoerentes. O **journaling** resolve isso: antes de alterar, o sistema registra em um diário o que vai fazer. Ao reiniciar, ele refaz o que estava completo no diário e ignora o resto. Ext4 e NTFS usam essa técnica. Em sua configuração mais comum, ela protege as estruturas, e não necessariamente os últimos dados gravados pelos programas.

## Erros comuns

### Achar que apagar libera o espaço na hora

Nos sistemas do tipo Unix, se um processo ainda está com o arquivo aberto, o nome some, mas os blocos continuam ocupados. É o caso de quem apaga um log enorme e não vê o espaço voltar. Ele retorna quando o processo fecha o arquivo ou termina.

### Tratar o link físico como cópia

Alterar o conteúdo por um dos nomes altera o que se vê pelo outro, pois o inode é o mesmo. Para ter dados independentes, use `cp`.

### Contar o espaço usado pelo tamanho do arquivo

Um arquivo de 1 byte costuma ocupar um bloco inteiro. Mil arquivos de 100 bytes, em blocos de 4 KiB, têm 100 mil bytes de conteúdo e ocupam cerca de 4 MiB. É a fragmentação interna de novo. Alguns sistemas reduzem essa perda: o NTFS guarda arquivos muito pequenos junto dos metadados.

### Montar caminhos juntando textos

`pasta + "/" + nome` pode repetir a barra ou misturar `/` com `\`. O mesmo arquivo fica com dois textos diferentes, e comparar os caminhos dá errado. Em Python, use `pathlib.Path(pasta) / nome`, que segue o formato do sistema.

## No dia a dia das empresas

**Arquivo lido pela metade.** Um programa lê uma planilha enquanto outro ainda a grava, e recebe dados incompletos. A correção é gravar com um nome temporário e renomear no final. No mesmo sistema de arquivos do Linux, essa troca é atômica: quem abre vê a versão antiga ou a nova, nunca um pedaço.

**Milhões de arquivos em uma pasta.** O sistema guarda todas as fotos dos clientes em um único diretório, e listar ou copiar se torna penoso. A equipe passa a distribuí-las em subpastas, a partir dos primeiros caracteres do identificador.

**Disco com espaço, mas sem inodes.** A gravação falha com "No space left on device", embora `df -h` mostre espaço. O comando `df -i` revela que os inodes acabaram, consumidos por milhões de arquivos minúsculos de sessão. A equipe apaga os antigos e automatiza a limpeza.
