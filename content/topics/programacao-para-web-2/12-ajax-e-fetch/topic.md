---
title: AJAX e Fetch API
summary: Buscar e enviar dados sem recarregar a página, com promessas, async/await e tratamento de falhas.
estimatedMinutes: 65
requires:
  - programacao-para-web-1/fundamentos-da-web
  - programacao-para-web-2/api-dom
  - programacao-para-web-2/objetos
references:
  - author: HAVERBEKE, Marijn
    title: "Eloquent JavaScript: a modern introduction to programming"
    publisher: No Starch Press
    year: 2018
  - author: FREEMAN, Eric T.; ROBSON, Elisabeth
    title: Use a cabeça! Programação JavaScript
    publisher: Alta Books
    year: 2016
  - author: MACHADO, Kheronn Khennedy
    title: "Angular 11 e Firebase: Construindo uma aplicação integrada com a plataforma do Google"
    publisher: Casa do Código
    year: 2021
---

## Explicação

Você digita o CEP em uma loja, e o valor do frete aparece sem a página recarregar. O script pediu os dados ao servidor, esperou a resposta e atualizou só um pedaço da tela. Essa técnica recebeu o nome de **AJAX**, sigla em inglês para JavaScript e XML assíncronos. O nome ficou, mas hoje o formato mais comum é o JSON, e a ferramenta é a **Fetch API**. Em código antigo, você encontrará o objeto `XMLHttpRequest`, que faz o mesmo papel.

### Pedido e resposta

O navegador e o servidor conversam por **HTTP**. Cada pedido tem um **método**, que indica a intenção, e cada resposta tem um **status**, um número que resume o que houve:

| Método   | Intenção usual |
| -------- | -------------- |
| `GET`    | Ler dados      |
| `POST`   | Criar          |
| `PUT`    | Substituir     |
| `DELETE` | Remover        |

| Status | Significado               |
| ------ | ------------------------- |
| 200    | Deu certo                 |
| 201    | Criado                    |
| 404    | Não encontrado            |
| 500    | Falha interna do servidor |

De forma geral, status de 200 a 299 indicam sucesso, de 400 a 499, problema no pedido, e de 500 a 599, problema no servidor. Uma **API web** é o conjunto de endereços que um servidor oferece para programas, e não para pessoas.

### O problema da espera

A resposta pode demorar segundos. Se o JavaScript parasse para esperar, a página congelaria. Por isso, `fetch` é **assíncrono**: ele inicia o pedido e devolve, na hora, uma **promessa** (`Promise`). A promessa é um objeto que representa um resultado futuro e tem três estados possíveis:

- **pendente**: ainda não terminou;
- **cumprida**: terminou e tem um valor;
- **rejeitada**: falhou e tem um erro.

### async e await

Dentro de uma função marcada com `async`, `await` espera a promessa terminar e entrega o valor. Só **aquela função** fica em pausa. O restante da página continua funcionando.

```javascript
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

async function preparar() {
  console.log("2. pedido feito");
  await esperar(10);
  console.log("4. resposta chegou");
}

console.log("1. antes");
preparar();
console.log("3. a página segue");
```

```text
1. antes
2. pedido feito
3. a página segue
4. resposta chegou
```

A função `esperar` cria uma promessa cumprida depois de um tempo. Siga os números: quando `preparar` chega ao `await`, o controle volta para quem a chamou.

Uma função `async` devolve **sempre** uma promessa. Quem quiser o resultado também precisa de `await`.

### Buscar dados com fetch

```javascript
async function buscarProduto(id) {
  const resposta = await fetch(`https://api.loja.example/produtos/${id}`);
  if (!resposta.ok) {
    throw new Error(`Falha na busca: status ${resposta.status}`);
  }
  return resposta.json();
}
```

São três passos:

1. `await fetch(...)` espera os cabeçalhos da resposta.
2. `resposta.ok` é verdadeiro para status de 200 a 299. Esse teste é **obrigatório**, porque `fetch` só rejeita a promessa quando não consegue completar o pedido, por exemplo sem internet. Um 404 ou um 500 é uma resposta que chegou, e a promessa é cumprida.
3. `resposta.json()` lê o corpo e o converte. Também é assíncrono.

O endereço `api.loja.example` é fictício. Para experimentar de verdade, use uma API pública a partir de uma página sua.

### Enviar dados

```javascript
async function criarProduto(produto) {
  const resposta = await fetch("https://api.loja.example/produtos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(produto),
  });
  if (!resposta.ok) {
    throw new Error(`Falha ao criar: status ${resposta.status}`);
  }
  return resposta.json();
}
```

O `body` é texto, por isso o `JSON.stringify`. O cabeçalho `Content-Type` avisa ao servidor o formato.

### Os três estados da tela

Uma tela que busca dados precisa mostrar **carregando**, **sucesso** e **erro**:

```javascript
async function mostrarProduto(id) {
  const saida = document.querySelector("#produto");
  saida.textContent = "Carregando...";
  try {
    const produto = await buscarProduto(id);
    saida.textContent = `${produto.nome}: R$ ${produto.preco.toFixed(2)}`;
  } catch (erro) {
    console.error(erro);
    saida.textContent = "Não foi possível carregar o produto. Tente de novo.";
  }
}
```

O `catch` recebe tanto a falha de rede quanto o erro lançado por causa do status. A pessoa lê uma mensagem simples, e o detalhe técnico vai para o console.

### Vários pedidos ao mesmo tempo

Dois `await` seguidos fazem o segundo pedido esperar o primeiro. Se um não depende do outro, inicie os dois juntos com `Promise.all`:

```javascript
const responder = (valor, ms) =>
  new Promise((resolver) => setTimeout(resolver, ms, valor));

async function carregarPainel() {
  const [vendas, clientes] = await Promise.all([responder(120, 20), responder(35, 10)]);
  console.log(vendas, clientes);
}

carregarPainel();
```

```text
120 35
```

Os resultados vêm na ordem da lista, mesmo que o segundo termine antes. Se **uma** promessa falhar, `Promise.all` falha. Quando os resultados parciais servem, use `Promise.allSettled`, que informa o que houve com cada uma.

### then e catch

Antes de `async/await`, o encadeamento era feito com métodos, e você ainda vai encontrar esse estilo:

```javascript
fetch("/api/produtos/1")
  .then((resposta) => {
    if (!resposta.ok) {
      throw new Error(`Falha na busca: status ${resposta.status}`);
    }
    return resposta.json();
  })
  .then((produto) => console.log(produto.nome))
  .catch((erro) => console.error(erro));
```

As promessas são as mesmas. Só muda a escrita.

### CORS: por que o navegador bloqueou?

Por segurança, um script só lê respostas da sua própria **origem** (protocolo, domínio e porta). Para outra origem, o servidor precisa autorizar por cabeçalhos, mecanismo chamado **CORS**. Se o console mostrar um erro de CORS, a correção costuma ser no servidor da API, e não no seu `fetch`.

### Serviços de nuvem para dados e usuários

Criar um servidor só para guardar dados e fazer login dá trabalho. Serviços como Firebase e Supabase oferecem banco de dados e **autenticação** prontos, acessados do navegador por uma biblioteca que faz pedidos HTTP por você. O fluxo típico:

1. A pessoa entra, e o serviço confere a identidade.
2. O navegador recebe um **token**, um texto que comprova o login por um tempo limitado.
3. Cada pedido leva o token, e o serviço decide o que aquela pessoa pode ler ou alterar.

A chave **pública** do projeto pode aparecer no código da página, porque ela identifica o projeto e não dá acesso irrestrito. Quem protege os dados são as **regras de acesso** configuradas no serviço. Já uma chave **secreta**, de administração, nunca pode ir para o navegador.

## Erros comuns

### Esquecer o await

`const produto = buscarProduto(1);` guarda a promessa, e `produto.nome` é `undefined`. No console, você vê `Promise`. Escreva `await buscarProduto(1)`.

### Tratar 404 como sucesso

Sem testar `resposta.ok`, o código tenta ler `nome` do corpo da resposta de erro e mostra "undefined" na tela. Teste o status antes de usar os dados.

### Esperar em sequência sem necessidade

Um `await` dentro de um laço faz dez pedidos um depois do outro. Se são independentes, crie a lista de promessas com `map` e use `Promise.all`.

### Ler o corpo duas vezes

O corpo da resposta só pode ser lido uma vez. Chamar `resposta.text()` para conferir e depois `resposta.json()` lança um erro. Guarde o resultado da primeira leitura.

## No dia a dia das empresas

**Resposta antiga na tela.** Em uma busca enquanto a pessoa digita, o resultado de "ca" pode chegar depois do resultado de "caderno" e tomar o lugar dele. As equipes cancelam o pedido anterior com `AbortController` ou ignoram respostas que não são da última busca.

**Servidor que ainda não existe.** As equipes de tela e de servidor combinam o formato do JSON e trabalham ao mesmo tempo. Enquanto a API não fica pronta, a tela usa uma função que simula as respostas, inclusive as de erro. Os exercícios deste tópico usam essa técnica.

**Chave secreta no código da página.** Alguém coloca a chave de administração do banco no JavaScript, e qualquer visitante pode lê-la na aba de rede. Apagar do código não basta: a chave precisa ser trocada, pois já foi exposta.
