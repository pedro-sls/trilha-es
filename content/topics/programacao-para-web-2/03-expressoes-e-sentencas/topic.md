---
title: Expressões e sentenças
summary: Comparar com ===, combinar condições, escolher valores padrão e controlar o fluxo com if, switch, laços e try.
estimatedMinutes: 50
requires:
  - programacao-para-web-2/introducao-ao-javascript
  - introducao-a-programacao/estruturas-de-repeticao
references:
  - author: FREEMAN, Eric T.; ROBSON, Elisabeth
    title: Use a cabeça! Programação JavaScript
    publisher: Alta Books
    year: 2016
  - author: HAVERBEKE, Marijn
    title: "Eloquent JavaScript: a modern introduction to programming"
    publisher: No Starch Press
    year: 2018
  - author: SILVA, Maurício Samy
    title: "JavaScript: guia do programador"
    publisher: Novatec
    year: 2010
---

## Explicação

O vendedor configurou desconto **zero** para um cliente, mas o sistema aplicou os 10% padrão. A linha responsável era `const desconto = configurado || 10;`. Ela parece dizer "use o configurado ou, se não houver, 10". O problema está em como o JavaScript avalia essa expressão.

### Expressão e sentença

Uma **expressão** é um trecho que produz um valor: `2 + 3`, `idade >= 18`, `calcular(4)`. Uma **sentença** (ou instrução) é um comando completo que faz algo: declarar uma variável, decidir, repetir. Sentenças costumam conter expressões:

```javascript
const idade = 20;
if (idade >= 18) {
  console.log("Entrada liberada");
}
```

```text
Entrada liberada
```

Aqui, `idade >= 18` é a expressão, e o `if` inteiro é uma sentença. A diferença é prática: onde a linguagem espera um valor, como dentro de `${ }`, só cabem expressões. Você não pode colocar um `if` ali.

### Comparar: use ===

O JavaScript tem dois operadores de igualdade. O `===` compara valor **e** tipo. O `==` converte os tipos antes de comparar, com regras que surpreendem:

```javascript
console.log(5 === "5");
console.log(5 == "5");
console.log(0 == "");
```

```text
false
true
true
```

Use sempre `===` e o seu contrário, `!==`. Para comparar objetos, `===` só é verdadeiro se for **o mesmo** objeto, e não um com conteúdo igual.

### Valores que contam como falsos

Em uma condição, qualquer valor é convertido para verdadeiro ou falso. Os que viram falso são chamados de **falsy**: `false`, `0`, `""`, `null`, `undefined` e `NaN` (além de alguns casos raros, como o zero negativo e o zero do tipo `bigint`). Os outros contam como verdadeiros, inclusive a lista vazia `[]`, o objeto vazio `{}` e o texto `"0"`.

```javascript
const nome = "";
if (nome) {
  console.log("Nome preenchido");
} else {
  console.log("Nome vazio");
}
```

```text
Nome vazio
```

### Combinar condições

`&&` é o "e", `||` é o "ou" e `!` é a negação. Os dois primeiros não devolvem necessariamente `true` ou `false`: eles devolvem **um dos operandos** e param assim que o resultado está decidido.

- `a && b` devolve `a` se `a` for falsy; senão, devolve `b`.
- `a || b` devolve `a` se `a` for verdadeiro; senão, devolve `b`.

Agora o caso do desconto fica claro. Com `configurado` igual a 0, que é falsy, `0 || 10` devolve 10. O operador certo é `??`, que só passa para o segundo valor se o primeiro for `null` ou `undefined`:

```javascript
const configurado = 0;
console.log(configurado || 10);
console.log(configurado ?? 10);
```

```text
10
0
```

Use `??` para **valor padrão**. Deixe `||` para condições.

### O operador condicional

`condição ? valorSeVerdadeiro : valorSeFalso` é uma expressão, portanto cabe em um template ou em uma atribuição:

```javascript
const itens = 1;
console.log(`${itens} ${itens === 1 ? "item" : "itens"}`);
```

```text
1 item
```

Serve para escolhas curtas. Quando houver um condicional dentro de outro, prefira `if`.

### Decidir com if e switch

`if`, `else if` e `else` funcionam como em Python, com parênteses na condição e chaves nos blocos. O `switch` compara um valor com várias opções, usando a mesma regra do `===`:

```javascript
const situacao = "enviado";
switch (situacao) {
  case "pago":
    console.log("Separando os produtos");
    break;
  case "enviado":
  case "em rota":
    console.log("A caminho");
    break;
  default:
    console.log("Situação desconhecida");
}
```

```text
A caminho
```

O `break` encerra o `switch`. Sem ele, a execução **continua no caso seguinte**. Isso é útil para agrupar casos, como em `enviado` e `em rota`, mas costuma ser esquecimento.

### Repetir

O `while` é igual ao que você conhece. O `for` clássico reúne em uma linha o início, a condição e a atualização:

```javascript
for (let i = 1; i <= 3; i++) {
  console.log(i * 10);
}
```

```text
10
20
30
```

`i++` soma 1 a `i`. A ordem é: executa `let i = 1` uma vez; testa `i <= 3`; executa o bloco; faz `i++`; volta ao teste.

Para percorrer os valores de uma lista, use `for...of`, que dispensa o contador:

```javascript
const notas = [7, 9, 4];
let aprovadas = 0;
for (const nota of notas) {
  if (nota >= 7) {
    aprovadas += 1;
  }
}
console.log(aprovadas);
```

```text
2
```

`break` encerra o laço e `continue` pula para a próxima iteração.

### Lidar com falhas: throw e try

Quando uma operação não pode continuar, o código **lança** um erro com `throw`. Quem chamou pode **tratá-lo** com `try` e `catch`:

```javascript
function dividir(total, pessoas) {
  if (pessoas === 0) {
    throw new Error("Informe ao menos uma pessoa");
  }
  return total / pessoas;
}

try {
  console.log(dividir(90, 3));
  console.log(dividir(90, 0));
  console.log("Esta linha não executa");
} catch (erro) {
  console.log(`Falha: ${erro.message}`);
}
```

```text
30
Falha: Informe ao menos uma pessoa
```

O `throw` interrompe o `try` na hora. Um detalhe que surpreende quem vem do Python: em JavaScript, `90 / 0` não falha, e sim devolve `Infinity`. Por isso o teste precisa ser seu.

## Erros comuns

### Escrever = no lugar de ===

```text
let perfil = "leitor";
if (perfil = "admin") {
  console.log("Acesso total");
}
```

O `=` atribui. A expressão vale `"admin"`, que conta como verdadeiro, então todo mundo recebe acesso total. Use `===`. Declarar com `const` quando possível também ajuda, porque a atribuição passa a dar erro.

### Encadear comparações

```javascript
const temperatura = 50;
console.log(18 <= temperatura <= 25);
```

```text
true
```

Em Python isso testaria a faixa. Em JavaScript, `18 <= 50` dá `true`, e depois `true <= 25` compara 1 com 25, o que é verdadeiro. Escreva `18 <= temperatura && temperatura <= 25`.

### Repetir só metade da condição

`if (cor === "azul" || "verde")` é sempre verdadeiro, pois o texto `"verde"` sozinho conta como verdadeiro. A comparação precisa ser repetida: `cor === "azul" || cor === "verde"`.

### Engolir o erro

Um `catch` vazio esconde o problema: o programa segue com dados incompletos, e ninguém descobre por quê. Trate o erro, avise quem usa o sistema ou lance-o de novo.

## No dia a dia das empresas

**Zero é um valor válido.** Estoque 0, desconto 0 e taxa 0 são dados legítimos. Trocar `||` por `??` em valores padrão é uma correção comum em revisões de código de sistemas de venda.

**Status de pedidos.** Um `switch` decide o texto e a cor de cada situação. O `default` registra um aviso quando chega uma situação nova, criada pelo servidor antes de a tela ser atualizada. Sem ele, o pedido apareceria em branco.

**Retorno antecipado.** Em vez de aninhar quatro `if`, as equipes testam os casos inválidos primeiro e saem logo da função. O caminho principal fica sem recuo e mais fácil de ler.
