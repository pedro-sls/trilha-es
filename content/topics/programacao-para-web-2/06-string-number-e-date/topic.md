---
title: "Objetos nativos: String, Number e Date"
summary: Limpar e transformar textos, lidar com a precisão dos números e calcular com datas sem errar o dia.
estimatedMinutes: 55
requires:
  - programacao-para-web-2/objetos
  - introducao-a-programacao/strings
references:
  - author: SILVA, Maurício Samy
    title: "JavaScript: guia do programador"
    publisher: Novatec
    year: 2010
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

Um cadastro recebe o nome `"  ANA lima "`, calcula um total de `0.30000000000000004` e mostra o vencimento um dia antes do correto. São três problemas comuns, e a linguagem traz ferramentas para cada um: os **objetos nativos**, que fazem parte do ECMAScript e existem em qualquer ambiente. Este tópico cuida de textos, números e datas.

### String: textos

Textos são primitivos, mas você pode chamar métodos neles. A linguagem empresta ao texto os métodos do objeto `String`. Um texto **nunca é alterado**: cada método devolve um texto novo.

```javascript
const digitado = "  ANA lima ";
const limpo = digitado.trim().toLowerCase();
console.log(limpo);
console.log(limpo.length);
console.log(limpo[0], limpo.at(-1));
console.log(digitado.length);
```

```text
ana lima
8
a a
11
```

Os métodos mais usados:

| Método             | O que faz                               | Exemplo com `"banana"`               |
| ------------------ | --------------------------------------- | ------------------------------------ |
| `includes(t)`      | Diz se contém o texto                   | `includes("nan")` dá `true`          |
| `startsWith(t)`    | Diz se começa com o texto               | `startsWith("ba")` dá `true`         |
| `indexOf(t)`       | Posição da primeira ocorrência, ou `-1` | `indexOf("n")` dá `2`                |
| `slice(i, f)`      | Trecho de `i` até antes de `f`          | `slice(1, 3)` dá `"an"`              |
| `replaceAll(a, b)` | Troca todas as ocorrências              | `replaceAll("a", "o")` dá `"bonono"` |
| `split(s)`         | Divide em uma lista                     | `split("n")` dá `["ba", "a", "a"]`   |
| `padStart(n, c)`   | Completa à esquerda até `n` caracteres  | `padStart(8, "-")` dá `"--banana"`   |

`replace`, sem o `All`, troca só a primeira ocorrência quando recebe um texto. O inverso de `split` é o `join`, das listas:

```javascript
const partes = "2026-03-10".split("-");
console.log(partes.reverse().join("/"));
```

```text
10/03/2026
```

### Comparar e ordenar textos

O operador `<` compara os códigos dos caracteres. Com ele, `"Zebra" < "abacate"` é verdadeiro, pois as maiúsculas vêm antes, e palavras com acento vão para o fim. Para a ordem alfabética do português, use `localeCompare`:

```javascript
console.log("água" < "bola");
console.log("água".localeCompare("bola", "pt-BR") < 0);
```

```text
false
true
```

O resultado negativo significa que o primeiro texto vem antes.

### Number: precisão

O tipo `number` usa 64 bits em base 2, no padrão IEEE 754. Frações como 0,1 não têm representação exata nessa base, como 1/3 não tem na base 10:

```javascript
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log((0.1 + 0.2).toFixed(2));
```

```text
0.30000000000000004
false
0.30
```

Isso não é defeito do JavaScript. O Python e várias outras linguagens fazem o mesmo. Para dinheiro, a saída usual é calcular em **centavos inteiros** e dividir por 100 só para mostrar:

```javascript
const precosEmCentavos = [1990, 550, 5];
let total = 0;
for (const preco of precosEmCentavos) {
  total += preco;
}
console.log(total, (total / 100).toFixed(2));
```

```text
2545 25.45
```

Inteiros são exatos até `Number.MAX_SAFE_INTEGER`, que é 9007199254740991. Números de documentos longos devem ser guardados como **texto**: não se faz conta com eles, e o texto preserva os zeros à esquerda.

`Number.isInteger(x)` testa se é inteiro. O objeto `Math` tem funções como `Math.round`, `Math.floor` (arredonda para baixo), `Math.ceil` (para cima), `Math.max` e `Math.min`.

### Formatar para o Brasil

`toFixed` usa ponto decimal. Para moeda e separador de milhar, a API `Intl` conhece as regras de cada idioma:

```javascript
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
console.log(moeda.format(1234.5));
```

```text
R$ 1.234,50
```

O resultado é um texto para **mostrar**. O espaço depois de `R$` é um caractere especial, que não quebra a linha, então não compare esse texto com um digitado por você.

### Date: datas

Um objeto `Date` guarda um **instante**, como a quantidade de milissegundos desde 1º de janeiro de 1970 em UTC, a referência mundial de horário. Ano, mês e dia são calculados a partir dele, conforme o fuso do aparelho.

```javascript
const prova = new Date(2026, 2, 10, 14, 30);
console.log(prova.getDate(), prova.getMonth(), prova.getFullYear());
```

```text
10 2 2026
```

Há duas armadilhas aí:

- **O mês começa em 0**: janeiro é 0, março é 2, dezembro é 11. O dia do mês começa em 1.
- `getDate` devolve o dia do mês. O dia da semana é `getDay`, em que domingo é 0.

### O dia que recua

Um texto só com a data, como `"2026-03-10"`, é interpretado como meia-noite em **UTC**. Em João Pessoa, que está três horas atrás, esse instante ainda é 21h do dia 9. Por isso `new Date("2026-03-10").getDate()` devolve 9 em um aparelho com esse fuso.

Para datas sem hora, como vencimento e nascimento, faça todas as operações em UTC:

```javascript
const vencimento = new Date("2026-03-10");
console.log(vencimento.getUTCDate());
console.log(vencimento.toLocaleDateString("pt-BR", { timeZone: "UTC" }));
```

```text
10
10/03/2026
```

### Calcular com datas

A subtração de duas datas dá a diferença em milissegundos. Um dia em UTC tem sempre 24 horas:

```javascript
const MS_POR_DIA = 24 * 60 * 60 * 1000;
const inicio = new Date("2026-02-25");
const fim = new Date("2026-03-04");
console.log((fim - inicio) / MS_POR_DIA);
```

```text
7
```

Para somar dias, use `setUTCDate`. Se o valor passar do fim do mês, o `Date` ajusta o mês sozinho:

```javascript
const prazo = new Date("2026-01-28");
prazo.setUTCDate(prazo.getUTCDate() + 7);
console.log(prazo.toISOString().slice(0, 10));
```

```text
2026-02-04
```

Ao contrário dos textos, um `Date` **é alterado** pelos métodos `set`. Para preservar o original, copie antes com `new Date(original)`.

## Erros comuns

### Ignorar o texto devolvido

`nome.trim();` sozinho não muda `nome`. O texto limpo é devolvido e descartado. Escreva `const limpo = nome.trim();`.

### Usar toFixed e continuar calculando

`toFixed` devolve texto. Em `preco.toFixed(2) + 5`, o `+` junta: com `preco` igual a 10, o resultado é `"10.005"`. Formate só no fim, depois das contas.

### Contar o mês a partir de 1

`new Date(2026, 3, 10)` é 10 de **abril**. Se o número veio de alguém, subtraia 1. O texto no formato `2026-03-10` usa a numeração comum e evita a confusão.

### Comparar datas com ===

Dois objetos `Date` com o mesmo instante são objetos diferentes, e `===` dá falso. Compare os números: `a.getTime() === b.getTime()`. Já `<` e `>` funcionam direto, pois convertem para número.

## No dia a dia das empresas

**Um centavo de diferença.** O total da tela e o da nota divergem porque cada um arredondou em um momento. As equipes combinam onde arredondar e guardam valores em centavos inteiros ou em um tipo decimal do banco de dados.

**Data de nascimento errada.** Um cadastro mostra um dia a menos para todo mundo. A causa é a leitura em UTC com exibição no fuso local. Os testes dessa correção costumam rodar em mais de um fuso horário, porque no computador de quem programou tudo pode parecer certo.

**Busca que não encontra.** A pessoa digita o e-mail com um espaço no fim. Aplicar `trim` e padronizar as letras antes de comparar e de salvar evita um cadastro duplicado e um chamado no suporte.
