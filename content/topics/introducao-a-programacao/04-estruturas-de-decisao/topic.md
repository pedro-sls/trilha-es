---
title: Estruturas de decisão
summary: Como usar expressões lógicas e os comandos if, elif e else para o programa escolher o que fazer.
estimatedMinutes: 45
requires:
  - introducao-a-programacao/entrada-e-saida
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: FORBELLONE, André Luiz Villar; EBERSPÄCHER, Henri Frederico
    title: "Lógica de programação: a construção de algoritmos e estruturas de dados"
    publisher: Makron Books
    year: 2005
  - author: LOPES, Anita; GARCIA, Guto
    title: "Introdução à programação: 500 algoritmos resolvidos"
    publisher: Campus
    year: 2002
---

## Explicação

Um cinema cobra 30 reais por ingresso. Estudantes pagam metade, e quem tem menos de 12 anos também. Até aqui, seus programas executavam sempre as mesmas linhas. Agora o cálculo depende de quem está comprando: o programa precisa fazer uma pergunta e seguir por caminhos diferentes conforme a resposta.

### Perguntas com resposta verdadeira ou falsa

Uma pergunta desse tipo é escrita como uma **expressão lógica**, isto é, uma expressão cujo resultado é `True` (verdadeiro) ou `False` (falso). As mais simples comparam dois valores com **operadores relacionais**:

| Operador | Significado      | Exemplo  | Resultado |
| -------- | ---------------- | -------- | --------- |
| `==`     | igual a          | `5 == 5` | `True`    |
| `!=`     | diferente de     | `5 != 5` | `False`   |
| `<`      | menor que        | `3 < 5`  | `True`    |
| `<=`     | menor ou igual a | `5 <= 5` | `True`    |
| `>`      | maior que        | `3 > 5`  | `False`   |
| `>=`     | maior ou igual a | `3 >= 5` | `False`   |

Não confunda `=` com `==`. O primeiro guarda um valor; o segundo pergunta se dois valores são iguais.

### if e else

O comando `if` executa um bloco de linhas somente quando a condição é verdadeira. O `else`, opcional, traz o bloco para o caso contrário:

```python
idade = 10

if idade < 12:
    preco = 15
else:
    preco = 30

print(f"Ingresso: R$ {preco}")
```

Saída:

```text
Ingresso: R$ 15
```

A linha da condição termina com dois-pontos. As linhas do bloco ficam recuadas, e esse recuo, a **indentação**, faz parte da linguagem: é ele que informa ao Python onde o bloco começa e termina. O padrão são quatro espaços. O `print` está sem recuo, portanto não pertence a nenhum dos blocos e executa sempre.

### Combinando condições

A regra completa também inclui estudantes. Para juntar perguntas, use os **operadores lógicos**:

- `a and b` é verdadeiro somente quando as duas partes são verdadeiras.
- `a or b` é verdadeiro quando pelo menos uma das partes é verdadeira.
- `not a` inverte o valor: o que era verdadeiro vira falso, e vice-versa.

```python
idade = 20
estudante = input("Estudante (s/n)? ") == "s"

if idade < 12 or estudante:
    preco = 15
else:
    preco = 30

print(f"Ingresso: R$ {preco}")
```

```text
Estudante (s/n)? s
Ingresso: R$ 15
```

A variável `estudante` guarda o próprio resultado da comparação, um valor do tipo `bool`. Por isso ela pode ser usada diretamente na condição, sem escrever `estudante == True`.

Quando `not`, `and` e `or` aparecem juntos, o Python avalia primeiro `not`, depois `and` e por último `or`. Se houver mistura, coloque parênteses para que ninguém precise lembrar disso.

O Python avalia as partes da esquerda para a direita e para assim que a resposta estiver definida. Em `quantidade > 0 and total / quantidade > 50`, se a quantidade for 0, a primeira parte já é falsa, e a divisão por zero, que causaria um erro, nem chega a ser feita. Por isso, coloque primeiro a condição que protege a outra.

Para testar se um valor está em um intervalo, o Python permite encadear comparações como na matemática: `0 <= nota <= 10`.

### Mais de dois caminhos

Suponha que o frete dependa do peso: até 1 kg custa 10 reais, até 5 kg custa 18, e acima disso custa 30. O comando `elif`, abreviação de "else if", testa uma nova condição quando as anteriores falharam:

```python
peso = 3.2

if peso <= 1:
    frete = 10
elif peso <= 5:
    frete = 18
else:
    frete = 30

print(frete)
```

Saída:

```text
18
```

As condições são avaliadas de cima para baixo, e **somente o primeiro bloco cuja condição for verdadeira é executado**. Os demais são ignorados. Isso traz duas consequências:

- O segundo teste não precisa dizer `peso > 1 and peso <= 5`. Se a execução chegou ali, o peso já é maior que 1.
- A ordem importa. Se `peso <= 5` viesse primeiro, um pacote de 500 gramas pagaria 18, e o bloco dos 10 reais nunca seria executado.

### Decisões dentro de decisões

Um bloco pode conter outro `if`. É um **if aninhado**, útil quando a segunda pergunta só faz sentido depois da primeira:

```python
senha_correta = True
conta_bloqueada = True

if senha_correta:
    if conta_bloqueada:
        print("Procure o suporte")
    else:
        print("Acesso liberado")
else:
    print("Senha incorreta")
```

Saída:

```text
Procure o suporte
```

Cada `else` pertence ao `if` que tem o mesmo recuo. Se os níveis começarem a se acumular, veja se dois deles podem virar uma única condição com `and` ou uma sequência de `elif`.

### O que testar

Cada caminho precisa ser executado ao menos uma vez nos seus testes. Verifique também os valores de fronteira, porque é neles que se troca `<` por `<=`. No exemplo do frete, teste 1 e 5 exatos, além de um valor dentro de cada faixa.

## Erros comuns

### Usar = no lugar de ==

```python
if idade = 18:
    print("Primeira habilitação")
```

O Python aponta um erro de sintaxe e não executa nada, porque uma atribuição não é uma pergunta. Escreva `if idade == 18:`.

### Comparar com vários valores usando um só ==

```python
dia = "segunda"
if dia == "sábado" or "domingo":
    print("Fim de semana")
```

A saída está errada:

```text
Fim de semana
```

O Python entende `(dia == "sábado") or ("domingo")`. Um texto não vazio, sozinho em uma condição, conta como verdadeiro, então o bloco sempre executa. Cada lado do `or` precisa ser uma pergunta completa:

```python
dia = "segunda"
if dia == "sábado" or dia == "domingo":
    print("Fim de semana")
```

### Usar vários if quando só um caminho deveria valer

```python
nota = 95
if nota >= 90:
    print("Excelente")
if nota >= 70:
    print("Bom")
```

São duas decisões independentes, e as duas condições são verdadeiras:

```text
Excelente
Bom
```

Para que só a primeira faixa atendida valha, troque o segundo `if` por `elif`.

### Colocar a faixa mais ampla primeiro

```python
nota = 95
if nota >= 70:
    print("Bom")
elif nota >= 90:
    print("Excelente")
```

Toda nota a partir de 90 também é maior ou igual a 70, e por isso o segundo bloco nunca é alcançado:

```text
Bom
```

Comece pela condição mais restritiva, `nota >= 90`.

### Esquecer a indentação ou os dois-pontos

```python
if nota >= 70:
print("Bom")
```

O Python informa um `IndentationError`, pois esperava um bloco recuado depois do `if`. Recue o `print` com quatro espaços. Se faltarem os dois-pontos no fim da condição, o resultado é um `SyntaxError`.

## No dia a dia das empresas

**Permissões de acesso.** Antes de excluir um registro, o servidor verifica algo como `if usuario_ativo and (eh_administrador or eh_dono_do_registro)`. Um `or` no lugar de um `and` deixaria pessoas apagarem dados alheios. Por isso essas condições costumam ter um teste automático para cada combinação relevante.

**Regras de negócio com faixas.** Frete, desconto e juros por atraso são sequências de `if` e `elif`. As dúvidas que o time leva a quem definiu a regra quase sempre estão nas fronteiras: um pedido de exatamente 200 reais ganha frete grátis ou não? A resposta decide entre `>` e `>=`.

**Recusar cedo.** É comum que o código comece testando os casos inválidos, como quantidade zero ou cupom vencido, e encerre a operação com uma mensagem específica. O restante do código pode então contar com dados válidos, sem uma pilha de decisões aninhadas.
