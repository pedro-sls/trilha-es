---
title: Eventos do navegador
summary: Reagir a cliques, digitação e envio de formulários, com addEventListener, objeto de evento e propagação.
estimatedMinutes: 55
requires:
  - programacao-para-web-1/tabelas-e-formularios
  - programacao-para-web-2/funcoes
  - programacao-para-web-2/linguagem-de-script-e-padroes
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

Você quer que um botão some 1 a um contador. Os programas que você escreveu até aqui executam de cima para baixo e terminam. Uma página não funciona assim: ela fica aberta, e ninguém sabe quando a pessoa vai clicar, digitar ou rolar a tela. O programa precisa dizer ao navegador: "**quando** houver um clique neste botão, chame esta função". Isso é **programação orientada a eventos**.

Um **evento** é algo que aconteceu na página: um clique, uma tecla, o fim do carregamento. A função que responde a ele é o **ouvinte**, ou tratador.

### Registrar um ouvinte

```html
<button id="somar" type="button">Somar</button>
<p id="total">0</p>

<script>
  const botao = document.querySelector("#somar");
  const saida = document.querySelector("#total");
  let total = 0;

  botao.addEventListener("click", () => {
    total += 1;
    saida.textContent = total;
  });
</script>
```

`querySelector` recebe um seletor CSS e devolve o primeiro elemento que combina com ele. `textContent` é o texto do elemento. `addEventListener` recebe o nome do evento e um callback. O script termina logo, mas o navegador guarda o ouvinte e o chama a cada clique.

O estado, isto é, o valor atual, fica na variável `total`. A tela só o mostra. Essa separação evita ter que ler o texto do parágrafo e convertê-lo de volta para número.

### Eventos mais usados

| Evento             | Quando ocorre                                            |
| ------------------ | -------------------------------------------------------- |
| `click`            | Clique ou toque; em botões, também Enter e espaço        |
| `input`            | A cada mudança no valor de um campo                      |
| `change`           | Quando a mudança é confirmada, em geral ao sair do campo |
| `submit`           | No envio de um formulário                                |
| `keydown`          | Quando uma tecla é pressionada                           |
| `focus` e `blur`   | Quando o elemento recebe ou perde o foco                 |
| `DOMContentLoaded` | Em `document`, quando todo o HTML foi lido               |

Para reagir a quem digita, prefira `input` a `keydown`: ele também percebe texto colado, ditado e preenchimento automático.

### O objeto de evento

O navegador passa ao ouvinte um objeto com os detalhes do que aconteceu:

```html
<label for="nome">Nome</label>
<input id="nome" />
<p id="contagem">0 caracteres</p>

<script>
  document.querySelector("#nome").addEventListener("input", (evento) => {
    const tamanho = evento.target.value.length;
    document.querySelector("#contagem").textContent = `${tamanho} caracteres`;
  });
</script>
```

- `evento.target` é o elemento em que o evento aconteceu.
- `evento.currentTarget` é o elemento em que o ouvinte foi registrado.
- `evento.key`, em eventos de teclado, é a tecla, como `"Enter"` ou `"a"`.

`value` é o conteúdo do campo, sempre um texto.

### Impedir o comportamento padrão

Alguns elementos já têm uma ação própria: o link navega, e o formulário envia os dados e recarrega a página. `preventDefault()` cancela essa ação. O uso mais comum é validar e tratar o formulário com JavaScript:

```html
<form id="cadastro">
  <label for="email">E-mail</label>
  <input id="email" name="email" />
  <button>Enviar</button>
  <p id="erro" role="alert"></p>
</form>

<script>
  const formulario = document.querySelector("#cadastro");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const email = formulario.elements.email.value.trim();
    const mensagem = email.includes("@") ? "" : "Informe um e-mail válido";
    document.querySelector("#erro").textContent = mensagem;
  });
</script>
```

Registre `submit` no **formulário**, e não `click` no botão: é ele que representa o envio, venha de um clique ou da tecla Enter em um campo. `role="alert"` faz leitores de tela anunciarem a mensagem quando ela aparece.

### Propagação

Um clique em um botão dentro de um cartão é também um clique no cartão. Depois de chegar ao elemento de destino, o evento **sobe** pelos elementos que o contêm, até o documento. Essa subida se chama **propagação**, ou bubbling:

```html
<div id="cartao">
  <button id="curtir" type="button">Curtir</button>
</div>

<script>
  document
    .querySelector("#cartao")
    .addEventListener("click", () => console.log("cartão"));
  document
    .querySelector("#curtir")
    .addEventListener("click", () => console.log("botão"));
</script>
```

Um clique no botão mostra `botão` e depois `cartão`. `evento.stopPropagation()` interrompe a subida. Use com moderação, pois outras partes da página podem depender dela. Nem todo evento sobe: `focus` e `blur`, por exemplo, não sobem.

### Delegação: um ouvinte para muitos elementos

A propagação permite registrar **um** ouvinte no elemento de fora e descobrir quem foi clicado:

```html
<ul id="tarefas">
  <li><button data-id="1" type="button">Estudar</button></li>
  <li><button data-id="2" type="button">Treinar</button></li>
</ul>

<script>
  document.querySelector("#tarefas").addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (!botao) {
      return;
    }
    console.log(`Tarefa ${botao.dataset.id}`);
  });
</script>
```

- `closest("button")` procura, a partir do alvo e subindo, o primeiro elemento que combina com o seletor. Ele resolve o caso de haver um ícone dentro do botão. Se não achar, devolve `null`.
- `dataset.id` lê o atributo `data-id`. Atributos `data-` servem para guardar informações suas no HTML.

A **delegação** funciona inclusive para itens criados depois, porque o ouvinte está na lista, que já existia.

### Remover um ouvinte

`removeEventListener` exige **a mesma função** usada no registro, por isso guarde-a em uma variável. Para um ouvinte que deve executar só uma vez, há um atalho: `addEventListener("click", iniciar, { once: true })`.

### Enquanto o ouvinte executa

A página executa o JavaScript em uma fila, um trecho por vez. Enquanto o seu ouvinte está rodando, o navegador não responde a cliques nem redesenha a tela. Um cálculo de cinco segundos em um clique congela a página por cinco segundos. Mantenha os ouvintes curtos.

## Erros comuns

### Executar a função no registro

`botao.addEventListener("click", salvar())` chama `salvar` na hora e registra o resultado dela. Nada acontece no clique. Passe `salvar`, sem parênteses.

### Deixar o formulário recarregar a página

Sem `preventDefault`, a mensagem de erro aparece e some, porque a página recarrega. Se a tela "pisca" ao enviar, verifique isso primeiro.

### Registrar o mesmo comportamento várias vezes

Se o registro está dentro de uma função chamada a cada atualização da tela, com um callback novo por vez, um clique passa a executar a ação duas, três, quatro vezes. Registre uma vez só, fora da função que atualiza, ou use delegação.

### Usar uma div como botão

Uma `div` com `click` não recebe foco pelo teclado nem é anunciada como botão por leitores de tela. O elemento `button` já traz tudo isso. Dentro de formulários, use `type="button"` nos que não enviam, pois o tipo padrão é `submit`.

## No dia a dia das empresas

**Pedido em duplicidade.** A pessoa clica duas vezes em "Finalizar", e o sistema cria dois pedidos. A tela desabilita o botão no primeiro envio e mostra que está processando. O servidor também precisa reconhecer a repetição, pois a rede pode reenviar.

**Busca enquanto digita.** Consultar o servidor a cada letra gera dezenas de pedidos. As equipes usam **debounce**: a cada `input`, cancelam o temporizador anterior e iniciam outro, e a busca só acontece quando a pessoa para de digitar por uma fração de segundo.

**Teste com teclado.** Antes de entregar uma tela, alguém a percorre só com Tab, Enter e espaço. Esse teste simples encontra botões falsos e formulários que só enviam com o mouse.
