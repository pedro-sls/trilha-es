---
title: "Estudo de caso: Unix, Linux, Windows e macOS"
summary: De onde vêm os sistemas que você usa, no que eles se parecem e que diferenças afetam os programas que você escreve.
estimatedMinutes: 55
requires:
  - introducao-a-sistemas-abertos/terminal
  - sistemas-operacionais/processos-threads-e-escalonamento
  - sistemas-operacionais/paginacao-segmentacao-e-memoria-virtual
  - sistemas-operacionais/protecao-e-seguranca
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: DEITEL, Harvey M.; DEITEL, Paul J.; CHOFFNES, David R.
    title: Sistemas operacionais
    publisher: Pearson Prentice Hall
    year: 2005
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Arquitetura de sistemas operacionais
    publisher: LTC
    year: 2013
---

## Explicação

Um programa cria os arquivos `Dados.csv` e `dados.csv`. No servidor Linux, são dois arquivos. No notebook com Windows ou macOS, na configuração comum, o segundo sobrescreve o primeiro. O código é o mesmo. Para prever diferenças como essa, vale conhecer as escolhas de projeto por trás de cada sistema.

### Formas de organizar um núcleo

- **Monolítico:** escalonador, memória, arquivos, rede e drivers executam juntos em modo núcleo. A comunicação entre as partes é uma chamada de função, muito rápida. Um defeito em um driver pode derrubar tudo.
- **Micronúcleo:** só o essencial fica em modo núcleo, como a troca de mensagens e o escalonamento. Os demais serviços são processos comuns. Uma falha fica contida, mas cada pedido exige mais trocas de contexto. O MINIX 3 é um exemplo.
- **Híbrido:** nome usado para projetos com ideias de micronúcleo que mantêm muitos serviços em modo núcleo, por desempenho.

### Unix: a família

O Unix nasceu nos Bell Labs, em 1969, e deixou ideias que você usa até hoje:

- quase tudo é acessado como arquivo, inclusive dispositivos;
- há uma única árvore de diretórios, a partir de `/`;
- programas pequenos são combinados por meio de pipes;
- processos são criados em dois passos: `fork` duplica o atual e `exec` troca o programa.

O sistema se dividiu em muitas versões, entre elas a linha **BSD**, da Universidade da Califórnia em Berkeley. Para que os programas pudessem ser levados de uma a outra, surgiu o padrão **POSIX**, que define chamadas, comandos e comportamentos. Hoje, UNIX também é uma marca: só pode usá-la o sistema certificado pelo The Open Group. Em dezembro de 2026, o registro incluía o macOS 15.0 (Sequoia) e o macOS 26.0 (Tahoe), certificados como UNIX 03.

### Linux: o núcleo e as distribuições

Linus Torvalds publicou o Linux em 1991. A rigor, **Linux é o núcleo**. Ele foi escrito do zero, sem código do Unix, mas segue o mesmo modelo. Uma **distribuição**, como Debian, Fedora ou Ubuntu, reúne o núcleo, as bibliotecas, os utilitários (muitos do projeto GNU), um instalador e um gerenciador de pacotes.

O núcleo é monolítico e **modular**: drivers e sistemas de arquivos podem ser carregados com o sistema em funcionamento, mas executam em modo núcleo. Sua licença é a GPL versão 2. O Android usa o núcleo Linux, com bibliotecas e interface próprias.

Uma marca do Linux é mostrar o estado do núcleo em arquivos:

```bash
uname -r
cat /proc/meminfo
cat /proc/self/status
```

O diretório `/proc` não está no disco. O núcleo gera o conteúdo a cada leitura.

### Windows: a linha NT

As versões atuais descendem do **Windows NT**, de 1993, e não do MS-DOS. O núcleo costuma ser classificado como híbrido: tem camadas bem definidas, mas a maior parte dos serviços executa em modo núcleo.

Os programas usam a **API do Windows** (Win32), e não as chamadas de sistema diretamente. Algumas características:

- A unidade de escalonamento é a thread, com 32 níveis de prioridade, de 0 a 31. Entre as de mesmo nível há revezamento.
- `CreateProcess` cria o processo já com o novo programa, em um só passo.
- As permissões do **NTFS** são ACLs completas: cada arquivo tem uma lista de permissões e negações por usuário ou grupo.
- Muitas configurações ficam no **Registro**, um banco de dados central, em vez de arquivos de texto.

O Windows também executa programas Linux pelo **WSL 2**, que usa um núcleo Linux real em uma máquina virtual leve.

### macOS: a herança da NeXT e do BSD

O macOS foi lançado como Mac OS X em 2001, a partir da tecnologia da NeXT. Seu núcleo, o **XNU**, reúne o **Mach** (memória, threads e mensagens), partes do **BSD** (processos, arquivos, rede e a interface POSIX) e o **I/O Kit**, para drivers. O conjunto básico se chama **Darwin** e tem código aberto. A interface gráfica e muitas bibliotecas são proprietárias.

Por causa da parte BSD, o macOS oferece a interface POSIX, e muitos programas de terminal são levados entre ele e o Linux com poucos ajustes.

### Comparação

| Aspecto                   | Linux                         | Windows                          | macOS                       |
| ------------------------- | ----------------------------- | -------------------------------- | --------------------------- |
| Núcleo                    | Monolítico modular            | Híbrido (NT)                     | Híbrido (XNU)               |
| Código do núcleo          | Aberto (GPLv2)                | Fechado                          | Aberto (Darwin)             |
| Interface de programação  | POSIX e chamadas próprias     | API do Windows                   | POSIX e APIs da Apple       |
| Sistema de arquivos comum | ext4, Btrfs, XFS              | NTFS                             | APFS                        |
| `A.txt` e `a.txt`         | Arquivos diferentes           | O mesmo arquivo, por padrão      | O mesmo arquivo, por padrão |
| Caminhos                  | `/home/ana`                   | `C:\Users\ana`                   | `/Users/ana`                |
| Fim de linha em texto     | LF                            | CRLF, por tradição               | LF                          |
| Shell comum               | Bash                          | PowerShell                       | Zsh                         |
| Uso frequente             | Servidores, nuvem, embarcados | Computadores de empresas e jogos | Computadores da Apple       |

### Exemplo resolvido: escrever código que funciona nos três

Este trecho só funciona no Windows, e só para um usuário:

```python
pasta = "C:\\Users\\ana\\relatorios"
arquivo = open(pasta + "\\Resumo.txt", "w")
```

Há três suposições: a raiz `C:`, o separador `\` e o nome da usuária. Há ainda a codificação do texto, que não foi informada e pode variar conforme o sistema e a versão do Python. A versão portátil deixa essas decisões com a biblioteca ou as torna explícitas:

```python
from pathlib import Path

pasta = Path.home() / "relatorios"
pasta.mkdir(exist_ok=True)
with open(pasta / "resumo.txt", "w", encoding="utf-8", newline="\n") as arquivo:
    arquivo.write("Total do mês: 1520\n")
```

`Path.home()` encontra a pasta do usuário, e o operador `/` usa o separador certo. O `encoding` e o `newline` fazem o arquivo sair igual nos três sistemas. O nome em minúsculas evita confusão com maiúsculas.

### Como estudar um sistema novo

Faça as perguntas desta matéria. Como ele cria e escalona processos? Como traduz endereços? Que sistema de arquivos usa? Como decide permissões? Como se carrega um driver? Você verá que os mecanismos se repetem, e o que muda são os nomes e as prioridades do projeto.

## Erros comuns

### Dizer que o Linux é uma versão do Unix

Ele se comporta como um Unix, mas não deriva do código dele. O termo usual é "sistema do tipo Unix". Já o macOS inclui partes do BSD, que surgiu a partir do Unix dos Bell Labs.

### Confundir distribuição com sistema diferente

Ubuntu e Fedora têm o mesmo núcleo, em versões e configurações diferentes. Mudam o gerenciador de pacotes, as versões dos programas e o ciclo de suporte. Um script que usa `apt` não funciona no Fedora, embora as chamadas de sistema sejam as mesmas.

### Comparar segurança só pelo nome

Nenhum dos três é imune a ataques. Atualizações, permissões bem definidas e o comportamento de quem usa pesam mais do que a marca. Um Linux sem atualizações e com senhas fracas é um alvo fácil.

### Testar só no sistema em que se programa

Diferenças de maiúsculas, caminhos e finais de linha passam despercebidas até a publicação. Execute os testes automáticos no mesmo sistema do servidor, por exemplo em um contêiner.

## No dia a dia das empresas

**Importação que falha só no servidor.** Em um projeto JavaScript, o arquivo se chama `Cliente.js`, e o código importa `./cliente.js`. No notebook com Windows ou macOS funciona, mas no servidor Linux aparece `Cannot find module`. A equipe padroniza os nomes em minúsculas e executa os testes em Linux a cada envio.

**Script que não executa.** Um script escrito no Windows falha no Linux com uma mensagem que cita `bash\r`. O `\r` vem do final de linha CRLF. A equipe configura o `.gitattributes` para manter os scripts com LF.

**Escolha do sistema do servidor.** A equipe não decide por gosto. Pesa o que a aplicação exige, o que as pessoas sabem administrar, o custo de licenças e o tempo de suporte da versão. Um sistema com suporte encerrado deixa de receber correções de segurança.
