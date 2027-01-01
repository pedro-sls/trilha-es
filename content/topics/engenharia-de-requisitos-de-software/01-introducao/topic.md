---
title: Introdução à Engenharia de Requisitos
summary: Como separar problema de solução, encontrar os interessados, ligar requisitos a objetivos e delimitar o que o sistema fará.
estimatedMinutes: 45
requires:
  - introducao-a-engenharia-de-software/requisitos-de-software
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

A direção de um hospital pede um aplicativo para os pacientes marcarem consultas, porque "o telefone vive ocupado". A equipe constrói o aplicativo, e o telefone continua ocupado. Ao ouvir as ligações, descobre-se que a maioria das pessoas quer saber se o resultado do exame ficou pronto. O aplicativo faz o que foi pedido, e o problema permanece.

O que faltou não foi escrever melhor o pedido. Faltou investigar de onde ele vinha.

### Engenharia de Requisitos

**Engenharia de Requisitos** é o trabalho sistemático de descobrir, analisar, documentar, validar e gerenciar requisitos. Você já conhece os requisitos funcionais, os não funcionais e as regras de negócio. O foco agora é o percurso até eles, com três metas:

1. entender as necessidades reais;
2. chegar a um acordo entre pessoas que querem coisas diferentes;
3. deixar esse acordo claro o bastante para guiar o projeto, a construção e os testes.

A segunda meta costuma surpreender. Boa parte do trabalho é negociação, e não escrita.

### Problema e solução

As pessoas raramente chegam com um problema. Elas chegam com uma solução já imaginada: "quero um aplicativo", "precisamos de um campo novo". Para voltar ao problema, pergunte pelo motivo e pelo que acontece hoje:

```text
Pedido:   um aplicativo para marcar consultas
Por quê?  o telefone vive ocupado
Por quê?  chegam muitas ligações
Sobre o quê?  a maioria pergunta por resultados de exames
Problema: o paciente não tem como saber se o exame ficou pronto
```

Com o problema claro, surgem alternativas: uma mensagem automática quando o resultado sai, uma página de consulta, um aviso do prazo no dia da coleta. O aplicativo de consultas pode continuar sendo uma boa ideia, mas para outro objetivo.

### Do objetivo ao requisito

Um requisito isolado não diz se vale o esforço. Por isso, ele deve estar ligado a um **objetivo**, um resultado que a organização quer alcançar. Podemos pensar em três níveis:

| Nível                    | Pergunta                          | No hospital                                                                |
| ------------------------ | --------------------------------- | -------------------------------------------------------------------------- |
| Negócio                  | Por que investir nisso?           | Reduzir pela metade, em 6 meses, as ligações sobre exames                  |
| Interessado (ou usuário) | O que a pessoa precisa conseguir? | O paciente precisa saber quando o resultado está disponível                |
| Sistema                  | O que o sistema deve fazer?       | Ao liberar o resultado, o sistema deve avisar o paciente em até 10 minutos |

Lendo de cima para baixo, você pergunta "como?". De baixo para cima, "para quê?". Um requisito de sistema que não responde ao "para quê?" é candidato a sair da lista.

### Quem são os interessados

**Interessado**, ou _stakeholder_, é qualquer pessoa ou organização que influencia o sistema ou é afetada por ele. Procure além de quem pediu:

- **quem usa**: pacientes e recepcionistas;
- **quem paga ou decide**: a direção;
- **quem é afetado sem usar**: a equipe do laboratório, que receberá menos ou mais trabalho;
- **quem impõe regras**: o setor jurídico, por causa dos dados de saúde;
- **quem opera e mantém**: a equipe de tecnologia.

Um interessado esquecido volta mais tarde, na forma de uma mudança cara. Se ninguém falar com o laboratório, talvez se descubra na véspera que o resultado "liberado" ainda passa por uma segunda conferência.

Nem todos têm o mesmo peso em todas as decisões. Uma anotação simples já ajuda:

| Interessado | O que espera                  | Influência | Impacto sobre ele | Como envolver             |
| ----------- | ----------------------------- | ---------- | ----------------- | ------------------------- |
| Paciente    | Saber logo do resultado       | Baixa      | Alto              | Entrevistas e protótipo   |
| Laboratório | Não ser cobrado antes da hora | Média      | Alto              | Participar das definições |
| Direção     | Menos ligações                | Alta       | Médio             | Reunião quinzenal         |

Observe a primeira linha: o paciente é muito afetado e tem pouca voz. Cabe à equipe garantir que ele seja ouvido.

### Fronteira e contexto do sistema

O **contexto** é a parte do mundo que importa para o sistema sem fazer parte dele: pessoas, outros sistemas, leis e processos. A **fronteira** separa o que será construído do que já existe em volta. Um **diagrama de contexto** mostra isso em poucos traços:

```text
Laboratório --- resultado liberado ---> +-------------------+
                                        |  Aviso de exames  | --- aviso ---> Paciente
Cadastro do hospital --- contato -----> +-------------------+
                                                 |
                                                 +--- falhas de envio ---> Recepção
```

O desenho responde a perguntas práticas. O sistema altera o telefone do paciente? Não, ele só o recebe do cadastro. O que ele faz com o aviso que não chega? Informa a recepção.

Vale registrar também o que fica **fora do escopo**: "O sistema não mostrará o conteúdo do exame." Essa frase evita uma expectativa que ninguém tinha declarado.

### Suposições

O sistema só cumpre seu papel se certas coisas forem verdade no contexto. O aviso depende de o telefone cadastrado estar correto. Essa é uma **suposição**. Escreva-a e verifique-a. Se um terço dos telefones estiver desatualizado, um sistema perfeito não atingirá o objetivo, e será preciso incluir a atualização do cadastro no plano.

### Requisitos e o restante do desenvolvimento

Os requisitos alimentam quase tudo: o projeto escolhe uma estrutura capaz de atendê-los, os testes tiram deles o resultado esperado, as estimativas dependem do que será feito. E o caminho tem volta. Ao projetar o aviso, a equipe pode descobrir que o laboratório só envia resultados de hora em hora, o que torna impossível o prazo de 10 minutos. O requisito precisa, então, ser renegociado.

## Erros comuns

### Tratar o pedido como se fosse o requisito

Anotar "aplicativo de consultas" e seguir adiante transforma a equipe em executora de palpites. Pergunte pelo motivo antes de registrar. Faça isso com curiosidade, e não como interrogatório: "Me conta o que acontece hoje quando o telefone toca?"

### Ouvir só quem contratou

A direção conhece os objetivos, mas não o que ocorre no balcão. Quem faz o trabalho conhece as exceções. Fale com os dois lados e compare as versões.

### Não escrever o que ficou de fora

O silêncio é entendido por cada um a seu favor. O cliente supõe que a função está incluída, e a equipe, que não está. Uma lista curta do que não será feito evita essa conversa no dia da entrega.

### Escolher objetivos que não podem ser medidos

"Melhorar o atendimento" não permite dizer se o sistema deu certo. Combine um indicador, o valor atual, o desejado e o prazo. Se ninguém souber o valor atual, medi-lo é a primeira tarefa.

## No dia a dia das empresas

**Pedido de um cliente importante.** Ele quer "um botão para exportar tudo". A pessoa de produto pergunta o que ele faz com o arquivo e descobre que ele o envia ao contador todo mês. Um envio automático mensal resolve melhor e atende a outros clientes.

**Função que ninguém usa.** Uma equipe mede o uso e descobre um relatório aberto duas vezes em um ano. Não havia objetivo registrado, e ninguém lembra quem pediu. Quando o "para quê" fica escrito, dá para decidir se a função sai do produto.

**Proposta comercial.** Antes de dar um preço, a empresa envia ao cliente um resumo com objetivo, usuários, o que está dentro, o que está fora e as suposições. Quando aparece uma divergência, ela é discutida antes do contrato.
