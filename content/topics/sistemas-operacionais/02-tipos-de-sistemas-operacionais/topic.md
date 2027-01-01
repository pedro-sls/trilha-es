---
title: Tipos de sistemas operacionais
summary: Como classificar um sistema por tarefas, usuários, tempo de resposta e distribuição, e escolher o tipo certo para cada uso.
estimatedMinutes: 40
requires:
  - sistemas-operacionais/introducao-e-historia
references:
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2011
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: MACHADO, Francis Berenger; MAIA, Luiz Paulo
    title: Arquitetura de sistemas operacionais
    publisher: LTC
    year: 2013
---

## Explicação

O freio ABS de um carro, um notebook e um servidor que atende milhares de pessoas têm processador, memória e software. Mesmo assim, ninguém instalaria no freio o sistema do notebook. O freio precisa reagir dentro de um prazo fixo, o notebook precisa alternar bem entre aplicativos, e o servidor precisa isolar um usuário do outro.

Os tipos de sistema operacional descrevem essas diferenças. Eles respondem a perguntas independentes, e um mesmo sistema recebe uma resposta para cada uma.

### Quantas tarefas ao mesmo tempo?

Um sistema **monotarefa** mantém um único programa em execução. Para abrir outro, é preciso encerrar o atual. O MS-DOS é o exemplo clássico: se o editor de texto esperava uma tecla, a CPU esperava com ele.

Um sistema **multitarefa** mantém vários programas em andamento. Com uma CPU, eles se alternam: isso é **concorrência**. Com vários núcleos de processamento, alguns executam no mesmo instante: isso é **paralelismo**. Um computador com 4 núcleos e 200 processos usa as duas coisas.

A alternância pode ser feita de duas maneiras:

- **Multitarefa cooperativa:** cada programa devolve a CPU quando quer. É simples, mas um programa travado congela todos os outros. O Windows 3.1 (com seus aplicativos de 16 bits) e o Mac OS clássico funcionavam assim.
- **Multitarefa preemptiva:** o sistema retira a CPU de um programa quando acaba a **fatia de tempo** dele, também chamada de _quantum_, ou quando outro mais importante fica pronto. Linux, Windows atual e macOS usam essa forma.

### Exemplo resolvido: cooperativa ou preemptiva

As tarefas A, B e C chegam juntas, nessa ordem, e precisam de 8, 2 e 1 segundos de CPU. Quando cada uma começa a responder?

| Tarefa | Cooperativa, sem ceder a CPU | Preemptiva, com fatia de 2 s |
| ------ | ---------------------------- | ---------------------------- |
| A      | 0                            | 0                            |
| B      | 8                            | 2                            |
| C      | 10                           | 4                            |

Na segunda forma, C começa no instante 4 porque A e B usaram uma fatia cada uma. A soma do trabalho não diminuiu: são 11 s nos dois casos. O que melhorou foi o tempo até a primeira resposta, que é o que a pessoa diante da tela percebe.

### Quantos usuários?

Um sistema **monousuário** é feito para uma pessoa por vez e não separa donos de arquivos e programas. Um sistema **multiusuário** reconhece várias identidades, guarda a quem pertence cada arquivo e processo e pode atender várias pessoas ao mesmo tempo.

Isso não depende de quantas pessoas usam a máquina na prática. Seu Linux pessoal tem só você como usuário humano, mas é multiusuário: há contas separadas para o administrador e para serviços do sistema. Essa separação limita o estrago quando um serviço é invadido.

As duas classificações se combinam:

| Sistema                     | Tarefas     | Usuários     |
| --------------------------- | ----------- | ------------ |
| MS-DOS                      | Monotarefa  | Monousuário  |
| Windows 95                  | Multitarefa | Monousuário* |
| Linux, macOS, Windows atual | Multitarefa | Multiusuário |

\* O Windows 95 permitia perfis com preferências diferentes, mas não protegia os arquivos de um perfil contra os outros.

A combinação de vários usuários simultâneos com uma única tarefa não faz sentido: atender duas pessoas ao mesmo tempo já exige duas tarefas.

### Que tipo de resposta se espera?

**Lote (_batch_).** As tarefas são executadas sem interação. Importa concluir muitas por hora. O cálculo noturno de uma folha de pagamento tem esse perfil.

**Interativo ou de tempo compartilhado.** Há uma pessoa esperando. Importa responder logo, mesmo que alternar entre tarefas gaste um pouco de CPU.

**Tempo real.** A resposta só serve se chegar no prazo. No tempo real **rígido** (_hard_), perder um prazo é uma falha do sistema, como no controle de um airbag. No tempo real **flexível** (_soft_), o atraso piora a qualidade, mas é tolerável, como um quadro perdido em uma chamada de vídeo.

Tempo real não significa velocidade máxima. Significa **previsibilidade**. Um sistema que responde sempre em 5 ms atende a um prazo de 10 ms. Outro, que quase sempre responde em 1 ms, mas às vezes leva 40 ms, não atende.

### Quantas máquinas?

Em um **sistema com vários processadores**, as CPUs compartilham a memória e são controladas por um único SO. Seu celular é assim.

Em um **sistema operacional de rede**, cada máquina tem o próprio SO, e o usuário sabe que está acessando outra. Você se conecta a um servidor pelo nome, copia um arquivo e volta.

Em um **sistema distribuído**, várias máquinas independentes cooperam e aparecem para o usuário como um único sistema. Ele pede um arquivo sem saber em qual máquina está. Construir isso no nível do SO é difícil. Hoje, boa parte dessa ilusão é criada por software que fica acima dele, como um banco de dados distribuído.

### Onde o sistema é usado

Celulares economizam bateria: o sistema suspende e até encerra aplicativos em segundo plano. **Sistemas embarcados** ficam dentro de outro equipamento, como um roteador ou uma máquina de lavar, com poucos recursos e uma função definida. Alguns executam um Linux reduzido, outros usam um SO de tempo real, e os mais simples não têm SO nenhum.

### Como classificar um caso novo

Faça quatro perguntas, nesta ordem:

1. Há um prazo que não pode ser perdido? Se houver, o tempo real vem antes de tudo.
2. Alguém espera a resposta, ou basta terminar o trabalho?
3. Quem usa precisa ser isolado de outros usuários?
4. Uma máquina basta, ou o serviço precisa continuar quando ela falhar?

Para o totem de autoatendimento de um cinema, as respostas são: não há prazo rígido; há uma pessoa esperando; há uma pessoa por vez, mas convém separar a conta que executa o totem da conta de manutenção; uma máquina basta para a tela. Um sistema interativo comum, com contas separadas e modo de aplicativo único, resolve.

## Erros comuns

### Tratar os tipos como caixas separadas

Perguntar se o Linux é multitarefa **ou** multiusuário não tem resposta, porque ele é os dois. Cada classificação responde a uma pergunta. Descreva o sistema em cada eixo: tarefas, usuários, resposta e quantidade de máquinas.

### Achar que multitarefa exige vários núcleos

Um processador com um só núcleo executa dezenas de programas alternando entre eles. Vários núcleos acrescentam paralelismo, mas a multitarefa veio décadas antes deles nos computadores pessoais.

### Entender tempo real como sinônimo de rápido

Um painel de vendas atualizado a cada segundo é chamado de "tempo real" no comércio, mas ninguém corre risco se ele atrasar. Em sistemas operacionais, o termo fala de prazo garantido. Pergunte sempre: o que acontece se a resposta atrasar?

### Chamar qualquer rede de sistema distribuído

Dez computadores ligados ao mesmo roteador, cada um com seus arquivos, formam uma rede. Falta a cooperação que faz o conjunto parecer um só. Se o usuário precisa saber em qual máquina está o arquivo, não há essa transparência.

## No dia a dia das empresas

**Relatório que trava o sistema.** Um relatório mensal pesado roda na mesma máquina que atende os clientes, no horário de pico. A equipe o transforma em tarefa em lote, executada de madrugada. A carga interativa e a de lote têm objetivos diferentes e convivem melhor separadas.

**Conta própria para cada serviço.** No servidor Linux, a aplicação e o banco de dados executam com contas diferentes, sem privilégio de administrador. Se alguém explorar uma falha da aplicação, os arquivos do banco continuam protegidos pela separação de usuários.

**Escolha para um equipamento.** Uma empresa desenvolve um leitor de placas para estacionamento. A câmera e a cancela não exigem prazo rígido, e um Linux embarcado atende bem, com muitas bibliotecas prontas. O sensor que impede a cancela de descer sobre um carro fica em um circuito separado, que não depende do Linux.
