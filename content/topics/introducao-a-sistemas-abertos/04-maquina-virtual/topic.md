---
title: Virtualização e máquina virtual
summary: Como um computador executa outro dentro dele e como criar e configurar uma máquina virtual para o Debian.
estimatedMinutes: 50
requires:
  - introducao-a-sistemas-abertos/distribuicoes-linux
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

Você quer aprender Linux, mas seu único computador tem Windows, com todos os seus trabalhos. Reparticionar o disco dá medo, e com razão: um engano pode apagar tudo. A saída é criar um computador de mentira dentro do verdadeiro, onde você instala, quebra e refaz o sistema à vontade.

### Conceitos

**Virtualização** é a técnica de apresentar a um sistema operacional um hardware simulado ou compartilhado, como se fosse uma máquina só dele. Quatro termos aparecem em qualquer tutorial:

- **Máquina virtual** (VM): o computador simulado, com processador, memória, disco e placa de rede virtuais.
- **Hospedeiro** (_host_): o computador real e o sistema dele.
- **Convidado** (_guest_): o sistema instalado dentro da VM.
- **Hipervisor**: o programa que cria as VMs e reparte o hardware entre elas.

Há dois tipos de hipervisor. O **tipo 1** executa diretamente sobre o hardware e é comum em centros de dados. Exemplos são o VMware ESXi e o Microsoft Hyper-V. O **tipo 2** é um programa instalado sobre o sistema do hospedeiro, como o VirtualBox, indicado no plano desta matéria.

Processadores atuais têm recursos que aceleram a virtualização, chamados VT-x na Intel e AMD-V na AMD. Se o VirtualBox avisar que eles estão desativados, será preciso ligá-los na configuração da placa-mãe (BIOS ou UEFI).

### De onde sai cada recurso

| Recurso virtual | O que é no hospedeiro                                    |
| --------------- | -------------------------------------------------------- |
| Disco           | Um arquivo, em geral `.vdi`, no VirtualBox               |
| Memória         | Parte da memória real, ocupada enquanto a VM está ligada |
| Processador     | Tempo dos núcleos reais                                  |
| Rede            | Uma placa simulada, ligada à rede real pelo hipervisor   |

O disco pode ser **alocado dinamicamente**. Nesse caso, um disco de 20 GB começa como um arquivo pequeno, que cresce conforme o convidado grava. Os 20 GB são o limite. O arquivo não encolhe sozinho quando você apaga dados na VM.

A memória não tem essa elasticidade. Em um computador com 8 GB, dar 7 GB à VM deixaria o hospedeiro sem espaço e tudo ficaria lento. Como ponto de partida, não passe de metade da memória real.

### Criar a VM para o Debian

1. Instale o VirtualBox a partir de `virtualbox.org`.
2. Baixe a **imagem ISO** do Debian em `debian.org`. A ISO é um arquivo com o conteúdo de um disco de instalação. A versão _netinst_ é pequena e busca o restante pela internet.
3. Confira a integridade do arquivo, como mostrado a seguir.
4. No VirtualBox, crie uma máquina, escolha a ISO e o tipo Linux, Debian de 64 bits. Se for oferecida a instalação automática (_unattended_), desative-a: você vai instalar passo a passo no próximo tópico.
5. Defina os recursos. A documentação do Debian recomenda 2 GB de memória e 10 GB de disco com ambiente gráfico, ou 1 GB e 4 GB sem ele. Para trabalhar com folga, use 2 a 4 GB de memória, 2 processadores e 20 GB de disco dinâmico.
6. Deixe a rede em **NAT** e inicie a máquina.

Em computadores com processador ARM, como os Macs com chip da Apple, use a ISO `arm64` e uma versão do VirtualBox feita para eles. A ISO comum, `amd64`, é para processadores Intel e AMD.

### Conferir o download

O site publica, ao lado da ISO, um arquivo `SHA256SUMS`. Ele traz o **hash** de cada imagem, um número calculado a partir de todo o conteúdo do arquivo. Se um byte mudar, o hash muda.

No Linux:

```bash
sha256sum debian-13.8.0-amd64-netinst.iso
```

No PowerShell do Windows:

```text
Get-FileHash debian-13.8.0-amd64-netinst.iso
```

Compare o resultado com a linha correspondente do `SHA256SUMS`. O nome do arquivo muda a cada versão. Se os valores diferirem, baixe de novo.

### Modos de rede

- **NAT**: a VM sai para a internet usando o endereço do hospedeiro. Outros computadores não chegam a ela diretamente. É o padrão e serve para quase tudo neste curso.
- **Bridge** (placa em modo ponte): a VM aparece na rede local como mais um computador, com endereço próprio.
- **Host-only**: a VM conversa com o hospedeiro e com outras VMs dessa rede, sem internet.

Com NAT, para acessar um serviço da VM a partir do hospedeiro, configure um **redirecionamento de portas**. Por exemplo, a porta 2222 do hospedeiro leva à porta 22 do convidado.

### Snapshots

Um **snapshot** guarda o estado da VM em um instante. Antes de uma experiência arriscada, você tira um. Se algo der errado, restaura e volta àquele ponto. Tudo que foi feito depois do snapshot é descartado na restauração.

Um snapshot não é cópia de segurança. Ele depende dos arquivos originais da VM, no mesmo disco. Se o disco falhar, perdem-se os dois.

### Máquina virtual, contêiner e WSL

Um **contêiner** isola programas, mas usa o núcleo do hospedeiro. Por isso inicia rápido e ocupa pouco, e não traz um sistema operacional completo com núcleo próprio. A VM isola mais e pesa mais.

O **WSL 2** executa um núcleo Linux em uma máquina virtual leve, integrada ao Windows. Ele basta para praticar a maior parte dos comandos desta matéria. No Windows 10 atualizado ou no Windows 11, o comando `wsl --install`, em um PowerShell de administrador, instala o recurso com o Ubuntu. Para aprender a instalação do sistema, porém, você precisa da VM.

## Erros comuns

### Dar recursos demais à VM

Com quase toda a memória reservada, o hospedeiro passa a usar o disco como memória, e as duas máquinas travam. Deixe ao menos metade da memória para o hospedeiro.

### Confundir a tela da VM com o computador real

O instalador diz que vai apagar o disco inteiro. Na janela da VM, trata-se do disco virtual, e não há perigo para o hospedeiro. A mesma tela em um computador iniciado por pendrive apaga o disco verdadeiro. Verifique sempre onde você está.

### Esquecer a ISO no leitor virtual

Depois da instalação, a VM pode iniciar o instalador outra vez. Remova a ISO nas configurações de armazenamento ou ajuste a ordem de inicialização.

### Usar snapshot no lugar de backup

Snapshots acumulados também ocupam espaço e deixam a VM mais lenta. Use-os por pouco tempo e copie os arquivos importantes para outro disco.

## No dia a dia das empresas

**Servidores consolidados.** Em vez de uma máquina física quase ociosa para cada sistema, a empresa mantém vários servidores virtuais no mesmo equipamento. Cada um pode ser reiniciado ou atualizado sem afetar os demais.

**Teste de instalação.** A equipe verifica se o instalador do produto funciona em um sistema limpo. Restaura o snapshot, instala, anota o resultado e repete a cada versão.

**Servidor na nuvem.** Alugar um servidor virtual é, em essência, criar uma VM no equipamento de um provedor. As escolhas são as mesmas que você fez aqui: processadores, memória, disco, rede e imagem do sistema.
