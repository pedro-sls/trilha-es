---
title: História, conceitos e áreas da Engenharia de Software
summary: O que é Engenharia de Software, por que ela surgiu, quais são suas áreas e no que ela difere de outras engenharias.
estimatedMinutes: 40
requires: []
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
---

## Explicação

Você escreve, em uma tarde, um programa que controla os empréstimos dos seus livros. Só você usa, só você altera e, se der erro, ninguém perde nada. Agora a biblioteca da sua cidade pede o mesmo programa. Serão vinte atendentes, milhares de leitores, multas, regras que mudam, dados pessoais para proteger e uma equipe que vai manter o sistema por anos, inclusive depois que você sair. A lógica do empréstimo quase não mudou. O problema, sim.

A distância entre esses dois programas é o assunto da Engenharia de Software.

### O que é software e o que é Engenharia de Software

**Software** não é só o código. Inclui também os dados de configuração, a documentação e tudo o que é necessário para o programa ser instalado, usado e modificado.

**Engenharia de Software** é a aplicação de métodos sistemáticos, disciplinados e mensuráveis para desenvolver, operar e manter software. Em termos práticos, ela procura responder a perguntas que o código sozinho não responde:

- Estamos construindo a coisa certa?
- Quanto custa e quando fica pronto?
- Como várias pessoas trabalham no mesmo sistema sem se atrapalhar?
- Como saber se funciona bem o bastante para ser usado?
- Como mudar o sistema daqui a três anos sem quebrá-lo?

Programar é uma das atividades da área. Um programa pode ter algoritmos excelentes e fracassar porque resolve o problema errado, chega tarde demais ou ninguém consegue alterá-lo.

### Como a área surgiu

Nos anos 1960, os computadores ficaram mais potentes e passaram a receber programas muito maiores. Os métodos de trabalho não acompanharam: projetos atrasavam, estouravam o orçamento e entregavam sistemas pouco confiáveis. O conjunto desses problemas ficou conhecido como **crise do software**.

Em 1968, uma conferência patrocinada pela OTAN em Garmisch, na Alemanha, reuniu especialistas para discutir o assunto e adotou como título a expressão "engenharia de software". O termo já havia aparecido antes, mas foi esse encontro que o popularizou. A escolha era uma provocação: software deveria ser produzido com fundamentos e disciplina, como em outras engenharias.

Alguns marcos ajudam a situar o que veio depois:

| Período           | O que ganhou força                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| Anos 1970         | Programação estruturada e processos divididos em etapas sequenciais                                     |
| Anos 1980         | Orientação a objetos e modelos iterativos, como o espiral, proposto por Barry Boehm                     |
| Anos 1990         | UML, uma notação padronizada para modelar sistemas, e os primeiros métodos leves, como Scrum e XP       |
| Anos 2000         | Manifesto Ágil, publicado em 2001, e a difusão das entregas curtas                                      |
| De 2010 em diante | Computação em nuvem, entrega contínua e aproximação entre desenvolvimento e operação, chamada de DevOps |

Uma etapa não apagou a anterior. Empresas atuais combinam ideias de todas elas.

### Por que software grande é difícil

Parte da dificuldade vem das pessoas. Se cada integrante de uma equipe de `n` pessoas precisa conversar com todos os outros, o número de pares é:

$$
\frac{n(n-1)}{2}
$$

Com 4 pessoas, são $$\frac{4 \cdot 3}{2} = 6$$ pares. Com 8, são $$\frac{8 \cdot 7}{2} = 28$$. A equipe dobrou, e os canais de comunicação ficaram mais de quatro vezes maiores. Por isso, colocar mais gente em um projeto atrasado pode atrasá-lo ainda mais: quem chega precisa aprender, e quem já estava para de produzir para ensinar. Essa observação ficou famosa com o livro _The Mythical Man-Month_, de Frederick Brooks, de 1975.

Outra parte vem da **mudança**. Leis, concorrentes e hábitos dos usuários mudam, e o sistema precisa acompanhar. Um software que continua útil continua sendo modificado.

### Um caso real: Ariane 5

Em 1996, o primeiro voo do foguete europeu Ariane 5 terminou em explosão menos de um minuto após a decolagem. Um trecho de software reaproveitado do Ariane 4 convertia um número de 64 bits em ponto flutuante para um inteiro de 16 bits. O Ariane 5 tinha outra trajetória, o valor não coube no inteiro, e o sistema que informava a orientação do foguete parou.

Repare que o trecho tinha funcionado no foguete anterior. A falha estava em reutilizá-lo sem verificar se as condições de uso ainda eram as mesmas. É um problema de requisitos, reúso e testes, e não de digitação errada.

### Principais áreas

O SWEBOK, guia da IEEE Computer Society que descreve o conhecimento da profissão, organiza a versão 4 em 18 áreas. Para começar, estas bastam:

| Área                     | Pergunta central                                    | Exemplo na biblioteca                              |
| ------------------------ | --------------------------------------------------- | -------------------------------------------------- |
| Requisitos               | O que o sistema deve fazer e com que qualidade?     | Quantos livros um leitor pode levar?               |
| Arquitetura e projeto    | Como o sistema será organizado?                     | Site e aplicativo usarão o mesmo servidor?         |
| Construção               | Como escrever e integrar o código?                  | Programar o cálculo da multa                       |
| Testes                   | O comportamento é o esperado?                       | Devolver no último dia gera multa?                 |
| Manutenção               | Como corrigir e evoluir?                            | Incluir empréstimo de livros digitais              |
| Gerência de configuração | Quem mudou o quê, quando, e qual versão está no ar? | Recuperar a versão anterior após um erro           |
| Gerência de projeto      | Quem faz o quê, até quando e com que riscos?        | Planejar a troca do sistema fora do período letivo |
| Processo                 | Em que ordem e com que regras trabalhamos?          | Entregar o módulo de consulta primeiro             |

### Diferenças em relação a outras engenharias

As engenharias compartilham a ideia central: resolver problemas reais com conhecimento organizado, sob limites de custo, prazo e segurança. O material de trabalho é que muda.

- **Produzir cópias custa quase nada.** Na construção de cem casas, cada unidade consome material e mão de obra. Em software, o esforço está em criar e modificar a primeira versão.
- **O produto não se desgasta como uma peça física.** Ele envelhece porque o ambiente muda e porque alterações malfeitas acumulam defeitos.
- **O progresso é pouco visível.** Qualquer pessoa vê que uma ponte está pela metade. Uma tela bonita pode esconder um sistema sem regra nenhuma por trás.
- **Pequenas mudanças podem ter efeito desproporcional.** Trocar um sinal em uma condição pode derrubar o sistema inteiro.
- **Mudar parece fácil.** Como não há concreto para quebrar, pedidos de alteração surgem o tempo todo. O custo existe, mas é invisível para quem pede.

### Desafios atuais

Hoje um sistema depende de dezenas de bibliotecas de terceiros, precisa funcionar em aparelhos diferentes, proteger dados pessoais e ser acessível a pessoas com deficiência. Ferramentas que geram código aceleram a escrita, mas alguém continua responsável por definir o que deve ser feito, avaliar o resultado e responder pelas consequências.

## Erros comuns

### Achar que Engenharia de Software é sinônimo de programação

Quem pensa assim começa a codificar no primeiro dia e descobre no último que o cliente queria outra coisa. Programar é indispensável, mas requisitos, projeto, testes e manutenção também consomem esforço e precisam entrar no planejamento.

### Medir progresso por linhas de código

Uma solução com 100 linhas pode ser melhor que outra com 400 que faz o mesmo. Contar linhas premia quem escreve demais. Prefira medir funcionalidades prontas e verificadas.

### Tratar a entrega como fim do trabalho

Depois que as pessoas começam a usar o sistema, surgem defeitos, dúvidas e pedidos. Se ninguém reservou tempo e dinheiro para isso, o sistema se deteriora. Planeje a manutenção desde o começo.

### Copiar o processo de outra empresa

Uma equipe de quatro pessoas adota as reuniões e os documentos de uma empresa com milhares de funcionários e para de produzir. O processo precisa ser proporcional ao tamanho, ao risco e ao tipo do projeto. Um aplicativo de receitas e um equipamento hospitalar não pedem o mesmo rigor.

## No dia a dia das empresas

**Divisão de papéis.** Em uma empresa média, uma pessoa cuida do produto e conversa com clientes, outras desenvolvem, outra se dedica a testes, e alguém mantém os servidores. Em uma empresa pequena, a mesma pessoa acumula várias dessas funções. As áreas da Engenharia de Software continuam existindo nos dois casos.

**Sistema herdado.** Uma pessoa recém-contratada raramente começa do zero. O comum é receber um sistema em uso, com anos de decisões acumuladas, e precisar entender o código antes de mudá-lo. Histórico de versões, testes e documentação fazem diferença nessa hora.

**Equipe que cresceu.** Uma equipe de 5 pessoas vai a 12, e as reuniões passam a ocupar a manhã. Uma solução frequente é dividi-la em dois times, cada um responsável por uma parte do produto, para reduzir a quantidade de conversas necessárias.
