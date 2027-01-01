---
title: Software livre e a licença GPL
summary: O que torna um programa livre, como nasceram o GNU, a FSF e o open source, e o que a GPL permite e exige.
estimatedMinutes: 45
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

Você encontra na internet um programa que resolve quase todo o seu problema. O download é gratuito, mas falta um ajuste. Você pode ver como ele funciona? Pode alterá-lo? Pode entregar a versão alterada a um cliente e cobrar por isso? O preço não responde a nenhuma dessas perguntas. Quem responde é a **licença**, o texto em que o titular dos direitos diz o que os outros podem fazer com o programa.

Sem licença, a regra geral do direito autoral é a restrição: ver o código em uma página pública não dá, por si só, permissão para copiá-lo e distribuí-lo.

### As quatro liberdades

Um programa é **software livre** quando dá aos usuários quatro liberdades. A numeração começa em zero:

| Liberdade | O que permite                                                   |
| --------- | --------------------------------------------------------------- |
| 0         | Executar o programa como quiser, para qualquer finalidade       |
| 1         | Estudar como o programa funciona e modificá-lo                  |
| 2         | Redistribuir cópias                                             |
| 3         | Distribuir a outras pessoas cópias das suas versões modificadas |

As liberdades 1 e 3 só existem na prática com acesso ao **código-fonte**, o texto escrito pelos programadores. O arquivo executável, feito para o processador, é muito difícil de estudar e alterar.

Faltando uma das quatro, o programa não é livre. Uma licença que permite tudo, "exceto uso comercial", desrespeita a liberdade 0.

### Livre não quer dizer grátis

Em inglês, _free_ significa tanto "livre" quanto "grátis", e daí vem muita confusão. São duas características independentes:

- Um jogo gratuito sem código disponível custa zero e não é livre. É chamado de **freeware**.
- Um programa livre pode ser vendido. Quem compra, porém, recebe as quatro liberdades e pode redistribuí-lo, até de graça.

O programa que não é livre é chamado de **software proprietário**.

### Projeto GNU, FSF e Linux

Em 1983, Richard Stallman anunciou o **Projeto GNU**, com o objetivo de criar um sistema operacional completo formado por software livre. O nome é uma sigla que contém a si mesma: _GNU's Not Unix_. O sistema seria compatível com o Unix, muito usado em universidades, sem usar o código dele.

Em 1985 nasceu a **Free Software Foundation** (FSF), a organização que apoia o GNU, mantém a definição de software livre e publica as licenças GNU.

No início dos anos 1990, o GNU já tinha compilador, editor, shell e muitos utilitários. Faltava uma peça pronta para uso: o **núcleo**, ou _kernel_, a parte que controla o hardware e reparte processador e memória entre os programas. Em 1991, Linus Torvalds publicou o núcleo Linux, que no ano seguinte passou a ser distribuído sob a GPL. A combinação dos dois deu um sistema completo. Por isso muita gente, inclusive a sua ementa, escreve **GNU/Linux**. No uso comum, "Linux" designa tanto o núcleo quanto o sistema inteiro.

### Free software e open source

Em 1998, um grupo passou a usar o termo **open source** (código aberto) e criou a Open Source Initiative (OSI). A OSI mantém a _Open Source Definition_, uma lista de dez critérios, e aprova licenças que os cumprem. Entre os critérios estão a redistribuição livre, o acesso ao código e a proibição de discriminar pessoas ou áreas de uso.

Na prática, quase todas as licenças aceitas por um grupo são aceitas pelo outro. A diferença está na ênfase:

- **Software livre** é apresentado como questão de liberdade do usuário.
- **Open source** destaca vantagens práticas do desenvolvimento aberto, como revisão por muitas pessoas e colaboração entre empresas.

A sigla FOSS (_free and open source software_) evita escolher um dos lados. Atenção: código que qualquer um pode ler, mas não modificar nem redistribuir, não é livre nem open source.

### A licença GNU GPL

A **GNU General Public License** (GPL) é a licença livre criada para o GNU. As versões 2, de 1991, e 3, de 2007, são as mais usadas. Ela concede as quatro liberdades e acrescenta uma condição chamada **copyleft**: quem distribui o programa, modificado ou não, precisa manter as mesmas liberdades para quem o recebe.

Ao distribuir um programa sob a GPLv3, você deve, entre outras obrigações:

1. entregar uma cópia da licença e manter os avisos de direito autoral;
2. indicar que modificou o programa e a data, se for o caso;
3. licenciar a obra modificada inteira sob a GPL;
4. dar acesso ao código-fonte correspondente, se entregar o executável.

O que dispara essas obrigações é a **distribuição** da cópia a outras pessoas. Se você modifica um programa GPL para uso próprio e não o repassa, não precisa publicar nada. A GPLv3 também diz que a simples interação pela rede, sem transferência de cópia, não conta como distribuição. Para esse caso existe a **AGPL**, que exige oferecer o código também aos usuários que acessam a versão modificada pela rede.

### Copyleft e licenças permissivas

Nem toda licença livre tem copyleft. As **permissivas** permitem que o código seja incorporado até em um produto proprietário, mantidos os avisos exigidos.

| Licença    | Tipo             | Posso usar em produto fechado que distribuo?                      |
| ---------- | ---------------- | ----------------------------------------------------------------- |
| MIT, BSD   | Permissiva       | Sim, mantendo o aviso de autoria e o texto da licença             |
| Apache 2.0 | Permissiva       | Sim, cumprindo os avisos; ela também trata de patentes            |
| GNU LGPL   | Copyleft parcial | Em geral sim, como biblioteca, respeitando as condições da LGPL   |
| GNU GPL    | Copyleft         | Não, se o produto formar uma obra única com o código GPL          |
| GNU AGPL   | Copyleft         | Não, e o uso pela rede de versão modificada também gera obrigação |

Um exemplo resolvido: uma empresa copia uma função GPL para dentro do seu aplicativo e vende o executável. O aplicativo passou a ser baseado em código GPL, então ela deve licenciá-lo sob a GPL e oferecer o código aos clientes. Se não quer isso, precisa retirar a função, obter outra licença do titular ou usar uma alternativa permissiva.

Decidir se dois programas formam uma obra única pode ser difícil. Em caso real, leia o texto oficial da licença e procure orientação jurídica.

## Erros comuns

### Achar que todo programa gratuito é livre

O preço não garante acesso ao código nem permissão para modificar. Procure o arquivo `LICENSE` ou `COPYING` do projeto e verifique se as quatro liberdades estão presentes.

### Pensar que a GPL proíbe vender

A GPLv3 diz expressamente que se pode cobrar qualquer preço, ou nenhum, por cópia. O que ela não permite é impedir o comprador de estudar, modificar e redistribuir o que recebeu.

### Tratar código sem licença como liberado

Um repositório público sem licença não autoriza você a colocar aquele código no seu produto. Peça ao autor que escolha uma licença ou procure outro projeto.

### Achar que toda modificação de código GPL deve ser publicada

A obrigação nasce ao distribuir cópias, e o código deve chegar a quem recebeu o programa. Uma alteração usada só dentro da empresa não precisa ir para a internet.

## No dia a dia das empresas

**Inventário de dependências.** Um sistema moderno usa dezenas de bibliotecas de terceiros. A equipe mantém uma lista com o nome, a versão e a licença de cada uma, e verifica essa lista antes de entregar o produto. Descobrir uma licença incompatível depois da venda sai mais caro.

**Escolha da licença de um projeto próprio.** Ao publicar uma biblioteca, a empresa decide o que quer incentivar. Com MIT, qualquer produto pode adotá-la. Com GPL, as versões distribuídas continuam livres.

**Serviço em torno de software livre.** Há empresas que cobram por instalação, suporte, treinamento e hospedagem de programas livres. O cliente paga pelo trabalho e pela garantia de atendimento, não pela permissão de uso.
