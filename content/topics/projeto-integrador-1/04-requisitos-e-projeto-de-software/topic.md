---
title: Elicitação de requisitos e projeto de software
summary: Como transformar conversas e observações em requisitos verificáveis, histórias com critérios de aceite e um primeiro projeto do sistema.
estimatedMinutes: 60
requires:
  - engenharia-de-requisitos-de-software/elicitacao
  - projeto-integrador-1/problemas-de-relevancia-social
references:
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Análise e design orientados a objetos para sistemas de informação"
    publisher: "Elsevier"
    year: 2014
  - author: "SOMMERVILLE, Ian"
    title: "Engenharia de software"
    publisher: "Pearson"
    year: 2019
  - author: "PRESSMAN, Roger S.; MAXIM, Bruce R."
    title: "Engenharia de software: uma abordagem profissional"
    publisher: "AMGH"
    year: 2016
---

## Explicação

Rosa diz: "preciso que o sistema avise quem está atrasado". Caio entende um e-mail automático. Bia entende uma lista na tela. Rosa imaginava o nome em vermelho, como faz no caderno. Os três ouviram a mesma frase. **Elicitar requisitos** é descobrir, com as pessoas e com o contexto, o que o sistema deve fazer e sob quais condições, até que essas imagens coincidam.

### Tipos de requisito

- **Funcional:** o que o sistema faz. "Registrar a devolução de um livro."
- **Não funcional:** qualidade ou restrição. "Registrar um empréstimo sem internet."
- **Regra de negócio:** norma do domínio, que existe mesmo sem software. "Cada leitor pode ter até 2 livros ao mesmo tempo."

A regra precisa vir de quem responde por ela. Se a equipe inventa o limite de 2 livros, está decidindo pela biblioteca.

### Fontes, e não só entrevista

Observe um empréstimo real, leia o caderno, converse com quem registra e com quem empresta. O caderno pode mostrar algo que ninguém citou, como anotações de "livro danificado". Pergunte sempre pelos casos difíceis: e se o leitor perdeu o livro? E se devolveu outro exemplar?

### De frase vaga a requisito verificável

| Dito na conversa      | Pergunta da equipe                       | Requisito                                                                       |
| --------------------- | ---------------------------------------- | ------------------------------------------------------------------------------- |
| "Tem que ser rápido"  | Rápido em qual tarefa? Quanto leva hoje? | Localizar um livro pelo título em até 30 segundos, em 9 de 10 tentativas        |
| "Avisar quem atrasou" | Avisar quem? Onde? Quando?               | Mostrar às voluntárias a lista de empréstimos com prazo vencido                 |
| "Ser fácil"           | Fácil para quem? Qual tarefa?            | Uma voluntária nova registra um empréstimo sem ajuda após 10 minutos de prática |

Um requisito é **verificável** quando duas pessoas conseguem concordar se foi atendido.

### Histórias e critérios de aceite

Uma **história de usuário** resume quem quer o quê e para quê:

> Como voluntária, quero registrar uma devolução para que o livro volte a ficar disponível.

A história é um lembrete para conversar. Os **critérios de aceite** dizem quando ela está pronta:

```text
Dado que o livro "Vidas Secas" está emprestado a Ana
Quando a voluntária registra a devolução
Então o livro aparece como disponível
E o empréstimo guarda a data da devolução

Dado que o livro já está disponível
Quando a voluntária tenta registrar a devolução
Então o sistema informa que não há empréstimo aberto
```

O segundo cenário trata o caso que costuma ser esquecido.

### Do requisito ao projeto

**Projeto de software** (_design_) é decidir como o sistema será organizado para atender aos requisitos. Comece pelos conceitos do domínio:

- **Livro:** obra com título e autor.
- **Exemplar:** cópia física na estante.
- **Leitor:** pessoa que toma emprestado.
- **Empréstimo:** liga um exemplar a um leitor, com data de saída, prazo e devolução.

Separar livro e exemplar resolve uma situação observada: a biblioteca tem três cópias de "Vidas Secas". Se só existisse "livro", emprestar uma delas deixaria as três indisponíveis.

Em seguida, distribua responsabilidades em camadas:

| Parte        | Responsabilidade          | Exemplo                                  |
| ------------ | ------------------------- | ---------------------------------------- |
| Interface    | Mostrar e receber dados   | Tela de devolução                        |
| Regras       | Decidir o que é permitido | Leitor com 2 livros não pode levar outro |
| Persistência | Guardar e buscar          | Consulta de empréstimos abertos          |

Com a regra em um lugar só, mudar o limite de 2 para 3 exige uma alteração, e não uma busca por todas as telas.

### Rastrear para não se perder

Ligue cada requisito à origem, à tarefa e ao teste:

| Requisito                   | Origem              | História | Teste                                     |
| --------------------------- | ------------------- | -------- | ----------------------------------------- |
| R1. Até 2 livros por leitor | Rosa, ata de 05/04  | H3       | Terceiro empréstimo é recusado            |
| R2. Lista de atrasados      | Observação de 12/04 | H5       | Prazo de ontem aparece; prazo de hoje não |

Se um requisito não tem origem, pergunte por que ele existe. Se não tem teste, ainda não está claro.

### Mudanças

O requisito vai mudar, e isso é esperado. Ao receber um pedido, registre o motivo, avalie o efeito sobre prazo e outras partes e decida com o parceiro o que entra e o que sai. Aceitar tudo sem retirar nada é prometer um tempo que não existe.

## Erros comuns

### Anotar a solução como se fosse a necessidade

"Quero um botão vermelho" é um pedido. Pergunte o que a pessoa faria com ele. Talvez a necessidade seja perceber um atraso, e a cor sozinha exclua quem é daltônico.

### Esconder decisões em palavras vagas

"Intuitivo", "robusto" e "adequado" não podem ser testados. Troque-as por uma tarefa, uma condição e uma medida.

### Especificar apenas o caminho feliz

Livro perdido, nome repetido, clique duplo e falta de energia acontecem. Para cada história, pergunte "o que pode dar errado?" e escolha os casos importantes.

### Desenhar o sistema inteiro antes de testar uma parte

Um modelo completo feito na semana 3 estará errado em pontos que só o uso revela. Projete o suficiente para o próximo ciclo, deixando claras as decisões difíceis de mudar, como a separação entre livro e exemplar.

## No dia a dia das empresas

**Refinamento.** Antes de iniciar uma tarefa, desenvolvimento, produto e testes conversam sobre exemplos. Quinze minutos discutindo "e se o cliente tiver dois endereços?" podem evitar dias de retrabalho.

**Aceite da entrega.** Quando os critérios foram escritos antes, a revisão compara o sistema com o combinado. Sem eles, a conversa vira "eu achei que teria".
