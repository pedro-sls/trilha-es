---
title: Sintaxe do CSS
summary: Como escrever regras com seletores, propriedades, funções, variáveis, at-rules e media queries.
estimatedMinutes: 55
requires:
  - programacao-para-web-1/documento-html
  - programacao-para-web-1/textos-imagens-listas-e-links
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

O site da atlética tem 14 páginas, e a cor dos títulos vai mudar de azul para verde. Se a cor estivesse escrita em cada título, seriam dezenas de alterações, e alguma ficaria para trás. Com o estilo em um só lugar, a mudança é de uma linha. O CSS existe para isso: ele descreve a aparência separada do conteúdo.

### Uma regra

```css
h2 {
  color: #14532d;
  font-size: 24px;
}
```

- `h2` é o **seletor**: diz a quais elementos a regra se aplica.
- O trecho entre chaves é o bloco de **declarações**.
- `color` é uma **propriedade** e `#14532d` é o **valor** dela. Cada declaração termina em ponto e vírgula.

Lê-se assim: "todo `h2` tem esta cor e este tamanho". Comentários ficam entre `/*` e `*/`.

### Onde escrever

| Forma                              | Quando usar                                             |
| ---------------------------------- | ------------------------------------------------------- |
| arquivo `.css` ligado com `<link>` | quase sempre, pois serve a várias páginas               |
| elemento `<style>` no `head`       | em exemplos e páginas únicas, como nos exercícios daqui |
| atributo `style` no elemento       | raramente, porque se repete e é difícil de sobrepor     |

```html
<link rel="stylesheet" href="css/estilo.css" />
```

### Seletores básicos

| Seletor          | Escolhe                                          |
| ---------------- | ------------------------------------------------ |
| `p`              | todos os elementos `p`                           |
| `.aviso`         | elementos com a classe `aviso`                   |
| `#topo`          | o elemento com `id="topo"`                       |
| `p.aviso`        | elementos `p` que têm a classe `aviso`           |
| `[type="email"]` | elementos com esse atributo e esse valor         |
| `h1, h2`         | os dois tipos, em uma lista separada por vírgula |

O ponto aparece só no CSS. No HTML, escreva `class="aviso"`, sem ponto.

### Combinar seletores

A posição na árvore também serve para escolher:

- `nav a`, com um espaço, escolhe todo `a` dentro de `nav`, em qualquer profundidade.
- `ul > li` escolhe só os `li` que são filhos diretos.
- `h2 + p` escolhe o `p` que vem imediatamente depois de um `h2`.

Repare na diferença de um espaço: `p.aviso` é um parágrafo **com** a classe, e `p .aviso` é algo com a classe **dentro** de um parágrafo.

### Estados e posições

Uma **pseudoclasse**, escrita com `:`, escolhe elementos por estado ou posição:

```css
a:hover {
  text-decoration: none;
}

a:focus-visible {
  outline: 3px solid #b45309;
}

li:first-child {
  font-weight: bold;
}

tr:nth-child(even) {
  background-color: #f1f5f9;
}
```

`:hover` vale com o ponteiro em cima. `:focus-visible` vale quando o elemento recebe o foco pelo teclado, e o contorno mostra a quem usa a tecla Tab onde a pessoa está. `:first-child` é o primeiro filho, e `:nth-child(even)` são os pares.

Um **pseudoelemento**, com `::`, cria ou escolhe uma parte do elemento. `::before` insere algo antes do conteúdo e `::first-letter` alcança a primeira letra.

### Valores, unidades e funções

Cores podem ser escritas como nome (`white`), em hexadecimal (`#14532d`) ou com funções, como `rgb(20 83 45)`. Ao inspecionar a página, o navegador costuma mostrar o valor calculado em `rgb`.

Unidades frequentes:

- `px`: uma medida fixa.
- `rem`: relativa ao tamanho de letra da raiz da página, que normalmente é 16px. Então `1.5rem` são 24px. Quem aumenta a letra padrão do navegador vê o texto crescer.
- `em`: relativa ao tamanho de letra do próprio elemento. Na propriedade `font-size`, a referência é o elemento pai.
- `%`: relativa a outra medida, muitas vezes a do elemento que o contém.

Uma **função** calcula um valor. `calc(100% - 40px)` mistura unidades, e os espaços em volta de `+` e `-` são obrigatórios. `min(100%, 600px)` usa o menor dos dois.

### Variáveis do CSS

Uma **propriedade personalizada** começa com dois hifens e guarda um valor para ser reutilizado com `var()`:

```css
:root {
  --cor-marca: #14532d;
}

h1,
h2 {
  color: var(--cor-marca);
}

.botao {
  background-color: var(--cor-marca);
}
```

`:root` é a raiz do documento, o elemento `html`. Para trocar a cor do site, basta mudar uma linha.

### At-rules

Uma **at-rule** começa com `@` e dá uma instrução ao navegador, em vez de estilizar diretamente um elemento. Alguns exemplos são `@media`, que aplica regras sob uma condição, `@font-face`, que registra uma fonte, e `@import`, que carrega outro arquivo CSS. A última atrasa o carregamento, então prefira o `<link>`.

### Media queries

`@media` testa características do dispositivo e só aplica o bloco se a condição for verdadeira:

```css
nav {
  background-color: #f1f5f9;
}

@media (min-width: 600px) {
  nav {
    background-color: white;
  }
}

@media print {
  nav {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
  }
}
```

A primeira vale quando a área da página tem 600px de largura ou mais. A segunda vale na impressão: ninguém precisa do menu no papel. A terceira atende a quem configurou o sistema para reduzir movimentos. Observe que as regras normais ficam **dentro** das chaves da at-rule, o que cria dois níveis de chaves.

### Quando a regra não funciona

O CSS não mostra mensagem de erro na página: uma declaração inválida é ignorada, e o resto continua. Com F12, selecione o elemento e veja a lista de estilos:

1. A regra não aparece: o seletor não encontra o elemento, ou o arquivo não carregou.
2. A declaração aparece com um aviso: o nome ou o valor está errado.
3. A declaração aparece riscada: outra regra a venceu, assunto do próximo tópico.

## Erros comuns

### Esquecer o ponto e vírgula

```css
p {
  color: navy
  font-size: 18px;
}
```

O navegador lê `navy font-size: 18px` como um único valor de `color`, que é inválido, e perde as duas declarações. Termine sempre com `;`, inclusive na última linha.

### Trocar classe por elemento

`aviso { color: red; }` procura uma tag `<aviso>`, que não existe. Para a classe, escreva `.aviso`.

### Deixar um espaço entre o número e a unidade

`font-size: 18 px` e `margin: 10` são inválidos e acabam ignorados. Escreva `18px` e `10px`. Só o zero dispensa a unidade em comprimentos.

### Remover o contorno do foco

`outline: none` em links e botões deixa quem navega pelo teclado sem saber onde está. Se o contorno padrão não combina com o visual, substitua por outro bem visível em `:focus-visible`.

## No dia a dia das empresas

**Marca em um só lugar.** Uma empresa guarda cores e espaçamentos em variáveis do CSS. Quando a identidade visual muda, a equipe altera os valores na raiz e confere as telas, sem procurar códigos de cor em centenas de arquivos.

**Relatório impresso.** Usuários reclamam que o recibo sai com menu e botões no papel. A correção é uma media query `print` de poucas linhas, sem criar outra página.

**Estilo que não carrega.** Após uma publicação, o site aparece sem formatação. A pessoa de plantão verifica na aba Rede se o CSS respondeu 200 antes de mexer em qualquer regra. O problema era o caminho no `<link>`.
