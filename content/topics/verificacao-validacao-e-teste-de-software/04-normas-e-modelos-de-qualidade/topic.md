---
title: Normas e modelos de qualidade de produto
summary: Como a ISO/IEC 25010 divide a qualidade em características e como transformar "tem que ser bom" em requisitos que dá para conferir.
estimatedMinutes: 45
requires:
  - engenharia-de-requisitos-de-software/especificacao
  - verificacao-validacao-e-teste-de-software/introducao-a-engenharia-de-testes
references:
  - author: MALDONADO, José C.; DELAMARO, Márcio E.; JINO, Mario
    title: Introdução ao teste de software
    publisher: Campus
    year: 2007
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson
    year: 2018
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
---

## Explicação

Um contrato diz que o sistema "deve ser rápido, seguro e fácil de usar". Na entrega, o cliente acha lento e quem desenvolveu acha rápido. Os dois têm razão, porque ninguém combinou o que é rápido. "Qualidade" sozinha é uma palavra vaga. Para especificar, testar e negociar, é preciso dividi-la em partes com nome e depois medir cada parte.

### Modelo e norma

Um **modelo de qualidade** é uma lista organizada de características que um produto pode ter. Ele funciona como um vocabulário comum e um roteiro de perguntas: "já pensamos em segurança? E em facilidade de manutenção?".

Uma **norma** é um documento aprovado por uma organização reconhecida, que registra um acordo entre especialistas. A ISO e a IEC publicam normas internacionais, e a ABNT as adota ou elabora no Brasil. Seguir uma norma é voluntário, a não ser que uma lei, um órgão regulador ou um contrato exija.

Para produtos de software, a referência é a família **ISO/IEC 25000**, conhecida como **SQuaRE**. Ela sucedeu a ISO/IEC 9126, ainda citada em muitos livros. Algumas partes:

| Norma         | Assunto                             |
| ------------- | ----------------------------------- |
| ISO/IEC 25010 | modelo de qualidade do produto      |
| ISO/IEC 25012 | modelo de qualidade de dados        |
| ISO/IEC 25019 | modelo de qualidade em uso          |
| ISO/IEC 25023 | medidas para a qualidade do produto |
| ISO/IEC 25040 | estrutura para avaliar a qualidade  |

### As nove características da ISO/IEC 25010:2023

A edição de 2011 tinha oito características, e a de 2023 tem nove. Os nomes em português abaixo são uma tradução livre:

| Característica           | Pergunta central                                      | Exemplo em um aplicativo de banco                        |
| ------------------------ | ----------------------------------------------------- | -------------------------------------------------------- |
| Adequação funcional      | Faz o que precisa, de forma completa e correta?       | o saldo confere com as operações                         |
| Eficiência de desempenho | Responde a tempo, com recursos razoáveis?             | o extrato abre em até 2 segundos                         |
| Compatibilidade          | Convive e troca dados com outros sistemas?            | recebe pagamentos de outros bancos                       |
| Capacidade de interação  | As pessoas conseguem usá-lo bem?                      | quem usa leitor de tela consegue transferir              |
| Confiabilidade           | Continua funcionando e se recupera de falhas?         | uma queda não perde transferências confirmadas           |
| Segurança da informação  | Protege os dados contra acesso e alteração indevidos? | ninguém vê a conta de outra pessoa                       |
| Manutenibilidade         | É fácil de entender, modificar e testar?              | mudar uma tarifa altera um só lugar                      |
| Flexibilidade            | Adapta-se a outros ambientes e volumes?               | suporta o triplo de acessos no dia do pagamento          |
| Segurança contra danos   | Evita riscos a pessoas, bens e ambiente?              | pouco relevante aqui, essencial em um equipamento médico |

O que mudou de 2011 para 2023: **usabilidade** passou a se chamar capacidade de interação, **portabilidade** passou a ser flexibilidade, e a segurança contra danos (_safety_) entrou como característica nova. Se você ler um material com oito características, ele provavelmente segue a edição anterior.

Em português, a palavra "segurança" traduz dois termos ingleses. **_Security_** protege o sistema contra ações indevidas. **_Safety_** protege as pessoas e o ambiente contra o sistema. Um portão automático pode ter senhas fortes e, mesmo assim, fechar sobre alguém.

Cada característica se divide em **subcaracterísticas**. A confiabilidade, por exemplo, reúne ausência de falhas em uso normal, disponibilidade, tolerância a falhas e capacidade de recuperação. Elas ajudam a fazer perguntas mais precisas: "não falhar" e "recuperar-se depressa" pedem soluções diferentes.

### Qualidade do produto e qualidade em uso

A **qualidade do produto** está nas propriedades do sistema. A **qualidade em uso** é o efeito quando pessoas reais o usam em um contexto real: elas alcançam os objetivos, com que esforço e com quais riscos?

O mesmo aplicativo pode ter boa qualidade em uso para quem tem um celular novo e internet rápida, e ruim para quem o abre no ônibus com sinal fraco. Por isso, a avaliação em uso precisa dizer **quem** usa, **para quê** e **onde**. Na edição de 2011, a 25010 trazia os dois modelos. Em 2023, a qualidade em uso foi para uma norma separada, a 25019.

### De desejo a requisito verificável

O modelo dá nomes, mas não valores. O trabalho da equipe é completar a frase com medida, condição e meta:

> Desejo: "a busca deve ser rápida."
>
> Requisito: "com 500 pessoas usando ao mesmo tempo e um catálogo de 100 mil produtos, 95% das buscas devem responder em até 1 segundo."

A segunda versão contém:

1. **O que se mede:** tempo de resposta da busca.
2. **Em que condição:** 500 pessoas e 100 mil produtos.
3. **A meta:** 95% em até 1 segundo.

Por que 95%, e não a média? Porque a média esconde os extremos. Se nove buscas levam 0,1 segundo e uma leva 9,1 segundos, a média é 1 segundo, e uma pessoa em cada dez teve uma experiência péssima.

| Desejo          | Requisito verificável                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------- |
| "fácil de usar" | 8 em cada 10 pessoas novas concluem o primeiro agendamento em até 3 minutos, sem ajuda             |
| "confiável"     | depois de uma queda do servidor, o serviço volta em até 10 minutos, sem perder pedidos confirmados |
| "seguro"        | após 5 senhas erradas seguidas, a conta fica bloqueada por 15 minutos                              |

Os números vêm da necessidade do negócio, e não da norma.

### Características em conflito

Melhorar uma característica pode piorar outra. Pedir um segundo código no acesso aumenta a segurança e acrescenta um passo à interação. Guardar cópias dos dados na memória melhora o desempenho e pode complicar a manutenção.

Por isso, uma equipe não busca o máximo em tudo. Ela escolhe as duas ou três características mais importantes para aquele produto e define um mínimo aceitável para as outras. Um jogo casual e um sistema de controle de trens usam a mesma lista, com prioridades muito diferentes.

## Erros comuns

### Reduzir qualidade à ausência de defeitos

Um sistema sem nenhuma falha conhecida pode ser lento, difícil de usar e impossível de modificar. A adequação funcional é uma das nove características. Use a lista inteira ao revisar requisitos.

### Escrever requisitos que ninguém consegue reprovar

"Interface amigável" e "alta disponibilidade" não têm resposta de sim ou não. Pergunte: "que resultado de teste mostraria que isso não foi cumprido?". Se não houver um, o requisito precisa de medida, condição e meta.

### Confundir qualidade de produto com qualidade de processo

A ISO/IEC 25010 fala do software. Outros modelos, como o CMMI e o MR-MPS-SW, falam do modo de trabalhar da organização. Um bom processo aumenta a chance de um bom produto, mas não substitui a avaliação dele.

### Aplicar a norma como um formulário completo

Preencher dezenas de subcaracterísticas para um site institucional gasta tempo e não muda nada. O modelo serve para não esquecer perguntas. Escolha o que importa e registre por que o resto ficou no mínimo.

## No dia a dia das empresas

**Conversa sobre requisitos não funcionais.** No começo de um projeto, a equipe percorre as nove características com o cliente. Em "flexibilidade", ele conta que uma campanha anual multiplica os acessos por dez. Ninguém havia dito isso, e a informação muda o projeto.

**Contratação de um sistema pronto.** Para comparar três fornecedores, a empresa define pesos para as características, pede evidências e testa cada um com as mesmas tarefas. A decisão deixa de depender só da melhor apresentação.

**Acordo de nível de serviço.** O contrato de um serviço promete um percentual de tempo no ar e um prazo de resposta. São requisitos de confiabilidade e de desempenho escritos de modo que os dois lados possam medi-los.
