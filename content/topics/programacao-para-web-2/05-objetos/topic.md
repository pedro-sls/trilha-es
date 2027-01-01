---
title: Objetos
summary: Agrupar dados e comportamento em objetos, copiá-los sem surpresas e convertê-los de e para JSON.
estimatedMinutes: 55
requires:
  - programacao-para-web-2/funcoes
references:
  - author: FREEMAN, Eric T.; ROBSON, Elisabeth
    title: Use a cabeça! Programação JavaScript
    publisher: Alta Books
    year: 2016
  - author: HAVERBEKE, Marijn
    title: "Eloquent JavaScript: a modern introduction to programming"
    publisher: No Starch Press
    year: 2018
  - author: RAUSCHMAYER, Axel
    title: JavaScript for impatient programmers
    publisher: Independently Published
    year: 2019
---

## Explicação

Um produto tem nome, preço e estoque. Com variáveis soltas, dez produtos exigiriam trinta nomes, como `nome1`, `preco1` e `estoque1`. O que você quer é tratar o produto como **uma coisa só**, com partes identificadas. Em JavaScript, isso é um **objeto**: um conjunto de **propriedades**, cada uma com uma chave e um valor.

### Criar e acessar

```javascript
const produto = {
  nome: "Caderno",
  preco: 18,
  estoque: 5,
};

console.log(produto.nome);
produto.preco = 20;
produto.cor = "azul";
delete produto.estoque;
console.log(Object.keys(produto).join(", "));
```

```text
Caderno
nome, preco, cor
```

Quem conhece dicionários do Python reconhece a ideia. Propriedades podem ser alteradas, criadas e removidas a qualquer momento. Há duas formas de acesso:

- `produto.nome`, com ponto, quando você sabe o nome ao escrever o código.
- `produto[chave]`, com colchetes, quando o nome está em uma variável ou tem caracteres como espaço e hífen.

```javascript
const precos = { caneta: 3, lapis: 2 };
const escolhido = "lapis";
console.log(precos[escolhido]);
console.log(precos.escolhido);
```

```text
2
undefined
```

`precos.escolhido` procura uma propriedade chamada literalmente "escolhido". Ler uma propriedade inexistente dá `undefined`, sem erro.

### Quando pode faltar um pedaço

O erro aparece ao tentar ir **além** do que não existe: se `cliente.endereco` for `undefined`, `cliente.endereco.cidade` lança um `TypeError`. O operador `?.` interrompe a leitura e devolve `undefined`:

```javascript
const cliente = { nome: "Lia" };
console.log(cliente.endereco?.cidade);
console.log(cliente.endereco?.cidade ?? "Cidade não informada");
```

```text
undefined
Cidade não informada
```

Use `?.` onde a ausência é esperada. Espalhado por toda parte, ele esconde defeitos.

### Métodos e this

Uma propriedade pode guardar uma função, que passa a se chamar **método**. Dentro dele, `this` é o objeto **que está à esquerda do ponto na chamada**:

```javascript
const conta = {
  saldo: 100,
  depositar(valor) {
    this.saldo += valor;
    return this.saldo;
  },
};

console.log(conta.depositar(50));
```

```text
150
```

`this` depende da chamada, e não do lugar em que a função foi escrita. As funções de seta são a exceção: elas não têm `this` próprio e usam o do código em volta. Por isso, não as use para definir métodos.

### Atalhos do dia a dia

```javascript
const nome = "Mouse";
const preco = 60;
const item = { nome, preco, marca: "Genérica" };

const { marca, garantia = 12 } = item;
console.log(marca, garantia);

for (const [chave, valor] of Object.entries(item)) {
  console.log(`${chave}: ${valor}`);
}
```

```text
Genérica 12
nome: Mouse
preco: 60
marca: Genérica
```

- `{ nome, preco }` equivale a `{ nome: nome, preco: preco }`.
- `const { marca, garantia = 12 } = item` é a **desestruturação**: cria variáveis a partir das propriedades, com valor padrão se faltar.
- `Object.entries` devolve pares de chave e valor, prontos para o `for...of`.

### Referência e cópia

Uma variável não guarda o objeto em si, e sim uma **referência**, que funciona como um endereço. Atribuir copia o endereço:

```javascript
const original = { titulo: "Ata", paginas: 2 };
const outra = original;
outra.paginas = 9;
console.log(original.paginas);
console.log(original === outra);
console.log({ a: 1 } === { a: 1 });
```

```text
9
true
false
```

Só existe um objeto, com dois nomes. O último teste mostra que `===` compara endereços: dois objetos com conteúdo igual são diferentes.

Para ter outro objeto, use o **spread**, `...`, que espalha as propriedades em um objeto novo:

```javascript
const pedido = { id: 7, status: "novo" };
const atualizado = { ...pedido, status: "pago" };
console.log(pedido.status, atualizado.status);
```

```text
novo pago
```

Se uma chave se repete, vale a última. A cópia é **rasa**: um objeto que esteja dentro do original continua compartilhado. Para copiar todos os níveis de dados comuns, use `structuredClone(objeto)`.

### JSON: objetos em forma de texto

Para enviar um objeto a um servidor ou salvá-lo, você precisa de um texto. **JSON** é o formato de texto mais usado para isso:

```javascript
const texto = JSON.stringify({ id: 3, tags: ["js", "web"], ativo: true });
console.log(texto);

const dados = JSON.parse(texto);
console.log(dados.tags[1]);
```

```text
{"id":3,"tags":["js","web"],"ativo":true}
web
```

O JSON é inspirado nos objetos do JavaScript, mas é mais rígido:

- Chaves e textos ficam entre aspas **duplas**.
- Só aceita textos, números, `true`, `false`, `null`, listas e objetos.
- Não aceita comentários nem vírgula depois do último item.

Propriedades com funções ou `undefined` são deixadas de fora por `JSON.stringify`. Se o texto for inválido, `JSON.parse` lança um `SyntaxError`, por isso trate a falha quando a origem não for confiável.

### Classes: um molde para vários objetos

Se você precisa de muitos objetos com os mesmos métodos, uma **classe** descreve o molde, e `new` cria cada exemplar:

```javascript
class Carrinho {
  #itens = [];

  adicionar(nome, preco) {
    this.#itens.push({ nome, preco });
  }

  get total() {
    let soma = 0;
    for (const item of this.#itens) {
      soma += item.preco;
    }
    return soma;
  }
}

const carrinho = new Carrinho();
carrinho.adicionar("Livro", 45);
carrinho.adicionar("Régua", 5);
console.log(carrinho.total);
```

```text
50
```

O `#` torna o campo **privado**: só a classe o acessa. O `get` permite ler `total` sem parênteses, calculando o valor na hora. Se houver só um objeto ou apenas dados, um objeto literal basta.

## Erros comuns

### Alterar sem querer o objeto de quem chamou

Uma função recebe `pedido` e faz `pedido.total = 0`. Como ela recebeu a referência, o objeto original muda, e a tela que o usava mostra zero. Devolva uma cópia com `{ ...pedido, total: 0 }`.

### Perder o this ao passar um método

```javascript
const placar = {
  pontos: 0,
  marcar() {
    this.pontos += 1;
  },
};
const marcar = placar.marcar;
```

Chamar `marcar()` não tem nada à esquerda do ponto, e `this` deixa de ser o placar. Passe `() => placar.marcar()`.

### Comparar objetos com ===

`{ id: 1 } === { id: 1 }` é falso. Compare a propriedade que identifica o objeto, como `a.id === b.id`.

### Usar JSON.parse em algo que já é objeto

`JSON.parse` espera um texto. Se receber um objeto, ele o converte antes para `"[object Object]"`, que não é JSON válido, e falha. Verifique com `typeof` se o dado já foi convertido.

## No dia a dia das empresas

**Contrato entre equipes.** Quem faz a tela e quem faz o servidor combinam o JSON trocado: nomes, tipos e o que pode vir `null`. Mudar `precoTotal` para `total` sem avisar quebra a tela, que passa a ler `undefined`.

**Estado compartilhado que muda sozinho.** Duas partes do sistema guardam referência ao mesmo objeto, e uma delas o altera. O defeito aparece longe da causa. Criar cópias a cada alteração torna essas mudanças visíveis, e é também a forma de trabalho esperada por bibliotecas como o React.

**Dados pessoais em registros.** É tentador escrever o objeto inteiro do cliente no registro de erros. Ele pode conter CPF e endereço. As equipes escolhem as propriedades que podem ser registradas, muitas vezes por desestruturação.
