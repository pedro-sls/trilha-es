---
title: Expressões regulares com RegExp
summary: Descrever formatos de texto para validar, extrair e substituir trechos com expressões regulares.
estimatedMinutes: 55
requires:
  - programacao-para-web-2/string-number-e-date
  - programacao-para-web-2/array
references:
  - author: HAVERBEKE, Marijn
    title: "Eloquent JavaScript: a modern introduction to programming"
    publisher: No Starch Press
    year: 2018
  - author: SILVA, Maurício Samy
    title: "JavaScript: guia do programador"
    publisher: Novatec
    year: 2010
  - author: RAUSCHMAYER, Axel
    title: JavaScript for impatient programmers
    publisher: Independently Published
    year: 2019
---

## Explicação

Um formulário pede o CEP no formato `58015-435`. Para conferir com métodos de texto, você testaria o tamanho, o hífen na posição 5 e cada um dos oito dígitos. Uma **expressão regular** faz isso em uma linha, porque descreve o **formato** do texto em vez dos passos da conferência:

```javascript
const formatoCep = /^\d{5}-\d{3}$/;
console.log(formatoCep.test("58015-435"));
console.log(formatoCep.test("58015435"));
```

```text
true
false
```

Leia assim: início, cinco dígitos, um hífen, três dígitos, fim. A expressão fica entre barras e é um objeto do tipo `RegExp`. O método `test` responde se o texto combina com ela. O apelido comum é **regex**.

### As peças

A maioria dos caracteres representa a si mesma: `/web/` procura "web". Alguns têm significado especial:

| Peça      | Combina com                               |
| --------- | ----------------------------------------- |
| `.`       | Qualquer caractere, menos quebra de linha |
| `\d`      | Um dígito de 0 a 9                        |
| `\w`      | Letra sem acento, dígito ou `_`           |
| `\s`      | Espaço, tabulação ou quebra de linha      |
| `[abc]`   | Um caractere entre a, b e c               |
| `[a-z]`   | Um caractere da faixa                     |
| `[^0-9]`  | Um caractere que **não** está na faixa    |
| `^` e `$` | Início e fim do texto                     |
| `a\|b`    | Uma alternativa ou a outra                |

`\w` não inclui letras acentuadas. Para aceitar qualquer letra, use `\p{L}` com a opção `u`:

```javascript
console.log(/^\w+$/.test("João"));
console.log(/^\p{L}+$/u.test("João"));
```

```text
false
true
```

Para procurar um caractere especial de verdade, coloque uma barra invertida antes: `\.` é um ponto, e `\$` é um cifrão.

### Quantas vezes

Um **quantificador** vale para a peça imediatamente anterior:

| Quantificador | Repetições   | Exemplo                         |
| ------------- | ------------ | ------------------------------- |
| `?`           | 0 ou 1       | `/-?\d/` aceita `5` e `-5`      |
| `*`           | 0 ou mais    | `/a*/` aceita até o texto vazio |
| `+`           | 1 ou mais    | `/\d+/` acha `2026`             |
| `{n}`         | Exatamente n | `/\d{4}/`                       |
| `{n,m}`       | De n a m     | `/\d{1,3}/`                     |

Para repetir um conjunto, use parênteses: `/^(ha)+$/` combina com `hahaha`.

### Âncoras decidem se é validação ou busca

Sem `^` e `$`, a regex só precisa combinar com **algum trecho**:

```javascript
console.log(/\d{4}/.test("código 123456 da peça"));
console.log(/^\d{4}$/.test("123456"));
```

```text
true
false
```

Para **validar** um campo inteiro, use as duas âncoras. Para **procurar** dentro de um texto, dispense-as.

### Opções

Depois da segunda barra vêm letras que mudam o comportamento: `i` ignora maiúsculas e minúsculas, `g` considera todas as ocorrências, e não só a primeira, e `u` ativa o tratamento completo de caracteres Unicode.

### Grupos: capturar partes

Os parênteses também guardam o que encontraram. Com `?<nome>`, o **grupo** ganha um nome:

```javascript
const formatoData = /^(?<dia>\d{2})\/(?<mes>\d{2})\/(?<ano>\d{4})$/;
const resultado = "10/03/2026".match(formatoData);
console.log(resultado.groups.ano);

const { dia, mes, ano } = resultado.groups;
console.log(`${ano}-${mes}-${dia}`);
console.log("ontem".match(formatoData));
```

```text
2026
2026-03-10
null
```

A barra da data aparece como `\/`, pois a barra sozinha encerraria a regex. Repare no último caso: quando nada combina, `match` devolve `null`. Teste antes de usar o resultado.

### Extrair todas as ocorrências

`matchAll` exige a opção `g` e devolve uma sequência com um resultado por ocorrência. Em cada um, a posição 0 é o trecho inteiro e a posição 1 é o primeiro grupo:

```javascript
const aviso = "Salas: B12, C07 e B30";
const salas = [...aviso.matchAll(/([A-Z])(\d{2})/g)];
console.log(salas.map((sala) => sala[0]).join(" "));
console.log(salas.map((sala) => sala[1]).join(" "));
```

```text
B12 C07 B30
B C B
```

O `[...]` transforma a sequência em lista, para que você possa usar `map`.

### Substituir

`replace` aceita uma regex. Com `g`, troca todas as ocorrências. No texto novo, `$1` e `$2` representam os grupos, e também é possível passar uma função:

```javascript
console.log("(83) 3612-1200".replace(/\D/g, ""));
console.log("58015435".replace(/^(\d{5})(\d{3})$/, "$1-$2"));
console.log("custa 10 ou 25".replace(/\d+/g, (numero) => Number(numero) * 2));
```

```text
8336121200
58015-435
custa 20 ou 50
```

`\D`, em maiúscula, é o contrário de `\d`. O mesmo vale para `\W` e `\S`. Remover tudo que não é dígito é um jeito prático de aceitar um telefone digitado em vários formatos.

### Guloso e preguiçoso

Os quantificadores pegam **o máximo** possível. Acrescentar `?` depois deles faz pegar o mínimo:

```javascript
const frase = 'Leu "Duna" e "Emma"';
console.log(frase.match(/".*"/)[0]);
console.log(frase.match(/".*?"/)[0]);
```

```text
"Duna" e "Emma"
"Duna"
```

### Formato certo não é dado certo

A regex da data aceita `99/99/2026`, porque confere dígitos, e não o calendário. Use a regex para o formato e código comum para o significado. O mesmo vale para e-mail: uma regex simples, como `/^\S+@\S+\.\S+$/`, pega erros grosseiros, mas só o envio de uma mensagem de confirmação mostra que o endereço existe.

Quando `includes`, `startsWith` ou `split` resolverem, prefira-os. São mais fáceis de ler.

## Erros comuns

### Esquecer as âncoras na validação

`/\d{5}-\d{3}/` aceita `abc58015-435xyz`, pois o formato aparece no meio. Coloque `^` no início e `$` no fim.

### Não escapar o ponto

`/arquivo.pdf/` também aceita `arquivoXpdf`, já que o ponto combina com qualquer caractere. Escreva `/arquivo\.pdf/`.

### Reaproveitar com test uma regex que tem g

```javascript
const temNumero = /\d/g;
console.log(temNumero.test("a1"));
console.log(temNumero.test("a1"));
```

```text
true
false
```

Com `g`, a regex guarda onde parou e continua dali na chamada seguinte. Para `test`, não use `g`.

### Colocar a alternativa sem parênteses

`/^sim|não$/` significa "começa com sim" **ou** "termina com não". Assim, `simples` é aceito. O certo é `/^(sim|não)$/`.

## No dia a dia das empresas

**Validação de formulários.** CEP, placa e código de produto têm formato fixo e são bons casos para regex. As expressões ficam em um módulo com nomes claros, como `FORMATO_CEP`, e com testes que mostram exemplos aceitos e recusados.

**Busca em registros.** Para investigar uma falha, a equipe procura um padrão em milhares de linhas de registro, como o número do pedido seguido da palavra "erro". Editores de código e ferramentas de terminal também aceitam expressões regulares, com pequenas diferenças de sintaxe.

**Regex que trava o sistema.** Algumas expressões com repetição dentro de repetição, como `/^(\d+)+$/`, podem levar um tempo enorme em certos textos longos que não combinam. Se o texto vem de fora, isso vira um risco de segurança. As equipes limitam o tamanho da entrada e simplificam a expressão.
