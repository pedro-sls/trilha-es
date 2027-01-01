---
title: "Objetos nativos: Array"
summary: Criar, alterar e percorrer listas e transformar dados com map, filter, reduce, find e sort.
estimatedMinutes: 60
requires:
  - programacao-para-web-2/objetos
  - introducao-a-programacao/vetores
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

Uma tela de vendas recebe a lista de pedidos do dia e precisa mostrar só os pagos, com o valor formatado e o total no fim. Dá para fazer tudo em um laço com três variáveis e dois `if`. Funciona, mas quem lê precisa simular o laço na cabeça para descobrir o que ele faz. Os métodos de `Array` permitem escrever cada etapa pelo nome: filtrar, transformar, somar.

### O básico

Um **array** é uma lista ordenada de valores, com posições a partir de 0:

```javascript
const cores = ["azul", "verde"];
cores.push("preto");
console.log(cores.length);
console.log(cores[0], cores.at(-1));
console.log(cores[10]);
console.log(cores.includes("verde"));
```

```text
3
azul preto
undefined
true
```

Uma posição que não existe devolve `undefined`, sem erro. O índice negativo dos colchetes do Python também não funciona aqui: use `at(-1)` para o último item.

### Métodos que alteram e métodos que devolvem

Esta é a divisão que mais evita defeitos:

| Alteram a própria lista                         | Devolvem algo novo e preservam a original         |
| ----------------------------------------------- | ------------------------------------------------- |
| `push(x)` acrescenta no fim                     | `slice(i, f)` copia um trecho                     |
| `pop()` remove do fim e devolve o item          | `concat(outra)` junta listas                      |
| `unshift(x)` e `shift()` agem no começo         | `map`, `filter`                                   |
| `splice(i, n)` remove `n` itens a partir de `i` | `toSorted()` devolve uma cópia ordenada           |
| `sort()` ordena e `reverse()` inverte           | `[...lista, x]` cria outra lista com mais um item |

Uma lista é um objeto, então vale o que você viu sobre referências: `const b = a` dá dois nomes à mesma lista. Para copiar, escreva `[...a]`.

### Transformar: map

`map` chama a função para cada item e devolve uma lista **do mesmo tamanho** com os resultados:

```javascript
const precos = [10, 25, 8];
const etiquetas = precos.map((preco) => `R$ ${preco.toFixed(2)}`);
console.log(etiquetas.join(" | "));
```

```text
R$ 10.00 | R$ 25.00 | R$ 8.00
```

### Selecionar: filter

`filter` devolve só os itens para os quais a função der um valor verdadeiro. A quantidade pode mudar, mas os itens não são transformados:

```javascript
const notas = [5, 8, 9.5, 6];
console.log(notas.filter((nota) => nota >= 7).length);
```

```text
2
```

### Procurar: find, some e every

```javascript
const alunos = [
  { nome: "Caio", faltas: 2 },
  { nome: "Duda", faltas: 0 },
  { nome: "Enzo", faltas: 5 },
];
console.log(alunos.find((aluno) => aluno.faltas === 0).nome);
console.log(alunos.find((aluno) => aluno.nome === "Zeca"));
console.log(alunos.some((aluno) => aluno.faltas > 4));
console.log(alunos.every((aluno) => aluno.faltas < 4));
```

```text
Duda
undefined
true
false
```

`find` devolve o **primeiro item** que atende, ou `undefined`. `some` responde "existe algum?" e `every` responde "são todos?". Os três param assim que a resposta está decidida.

### Resumir: reduce

`reduce` percorre a lista carregando um **acumulador** e devolve o valor final dele. Recebe a função e o valor inicial:

```javascript
const quantidades = [3, 4, 5];
const total = quantidades.reduce((acumulado, quantidade) => acumulado + quantidade, 0);
console.log(total);
```

```text
12
```

O teste de mesa mostra o que acontece:

| Chamada | `acumulado` | `quantidade` | Devolve |
| ------- | ----------- | ------------ | ------- |
| 1ª      | 0           | 3            | 3       |
| 2ª      | 3           | 4            | 7       |
| 3ª      | 7           | 5            | 12      |

Informe sempre o valor inicial. Sem ele, `reduce` falha com `TypeError` em uma lista vazia.

O acumulador também pode ser um objeto, o que serve para contar ou agrupar:

```javascript
const votos = ["sim", "não", "sim"];
const contagem = votos.reduce((acumulado, voto) => {
  acumulado[voto] = (acumulado[voto] ?? 0) + 1;
  return acumulado;
}, {});
console.log(JSON.stringify(contagem));
```

```text
{"sim":2,"não":1}
```

Se o `reduce` ficar difícil de ler, um `for...of` com um acumulador é uma escolha perfeitamente boa.

### Encadear

Como `filter` e `map` devolvem listas, você pode ligar uma etapa na outra. Aqui está o problema da tela de vendas:

```javascript
const pedidos = [
  { cliente: "Ana", valor: 50, pago: true },
  { cliente: "Beto", valor: 20, pago: false },
  { cliente: "Cris", valor: 30, pago: true },
];

const pagos = pedidos.filter((pedido) => pedido.pago);
const linhas = pagos.map((pedido) => `${pedido.cliente}: R$ ${pedido.valor}`);
const soma = pagos.reduce((total, pedido) => total + pedido.valor, 0);

console.log(linhas.join("\n"));
console.log(`Total: R$ ${soma}`);
```

```text
Ana: R$ 50
Cris: R$ 30
Total: R$ 80
```

Filtre antes de transformar, pois sobra menos trabalho para a etapa seguinte.

### Ordenar

`sort` e `toSorted` aceitam uma função de comparação que recebe dois itens, `a` e `b`, e devolve um número: **negativo** se `a` vem antes, **positivo** se `b` vem antes e zero se tanto faz.

```javascript
const produtos = [
  { nome: "Mesa", preco: 300 },
  { nome: "Banco", preco: 90 },
  { nome: "Estante", preco: 210 },
];
const maisBaratos = produtos.toSorted((a, b) => a.preco - b.preco);
console.log(maisBaratos.map((produto) => produto.nome).join(", "));
console.log(produtos[0].nome);
```

```text
Banco, Estante, Mesa
Mesa
```

Para a ordem decrescente, use `b.preco - a.preco`. Para textos, use `a.nome.localeCompare(b.nome, "pt-BR")`. O `toSorted` entrou no ES2023. Se precisar atender navegadores anteriores a ele, use `[...produtos].sort(...)`.

### Desestruturar

```javascript
const [primeiro, segundo, ...resto] = [10, 20, 30, 40];
console.log(primeiro, segundo, resto.length);
```

```text
10 20 2
```

## Erros comuns

### Ordenar números sem função de comparação

```javascript
console.log([10, 9, 100, 1].sort().join(", "));
```

```text
1, 10, 100, 9
```

Sem a função, os itens são comparados como **texto**, e `"100"` vem antes de `"9"`. Use `sort((a, b) => a - b)`.

### Usar map sem aproveitar o resultado

`lista.map((x) => console.log(x))` cria uma lista de `undefined` à toa. Para apenas executar uma ação por item, use `for...of` ou `forEach`.

### Percorrer lista com for...in

`for...in` percorre **chaves**, em forma de texto. Em `[7, 8]`, você recebe `"0"` e `"1"`, e não 7 e 8. Para os valores, use `for...of`.

### Procurar um objeto com includes

`lista.includes({ id: 1 })` dá falso, porque compara referências. Use `lista.some((item) => item.id === 1)`.

## No dia a dia das empresas

**Relatórios na tela.** A maior parte das telas de um sistema recebe uma lista em JSON, filtra, ordena e mostra. Quando a lista é grande, essas etapas passam para o banco de dados, e o navegador recebe só a página atual.

**Ordenação que afeta outra tela.** Um componente usa `sort` na lista que recebeu, e outro, que mostrava a ordem de chegada, muda junto. Trocar por `toSorted` ou ordenar uma cópia resolve, e a revisão de código costuma procurar justamente métodos que alteram dados recebidos.

**Busca repetida em listas.** Para cada pedido, o código chama `find` na lista de clientes. Com listas grandes, são milhões de comparações. A equipe monta antes um objeto ou um `Map` com o cliente por `id` e troca a busca por um acesso direto.
