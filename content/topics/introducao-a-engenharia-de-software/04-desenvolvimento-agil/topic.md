---
title: Desenvolvimento ágil de software
summary: Os valores do Manifesto Ágil, o que muda no trabalho com ciclos curtos e retorno frequente e em que contextos isso ajuda.
estimatedMinutes: 40
requires:
  - introducao-a-engenharia-de-software/modelos-de-ciclo-de-vida
  - introducao-a-engenharia-de-software/atividades-do-processo
references:
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: MEYER, B.
    title: "Agile!: The Good, the Hype and the Ugly"
    publisher: Springer
    year: 2014
---

## Explicação

Uma empresa passa dois meses escrevendo um documento de 150 páginas para um aplicativo de entregas. Seis meses depois, o aplicativo fica pronto e cumpre o documento. Só que, nesse intervalo, um concorrente popularizou o acompanhamento da entrega no mapa, e os clientes agora consideram isso indispensável. A equipe seguiu o plano e, ainda assim, entregou algo que já nasceu defasado.

O desenvolvimento ágil parte dessa constatação: em muitos projetos, não dá para saber tudo no começo. Em vez de tentar prever melhor, a equipe se organiza para **aprender cedo e mudar de direção a um custo baixo**.

### O Manifesto Ágil

Nos anos 1990, vários grupos já trabalhavam com métodos leves, em reação a processos cheios de documentos e etapas. Em 2001, dezessete profissionais se reuniram nos Estados Unidos e resumiram o que tinham em comum no **Manifesto para Desenvolvimento Ágil de Software**. Ele declara quatro preferências:

| Valoriza-se mais          | do que                  |
| ------------------------- | ----------------------- |
| Indivíduos e interações   | processos e ferramentas |
| Software em funcionamento | documentação abrangente |
| Colaboração com o cliente | negociação de contratos |
| Responder a mudanças      | seguir um plano         |

O texto afirma que há valor também nos itens da direita. Ele não manda jogar fora documentos, contratos e planos. Diz o que deve prevalecer quando os dois lados entram em conflito.

Doze princípios acompanham os valores. Alguns, em outras palavras:

- entregar software útil com frequência, em semanas e não em anos;
- aceitar mudanças de requisitos, mesmo tarde;
- manter pessoas de negócio e desenvolvedores trabalhando juntos;
- medir progresso por software funcionando;
- manter um ritmo que a equipe consiga sustentar indefinidamente;
- cuidar da qualidade técnica e da simplicidade;
- refletir periodicamente sobre como melhorar.

Ágil, portanto, não é um método com passos. É um conjunto de valores que métodos como Scrum e XP colocam em prática.

### O ciclo de retorno

O motor da agilidade é um ciclo curto:

```text
escolher o mais importante -> construir uma parte -> mostrar a quem usa -> aprender -> escolher de novo
```

Quanto mais longo o ciclo, mais trabalho se acumula sobre suposições não verificadas. Suponha que a equipe interpretou mal uma regra logo no início. Com demonstrações a cada 2 semanas, o engano pode ser descoberto depois de, no máximo, 2 semanas de trabalho sobre ele. Com uma única demonstração no fim de 6 meses, podem ser cerca de 26 semanas construídas em cima da interpretação errada.

### Fatias finas

Para mostrar algo útil em pouco tempo, a equipe precisa dividir o trabalho em **fatias verticais**: pedaços pequenos que atravessam tela, regras e dados. Veja duas formas de dividir "acompanhar a entrega":

| Divisão horizontal     | Divisão vertical                                                 |
| ---------------------- | ---------------------------------------------------------------- |
| 1. Criar as tabelas    | 1. Ver a situação do pedido em texto: preparando, saiu, entregue |
| 2. Programar as regras | 2. Receber um aviso quando a situação mudar                      |
| 3. Desenhar as telas   | 3. Ver a posição no mapa                                         |

Na coluna da direita, a primeira fatia já responde à pergunta do cliente: "onde está meu pedido?". Pode até ser que, com o aviso da fatia 2, o mapa deixe de ser prioridade. Deixar de construir o que ninguém precisa é um dos maiores ganhos do trabalho em fatias.

### Limitar o trabalho em andamento

Muitas equipes ágeis usam ideias do **Kanban**, um método que mostra o trabalho em um quadro e limita quantos itens podem estar em cada etapa:

```text
A fazer      | Fazendo (máx. 3) | Em revisão (máx. 2) | Pronto
-------------+------------------+---------------------+--------
Cupom        | Aviso por e-mail | Situação do pedido  | Login
Avaliação    | Troca de senha   | Frete por região    |
Mapa         |                  |                     |
```

No quadro acima, a revisão está no limite. Se alguém terminar o aviso por e-mail, não pode empurrá-lo adiante. O correto é ajudar a revisar o que está parado. O limite faz a equipe **terminar** antes de começar coisas novas.

O efeito pode ser estimado pela **lei de Little**, que relaciona as médias em um fluxo estável:

$$
\text{tempo médio para concluir} = \frac{\text{itens em andamento}}{\text{itens concluídos por semana}}
$$

Uma equipe conclui 4 itens por semana. Com 12 em andamento, cada item leva em média $$12 / 4 = 3$$ semanas. Se conseguir manter a mesma vazão com 6 em andamento, a média cai para $$6 / 4 = 1{,}5$$ semana.

### Quando a agilidade ajuda e quando precisa de adaptação

Ela rende mais quando os requisitos são incertos, o cliente participa, a equipe é pequena e o software pode ser entregue em partes.

Algumas condições pedem adaptação:

- **Sistemas críticos**, como os de aviação e saúde, exigem evidências formais. É possível trabalhar em ciclos, mas a documentação exigida entra em cada um.
- **Equipes grandes ou distribuídas** precisam de mais coordenação e registro escrito, pois a conversa de corredor não alcança todos.
- **Contratos rígidos** de escopo, prazo e preço tiram a liberdade de trocar uma função por outra.
- **Cliente ausente** quebra o ciclo: sem quem responda, a equipe volta a trabalhar com suposições.

## Erros comuns

### Usar "somos ágeis" para não documentar nada

O manifesto prefere software funcionando a documentação **abrangente**, e não a documentação nenhuma. Se uma decisão for difícil de deduzir pelo código, registre-a. O critério é a utilidade: quem vai ler e para quê?

### Achar que ágil significa trabalhar mais rápido

Pressionar a equipe para entregar o dobro em ciclos curtos produz cansaço e defeitos. O ganho vem de descobrir enganos cedo e de não construir o desnecessário. O ritmo precisa ser sustentável.

### Dispensar o planejamento

Equipes ágeis planejam o tempo todo, em porções pequenas e com informação recente. O que elas evitam é detalhar hoje o que será feito daqui a oito meses. Sem planejamento nenhum, cada pedido novo interrompe o anterior, e nada termina.

### Aceitar toda mudança imediatamente

Responder a mudanças não é obedecer ao último pedido. A mudança entra na lista, é comparada com o restante e pode tirar outra coisa do lugar. Mostre a troca a quem pediu: "Se isso entrar agora, o cupom fica para depois. Pode ser?"

## No dia a dia das empresas

**Demonstração que muda o plano.** A equipe mostra a tela de frete e descobre, em cinco minutos, que os vendedores negociam o valor por telefone. A regra é ajustada na semana seguinte. Em um documento, esse detalhe talvez tivesse passado despercebido.

**Ágil só no nome.** Algumas empresas têm reuniões diárias e quadros coloridos, mas o escopo de um ano está fechado e ninguém fala com usuários. As cerimônias foram adotadas, e o retorno que justificaria tudo ficou de fora.

**Interrupções.** Um time de suporte recebe pedidos urgentes a toda hora e não consegue fechar um plano de duas semanas. Um quadro com limite de trabalho em andamento funciona melhor para ele do que ciclos fixos. O método segue a natureza do trabalho.
