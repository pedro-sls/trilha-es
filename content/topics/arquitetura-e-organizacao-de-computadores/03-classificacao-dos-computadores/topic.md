---
title: Classificação dos computadores
summary: Como distinguir computadores por porte, finalidade e forma de paralelismo, e como escolher a categoria certa para um problema.
estimatedMinutes: 35
requires:
  - arquitetura-e-organizacao-de-computadores/arquitetura-de-von-neumann
references:
  - author: STALLINGS, W.
    title: Arquitetura e organização de computadores
    publisher: Pearson
    year: 2017
  - author: MONTEIRO, Mario Antonio
    title: Introdução à organização de computadores
    publisher: LTC
    year: 2011
---

## Explicação

Um forno de micro-ondas, um notebook e a máquina que calcula a previsão do tempo são computadores. Os três buscam instruções, processam dados e produzem resultados. Mesmo assim, ninguém trocaria um pelo outro. Classificar serve para isso: saber que características esperar de cada tipo e escolher bem.

Não existe uma classificação única. Cada critério responde a uma pergunta diferente, e a mesma máquina recebe um rótulo em cada um.

### Pelo tipo de sinal

Um computador **analógico** representa grandezas por algo que varia de forma contínua, como uma tensão elétrica. Já foi usado em simulações e controle. Um computador **digital** representa tudo por valores separados, em geral 0 e 1. Quase todos os computadores atuais são digitais, e o restante desta matéria trata deles.

### Pela finalidade

- **Uso geral**: executa programas variados, escolhidos por quem usa. É o caso do notebook, do servidor e do celular.
- **Uso específico**: foi projetado para uma função. O computador que controla os freios ABS de um carro não vai receber uma planilha.

Um computador de uso específico instalado dentro de outro equipamento é um **sistema embarcado**. Muitos usam um **microcontrolador**, um chip que reúne CPU, memória e entrada e saída, barato e econômico. Quando esses dispositivos se comunicam pela rede, costuma-se falar em **internet das coisas** (IoT).

Alguns sistemas embarcados são de **tempo real**: a resposta precisa chegar dentro de um prazo. Um airbag que calcula corretamente, mas com um segundo de atraso, falhou. Tempo real significa prazo previsível, e não simplesmente velocidade.

### Pelo porte

| Categoria           | Para que é feita                                      | Prioridade do projeto                       |
| ------------------- | ----------------------------------------------------- | ------------------------------------------- |
| Supercomputador     | Um problema de cálculo enorme, como simular o clima   | Operações por segundo                       |
| Mainframe           | Muitas transações ao mesmo tempo, como as de um banco | Disponibilidade e volume de entrada e saída |
| Servidor            | Atender pedidos de outros computadores pela rede      | Atendimento simultâneo e confiabilidade     |
| Estação de trabalho | Uma pessoa com tarefa pesada, como modelagem 3D       | Desempenho individual                       |
| Computador pessoal  | Uso cotidiano de uma pessoa                           | Preço e versatilidade                       |
| Dispositivo móvel   | Uso em movimento                                      | Bateria, peso e conectividade               |
| Embarcado           | Uma função dentro de um equipamento                   | Custo, consumo e previsibilidade            |

As duas primeiras linhas são as que mais se confundem. Um **supercomputador** concentra milhares de processadores em um mesmo cálculo, e seu desempenho é medido em **FLOPS**, a quantidade de operações por segundo com números de ponto flutuante, o formato usado para casas decimais. Um **mainframe** processa um número enorme de operações pequenas e independentes, sem parar. Peças de um mainframe podem ser trocadas com a máquina em funcionamento.

As fronteiras se movem com o tempo. Um celular atual faz mais contas por segundo do que supercomputadores de décadas atrás. O que define a categoria é o papel e as prioridades do projeto, não um número fixo.

**Servidor** é, antes de tudo, um papel. Um notebook que responde a pedidos pela rede está agindo como servidor. As máquinas vendidas com esse nome são construídas para fazer isso o dia todo, com fonte de energia reserva e memória que corrige erros.

### E a nuvem?

A **computação em nuvem** não é uma categoria de máquina, e sim uma forma de contratar recursos de servidores que ficam em centros de dados. Dentro de um servidor físico, várias **máquinas virtuais** funcionam como se fossem computadores independentes. Você aluga uma delas por hora, mas há hardware real por baixo.

### Pelo paralelismo: a taxonomia de Flynn

Em 1966, Michael Flynn propôs classificar as máquinas por quantos **fluxos de instruções** e quantos **fluxos de dados** elas tratam ao mesmo tempo:

| Sigla    | Instruções | Dados  | Ideia                                          | Exemplo                                                      |
| -------- | ---------- | ------ | ---------------------------------------------- | ------------------------------------------------------------ |
| **SISD** | Um         | Um     | Uma operação sobre um dado por vez             | Processador simples de um núcleo                             |
| **SIMD** | Um         | Vários | A mesma operação sobre muitos dados            | Instruções vetoriais, usadas em imagem e áudio               |
| **MISD** | Vários     | Um     | Operações diferentes sobre o mesmo dado        | Raro; citado em sistemas que repetem o cálculo por segurança |
| **MIMD** | Vários     | Vários | Cada processador com seu programa e seus dados | Processador de vários núcleos, conjunto de servidores        |

Clarear uma foto é um bom caso de SIMD: somar 20 a todos os pixels é a mesma instrução repetida sobre dados diferentes. Já um servidor web que atende dez pessoas, cada uma em uma tela do sistema, se beneficia de MIMD. As placas de vídeo seguem uma ideia próxima de SIMD, com a mesma operação aplicada a muitos dados de uma vez.

### Mais processadores resolvem tudo?

Não. Parte de um programa costuma ser sequencial, e essa parte não se beneficia de outros processadores. A **lei de Amdahl** calcula o ganho máximo. Se uma fração $$p$$ do tempo pode ser dividida entre $$n$$ processadores:

$$
\text{ganho} = \frac{1}{(1 - p) + \frac{p}{n}}
$$

Com $$p = 0{,}9$$ e $$n = 10$$:

$$
\frac{1}{0{,}1 + 0{,}09} \approx 5{,}26
$$

Dez processadores deixam o programa cerca de cinco vezes mais rápido. E, mesmo com infinitos processadores, o ganho não passa de $$1 / 0{,}1 = 10$$. É por isso que um supercomputador só vale a pena para problemas quase totalmente paralelizáveis.

### Como escolher

Diante de um problema, pergunte:

1. São muitas tarefas pequenas e independentes ou um cálculo só, gigantesco?
2. Existe prazo rígido de resposta?
3. Há limite de energia, espaço ou preço por unidade?
4. Quanto custa uma hora parada?

Um sensor de umidade em uma plantação responde "pequeno, a bateria, barato": microcontrolador. Um sistema de reservas responde "muitas tarefas pequenas, parada cara": servidores, provavelmente mais de um.

## Erros comuns

### Usar mainframe e supercomputador como sinônimos

Os dois são grandes e caros, mas resolvem problemas opostos. O supercomputador termina mais cedo um cálculo enorme. O mainframe mantém milhões de transações fluindo com segurança. Um não faz bem o trabalho do outro.

### Achar que tempo real quer dizer muito rápido

Tempo real quer dizer que o prazo é parte do requisito. Um controle de temperatura que precisa responder a cada 10 segundos, e sempre responde, é de tempo real. Um sistema que responde em 1 milissegundo quase sempre, mas às vezes leva 2 segundos, não serve quando o prazo é rígido.

### Esperar ganho proporcional ao número de núcleos

"Passei de 4 para 8 núcleos, então vai levar metade do tempo." Só se tudo for paralelizável. Use a lei de Amdahl para estimar antes de comprar.

### Tratar a nuvem como se não houvesse máquina

Um serviço em nuvem roda em servidores com limites de CPU, memória e rede, e pode falhar. Ignorar isso leva a sistemas sem cópia de segurança e a contas maiores do que o previsto.

## No dia a dia das empresas

**Escolha de máquina na nuvem.** Provedores agrupam as máquinas virtuais em famílias, com foco em processamento, em memória ou em uso geral. A equipe mede o que o sistema consome e escolhe a família. Um banco de dados que mantém muita coisa em memória pede uma opção diferente da de um conversor de vídeo.

**Software para dispositivos variados.** Um aplicativo de entregas tem parte no celular do entregador, parte no servidor e, às vezes, parte em um rastreador embarcado. Cada parte tem limites próprios de bateria, memória e conexão, e o projeto precisa considerá-los desde o início.

**Decidir se vale paralelizar.** Antes de reescrever uma rotina para usar vários núcleos, a equipe mede quanto do tempo é paralelizável. Se metade do tempo é espera por uma etapa sequencial, o ganho máximo é de duas vezes, e talvez seja melhor atacar essa etapa.
