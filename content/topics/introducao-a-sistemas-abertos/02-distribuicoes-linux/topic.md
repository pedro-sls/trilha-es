---
title: Distribuições Linux
summary: O que uma distribuição reúne, como as principais famílias diferem e quais critérios usar para escolher uma.
estimatedMinutes: 40
requires:
  - introducao-a-sistemas-abertos/software-livre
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

Você decide instalar Linux e procura onde baixar. Em vez de um site, encontra Debian, Ubuntu, Fedora, Mint, Arch e muitos outros. Todos são "Linux", mas têm aparência, ferramentas e calendários diferentes. Escolher sem critério costuma terminar em reinstalação.

### O que é uma distribuição

O **núcleo** Linux sozinho não serve para o trabalho diário: ele controla o hardware, mas não traz editor, navegador nem janela. Uma **distribuição** é um sistema pronto para instalar, montado por um projeto ou empresa, que reúne:

- o núcleo Linux;
- bibliotecas e utilitários, muitos do Projeto GNU;
- um **gerenciador de pacotes**, que instala, atualiza e remove programas;
- **repositórios**, os servidores de onde esses programas são baixados;
- um instalador, configurações padrão e, se você quiser, um **ambiente gráfico**, como GNOME, KDE Plasma ou Xfce;
- uma política de versões, atualizações e correções de segurança.

O ambiente gráfico não define a distribuição. O GNOME pode ser usado no Debian, no Fedora e no Arch.

### Famílias

Muitas distribuições nascem de outra e herdam seu formato de pacote e suas ferramentas. Quem aprende uma se adapta rápido às outras da mesma família.

| Família | Exemplos                                                 | Pacote  | Ferramenta principal |
| ------- | -------------------------------------------------------- | ------- | -------------------- |
| Debian  | Debian, Ubuntu, Linux Mint                               | `.deb`  | `apt`                |
| Red Hat | Fedora, Red Hat Enterprise Linux, AlmaLinux, Rocky Linux | `.rpm`  | `dnf`                |
| SUSE    | openSUSE, SUSE Linux Enterprise                          | `.rpm`  | `zypper`             |
| Arch    | Arch Linux, Manjaro                                      | próprio | `pacman`             |
| Alpine  | Alpine Linux                                             | `.apk`  | `apk`                |

O Ubuntu é construído a partir do Debian, e o Linux Mint, em sua edição principal, a partir do Ubuntu. Isso não torna os pacotes livremente intercambiáveis: um `.deb` feito para uma versão do Ubuntu pode depender de bibliotecas que o Debian não tem.

### Dois modelos de lançamento

No modelo de **versões fixas**, a distribuição congela as versões dos programas e passa a entregar sobretudo correções. O sistema muda pouco, o que é bom para servidores, mas os programas envelhecem.

No modelo de **lançamento contínuo** (_rolling release_), não há grandes versões: cada programa é atualizado quando sai uma novidade. Você recebe recursos mais cedo e precisa acompanhar mudanças com mais frequência. O Arch Linux funciona assim.

O **período de suporte** é o tempo em que uma versão recebe correções de segurança. O Debian mantém três linhas ao mesmo tempo:

- **stable**, a versão recomendada para produção;
- **testing**, onde a próxima estável está sendo preparada;
- **unstable**, sempre chamada de _sid_, onde o desenvolvimento acontece.

Em dezembro de 2026, a estável é o Debian 13, de codinome _trixie_, lançado em agosto de 2025. O ciclo previsto é de cinco anos: três de suporte completo e dois de suporte estendido (LTS). No Ubuntu, as versões LTS saem a cada dois anos, em abril, e recebem cinco anos de manutenção padrão de segurança. A mais recente é a 26.04, em que 26 é o ano e 04 o mês.

Esses dados mudam. Antes de instalar, confira a página de versões no site oficial da distribuição.

### Como descobrir qual distribuição está em uso

Toda distribuição atual identifica a si mesma no arquivo `/etc/os-release`. O comando `grep` filtra as linhas que interessam:

```bash
grep -E '^(PRETTY_NAME|VERSION_ID|ID)=' /etc/os-release
```

```text
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
VERSION_ID="13"
ID=debian
```

Para ver a versão do núcleo, use `uname -r`. São números independentes: o Debian 13 não usa um "Linux 13".

### Critérios de escolha

Não existe a melhor distribuição para tudo. Responda, nesta ordem:

1. **Para que será usada?** Computador pessoal, servidor, estudo ou equipamento antigo.
2. **O que ela precisa executar?** Verifique as distribuições oficialmente aceitas pelo programa ou pelo fornecedor.
3. **Por quanto tempo ficará no ar?** Compare com o fim do suporte.
4. **Qual hardware?** Confira a arquitetura do processador, a memória e o funcionamento de vídeo e rede sem fio.
5. **Quem vai manter?** Conta o que a equipe já conhece e a documentação disponível.

Um exemplo resolvido: uma pequena empresa quer um servidor web que funcione por quatro anos sem troca de versão, e a pessoa que o mantém conhece `apt`. O lançamento contínuo traria mudanças demais. Debian estável recém-lançado e Ubuntu LTS recém-lançado atendem aos critérios. O desempate vem do programa que será instalado: se o fornecedor só dá suporte ao Ubuntu LTS, a escolha está feita.

Para esta matéria, o plano indica o **Debian**, e os exemplos dos próximos tópicos seguem essa escolha. No Ubuntu, quase tudo é igual.

### Experimentar antes de instalar

Você pode testar uma distribuição sem mudar o seu computador: em uma **máquina virtual**, em um **live USB**, que inicia o sistema pelo pendrive, ou, no Windows, com o **WSL**, que executa distribuições Linux dentro do Windows.

## Erros comuns

### Escolher só pela aparência

O papel de parede e a posição dos menus vêm do ambiente gráfico e podem ser trocados. Suporte, pacotes e calendário vêm da distribuição e são o que mais pesa depois.

### Instalar uma versão no fim do suporte

Um tutorial antigo pode levar você a uma versão que logo deixará de receber correções de segurança. Verifique a data de fim de suporte antes de baixar.

### Misturar repositórios de distribuições diferentes

Adicionar um repositório do Ubuntu ao Debian para obter um programa mais novo pode trazer bibliotecas incompatíveis e quebrar futuras atualizações. Use pacotes feitos para a sua distribuição e versão.

### Confundir "estável" com "nunca falha"

Em Debian stable, estável quer dizer que as versões mudam pouco. O programa ainda pode ter defeitos e precisa das atualizações de segurança.

## No dia a dia das empresas

**Padronização dos servidores.** A equipe escolhe uma distribuição e uma ou duas versões para todos os servidores. Assim, os mesmos comandos, scripts e procedimentos de atualização servem em toda parte.

**Calendário de migração.** O fim do suporte entra no planejamento com meses de antecedência. A equipe testa o sistema na versão nova, corrige incompatibilidades e só então troca o servidor de produção.

**Ambiente igual ao de produção.** Um programa funciona no computador da desenvolvedora e falha no servidor porque uma biblioteca tem outra versão. Usar, no desenvolvimento, uma máquina virtual ou um contêiner com a mesma distribuição reduz essas surpresas.
