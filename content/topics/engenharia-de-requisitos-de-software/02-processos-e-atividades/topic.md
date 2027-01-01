---
title: Processos e atividades de requisitos
summary: Como elicitação, análise, documentação, validação e gestão se combinam e como negociar conflitos, priorizar e validar.
estimatedMinutes: 50
requires:
  - engenharia-de-requisitos-de-software/introducao
references:
  - author: SOMMERVILLE, Ian
    title: Engenharia de software
    publisher: Pearson
    year: 2019
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2021
  - author: POHL, Klaus
    title: "Requirements engineering: fundamentals, principles, and techniques"
    publisher: Springer
    year: 2010
---

## Explicação

A equipe de uma academia reuniu 40 pedidos para o novo sistema. A recepção quer liberar a entrada só com o nome do aluno. A gerência exige reconhecimento facial. O financeiro quer bloquear quem atrasar um dia. O prazo permite fazer metade. Ter uma lista de pedidos, como se vê, está longe de ter requisitos. É preciso um processo que transforme a lista em um acordo possível.

### As atividades

| Atividade                | O que se faz                                                  | Resultado                         |
| ------------------------ | ------------------------------------------------------------- | --------------------------------- |
| **Elicitação**           | Descobrir necessidades em pessoas, documentos e sistemas      | Anotações, exemplos e pedidos     |
| **Análise e negociação** | Encontrar lacunas e conflitos, avaliar viabilidade, priorizar | Requisitos coerentes e ordenados  |
| **Documentação**         | Registrar de forma clara para quem vai ler                    | Especificação, histórias, modelos |
| **Validação**            | Confirmar com os interessados que é isso mesmo                | Requisitos aceitos ou corrigidos  |
| **Gestão**               | Controlar mudanças, versões e ligações                        | Histórico e situação de cada um   |

As quatro primeiras não formam uma fila. Ao documentar, você percebe uma lacuna e volta a perguntar. Ao validar, descobre um conflito e volta a negociar. O processo se parece com uma espiral, em que cada volta deixa os requisitos mais completos e o acordo mais firme. A gestão acompanha todas as voltas.

Em um projeto em cascata, essas voltas se concentram no começo. Em projetos ágeis, elas ocorrem o tempo inteiro, em porções pequenas. As atividades são as mesmas.

Este tópico aprofunda a análise e a validação. Elicitação, documentação e gestão têm tópicos próprios.

### Análise: procurar problemas de propósito

Leia cada requisito e o conjunto com perguntas:

- **Está completo?** O que acontece com o aluno que perdeu o cartão?
- **É consistente com os outros?** Um pede entrada só com o nome, outro exige identificação segura.
- **É viável?** Há dinheiro, tempo, tecnologia e permissão legal?
- **É necessário?** Que objetivo ele atende?
- **É verificável?** Como saberemos que foi atendido?

A viabilidade não é só técnica. O reconhecimento facial envolve dados biométricos, que a lei brasileira de proteção de dados, a LGPD, classifica como sensíveis. Antes de priorizá-lo, a academia precisa de orientação sobre as exigências legais.

### Conflitos entre interessados

Conflito é normal, porque pessoas têm trabalhos diferentes. Para resolvê-lo, separe a **posição** (o que a pessoa pede) do **interesse** (por que ela pede):

| Quem     | Posição               | Interesse                             |
| -------- | --------------------- | ------------------------------------- |
| Recepção | Entrada só com o nome | Não formar fila às 18h                |
| Gerência | Reconhecimento facial | Impedir o uso da matrícula por outros |

As posições são incompatíveis. Os interesses, não. Um código no celular, com a foto do aluno aparecendo para a recepção, é rápido e dificulta o empréstimo da matrícula. Quando nenhuma alternativa atende a todos, alguém com autoridade decide, e a decisão é registrada **com o motivo**.

### Priorizar

Se tudo é prioridade alta, nada é. Duas técnicas ajudam.

**MoSCoW** classifica os requisitos para uma entrega específica:

- _Must have_: sem isso, a entrega não serve;
- _Should have_: importante, mas há como contornar por um tempo;
- _Could have_: desejável, se sobrar capacidade;
- _Won't have this time_: combinado que não entra agora.

**Valor e esforço** compara o ganho com o custo. Suponha notas de valor de 1 a 10, dadas pelos interessados, e o esforço em dias, estimado pela equipe:

| Requisito                        | Valor | Esforço | Valor / esforço |
| -------------------------------- | ----- | ------- | --------------- |
| Liberar entrada por código       | 9     | 6       | 1,5             |
| Avisar vencimento da mensalidade | 8     | 2       | 4,0             |
| Reservar vaga em aula coletiva   | 6     | 4       | 1,5             |
| Reconhecimento facial            | 7     | 20      | 0,35            |

Com 12 dias disponíveis, os três primeiros cabem exatamente: $$2 + 6 + 4 = 12$$. O reconhecimento facial fica para depois, e não por falta de valor: ele custa mais do que os outros três juntos.

O cálculo é um apoio, e não um juiz. Ele não enxerga **dependências** nem **obrigações**. Se a reserva de aulas exigir que o aluno já tenha um código, a ordem muda. Uma exigência legal entra mesmo que ninguém lhe dê nota alta.

### Validar

**Validar** requisitos é conferir, com quem precisa deles, se descrevem o sistema certo. Fazer isso antes de programar é barato: corrige-se um texto. Técnicas usuais:

- **Revisão**: pessoas com pontos de vista diferentes leem os requisitos em busca de problemas, com uma lista de verificação. Quem vai testar costuma achar o que é vago.
- **Protótipo**: os interessados usam uma versão simulada e reagem a algo concreto.
- **Escrever casos de teste**: se não dá para imaginar o teste, o requisito está ambíguo ou incompleto.
- **Percorrer cenários**: contar uma história completa e ver se os requisitos dão conta dela.

Veja a última em ação. Cenário: "Ana, aluna em dia, chega às 18h sem o celular." O requisito diz que a entrada é liberada pelo código no celular. O cenário parou no segundo passo. Falta um requisito: a recepção deve poder localizar o aluno pelo nome e liberar a entrada após conferir a foto.

Repare que perguntar "está tudo certo?" quase sempre produz um "sim" educado. Cenários, protótipos e perguntas específicas produzem informação.

### Quando parar

Requisitos nunca ficam totalmente prontos. Uma boa medida é o **risco**: está claro o suficiente para que a próxima etapa comece sem apostas perigosas? A regra que define quanto o aluno paga precisa estar fechada antes de programar a cobrança. A ordem das colunas em um relatório pode esperar.

## Erros comuns

### Fazer uma única rodada

A equipe entrevista todos em uma semana, escreve o documento e nunca mais volta. As lacunas aparecem na programação, e quem programa as preenche com suposições. Reserve tempo para mostrar o resultado e perguntar de novo.

### Resolver o conflito em silêncio

Quem escreve percebe que dois pedidos se contradizem e escolhe um por conta própria. A outra pessoa descobre na entrega. Leve o conflito aos envolvidos, mostre as alternativas e registre quem decidiu.

### Pedir que o cliente priorize sem informar o custo

Sem custo, tudo é essencial. Apresente o esforço e a capacidade disponível: "Cabem 12 dias. O que fica de fora?" A escolha se torna real.

### Confundir validação com assinatura

Um documento de 80 páginas assinado sem leitura protege pouco. A assinatura registra uma concordância, e não a compreensão. Valide por partes, com exemplos e com as pessoas que farão o trabalho.

## No dia a dia das empresas

**Reunião de três perfis.** Uma pessoa de produto, uma de desenvolvimento e uma de testes conversam sobre cada item antes de começar. Uma traz a necessidade, outra a viabilidade, e a terceira pergunta "e se...?".

**Cliente que paga mais.** Um cliente grande pede uma função que atrapalharia os demais. Descobrir o interesse por trás do pedido pode levar a uma configuração opcional, em vez de uma escolha entre perder o cliente e piorar o produto.

**Protótipo de uma tarde.** Antes de duas semanas de trabalho, alguém monta telas clicáveis e as testa com três usuários. Dois não encontram o botão principal. O ajuste custa uma hora.
