---
title: "Modelo conceitual: abordagem entidade-relacionamento"
summary: Como transformar a descrição de um negócio em entidades, atributos, relacionamentos e cardinalidades.
estimatedMinutes: 60
requires:
  - engenharia-de-requisitos-de-software/elicitacao
  - banco-de-dados-1/conceitos-basicos
references:
  - author: HEUSER, Carlos Alberto
    title: Projeto de banco de dados
    publisher: Bookman
    year: 2009
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
---

## Explicação

A dona de uma clínica veterinária descreve o que precisa:

> "Cada animal tem um tutor responsável, e um tutor pode ter vários animais. Atendo por consulta, sempre com um veterinário. Na consulta, podem ser feitos procedimentos, como vacina ou curativo, e quero saber a quantidade de cada um."

Antes de pensar em tabelas, você precisa confirmar que entendeu. A **abordagem entidade-relacionamento**, ou **ER**, é uma forma de desenhar o minimundo com poucos símbolos, que a dona da clínica consegue ler e corrigir.

### Entidades e atributos

Uma **entidade** é um conjunto de coisas do minimundo sobre as quais queremos guardar dados: TUTOR, ANIMAL, VETERINÁRIO, CONSULTA, PROCEDIMENTO. Cada elemento do conjunto é uma **ocorrência**: Miau é uma ocorrência de ANIMAL.

Um **atributo** é um dado associado a cada ocorrência. ANIMAL tem nome, espécie e data de nascimento. Os atributos variam:

| Tipo              | Significado                            | Exemplo                          |
| ----------------- | -------------------------------------- | -------------------------------- |
| **Simples**       | Não se divide em partes úteis          | espécie                          |
| **Composto**      | Tem partes com significado próprio     | endereço: rua, número, cidade    |
| **Multivalorado** | Pode ter vários valores por ocorrência | telefones do tutor               |
| **Derivado**      | Pode ser calculado a partir de outros  | idade, calculada pelo nascimento |

O **identificador** é o atributo, ou conjunto de atributos, que distingue uma ocorrência das demais. Nome não serve para ANIMAL, pois há muitos cães chamados Rex. Quando não há um identificador natural confiável, usa-se um código.

### Entidade ou atributo?

Espécie é atributo de ANIMAL ou uma entidade? Depende do que o negócio quer guardar. Se for apenas um texto, é atributo. Se a clínica quiser registrar a temperatura normal e as vacinas recomendadas de cada espécie, então espécie tem dados próprios e vira entidade. A pergunta que decide é: **preciso guardar algo sobre isso?**

### Relacionamentos

Um **relacionamento** é uma associação entre ocorrências de entidades. "Tutor possui animal" liga TUTOR e ANIMAL. Em um diagrama, entidades são retângulos e relacionamentos são losangos. Em texto, podemos escrever assim:

```text
[TUTOR] (1,1) ------ <possui> ------ (0,n) [ANIMAL]
```

Os pares entre parênteses são as **cardinalidades**: a quantidade mínima e a máxima de ocorrências associadas. Nesta matéria, usamos a convenção do livro de Heuser: o par escrito ao lado de uma entidade diz quantas ocorrências **dela** se ligam a **uma** ocorrência do outro lado.

- `(0,n)` ao lado de ANIMAL: um tutor possui de zero a vários animais.
- `(1,1)` ao lado de TUTOR: um animal tem no mínimo um e no máximo um tutor.

Atenção: outros livros, como o de Elmasri e Navathe, posicionam o par (mín, máx) do lado oposto. Ao ler um diagrama de outra pessoa, confira a convenção com uma frase que você já sabe ser verdadeira.

A cardinalidade mínima 0 indica participação **opcional**, e a mínima 1, **obrigatória**. A máxima define a classe do relacionamento:

- **1:1**: um veterinário tem um armário, e cada armário é de um só veterinário.
- **1:n**: um tutor possui vários animais, e cada animal é de um só tutor.
- **n:n**: uma consulta inclui vários procedimentos, e um procedimento aparece em várias consultas.

### Atributo de relacionamento

A dona da clínica quer a quantidade de cada procedimento na consulta. Onde fica esse dado? Não é da CONSULTA, pois cada procedimento tem a sua quantidade. Também não é do PROCEDIMENTO, pois ela muda a cada consulta. A quantidade pertence à **combinação** dos dois, ou seja, ao relacionamento:

```text
[CONSULTA] (0,n) ---- <inclui> ---- (0,n) [PROCEDIMENTO]
                         |
                     quantidade
```

### Construindo o modelo da clínica

Leia a descrição e procure os elementos:

1. **Substantivos** sobre os quais se guardam dados costumam ser entidades: tutor, animal, consulta, veterinário, procedimento.
2. **Verbos** que ligam substantivos costumam ser relacionamentos: possui, recebe, realiza, inclui.
3. **Quantificadores** como "cada", "um", "vários" e "sempre" dão as cardinalidades.

O resultado:

```text
[TUTOR]       (1,1) ---- <possui>  ---- (0,n) [ANIMAL]
[ANIMAL]      (1,1) ---- <recebe>  ---- (0,n) [CONSULTA]
[VETERINÁRIO] (1,1) ---- <realiza> ---- (0,n) [CONSULTA]
[CONSULTA]    (0,n) ---- <inclui>  ---- (0,n) [PROCEDIMENTO]   quantidade
```

Agora leia cada linha nos dois sentidos, em voz alta, para a dona da clínica: "um tutor pode estar cadastrado sem nenhum animal?". Se ela disser que não, a cardinalidade ao lado de ANIMAL muda para `(1,n)`. O texto original não respondia a isso. Descobrir perguntas assim é a principal utilidade do modelo.

### Outros recursos

**Entidade fraca.** Só faz sentido ligada a outra e depende dela para ser identificada. A DOSE número 2 de uma vacinação só é identificável junto com a vacinação: "a dose 2 de qual?".

**Autorrelacionamento.** Liga ocorrências da mesma entidade. Um veterinário supervisiona outros. Nesse caso, dê nome aos papéis: supervisor e supervisionado.

**Generalização e especialização.** PESSOA pode ser a entidade geral de TUTOR e VETERINÁRIO. A geral reúne o que é comum (nome, telefone), e cada especializada acrescenta o seu (registro profissional). Pergunte sempre duas coisas: toda pessoa precisa ser de algum dos tipos? Uma pessoa pode ser dos dois ao mesmo tempo? O veterinário que leva o próprio gato à clínica responde à segunda.

**Entidade associativa.** Quando o próprio relacionamento precisa se ligar a outra coisa, trate-o como entidade. Se cada procedimento feito em uma consulta puder gerar vários medicamentos aplicados, o par consulta e procedimento passa a ser uma entidade, como ATENDIMENTO.

## Erros comuns

### Colocar o código da outra entidade como atributo

Escrever `codigo_tutor` dentro de ANIMAL no modelo conceitual é adiantar uma decisão do modelo relacional. A ligação já está no relacionamento "possui". Repetir a informação deixa o diagrama redundante.

### Ler a cardinalidade do lado errado

Se você inverter `(1,1)` e `(0,n)` em "possui", o modelo dirá que cada tutor tem um só animal. Sempre monte a frase completa, partindo de **uma** ocorrência de um lado, e confira se ela faz sentido no negócio.

### Modelar o sistema em vez do negócio

RELATÓRIO, TELA e BOTÃO não são entidades da clínica. O nome da própria clínica também não será uma entidade se o sistema atender a uma só. Entidade é aquilo que tem várias ocorrências e dados a guardar.

### Tratar o presente como se fosse a história inteira

"Um animal tem um tutor" é verdade hoje. Se a clínica precisar saber quem era o tutor em uma consulta do ano passado, a relação é n:n ao longo do tempo, com data de início e de fim. Pergunte: "isso pode mudar? O valor antigo importa?".

## No dia a dia das empresas

**Validar com quem conhece o processo.** Antes de desenvolver o módulo de assinaturas, o time lê as cardinalidades em voz alta para a pessoa do financeiro. Ela conta que uma empresa pode ter duas assinaturas ativas. Uma frase evitou refazer o módulo.

**Notação diferente, mesma ideia.** Muitas ferramentas usam a notação "pé de galinha", com traços e forquilhas no lugar dos pares. Ela diz as mesmas coisas: mínimo e máximo de cada lado.

**Diagrama para quem chega.** Uma pessoa nova no time entende mais rápido um sistema com um diagrama das dez entidades principais do que lendo cem tabelas. Por isso o diagrama vale mesmo quando o sistema já existe.
