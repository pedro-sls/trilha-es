---
title: Arquitetura de software
summary: O que são decisões de arquitetura, como os estilos mais comuns organizam um sistema e como comparar alternativas.
estimatedMinutes: 50
requires:
  - introducao-a-engenharia-de-software/requisitos-de-software
  - introducao-a-engenharia-de-software/modelagem-de-software
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
---

## Explicação

Uma loja virtual funciona bem. O dono pede um aplicativo de celular com as mesmas promoções do site. Más notícias: as regras de desconto foram escritas dentro das páginas do site. Para o aplicativo usá-las, será preciso copiar tudo e manter duas versões iguais para sempre, ou reorganizar boa parte do sistema. Nenhuma linha estava com defeito. O problema é **onde** cada coisa foi colocada.

### O que é arquitetura

A **arquitetura de software** é a organização geral do sistema: quais são suas partes principais, o que cabe a cada uma e como elas se comunicam. Fazem parte dela as decisões que afetam o sistema inteiro e são caras de mudar depois.

- "As regras de desconto ficam no servidor, e site e aplicativo apenas o consultam" é uma decisão de arquitetura.
- "Esta função usa `for` em vez de `while`" não é.

A arquitetura é guiada principalmente pelos **requisitos não funcionais**. Vinte usuários internos ou vinte mil compradores simultâneos podem precisar das mesmas funções e pedir estruturas muito diferentes.

### Dois critérios: coesão e acoplamento

- **Coesão** é o quanto os elementos de uma parte pertencem ao mesmo assunto. Um módulo que só calcula frete é coeso. Um módulo `Utilidades`, com frete, senha e datas, não é.
- **Acoplamento** é o quanto uma parte depende de detalhes de outra. Se o relatório lê diretamente as tabelas internas do estoque, qualquer mudança no estoque pode quebrar o relatório.

Busca-se **alta coesão e baixo acoplamento**. Acoplamento zero é impossível, pois as partes precisam colaborar. O objetivo é que dependam de uma **interface**, um conjunto combinado de operações, e não do interior umas das outras.

### Cliente e servidor

No estilo **cliente-servidor**, o cliente pede e o servidor responde. O navegador e o aplicativo são clientes. O servidor concentra as regras e os dados:

```text
Site       ---\
               >---> Servidor ---> Banco de dados
Aplicativo ---/
```

Com as regras no servidor, uma promoção nova vale para os dois clientes de uma vez. Isso também protege o sistema, já que o usuário controla o que roda no aparelho dele. O preço final deve ser calculado no servidor mesmo que a tela já o tenha mostrado.

### Camadas

O estilo **em camadas** separa responsabilidades em níveis. Cada um usa o que está abaixo:

| Camada       | Responsabilidade                   | Na loja                           |
| ------------ | ---------------------------------- | --------------------------------- |
| Apresentação | Receber ações e mostrar resultados | Página do carrinho                |
| Negócio      | Aplicar as regras                  | Calcular desconto e validar cupom |
| Dados        | Guardar e recuperar                | Consultar produtos no banco       |

Camadas são uma divisão **lógica**: as três podem rodar no mesmo computador. O ganho está em poder trocar a tela sem tocar nas regras e testar as regras sem abrir tela alguma.

O **MVC** é um padrão relacionado, muito usado em interfaces: o **modelo** guarda dados e regras, a **visão** mostra, e o **controlador** recebe a ação do usuário e aciona os outros dois.

### Monólito e microsserviços

Em um **monólito**, todas as funções formam uma única aplicação, publicada de uma vez. Em **microsserviços**, o sistema é dividido em serviços pequenos, publicados separadamente, que conversam pela rede.

| Critério              | Monólito                              | Microsserviços                                            |
| --------------------- | ------------------------------------- | --------------------------------------------------------- |
| Começar um projeto    | Mais simples                          | Mais infraestrutura desde o início                        |
| Publicar uma mudança  | A aplicação inteira                   | Só o serviço alterado                                     |
| Aumentar a capacidade | Replica-se tudo                       | Replica-se só o que está sobrecarregado                   |
| Falhas                | Uma falha grave pode derrubar tudo    | Pode ficar restrita, se o sistema for preparado para isso |
| Comunicação           | Chamada de função, rápida e confiável | Rede, que atrasa e falha                                  |
| Equipes               | Adequado para poucas                  | Ajuda muitas equipes a trabalharem com independência      |

Um monólito pode ser bem organizado por dentro, em módulos com interfaces claras. Para equipes pequenas e produtos novos, esse costuma ser o melhor ponto de partida.

### Mensagens e filas

Depois de uma compra, o sistema envia e-mail, emite nota e avisa o estoque. Se a página esperar por tudo isso, o cliente espera junto. Com uma **fila de mensagens**, a compra registra "pedido 581 pago" e responde na hora. Outros componentes leem a fila e trabalham no próprio ritmo:

```text
Compra ---> [ fila: pedido 581 pago ] ---> E-mail, Nota, Estoque
```

Se o serviço de e-mail cair por dez minutos, as mensagens esperam. Em troca, o sistema fica mais difícil de acompanhar, e o e-mail pode chegar um pouco depois.

### Exemplo resolvido: comparar e registrar

Um curso on-line com 3 desenvolvedores espera 500 alunos no primeiro ano. Vídeos serão usados por todos, e as provas acontecem em horário marcado. Monólito ou microsserviços?

1. **O que pesa?** Equipe pequena, produto novo e carga moderada, com picos nas provas.
2. **Alternativas.** Microsserviços isolariam as provas, mas três pessoas teriam de cuidar de vários serviços. O monólito é mais simples, e o pico de 500 alunos é previsível.
3. **Decisão.** Monólito com módulos separados para vídeos, provas e pagamentos, com os arquivos de vídeo em um serviço especializado.

Decisões assim merecem um registro curto, para que ninguém precise adivinhar o motivo mais tarde. É o chamado **registro de decisão de arquitetura**:

```text
Decisão: aplicação única, dividida em módulos.
Contexto: 3 desenvolvedores, 500 alunos previstos, produto novo.
Alternativa descartada: microsserviços, pelo custo de operação.
Consequências: publicação simples; uma falha grave afeta todo o sistema.
Rever se: a equipe passar de 10 pessoas ou as provas afetarem o restante.
```

Repare que a decisão registra também a desvantagem aceita. Toda arquitetura tem alguma.

## Erros comuns

### Copiar a arquitetura de uma empresa gigante

Uma empresa com centenas de equipes usa microsserviços, e uma equipe de quatro pessoas a imita. Ela herda a complexidade e não tem o problema que a justificava. Parta dos seus requisitos e do tamanho da sua equipe.

### Colocar regra de negócio na tela

É o caso da loja do começo. A regra fica duplicada quando surge outra tela e pode ser burlada pelo usuário. Valide na tela para dar resposta rápida e **repita a validação no servidor**, que é a que vale.

### Achar que separar em pastas é ter camadas

As pastas existem, mas a página acessa o banco diretamente quando convém. O que define uma camada é a regra de dependência ser respeitada, e não o nome da pasta. Combine quem pode chamar quem e confira nas revisões.

### Decidir tudo antes de começar

Escolher filas, réplicas e cinco serviços para um produto sem usuários gasta tempo com problemas imaginários. O extremo oposto, ignorar o assunto, também custa caro. Decida cedo o que é difícil de mudar e adie o que pode esperar por mais informação.

## No dia a dia das empresas

**Site e aplicativo com as mesmas regras.** A empresa cria uma API, uma interface pela qual programas conversam com o servidor. Quando um parceiro quer vender os mesmos produtos, usa a mesma API.

**Extrair uma parte só.** Em um sistema de vendas, a geração de relatórios deixava tudo lento no fim do mês. A equipe a separou em um serviço próprio e manteve o resto como estava. Migrações assim, por partes, são mais comuns do que reescritas completas.

**Pergunta de quem chegou agora.** "Por que usamos dois bancos?" Se existe um registro da decisão, a resposta leva um minuto. Sem ele, a pessoa pode desfazer algo que tinha uma boa razão ou preservar algo que já não faz sentido.
