---
title: Funções
summary: Declarar funções, usar funções como valores, entender escopo e closure e organizar o código em módulos.
estimatedMinutes: 60
requires:
  - programacao-para-web-2/expressoes-e-sentencas
  - introducao-a-programacao/funcoes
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

Uma loja aplica 10% de desconto no Natal, R$ 5 fixos para quem indica amigos e nada nos outros casos. Você poderia escrever três programas quase iguais, que mudam só na conta do desconto. Em JavaScript há uma saída melhor: escrever o programa uma vez e **entregar a ele a regra do desconto**, como se fosse um dado. Isso é possível porque, nessa linguagem, funções são valores.

### Três formas de criar uma função

```javascript
function dobrar(n) {
  return n * 2;
}

const triplicar = function (n) {
  return n * 3;
};

const quadruplicar = (n) => n * 4;

console.log(dobrar(5), triplicar(5), quadruplicar(5));
```

```text
10 15 20
```

- A primeira é uma **declaração**. Pode ser chamada até em linhas anteriores a ela no arquivo.
- A segunda é uma **expressão de função** guardada em uma variável.
- A terceira é uma **função de seta**. Com uma só expressão, dispensa chaves e `return`. Com chaves, o `return` volta a ser necessário.

Uma função sem `return` devolve `undefined`.

### Parâmetros

A quantidade de argumentos não é conferida pela linguagem. Os que faltam ficam `undefined`, e os que sobram são ignorados. Você pode definir um **valor padrão** e juntar os argumentos restantes em uma lista com `...`:

```javascript
function saudar(nome, saudacao = "Olá") {
  return `${saudacao}, ${nome}!`;
}

function somarTudo(...numeros) {
  let total = 0;
  for (const numero of numeros) {
    total += numero;
  }
  return total;
}

console.log(saudar("Rui"));
console.log(saudar("Rui", "Bom dia"));
console.log(somarTudo(1, 2, 3, 4));
```

```text
Olá, Rui!
Bom dia, Rui!
10
```

### Funções como valores: callbacks

Repare na diferença entre `dobrar` e `dobrar(5)`. O primeiro é **a função**; o segundo é **o resultado** de executá-la. Como a função é um valor, ela pode ser passada para outra função. Uma função recebida assim, para ser chamada depois, é um **callback**. Veja o problema da loja:

```javascript
function precoFinal(preco, regra) {
  return Math.max(0, regra(preco));
}

const natal = (preco) => preco * 0.9;
const indicacao = (preco) => preco - 5;

console.log(precoFinal(80, natal));
console.log(precoFinal(80, indicacao));
console.log(precoFinal(3, indicacao));
```

```text
72
75
0
```

`precoFinal` cuida do que é comum, impedir preço negativo, e a regra decide a conta. Uma promoção nova não exige mudar `precoFinal`. Você verá callbacks em toda parte: em métodos de listas, em eventos de clique e em temporizadores.

### Escopo

**Escopo** é a região do código em que um nome existe. Variáveis de `let` e `const` vivem no bloco em que foram criadas. O código de dentro enxerga o que está fora, mas não o contrário:

```javascript
const taxa = 2;

function calcular(valor) {
  const resultado = valor * taxa;
  return resultado;
}

console.log(calcular(10));
console.log(typeof resultado);
```

```text
20
undefined
```

`calcular` enxerga `taxa`. Fora da função, `resultado` não existe.

### Closure: a função que lembra

Uma função criada dentro de outra continua enxergando as variáveis de onde nasceu, **mesmo depois que a função externa terminou**. Essa combinação da função com o seu ambiente se chama **closure**:

```javascript
function criarContador() {
  let total = 0;
  return () => {
    total += 1;
    return total;
  };
}

const visitas = criarContador();
const cliques = criarContador();
console.log(visitas(), visitas(), visitas());
console.log(cliques());
```

```text
1 2 3
1
```

Cada chamada de `criarContador` cria um `total` novo, por isso `visitas` e `cliques` não se misturam. Ninguém de fora consegue alterar `total` direto. É uma forma simples de guardar estado protegido.

### Noções de programação funcional

O estilo **funcional** monta programas combinando funções, com duas preferências:

- **Funções puras**: o resultado depende só dos parâmetros, e nada fora da função é alterado. A mesma entrada dá sempre a mesma saída, o que torna o teste simples.
- **Dados não alterados**: em vez de modificar uma lista recebida, a função devolve outra.

```javascript
const aplicarTaxa = (valor) => valor + 3;
const arredondar = (valor) => Math.round(valor);
const compor = (f, g) => (x) => g(f(x));

const cobrar = compor(aplicarTaxa, arredondar);
console.log(cobrar(10.6));
```

```text
14
```

`compor` recebe duas funções e devolve uma terceira, que aplica uma e depois a outra. Programas reais também precisam de efeitos, como alterar a tela e enviar dados. A ideia é concentrar as contas em funções puras e deixar os efeitos em poucos lugares.

### Módulos

Quando o programa cresce, você o divide em arquivos. Um **módulo** é um arquivo cujos nomes ficam isolados: só sai dele o que for exportado.

```javascript
// precos.js
export function comDesconto(preco, percentual) {
  return preco * (1 - percentual / 100);
}
```

```javascript
// loja.js
import { comDesconto } from "./precos.js";

console.log(comDesconto(200, 25));
```

Na página, basta incluir o arquivo principal com `<script type="module" src="loja.js"></script>`. O navegador busca os demais. Para testar no seu computador, abra a página por um servidor local, como a extensão de servidor do seu editor, porque os navegadores bloqueiam módulos em páginas abertas direto do disco.

## Erros comuns

### Chamar a função em vez de passá-la

```javascript
setTimeout(avisar(), 1000);
```

`setTimeout` agenda uma função para depois. Aqui, `avisar()` executa imediatamente, e o que chega a `setTimeout` é o resultado, em geral `undefined`. Passe a função, sem parênteses: `setTimeout(avisar, 1000)`. Se precisar de argumentos, use `setTimeout(() => avisar("Rui"), 1000)`.

### Esquecer o return na função de seta com chaves

```javascript
const metade = (n) => {
  n / 2;
};
console.log(metade(10));
```

```text
undefined
```

Com chaves, o corpo é um bloco comum. Escreva `return n / 2;` ou retire as chaves.

### Devolver um objeto sem parênteses

`(nome) => { nome: nome }` não devolve um objeto, pois as chaves são lidas como bloco. Envolva o objeto em parênteses: `(nome) => ({ nome: nome })`.

### Alterar variáveis externas sem necessidade

Se uma função soma em um `total` global, o resultado depende de quantas vezes ela já foi chamada. Crie a variável dentro da função e devolva o resultado.

## No dia a dia das empresas

**Regras que variam por cliente.** Um sistema atende várias lojas, cada uma com um cálculo de comissão. Em vez de uma sequência de `if` com o nome de cada loja, o cálculo é uma função passada para o processamento comum.

**Testes automatizados.** Funções puras são testadas com uma linha: entrada e saída esperada. Quando a conta está misturada com leitura da tela, o teste precisa montar uma página inteira. Por isso é comum, em revisões, pedir que o cálculo seja separado.

**Módulos pequenos.** Um arquivo de duas mil linhas gera conflitos quando várias pessoas o alteram ao mesmo tempo. Dividi-lo em módulos com responsabilidades claras reduz esses conflitos e mostra o que cada parte usa das outras.
