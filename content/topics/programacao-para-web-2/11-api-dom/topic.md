---
title: API DOM e HTML DOM
summary: Encontrar, criar, alterar e remover elementos da página com segurança, a partir dos seus dados.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/documento-html
  - programacao-para-web-2/eventos-do-navegador
  - programacao-para-web-2/array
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

Você tem uma lista de produtos em um array e quer mostrá-la na página. Escrever os itens no HTML não serve, porque os produtos mudam. O script precisa **criar os elementos** a partir dos dados. A ferramenta para isso é o DOM.

### A página como árvore

Ao ler o HTML, o navegador monta na memória uma árvore de objetos, o **DOM** (Document Object Model). O que aparece na tela vem dessa árvore. Se o script altera um objeto, a tela acompanha. O arquivo HTML original não muda.

```html
<main>
  <h1>Loja</h1>
  <ul id="produtos">
    <li>Caneta</li>
  </ul>
</main>
```

```text
main
├── h1
│   └── "Loja"
└── ul#produtos
    └── li
        └── "Caneta"
```

(Os espaços e quebras de linha entre os elementos também viram nós de texto. Eles foram omitidos no desenho.)

Cada item da árvore é um **nó**. Há nós de elemento, como `li`, e nós de texto, como "Caneta". Os termos seguem os de uma família: `main` é pai de `ul`, e `li` é filho.

Dois nomes aparecem no plano da matéria. A **API DOM** é a parte geral, com operações que valem para qualquer árvore, como criar, inserir e remover nós. O **HTML DOM** acrescenta o que é próprio de cada elemento do HTML: `value` em um campo, `checked` em uma caixa de seleção, `href` em um link. Na prática, você usa as duas juntas.

### Encontrar elementos

```javascript
const lista = document.querySelector("#produtos");
const itens = document.querySelectorAll("#produtos li");
console.log(itens.length);
for (const item of itens) {
  console.log(item.textContent);
}
```

- `querySelector` devolve o **primeiro** elemento que combina com o seletor CSS, ou `null`.
- `querySelectorAll` devolve uma `NodeList` com todos. Ela aceita `for...of` e `forEach`, mas não `map`. Para ter um array, use `[...itens]`.

Os dois também existem em cada elemento: `lista.querySelector("li")` procura só dentro da lista. Você verá ainda `getElementById("produtos")`, que recebe o id sem o `#`.

A partir de um elemento, `parentElement` é o pai, `children` são os elementos filhos e `closest(seletor)` devolve o primeiro que combina, começando pelo próprio elemento e subindo.

### Alterar

| O que mudar         | Como                                                  |
| ------------------- | ----------------------------------------------------- |
| Texto               | `elemento.textContent = "Novo"`                       |
| Classe CSS          | `elemento.classList.add("ativo")`, `remove`, `toggle` |
| Atributo            | `elemento.setAttribute("aria-label", "Fechar")`       |
| Propriedade do HTML | `campo.value = ""`, `botao.disabled = true`           |
| Estilo direto       | `elemento.style.width = "50%"`                        |
| Mostrar ou esconder | `elemento.hidden = true`                              |

Para aparência, prefira trocar **classes** e deixar as cores e medidas no CSS. O `style` fica para valores calculados, como a largura de uma barra de progresso.

`classList.toggle("ativo", condicao)`, com o segundo argumento, coloca a classe se a condição for verdadeira e a retira se for falsa. Isso dispensa um `if`.

### Criar, inserir e remover

Criar um elemento não o coloca na página. Ele só aparece depois de inserido:

```javascript
const produtos = [
  { nome: "Caneta", preco: 3 },
  { nome: "Caderno", preco: 18 },
];

function criarItem(produto) {
  const item = document.createElement("li");
  item.textContent = `${produto.nome}: R$ ${produto.preco.toFixed(2)}`;
  return item;
}

function mostrar(produtos) {
  const lista = document.querySelector("#produtos");
  lista.replaceChildren(...produtos.map(criarItem));
}

mostrar(produtos);
```

`replaceChildren` remove os filhos atuais e insere os novos, de uma vez. O spread passa cada item do array como um argumento. Outros métodos úteis:

- `pai.append(filho)` insere no fim, e `pai.prepend(filho)`, no começo.
- `elemento.before(outro)` e `elemento.after(outro)` inserem ao lado.
- `elemento.remove()` retira o elemento da página.

Um elemento está em um só lugar. Inserir de novo um que já está na página o **move**.

### textContent ou innerHTML?

`innerHTML` recebe um texto e o interpreta como HTML. É prático e perigoso. Imagine que o nome do produto venha de um cadastro e alguém tenha digitado isto:

```html
<img src="x" onerror="alert('código de outra pessoa')" />
```

Com `item.innerHTML = produto.nome`, o navegador cria a imagem, ela falha ao carregar e o código executa na página de quem estiver vendo. Esse ataque se chama **XSS** (cross-site scripting) e pode agir em nome da vítima. Com `textContent`, o mesmo texto aparece escrito na tela, sem ser interpretado.

A regra: **dado vindo de fora entra com `textContent`**. Reserve `innerHTML` para marcação fixa, escrita por você.

### Da página para os dados, e não o contrário

Uma página fica mais simples de manter quando os dados estão em variáveis e a tela é **desenhada a partir deles**:

```javascript
let tarefas = [
  { id: 1, texto: "Estudar DOM" },
  { id: 2, texto: "Fazer exercícios" },
];

function desenhar() {
  const itens = tarefas.map((tarefa) => {
    const item = document.createElement("li");
    const botao = document.createElement("button");
    botao.type = "button";
    botao.dataset.id = tarefa.id;
    botao.textContent = `Concluir: ${tarefa.texto}`;
    item.append(botao);
    return item;
  });
  document.querySelector("#tarefas").replaceChildren(...itens);
}

document.querySelector("#tarefas").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) {
    return;
  }
  tarefas = tarefas.filter((tarefa) => tarefa.id !== Number(botao.dataset.id));
  desenhar();
});

desenhar();
```

O clique muda o array, e `desenhar` refaz a lista. Em nenhum momento o código lê a tela para saber quantas tarefas existem. Note o `Number`: tudo em `dataset` é texto.

O preço dessa simplicidade é recriar os elementos a cada mudança. O foco do teclado se perde, e listas muito grandes ficam lentas. Resolver isso sem voltar às alterações manuais é um dos motivos da existência de bibliotecas como o React, assunto do último tópico.

## Erros comuns

### Usar o resultado de uma busca que não achou nada

`Cannot set properties of null` quer dizer que `querySelector` devolveu `null`. Confira o seletor (falta o `#` ou o ponto?) e se o script executa depois de o elemento existir.

### Aplicar map direto em querySelectorAll

`document.querySelectorAll("li").map(...)` lança um `TypeError`, pois `NodeList` não é um array. Use `[...document.querySelectorAll("li")].map(...)`.

### Somar a innerHTML dentro de um laço

`lista.innerHTML += "<li>...</li>"` faz o navegador reconstruir todos os itens a cada volta. Além de lento, isso descarta os ouvintes registrados nos itens anteriores. Crie os elementos e insira todos de uma vez.

### Confundir atributo com propriedade

`campo.getAttribute("value")` devolve o valor **inicial**, escrito no HTML. O que a pessoa digitou está em `campo.value`.

## No dia a dia das empresas

**Falha de segurança em comentários.** Uma revisão encontra `innerHTML` mostrando comentários de clientes. A correção é usar `textContent`. Quando o produto precisa aceitar negrito e links, a equipe usa uma biblioteca de limpeza de HTML mantida e conhecida, em vez de criar a própria.

**Testes de tela.** Testes automatizados procuram elementos como uma pessoa faria, pelo texto do botão ou pelo rótulo do campo. Seletores que dependem da posição, como "o terceiro `div`", quebram a cada mudança de layout.

**Investigação com as ferramentas do navegador.** A aba de elementos mostra o DOM atual, e não o arquivo recebido. Comparar os dois revela se um problema veio do servidor ou do script.
