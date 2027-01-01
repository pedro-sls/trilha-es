---
title: Objetos do navegador
summary: Usar window, location, history, temporizadores e localStorage para controlar o que está em volta da página.
estimatedMinutes: 50
requires:
  - programacao-para-web-2/eventos-do-navegador
  - programacao-para-web-2/objetos
references:
  - author: SILVA, Maurício Samy
    title: "JavaScript: guia do programador"
    publisher: Novatec
    year: 2010
  - author: FREEMAN, Eric T.; ROBSON, Elisabeth
    title: Use a cabeça! Programação JavaScript
    publisher: Alta Books
    year: 2016
  - author: HAVERBEKE, Marijn
    title: "Eloquent JavaScript: a modern introduction to programming"
    publisher: No Starch Press
    year: 2018
---

## Explicação

Alguém filtra os produtos de uma loja por "livros", copia o endereço e envia a um amigo. O amigo abre o link e vê todos os produtos, sem filtro nenhum. O filtro estava só na memória da página, e o endereço não contava nada sobre ele. Para resolver, o script precisa ler e alterar algo que não é o conteúdo da página: a **barra de endereços**.

O navegador oferece objetos para isso. O conjunto é conhecido como **BOM**, sigla em inglês para modelo de objetos do navegador. É um apelido, e não um padrão único: a maioria desses objetos é descrita no padrão HTML.

### window: o objeto global

`window` representa a janela ou aba, e todos os outros objetos são propriedades dele. Por ser o objeto **global**, seu nome pode ser omitido: `window.location` e `location` são a mesma coisa, assim como `window.setTimeout` e `setTimeout`.

| Objeto               | Para que serve                                  |
| -------------------- | ----------------------------------------------- |
| `document`           | O conteúdo da página, assunto do próximo tópico |
| `location`           | O endereço atual                                |
| `history`            | O histórico de navegação da aba                 |
| `navigator`          | Informações do navegador, como idioma           |
| `localStorage`       | Dados que ficam guardados no navegador          |
| `setTimeout` e afins | Execução com hora marcada                       |

### O endereço: location e URL

Um endereço tem partes com nome:

```text
https://loja.example/produtos?categoria=livros&pagina=2#ofertas
```

| Parte                        | Propriedade |
| ---------------------------- | ----------- |
| `https://loja.example`       | `origin`    |
| `/produtos`                  | `pathname`  |
| `?categoria=livros&pagina=2` | `search`    |
| `#ofertas`                   | `hash`      |

`location` tem essas propriedades para a página atual. A classe `URL` faz o mesmo com qualquer endereço, e `searchParams` lê os parâmetros sem que você precise cortar o texto:

```javascript
const endereco = new URL("https://loja.example/produtos?categoria=livros&pagina=2");
console.log(endereco.pathname);
console.log(endereco.searchParams.get("categoria"));
console.log(endereco.searchParams.get("ordem"));

endereco.searchParams.set("categoria", "arte & design");
console.log(endereco.search);
```

```text
/produtos
livros
null
?categoria=arte+%26+design&pagina=2
```

Observe três detalhes. O valor vem sempre como texto. Um parâmetro ausente dá `null`. E `set` codifica os caracteres especiais: um `&` solto separaria o valor em dois parâmetros.

Para ir a outra página, atribua a `location.href` ou chame `location.assign(endereco)`. Para recarregar, use `location.reload()`.

### Mudar o endereço sem recarregar: history

`history.pushState` troca o endereço e cria uma entrada no histórico, sem carregar nada. É a peça que falta no caso da loja:

```javascript
function filtrar(categoria) {
  const endereco = new URL(location.href);
  endereco.searchParams.set("categoria", categoria);
  history.pushState({}, "", endereco);
  mostrarProdutos(categoria);
}

window.addEventListener("popstate", () => {
  const endereco = new URL(location.href);
  mostrarProdutos(endereco.searchParams.get("categoria"));
});
```

Aqui, `mostrarProdutos` é a sua função que desenha a lista. O evento `popstate` ocorre quando a pessoa usa Voltar ou Avançar entre essas entradas. Ao carregar a página, leia o parâmetro e aplique o filtro. Com isso, o link copiado funciona. Se a mudança não merece uma entrada no histórico, use `replaceState`.

### Tempo: setTimeout e setInterval

`setTimeout` executa uma função **uma vez**, depois de um tempo em milissegundos. `setInterval` a **repete**. Os dois devolvem um identificador, usado para cancelar:

```javascript
let restantes = 3;
const id = setInterval(() => {
  console.log(restantes);
  restantes -= 1;
  if (restantes === 0) {
    clearInterval(id);
    console.log("fim");
  }
}, 10);
```

```text
3
2
1
fim
```

O tempo é um **mínimo**, e não uma promessa. O callback espera a fila ficar livre, e os navegadores atrasam temporizadores de abas em segundo plano. Por isso, um cronômetro não deve contar execuções. Guarde o instante de início com `Date.now()` e calcule a diferença a cada atualização.

Mesmo com tempo 0, o callback só executa depois do código atual:

```javascript
setTimeout(() => console.log("segundo"), 0);
console.log("primeiro");
```

```text
primeiro
segundo
```

### Guardar no navegador: localStorage

`localStorage` guarda pares de chave e valor que continuam ali depois de fechar o navegador. Ele só aceita **textos**, então objetos passam por JSON:

```javascript
const preferencias = { tema: "escuro", fonte: 18 };
localStorage.setItem("preferencias", JSON.stringify(preferencias));

const texto = localStorage.getItem("preferencias");
const lidas = texto === null ? { tema: "claro", fonte: 16 } : JSON.parse(texto);
```

`getItem` devolve `null` se a chave não existir, por isso há um valor padrão. `removeItem(chave)` apaga uma chave. O `sessionStorage` tem os mesmos métodos, mas os dados duram só até a aba ser fechada.

Limites que você precisa conhecer:

- O espaço é pequeno, na ordem de alguns megabytes por origem.
- Os dados ficam só naquele navegador, e a pessoa pode apagá-los.
- Cada **origem** (protocolo, domínio e porta) tem o seu espaço separado.
- Qualquer script da página consegue ler tudo. **Não guarde senhas** nem dados sigilosos.
- O navegador pode bloquear o recurso e lançar um erro. Isso acontece, por exemplo, em páginas isoladas como a área de exercícios deste site. Teste em um arquivo seu.

### Preferências do aparelho

`navigator.language` informa o idioma preferido, como `"pt-BR"`. `matchMedia` testa uma media query do CSS:

```javascript
const prefereEscuro = matchMedia("(prefers-color-scheme: dark)").matches;
```

Não use `navigator.userAgent` para decidir se um recurso existe. Esse texto é cheio de exceções históricas e pode ser alterado. Teste o próprio recurso, como em `if ("share" in navigator)`.

### Janelas de diálogo

`alert`, `confirm` e `prompt` abrem caixas simples. Elas **travam** a página até a resposta e não aceitam o seu estilo. Servem para um teste rápido. Em um produto, use mensagens na página ou o elemento `dialog`.

## Erros comuns

### Guardar um objeto direto no localStorage

`localStorage.setItem("carrinho", carrinho)` converte o objeto para o texto `"[object Object]"`, e os dados se perdem. Use `JSON.stringify` ao guardar e `JSON.parse` ao ler.

### Criar intervalos sem cancelar o anterior

A cada clique em "Iniciar", um novo `setInterval` começa, e o relógio passa a andar duas vezes mais rápido. Guarde o identificador e chame `clearInterval` antes de criar outro.

### Montar parâmetros juntando textos

`"?busca=" + texto` quebra quando o texto tem `&`, `#` ou `+`. Use `searchParams.set`, que faz a codificação.

### Comparar o parâmetro com um número

`searchParams.get("pagina") === 2` é sempre falso, pois o valor é o texto `"2"`. Converta com `Number` e trate o caso `null`, já que `Number(null)` é 0.

## No dia a dia das empresas

**Links que podem ser compartilhados.** Filtros, página e ordenação de um relatório ficam na URL. O suporte pede o link, abre e vê a mesma tela que o cliente. Sem isso, cada atendimento começa com uma lista de instruções.

**Sessão que expira.** Um sistema interno avisa que a sessão vai terminar em dois minutos. O aviso compara o horário atual com o de expiração, porque só contar execuções do temporizador daria errado quando o notebook entra em suspensão.

**Dados antigos no navegador.** A versão nova do sistema lê do `localStorage` um objeto salvo pela versão antiga, sem um campo que agora é obrigatório, e a tela quebra só para parte das pessoas. As equipes guardam um número de versão junto dos dados e descartam ou convertem o que for antigo.
