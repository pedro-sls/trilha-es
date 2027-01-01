---
title: Introdução ao JavaScript
summary: Variáveis com const e let, tipos de valores, textos com template e conversões entre tipos.
estimatedMinutes: 45
requires:
  - programacao-para-web-2/linguagem-de-script-e-padroes
  - introducao-a-programacao/variaveis-e-expressoes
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

Uma loja virtual lê a quantidade digitada em um campo, soma 1 e mostra o resultado. A pessoa digitou 2, e a tela mostrou 21. Nada quebrou e nenhuma mensagem de erro apareceu. Para entender o que houve, você precisa conhecer os elementos básicos da linguagem: variáveis, tipos e conversões.

### Variáveis: const e let

```javascript
const preco = 20;
let quantidade = 2;
quantidade = 3;
console.log(preco * quantidade);
```

```text
60
```

- `const` cria uma variável que **não pode receber outro valor** depois.
- `let` cria uma variável que pode ser reatribuída.

Use `const` por padrão e troque por `let` só quando houver reatribuição. Quem lê o código já sabe, pela primeira palavra, se aquele nome vai mudar.

As duas valem apenas dentro do **bloco** em que foram criadas, isto é, entre as chaves `{ }` mais próximas. Em código antigo, você verá `var`, que ignora blocos e permite repetir a declaração sem aviso. Em código novo, evite-o.

Os nomes diferenciam maiúsculas de minúsculas, e o costume em JavaScript é o formato `precoTotal`, conhecido como camelCase.

### Diferenças em relação ao Python

| Aspecto             | Python           | JavaScript                              |
| ------------------- | ---------------- | --------------------------------------- |
| Bloco               | Recuo            | Chaves `{ }`; o recuo é só para quem lê |
| Declarar variável   | `total = 0`      | `let total = 0;`                        |
| Comentário          | `# texto`        | `// texto` ou `/* texto */`             |
| Verdadeiro e falso  | `True` e `False` | `true` e `false`                        |
| Ausência de valor   | `None`           | `null` e `undefined`                    |
| Mostrar no terminal | `print(x)`       | `console.log(x)`                        |

As instruções terminam com ponto e vírgula. A linguagem consegue inserir muitos deles sozinha, mas há casos em que ela decide diferente do que você queria. Escreva-os sempre ou use um formatador automático.

### Tipos de valores

O operador `typeof` informa o tipo de um valor:

```javascript
console.log(typeof 42);
console.log(typeof 4.2);
console.log(typeof "olá");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof { nome: "Ana" });
```

```text
number
number
string
boolean
undefined
object
```

Inteiros e números com casas decimais são do mesmo tipo, `number`. Os valores simples são chamados de **primitivos**: `string`, `number`, `boolean`, `undefined`, `null` e os menos usados `bigint` (inteiros muito grandes) e `symbol`. Todo o resto é **objeto**, inclusive listas e funções.

O tipo pertence ao **valor**, não à variável. Uma variável criada com `let` pode guardar um número e depois um texto. É permitido, mas confunde, por isso evite.

### undefined e null

Os dois indicam ausência, com intenções diferentes:

- `undefined` é o que a linguagem coloca quando ninguém informou um valor, como em `let nome;`.
- `null` é escrito por você para dizer "aqui não há nada, de propósito".

```javascript
let telefone;
const complemento = null;
console.log(telefone);
console.log(complemento);
```

```text
undefined
null
```

Uma curiosidade que engana: `typeof null` devolve `"object"`. É um defeito antigo da linguagem, mantido para não quebrar sites existentes. Para testar, compare com `=== null`.

### Textos e templates

Textos podem usar aspas simples, duplas ou crases. Com crases, você cria um **template literal**, que aceita expressões dentro de `${ }`, de forma parecida com a f-string do Python:

```javascript
const produto = "caderno";
const valor = 12.5;
console.log(`O ${produto} custa R$ ${valor.toFixed(2)}`);
```

```text
O caderno custa R$ 12.50
```

O método `toFixed(2)` devolve o número como texto com duas casas. Um template também pode ocupar várias linhas.

### Converter de propósito

Tudo o que vem de um campo de formulário é texto, mesmo que pareça número. É essa a causa do 21 no começo do tópico. Com textos, `+` significa **juntar**:

```javascript
const digitado = "2";
console.log(digitado + 1);
console.log(Number(digitado) + 1);
```

```text
21
3
```

`Number(texto)` converte para número. As conversões mais usadas são estas:

| Expressão              | Resultado | Observação                                              |
| ---------------------- | --------- | ------------------------------------------------------- |
| `Number("3.5")`        | `3.5`     | O separador decimal é o ponto                           |
| `Number("3,5")`        | `NaN`     | Vírgula não é aceita                                    |
| `Number("")`           | `0`       | Cuidado: campo vazio vira zero                          |
| `parseInt("12px", 10)` | `12`      | Lê os dígitos iniciais e para no primeiro que não serve |
| `String(10)`           | `"10"`    | Número para texto                                       |

`NaN` significa "não é um número" e indica que a conversão falhou. Ele tem uma particularidade: não é igual a nada, nem a si mesmo. Para testá-lo, use `Number.isNaN`:

```javascript
const idade = Number("vinte");
console.log(idade === NaN);
console.log(Number.isNaN(idade));
```

```text
false
true
```

### Conversão automática

Se você misturar tipos, o JavaScript converte sozinho em vez de parar com erro, como o Python faria. A regra muda com o operador:

```javascript
console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
```

```text
52
3
10
```

O `+` com um texto junta. Os outros operadores aritméticos não servem para textos, então convertem para número. Não decore a tabela completa dessas regras. Converta os dados **logo na entrada**, e o resto do programa trabalha com o tipo certo.

### Um exemplo completo

```javascript
const precoDigitado = "19.90";
const quantidadeDigitada = "3";

const precoUnitario = Number(precoDigitado);
const unidades = Number(quantidadeDigitada);
const subtotal = precoUnitario * unidades;

console.log(`${unidades} unidades: R$ ${subtotal.toFixed(2)}`);
```

```text
3 unidades: R$ 59.70
```

Observe as quatro etapas: receber textos, converter, calcular e apresentar. Separá-las facilita descobrir em qual delas está um erro.

## Erros comuns

### Somar textos achando que são números

`"10" + "5"` resulta em `"105"`. O engano é traiçoeiro porque `"10" - "5"` funciona e dá 5, o que passa a impressão de que o valor já era número. Converta com `Number` antes de qualquer conta.

### Achar que const congela o conteúdo

```javascript
const pessoa = { nome: "Ana" };
pessoa.nome = "Bia";
console.log(pessoa.nome);
```

```text
Bia
```

`const` impede trocar **qual** objeto a variável guarda, mas não impede alterar o objeto por dentro. O que falha é `pessoa = outroObjeto`, com um `TypeError`.

### Usar a variável antes da declaração

```javascript
console.log(total);
let total = 10;
```

O programa para com um `ReferenceError`. A variável existe no bloco, mas não pode ser usada antes da linha que a declara. Mova a declaração para cima.

### Aceitar campo vazio como zero

`Number("")` é `0`, e não `NaN`. Se um campo em branco for tratado como preço zero, o pedido sai de graça. Teste se o texto está vazio antes de converter.

## No dia a dia das empresas

**Dados de formulário.** Quantidades e preços chegam como texto. As equipes concentram a conversão e a validação em um só lugar, perto da entrada. Quando ela fica espalhada, aparece um total como `"1005"` em alguma tela que ninguém testou.

**Regras automáticas de estilo.** Muitos projetos usam um **linter**, programa que lê o código e aponta problemas sem executá-lo. Regras comuns proíbem `var` e avisam quando um `let` nunca é reatribuído e poderia ser `const`.

**TypeScript.** Como o JavaScript só revela a troca de tipos durante a execução, várias empresas usam TypeScript, que acrescenta anotações de tipo e aponta parte desses enganos antes de o programa rodar. O resultado final continua sendo JavaScript.
