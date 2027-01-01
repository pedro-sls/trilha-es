---
title: Administração de pacotes de software
summary: Como instalar, atualizar, investigar e remover programas no Debian com apt e dpkg, e de onde eles vêm.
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
---

## Explicação

Você digita `tree` para ver a árvore de uma pasta e recebe _command not found_. O programa existe, mas não está instalado. Em outros sistemas, você procuraria um site, baixaria um instalador e torceria para ser o verdadeiro. No Debian, um comando busca o programa em um servidor do projeto, verifica a origem, instala o que mais for necessário e registra tudo para uma remoção limpa.

### Pacote, repositório e dependência

Um **pacote** é um arquivo que reúne um programa, a lista de onde cada parte deve ficar e informações como versão e descrição. No Debian, a extensão é `.deb`.

Uma **dependência** é outro pacote sem o qual o programa não funciona. Muitas bibliotecas são compartilhadas, em vez de repetidas dentro de cada programa.

Um **repositório** é um servidor com milhares de pacotes e um índice assinado digitalmente. A assinatura permite verificar que o conteúdo veio de quem diz ter vindo.

Duas ferramentas dividem o trabalho:

| Ferramenta | Papel                                                                          |
| ---------- | ------------------------------------------------------------------------------ |
| `dpkg`     | Instala, remove e consulta pacotes na máquina. Não baixa nada nem dependências |
| `apt`      | Consulta repositórios, resolve dependências, baixa e chama o `dpkg`            |

No dia a dia, você usa `apt`. O `dpkg` é útil para consultas.

Alterar programas exige privilégio de administrador. Os exemplos usam `sudo`. Se a sua instalação usa a senha do root, entre com `su -` e execute os mesmos comandos sem `sudo`.

### Instalar o tree

```bash
sudo apt update
apt show tree
sudo apt install tree
```

1. `apt update` baixa os **índices** dos repositórios, a lista do que existe e em que versão. Nenhum programa é atualizado aqui.
2. `apt show` mostra descrição, versão, tamanho e dependências. Consultas não precisam de `sudo`.
3. `apt install` instala. Se houver pacotes adicionais, ele mostra a lista e pergunta se deve continuar. Leia antes de confirmar.

Agora o comando existe. Na pasta `curso`, usada no tópico de navegação:

```bash
tree -L 2 ~/curso
```

```text
/home/ana/curso
├── aulas
├── leia.txt
└── projetos
    ├── api
    └── site
```

O programa mostra ainda uma linha final com a contagem de diretórios e arquivos. `-L 2` limita a profundidade a dois níveis.

Quando você não sabe o nome exato, use `apt search`, que procura também nas descrições.

### Atualizar o sistema

```bash
sudo apt update
apt list --upgradable
sudo apt upgrade
```

A dupla `update` e `upgrade` confunde. O primeiro atualiza a **lista**, e o segundo, os **programas**. Sem o primeiro, o `upgrade` trabalha com informação velha.

`apt upgrade` nunca remove um pacote instalado. Quando uma atualização exige alguma remoção, ela fica retida, e `apt full-upgrade` pode fazê-la. Esse comando merece leitura atenta da lista do que será removido.

### Remover

| Comando                | O que faz                                                         |
| ---------------------- | ----------------------------------------------------------------- |
| `sudo apt remove tree` | Remove o programa e mantém suas configurações do sistema          |
| `sudo apt purge tree`  | Remove o programa e as configurações do sistema                   |
| `sudo apt autoremove`  | Remove dependências que ninguém mais usa                          |
| `sudo apt clean`       | Apaga os `.deb` baixados e guardados em `/var/cache/apt/archives` |

**Atenção:** antes de confirmar uma remoção, leia a lista de pacotes que sairão junto. Remover uma peça central pode levar o ambiente gráfico inteiro. Nenhuma dessas opções apaga arquivos do programa no seu diretório pessoal.

### Investigar com dpkg

```bash
dpkg -l tree
dpkg -L tree
dpkg -S /usr/bin/ls
```

- `dpkg -l` mostra se o pacote está instalado e a versão. As letras `ii` no início da linha indicam instalado corretamente. `rc` indica removido, com configurações mantidas.
- `dpkg -L` lista os arquivos que o pacote colocou no sistema.
- `dpkg -S` faz a pergunta inversa: de que pacote veio este arquivo?

```text
coreutils: /usr/bin/ls
```

### Instalar um .deb avulso

Alguns programas são oferecidos como `.deb` no site do fabricante. Baixe apenas de fontes confiáveis: o pacote é instalado com privilégio de administrador e pode executar qualquer coisa. Prefira o `apt`, com o caminho do arquivo:

```bash
sudo apt install ./programa.deb
```

O `./` diz que se trata de um arquivo, e não de um nome de pacote. Com `sudo dpkg -i programa.deb`, as dependências que faltarem não são baixadas. A configuração para pela metade, e `sudo apt install -f` tenta corrigir.

### De onde vêm os pacotes

Os repositórios são configurados no arquivo `/etc/apt/sources.list` e nos arquivos do diretório `/etc/apt/sources.list.d/`. No formato tradicional, cada linha é um repositório:

```text
deb http://deb.debian.org/debian trixie main non-free-firmware
```

| Parte                          | Significado                                                  |
| ------------------------------ | ------------------------------------------------------------ |
| `deb`                          | Pacotes prontos para instalar; `deb-src` indica código-fonte |
| `http://deb.debian.org/debian` | Endereço do repositório                                      |
| `trixie`                       | Codinome da versão da distribuição                           |
| `main non-free-firmware`       | Componentes: software livre e firmware não livre             |

O formato novo usa arquivos `.sources`, com um campo por linha, e é o recomendado nas versões atuais. O antigo está obsoleto, mas ainda funciona:

```text
Types: deb
URIs: https://deb.debian.org/debian
Suites: trixie trixie-updates
Components: main non-free-firmware
Signed-By: /usr/share/keyrings/debian-archive-keyring.gpg
```

Sua máquina pode ter um ou outro. O campo `Signed-By` aponta a chave usada para verificar as assinaturas. Antes de editar esses arquivos, faça uma cópia. Depois, execute `sudo apt update` e leia as mensagens.

## Erros comuns

### Usar upgrade sem update

O sistema responde que tudo está em dia, porque compara com um índice antigo. Execute `apt update` antes.

### Esquecer o privilégio de administrador

A mensagem _Permission denied_ ao abrir `/var/lib/dpkg/lock-frontend` significa que faltou `sudo`. Já a mensagem de que o bloqueio está em uso por outro processo indica que outra instalação está em andamento. Espere terminar. Não apague o arquivo de bloqueio.

### Adicionar repositórios de qualquer tutorial

Um repositório pode substituir programas do sistema e passa a ser confiável para tudo que publica. Verifique quem o mantém e se ele foi feito para a sua versão.

### Confirmar sem ler

O `-y` responde "sim" às perguntas do `apt`. Em um script testado, é prático. À mão, elimina a chance de notar que uma remoção vai levar trinta pacotes junto.

## No dia a dia das empresas

**Ambiente reproduzível.** Em vez de "instale o que faltar", o projeto lista os pacotes necessários em um script ou em um arquivo de contêiner. Toda máquina recebe o mesmo conjunto.

**Janela de atualização.** Correções de segurança são aplicadas primeiro em um servidor de testes. Se a aplicação continuar funcionando, a equipe repete o processo em produção, em horário combinado.

**De quem é este arquivo?** Durante uma auditoria, aparece um executável desconhecido em `/usr/bin`. `dpkg -S` diz a qual pacote ele pertence. Se não pertencer a nenhum, alguém o colocou ali à mão, e isso merece investigação.
