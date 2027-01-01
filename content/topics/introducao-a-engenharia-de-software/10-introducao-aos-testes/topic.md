---
title: "Qualidade de software: introdução aos testes"
summary: O que é qualidade de software, o que os testes podem e não podem mostrar e como escolher bons casos de teste.
estimatedMinutes: 55
requires:
  - introducao-a-engenharia-de-software/requisitos-de-software
  - introducao-a-engenharia-de-software/codificacao
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
---

## Explicação

Um cinema dá meia-entrada a menores de 12 anos e a pessoas com 60 anos ou mais. Uma colega programa a regra, testa com 8, 30 e 70 anos, vê que tudo funciona e entrega. No sábado, um cliente de 60 anos paga inteira. O código tinha `idade > 60`. Três testes passaram, e o defeito estava justamente na idade que ninguém experimentou.

Testar bem é, em grande parte, **escolher** o que testar.

### Qualidade

Um software tem **qualidade** quando atende aos requisitos e às necessidades de quem usa. Isso envolve muito mais do que a ausência de defeitos: fazer o que é preciso, responder em tempo adequado, ser fácil de usar, proteger os dados e poder ser alterado sem sofrimento. Parte disso o usuário percebe (**qualidade externa**), e parte só a equipe vê no código (**qualidade interna**). A interna fraca acaba aparecendo do lado de fora, em forma de defeitos e lentidão nas mudanças.

Testar é uma das formas de avaliar a qualidade. Revisões, padrões de código e conversas com usuários são outras.

### Engano, defeito e falha

Três palavras que se confundem na conversa têm sentidos distintos em testes:

| Termo       | Significado                                  | No cinema                              |
| ----------- | -------------------------------------------- | -------------------------------------- |
| **Engano**  | A ação humana que produz algo incorreto      | A pessoa pensou "maior que 60"         |
| **Defeito** | O problema gravado no código ou no documento | `idade > 60` no lugar de `idade >= 60` |
| **Falha**   | O comportamento incorreto observado          | O cliente de 60 anos paga inteira      |

O defeito pode ficar anos escondido, até que alguém use o sistema nas condições que o revelam. Por isso, testes conseguem mostrar a **presença** de defeitos, mas não provar que não há mais nenhum.

### Por que não testar tudo

Um formulário com 5 campos, cada um com 10 valores possíveis, tem $$10^5 = 100\,000$$ combinações. Com campos de texto livre, o número é praticamente ilimitado. É preciso selecionar poucos casos com boa chance de revelar problemas. Duas técnicas simples resolvem muita coisa.

**Classes de equivalência.** Divida as entradas em grupos que o sistema deve tratar da mesma forma e teste ao menos um valor de cada:

| Classe         | Exemplo | Resultado esperado |
| -------------- | ------- | ------------------ |
| Menor de 12    | 8       | meia               |
| De 12 a 59     | 30      | inteira            |
| 60 ou mais     | 70      | meia               |
| Idade inválida | -1      | recusar            |

**Valores-limite.** Os enganos se concentram nas fronteiras, como `>` no lugar de `>=`. Teste os valores dos dois lados de cada uma:

| Fronteira | Valores a testar | Esperado      |
| --------- | ---------------- | ------------- |
| 0         | -1 e 0           | recusar, meia |
| 12        | 11 e 12          | meia, inteira |
| 60        | 59 e 60          | inteira, meia |

O caso do 60 teria revelado o defeito.

### Caso de teste

Um **caso de teste** informa a situação inicial, a entrada e o **resultado esperado**. O esperado vem do requisito e é definido antes de executar. Se você rodar o programa e copiar a saída como resposta certa, o teste só confirmará o que o código já faz, com defeito e tudo.

### Testes automáticos

Um teste pode ser um pequeno programa que executa outro e confere a resposta. Em Python, `assert` interrompe a execução se a condição for falsa:

```python
def paga_meia(idade):
    return idade < 12 or idade > 60


assert paga_meia(11) == True
assert paga_meia(12) == False
assert paga_meia(59) == False
assert paga_meia(60) == True, "60 anos deveria pagar meia"
```

O último teste falha:

```text
AssertionError: 60 anos deveria pagar meia
```

Com `idade >= 60`, os quatro passam. Esses testes ficam guardados com o código e são executados a cada alteração. Quando algo que funcionava deixa de funcionar por causa de uma mudança, temos uma **regressão**, e testes automáticos existem em boa parte para detectá-la. Projetos reais usam ferramentas que localizam e executam todos os testes, como o `pytest`, em Python.

### Níveis de teste

| Nível          | O que verifica                          | Exemplo                                                |
| -------------- | --------------------------------------- | ------------------------------------------------------ |
| **Unidade**    | Uma parte pequena, isolada              | A função `paga_meia`                                   |
| **Integração** | Partes trabalhando juntas               | A venda grava o ingresso no banco com o preço certo    |
| **Sistema**    | O sistema completo, como o usuário o vê | Comprar um ingresso pelo site, do começo ao fim        |
| **Aceitação**  | Se atende a quem pediu                  | A gerente do cinema vende ingressos em um dia de teste |

Testes de unidade são rápidos e apontam o lugar do problema. Testes de sistema são mais lentos e sensíveis a mudanças na tela, mas verificam o conjunto. Uma recomendação conhecida, a **pirâmide de testes**, sugere muitos de unidade, uma quantidade menor de integração e poucos de sistema.

### Teste manual também conta

Nem tudo compensa automatizar. No **teste exploratório**, uma pessoa usa o sistema com um objetivo e segue pistas: "e se eu voltar a página durante o pagamento?". Ela encontra situações que ninguém previu. O que for repetido a cada versão é candidato à automação, para liberar tempo para esse tipo de investigação.

## Erros comuns

### Testar só o caminho em que tudo dá certo

Quem programou tende a usar o sistema do jeito esperado. Inclua entradas vazias, valores nos limites, dados inválidos e serviços fora do ar. É ali que o usuário vai esbarrar.

### Confiar no número de testes

Vinte testes com idades de 20 a 39 exercitam a mesma classe e não olham nenhuma fronteira. Os seis valores-limite da tabela valem mais. Pergunte que defeito cada teste conseguiria revelar.

### Concluir que não há defeitos porque tudo passou

Os testes da colega passaram, e o defeito estava lá. O resultado diz apenas que **aqueles** casos funcionam. Fale em confiança, e não em garantia.

### Alterar o teste para ele passar

O teste falhou, e alguém trocou o resultado esperado. Às vezes é o certo, porque a regra mudou. Antes, volte ao requisito e descubra quem está errado, o teste ou o código.

## No dia a dia das empresas

**Defeito vira teste.** Um cliente relata um erro. A pessoa escreve primeiro um teste que o reproduz, vê o teste falhar, corrige o código e vê o teste passar. Se alguém reintroduzir o problema, a equipe saberá antes do cliente.

**Relato que ajuda.** "Não funciona" não leva a lugar nenhum. Um bom registro traz os passos, o resultado esperado, o obtido e o ambiente: "Comprar ingresso para 60 anos no aplicativo; esperado, meia; obtido, inteira."

**Quanto testar.** O cálculo do pagamento recebe muitos testes, e a página com o endereço do cinema recebe uma conferência rápida. O esforço acompanha o tamanho do prejuízo e a chance de erro.
