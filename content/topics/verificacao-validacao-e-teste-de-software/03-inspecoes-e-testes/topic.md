---
title: Inspeções e testes de software
summary: Como achar defeitos lendo o código e como escolher casos de teste por partição de equivalência, valor limite e cobertura.
estimatedMinutes: 70
requires:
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

Uma função calcula o frete: compras a partir de R$ 200 têm frete grátis, as demais pagam R$ 20, e valores negativos são recusados. Quantos testes são necessários? Testar todos os valores é impossível, e testar três ao acaso é pouco confiável. Há dois caminhos que se completam: ler com método, na **inspeção**, e executar casos escolhidos por um critério, no **teste**.

### Inspeção: achar defeitos sem executar

Uma **revisão** é o exame de um documento ou código por pessoas. Há vários graus de formalidade:

- **Revisão informal:** alguém pede a um colega que dê uma olhada.
- **_Walkthrough_:** quem escreveu conduz o grupo pelo material e explica.
- **Inspeção:** a forma mais rigorosa, com papéis definidos, preparação individual, lista de verificação e registro dos defeitos.

As etapas de uma inspeção costumam ser: planejamento, apresentação do material, preparação individual, reunião, correção pelo autor e acompanhamento. Na reunião, **registram-se** os defeitos, sem discutir ali como corrigi-los. O alvo é o produto, e nunca a pessoa que o escreveu.

Uma lista de verificação direciona o olhar:

| Categoria | Perguntas                                                              |
| --------- | ---------------------------------------------------------------------- |
| Dados     | Toda variável recebe valor antes do uso? Há risco de divisão por zero? |
| Decisões  | Os limites usam `<` ou `<=` conforme o requisito? Falta algum caso?    |
| Laços     | Terminam sempre? Funcionam com zero elementos?                         |
| Interface | Os parâmetros são passados na ordem e na unidade certas?               |
| Falhas    | O que acontece se o arquivo ou serviço não responder?                  |

A inspeção tem vantagens próprias. Ela funciona antes de existir código executável, inclusive em requisitos. Aponta diretamente o defeito, e não só o sintoma. E uma falha não esconde as outras. Mas ela não mostra bem problemas de desempenho, de integração ou de uso, que dependem de execução. Por isso, inspeção e teste se complementam.

Ferramentas de **análise estática** automatizam parte da leitura, como achar variáveis não usadas. Elas liberam as pessoas para examinar a lógica.

### Teste funcional: olhar pela especificação

No **teste funcional**, ou caixa-preta, os casos vêm do requisito, sem olhar o código.

**Partição de equivalência.** Divida as entradas em grupos que o programa deve tratar da mesma forma, as **classes**. Se um valor da classe funciona, espera-se que os outros também funcionem. Um representante de cada classe basta.

| Classe | Condição        | Válida? | Representante | Esperado |
| ------ | --------------- | ------- | ------------- | -------- |
| C1     | valor < 0       | não     | -50           | recusa   |
| C2     | 0 ≤ valor < 200 | sim     | 80            | frete 20 |
| C3     | valor ≥ 200     | sim     | 350           | frete 0  |

Não se esqueça das classes **inválidas**. Teste-as uma de cada vez: se uma entrada tiver dois problemas, a recusa causada por um esconde a falta de tratamento do outro.

**Análise de valor limite.** Enganos se concentram nas fronteiras entre classes, como trocar `>=` por `>`. Teste o valor em cada fronteira e o vizinho do outro lado. Com precisão de centavos:

| Fronteira     | Casos        | Esperado          |
| ------------- | ------------ | ----------------- |
| entre C1 e C2 | -0,01 e 0    | recusa; frete 20  |
| entre C2 e C3 | 199,99 e 200 | frete 20; frete 0 |

Em código, com uma função para conferir a recusa:

```python
def calcular_frete(valor):
    if valor < 0:
        raise ValueError("valor negativo")
    if valor >= 200:
        return 0
    return 20


def recusa(valor):
    try:
        calcular_frete(valor)
    except ValueError:
        return True
    return False


assert recusa(-0.01)
assert calcular_frete(0) == 20
assert calcular_frete(199.99) == 20
assert calcular_frete(200) == 0
print("limites conferidos")
```

Saída:

```text
limites conferidos
```

**Tabela de decisão.** Quando o resultado depende de uma combinação de condições, liste as combinações. Se clientes do clube também têm frete grátis:

| Cliente do clube | valor ≥ 200 | Frete |
| ---------------- | ----------- | ----- |
| sim              | sim         | 0     |
| sim              | não         | 0     |
| não              | sim         | 0     |
| não              | não         | 20    |

Com n condições de sim ou não, há 2ⁿ linhas. A tabela mostra combinações que o requisito esqueceu de definir.

### Teste estrutural: olhar pelo código

No **teste estrutural**, ou caixa-branca, usa-se o código para saber o que ainda não foi executado. Os critérios mais comuns são:

- **Cobertura de comandos:** cada instrução executa ao menos uma vez.
- **Cobertura de desvios:** cada decisão resulta ao menos uma vez em verdadeiro e uma em falso.

A diferença aparece neste exemplo:

```python
def preco_para_cliente(valor, clube):
    desconto = None
    if clube:
        desconto = 10
    return valor - desconto


print(preco_para_cliente(100, True))
```

Saída:

```text
90
```

Esse único teste executa **todos** os comandos: 100% de cobertura de comandos. Mas o caminho em que `clube` é falso nunca foi percorrido, e ele falha, porque `desconto` continua `None`. A cobertura de desvios exigiria o segundo teste e revelaria o defeito. Cobrir todos os desvios implica cobrir todos os comandos, e o contrário não vale.

Um critério ainda mais forte é a cobertura de **caminhos**, mas a quantidade explode: 10 decisões independentes em sequência geram 1.024 caminhos, e um laço pode gerar infinitos.

### O que a cobertura não diz

Cobertura mede o que foi **executado**, e não o que foi **conferido**. Um teste sem nenhum `assert` pode cobrir 100% do código e aceitar qualquer resultado. Também não aponta o que falta: se ninguém programou a recusa de valores negativos, não há linha descoberta para denunciar a ausência.

Uma ordem de trabalho que funciona bem:

1. Projete os casos a partir da especificação, com classes e limites.
2. Execute e meça a cobertura.
3. Para cada trecho descoberto, pergunte que situação do requisito ele representa e crie o caso que falta.

### Quão bons são os seus testes?

Uma forma de avaliar é introduzir defeitos de propósito, como trocar `>=` por `>`, e ver se algum teste falha. Cada versão alterada é um **mutante**. Se os testes o rejeitam, ele foi "morto". Se todos passam, falta um caso. Essa técnica se chama **teste de mutação**, e você vai praticá-la nos exercícios.

## Erros comuns

### Testar vários valores da mesma classe

Testar 300, 400 e 500 exercita três vezes a mesma regra e deixa a fronteira de fora. Troque dois deles por 199,99 e 200.

### Escolher o vizinho errado da fronteira

Para um limite em 200 com centavos, 199 não é o vizinho: é 199,99. Uma versão com `valor > 199` passaria pelos casos 199 e 200 e erraria em 199,50. O vizinho depende da precisão do dado: 1 para quantidades inteiras, 0,01 para dinheiro.

### Perseguir 100% de cobertura como objetivo

Quando o número vira meta, aparecem testes que chamam funções sem conferir nada. Use a cobertura para achar o que foi esquecido, e avalie os testes pelo que eles conseguem reprovar.

### Transformar a inspeção em julgamento

Comentários como "você sempre esquece isso" fazem as pessoas esconder o próprio código. Descreva o problema e o efeito: "com a lista vazia, esta linha divide por zero".

## No dia a dia das empresas

**Revisão de alterações.** Em muitas equipes, nenhuma mudança entra no projeto sem que outra pessoa a leia. Mudanças pequenas recebem comentários úteis. Mudanças enormes recebem um "parece bom", porque ninguém consegue lê-las com atenção.

**Relatório de cobertura na alteração.** A ferramenta mostra quais linhas novas não foram executadas pelos testes. A equipe olha para elas e decide: falta um caso importante ou é um trecho sem risco?

**Requisito inspecionado cedo.** Antes de programar uma regra de comissão, a equipe monta uma tabela de decisão com a área de vendas. Duas combinações não tinham resposta definida. A pergunta foi feita antes de existir código a refazer.
