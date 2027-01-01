---
title: Derivação do modelo lógico a partir do conceitual
summary: Regras para transformar entidades e relacionamentos em tabelas e chaves sem perder informação.
estimatedMinutes: 55
requires:
  - banco-de-dados-1/modelo-entidade-relacionamento
  - banco-de-dados-1/modelo-relacional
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

O diagrama da clínica foi aprovado. Agora é preciso criar tabelas, mas o modelo relacional não tem losangos: só tem tabelas e valores. Onde vai parar o relacionamento "tutor possui animal"? Há três lugares possíveis: uma coluna em `animal`, uma coluna em `tutor` ou uma tabela nova. Só um deles é uma boa escolha, e existe uma regra para encontrá-lo.

Partiremos deste modelo, em que o par ao lado de uma entidade conta as ocorrências dela:

```text
[TUTOR]       (1,1) ---- <possui>  ---- (0,n) [ANIMAL]
[ANIMAL]      (1,1) ---- <recebe>  ---- (0,n) [CONSULTA]
[VETERINÁRIO] (1,1) ---- <realiza> ---- (0,n) [CONSULTA]
[CONSULTA]    (0,n) ---- <inclui>  ---- (0,n) [PROCEDIMENTO]   quantidade
```

### Passo 1: cada entidade vira uma tabela

Os atributos simples viram colunas, e o identificador vira a chave primária. Os outros tipos de atributo exigem decisão:

- **Composto:** crie uma coluna para cada parte útil. Endereço vira `rua`, `numero` e `cidade`.
- **Derivado:** em geral, não vira coluna. A idade é calculada pelo nascimento.
- **Multivalorado:** vira uma tabela própria, ligada à principal.

```text
telefone_tutor (codigo_tutor, numero)
  PK: codigo_tutor, numero
  FK: codigo_tutor referencia tutor
```

Criar `telefone1`, `telefone2` e `telefone3` só se justifica quando a quantidade é pequena, fixa e cada posição tem um significado, como "celular" e "emergência".

### Passo 2: relacionamento 1:n vira coluna no lado n

A chave do lado 1 entra como chave estrangeira na tabela do lado n:

```text
animal (codigo, nome, especie, nascimento?, codigo_tutor)
  PK: codigo
  FK: codigo_tutor referencia tutor
```

Por que no lado n? Cada animal tem um único tutor, então uma coluna basta. No lado oposto, cada tutor precisaria de uma lista de animais, e uma célula não guarda listas.

A cardinalidade **mínima** do lado 1 define se a coluna aceita nulo. Com `(1,1)`, todo animal tem tutor, e a coluna é obrigatória. Se fosse `(0,1)`, permitindo animais resgatados sem tutor, ela aceitaria nulo.

Atributos do relacionamento 1:n acompanham a chave estrangeira. Se "possui" tivesse a data de adoção, `data_adocao` ficaria em `animal`.

### Passo 3: relacionamento n:n vira tabela

Uma consulta tem vários procedimentos, e um procedimento aparece em várias consultas. Nenhum dos lados comporta uma coluna só. A solução é uma tabela cujas linhas são os pares:

```text
item_consulta (codigo_consulta, codigo_procedimento, quantidade)
  PK: codigo_consulta, codigo_procedimento
  FK: codigo_consulta referencia consulta
  FK: codigo_procedimento referencia procedimento
```

O atributo `quantidade`, que era do relacionamento, encontra seu lugar. A chave primária composta impede que o mesmo procedimento apareça duas vezes na mesma consulta. Se isso puder acontecer, o par não serve como chave, e é preciso acrescentar algo, como um número sequencial do item.

### Passo 4: relacionamento 1:1

Depende da participação mínima dos lados:

| Caso                       | Exemplo                                                                     | Solução habitual                                         |
| -------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------- |
| Obrigatório nos dois lados | Pedido e nota fiscal, se um não existe sem a outra                          | Uma só tabela                                            |
| Opcional em um lado        | Nem todo funcionário tem carro da empresa, e todo carro é de um funcionário | Chave estrangeira **única** no lado obrigatório, `carro` |
| Opcional nos dois          | Funcionário e vaga de garagem                                               | Chave estrangeira única em um dos lados, aceitando nulo  |

A palavra **única** é essencial. Sem ela, dois carros poderiam apontar para o mesmo funcionário, e o relacionamento seria 1:n.

### Passo 5: entidades fracas e autorrelacionamentos

Na entidade fraca, a chave da entidade da qual ela depende faz parte da chave primária:

```text
dose (codigo_vacinacao, numero, data)
  PK: codigo_vacinacao, numero
  FK: codigo_vacinacao referencia vacinacao
```

No autorrelacionamento 1:n, a chave estrangeira aponta para a própria tabela. O nome da coluna deve dizer o papel:

```text
veterinario (codigo, nome, crmv, codigo_supervisor?)
  PK: codigo
  FK: codigo_supervisor referencia veterinario
```

A coluna aceita nulo, pois alguém no topo não tem supervisor.

### Passo 6: generalização

PESSOA se especializa em TUTOR e VETERINÁRIO. Há três estratégias:

1. **Uma tabela para tudo.** `pessoa (codigo, nome, tipo, crmv?, telefone_emergencia?)`. As consultas são simples, mas sobram nulos, e o SGBD precisa de regras extras para exigir `crmv` só de veterinários.
2. **Uma tabela para cada entidade.** `pessoa` guarda o comum, e `veterinario (codigo_pessoa, crmv)` guarda o específico, com `codigo_pessoa` como chave primária e estrangeira ao mesmo tempo. Não há nulos, mas ler tudo exige junção.
3. **Uma tabela só para cada especializada.** `tutor` e `veterinario` repetem as colunas comuns. Serve quando toda pessoa é de algum dos tipos. Quem é dos dois tipos fica com dados repetidos.

Quando os tipos quase não têm atributos próprios, a primeira costuma bastar. Quando têm muitos ou quando uma pessoa pode ser dos dois tipos, a segunda é mais adequada.

### O resultado

```text
tutor         (codigo, nome, cpf)                                  PK: codigo
animal        (codigo, nome, especie, nascimento?, codigo_tutor)   PK: codigo
veterinario   (codigo, nome, crmv)                                 PK: codigo
consulta      (codigo, data, codigo_animal, codigo_veterinario)    PK: codigo
procedimento  (codigo, descricao, preco)                           PK: codigo
item_consulta (codigo_consulta, codigo_procedimento, quantidade)   PK: as duas primeiras
```

Cinco entidades viraram cinco tabelas, três relacionamentos 1:n viraram três colunas, e o relacionamento n:n virou uma tabela. Fazer essa contagem no fim é um bom teste para saber se algo ficou para trás.

### O que a derivação não garante

Se o modelo dissesse que todo tutor tem **ao menos um** animal, `(1,n)`, nenhuma chave estrangeira garantiria isso. O SGBD permitiria cadastrar um tutor sem animais. Regras assim exigem outros recursos, como código executado dentro de uma transação. Anote-as, para que não se percam entre o diagrama e as tabelas.

## Erros comuns

### Pôr a chave estrangeira do lado errado

Com `codigo_animal` em `tutor`, cada tutor só poderia ter um animal. Para registrar o segundo, alguém repetiria a linha do tutor. Pergunte: "de qual lado cada linha aponta para no máximo um?". É ali que a coluna fica.

### Criar tabela para todo relacionamento

Uma tabela `possui (codigo_tutor, codigo_animal)` para um relacionamento 1:n funciona, mas acrescenta uma junção a cada consulta sem trazer vantagem. Reserve-a para casos especiais, como quando pouquíssimas ocorrências participam da ligação.

### Usar só uma das chaves na tabela do n:n

Se a chave primária de `item_consulta` for apenas `codigo_consulta`, cada consulta terá no máximo um procedimento. O n:n virou 1:n sem ninguém perceber.

### Esquecer a unicidade no 1:1

A chave estrangeira sozinha permite repetição. Declare a coluna como única, ou o SGBD aceitará dois carros para o mesmo funcionário.

## No dia a dia das empresas

**Etiquetas em produtos.** "Um produto pode ter várias etiquetas" chega como pedido simples. Alguém sugere uma coluna de texto com os nomes separados por vírgula. O time prefere a tabela `produto_etiqueta`, porque contar produtos por etiqueta e renomear uma etiqueta ficam fáceis.

**A regra que mudou de 1:n para n:n.** O sistema permitia um responsável por tarefa, em uma coluna. O cliente agora quer vários. O time cria a tabela de ligação, copia os responsáveis atuais para ela, adapta o código e só então remove a coluna antiga.

**Frameworks que geram tabelas.** Muitas bibliotecas criam as tabelas a partir de classes. As decisões são as mesmas deste tópico, só que escondidas em opções de configuração. Quem conhece as regras confere se a ferramenta escolheu bem.
