---
title: Instalação do Linux
summary: As decisões de uma instalação do Debian, com e sem interface gráfica, e as verificações da primeira inicialização.
estimatedMinutes: 60
requires:
  - introducao-a-sistemas-abertos/maquina-virtual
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
  - author: WARD, Brian
    title: "Como o Linux funciona: o que todo superusuário deveria saber"
    publisher: Novatec
    year: 2015
---

## Explicação

A máquina virtual está criada e liga em uma tela preta, porque o disco está vazio. O instalador vai fazer uma série de perguntas, e algumas são difíceis de desfazer: como dividir o disco, qual senha dar ao administrador, instalar ou não a interface gráfica. Entender cada pergunta vale mais do que decorar onde clicar.

**Atenção:** faça a instalação na máquina virtual. Em um computador real, o particionamento pode apagar todos os dados do disco. Só pense nisso depois de ter uma cópia de segurança testada em outro equipamento.

### Do ligar ao instalador

Ao ligar, o **firmware** da máquina (UEFI, ou BIOS nas mais antigas) procura um dispositivo com um sistema inicializável. Com a ISO no leitor virtual, ele encontra o menu do instalador. As opções _Graphical install_ e _Install_ fazem as mesmas perguntas. A diferença é só o uso de mouse e janelas durante a instalação. Escolher _Graphical install_ não decide se o sistema terá ambiente gráfico.

### As perguntas do instalador

| Etapa               | O que decidir                                     |
| ------------------- | ------------------------------------------------- |
| Idioma e local      | Português do Brasil, Brasil                       |
| Teclado             | Português brasileiro (ABNT2), se houver a tecla Ç |
| Nome da máquina     | Um nome curto, sem espaços, como `debian`         |
| Senha do root       | Define como você vai administrar o sistema        |
| Usuário comum       | A conta do dia a dia                              |
| Particionamento     | Como o disco será dividido                        |
| Espelho             | O servidor de onde os pacotes serão baixados      |
| Seleção de software | Ambiente gráfico, servidor SSH, utilitários       |
| GRUB                | Carregador que inicia o sistema                   |

A ordem e o texto variam um pouco entre versões.

### A senha do root

`root` é o superusuário, que pode alterar tudo. O instalador do Debian trabalha de dois jeitos:

- **Com senha**: a conta root fica ativa, e você se torna administrador com `su`.
- **Em branco**: a conta root fica desativada, o pacote `sudo` é instalado, e o primeiro usuário criado pode executar tarefas administrativas com `sudo`, usando a própria senha.

As duas formas são válidas. Como a sua ementa inclui o comando `su`, definir uma senha para o root permite praticá-lo. Anote a escolha, pois ela explica por que `sudo` funciona em uma instalação e não em outra.

### Particionamento

Uma **partição** é uma divisão do disco tratada como unidade independente. Cada uma recebe um **sistema de arquivos**, a estrutura que organiza os dados. No Debian, o padrão é o **ext4**. As partições mais comuns são:

- `/`: a raiz, a única indispensável para o sistema em si;
- **EFI**: pequena, exigida em máquinas que iniciam por UEFI;
- **swap**: área de troca, usada quando a memória fica cheia;
- `/home`: opcional, separa os arquivos pessoais do sistema.

Com `/home` separada, é possível reinstalar o sistema formatando só `/`. Em troca, o espaço fica dividido: `/` pode encher enquanto `/home` tem folga. Para a VM de estudo, escolha **Assistido, usar o disco inteiro** e **todos os arquivos em uma partição**. O instalador mostra um resumo e só grava depois da sua confirmação.

### Com ou sem interface gráfica

Na tela de seleção de software:

| Instalação    | Marque                                                         | Resultado                 |
| ------------- | -------------------------------------------------------------- | ------------------------- |
| Com interface | Ambiente de área de trabalho e um ambiente, como GNOME ou Xfce | Tela de login com janelas |
| Sem interface | Só utilitários de sistema padrão e, se precisar, servidor SSH  | Login em modo texto       |

Para a versão sem interface, **desmarque** as opções de ambiente gráfico. A barra de espaço marca e desmarca. O sistema gráfico é confortável para uso pessoal. O sistema em texto ocupa menos disco e memória e tem menos programas para atualizar, por isso é o comum em servidores, administrados à distância por **SSH**, um acesso remoto cifrado.

A decisão não é definitiva: o ambiente gráfico pode ser instalado mais tarde.

### Primeira inicialização

Depois da mensagem de conclusão, a máquina reinicia. Se o instalador reaparecer, remova a ISO do leitor virtual. No sistema em texto, você verá algo assim:

```text
Debian GNU/Linux 13 debian tty1

debian login: ana
Password:
ana@debian:~$
```

Ao digitar a senha, **nada aparece na tela**, nem asteriscos. O sistema está recebendo as teclas.

Faça então três verificações:

```bash
lsblk
df -h /
ip address
```

`lsblk` lista discos e partições. `df -h /` mostra o tamanho e o uso do sistema de arquivos da raiz. `ip address` mostra as placas de rede e seus endereços. Em uma VM VirtualBox em modo NAT, o endereço costuma ser `10.0.2.15`.

Por fim, atualize o sistema. O primeiro comando pede a senha do root e abre uma sessão de administrador. O `exit` a encerra:

```bash
su -
apt update
apt upgrade
exit
```

Se você deixou a senha do root em branco, use `sudo apt update` e `sudo apt upgrade`. Esses comandos baixam e instalam as correções publicadas depois da criação da ISO. Desligue a VM e tire um snapshot: esse é o seu ponto de retorno para o resto da matéria.

## Erros comuns

### Achar que o teclado travou na senha

Nenhum caractere é exibido por segurança. Digite a senha inteira e tecle Enter. Se falhar sempre, teste a digitação no campo do usuário: um teclado configurado como inglês troca símbolos de lugar.

### Marcar o ambiente gráfico sem querer

Quem quer um servidor em texto e apenas confirma a tela de seleção pode instalar um ambiente completo, se ele já estiver marcado. Leia as caixas antes de continuar.

### Instalar o GRUB no lugar errado

Em uma VM com inicialização BIOS, o instalador pergunta o dispositivo. Indique o disco virtual, como `/dev/sda`, e não uma partição como `/dev/sda1`. Sem um carregador instalado corretamente, a máquina não encontra o sistema.

### Procurar o sudo em uma instalação com senha de root

Nesse caso, o usuário criado não recebe permissão de `sudo`, e o próprio comando pode não estar instalado. Entre com `su -` e digite os comandos administrativos sem o `sudo`. Se preferir usá-lo, execute como root `apt install sudo` e `adduser ana sudo`, com o nome da sua conta no lugar de `ana`. Depois, saia e entre de novo.

## No dia a dia das empresas

**Instalação automatizada.** Ninguém responde às mesmas perguntas em cinquenta servidores. As respostas ficam em um arquivo de configuração, que o Debian chama de _preseed_, ou o servidor nasce de uma imagem pronta.

**Servidor mínimo.** A equipe instala apenas o necessário. Cada programa a mais consome recursos, precisa de atualização e pode ter falhas de segurança.

**Registro das escolhas.** Particionamento, nome da máquina e método de administração são anotados na documentação do servidor. Meses depois, quem precisar ampliar um disco saberá como ele foi dividido.
