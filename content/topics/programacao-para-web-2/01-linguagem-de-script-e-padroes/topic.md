---
title: Linguagem de script e padrões da web
summary: O que é um script no navegador, como ele entra na página e quem define os padrões que ele segue.
estimatedMinutes: 40
requires:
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

Uma pessoa preenche um cadastro com quinze campos, clica em "Enviar", espera a página recarregar e descobre que digitou duas senhas diferentes. Atributos do HTML, como `required`, conferem um campo de cada vez, mas não comparam dois campos. Para avisar desse erro na hora, atualizar um total ou buscar dados sem recarregar tudo, a página precisa de um programa que rode **dentro do navegador**.

Esse programa é um **script**: código entregue junto com a página e executado por outro programa, aqui o navegador. A linguagem de script da web é o **JavaScript**.

### Lado cliente e lado servidor

Quando você abre um site, há dois computadores envolvidos:

- O **servidor** guarda os dados e envia os arquivos da página.
- O **cliente** é o navegador no aparelho da pessoa. Ele recebe os arquivos, desenha a página e executa os scripts.

No cliente, cada linguagem tem um papel:

| Linguagem  | Papel                                | Exemplo em um cadastro             |
| ---------- | ------------------------------------ | ---------------------------------- |
| HTML       | Estrutura e conteúdo                 | O campo de e-mail e o seu rótulo   |
| CSS        | Aparência                            | A borda vermelha do campo com erro |
| JavaScript | Comportamento, em resposta a eventos | Comparar as duas senhas e avisar   |

O script do cliente chega ao aparelho de quem visita o site. Essa pessoa pode ler o código, alterá-lo ou desligá-lo. Daí vem uma regra que vale para toda a matéria: **o que roda no cliente melhora a experiência, mas não garante segurança**. O servidor precisa conferir de novo tudo o que recebe.

### Como o script entra na página

O elemento `script` aceita código direto na página:

```html
<p id="mensagem"></p>
<script>
  document.querySelector("#mensagem").textContent = "Olá, turma!";
</script>
```

`document` representa a página, `querySelector` procura um elemento usando um seletor CSS e `textContent` é o texto dele. Você vai estudar tudo isso com calma mais adiante. Por enquanto, basta saber que essa linha troca o texto do parágrafo.

Em projetos reais, o código costuma ficar em um arquivo separado:

```html
<script src="cadastro.js" defer></script>
```

Assim, várias páginas usam o mesmo arquivo, e o navegador pode guardá-lo em cache.

### A ordem importa

O navegador lê o HTML de cima para baixo. Ao encontrar um `script` comum, ele para, executa o código e só depois continua. Se o script procurar um elemento que está mais abaixo, não vai encontrar nada. Há três soluções:

| Forma                              | Quando o código executa                 |
| ---------------------------------- | --------------------------------------- |
| `<script>` no fim do `body`        | Depois dos elementos que vêm antes dele |
| `<script src="..." defer>`         | Depois que todo o HTML foi lido         |
| `<script type="module" src="...">` | Também depois da leitura de todo o HTML |

O atributo `defer` só tem efeito em scripts clássicos com `src`. Em um script escrito dentro da página, ele é ignorado. Já `type="module"` permite dividir o programa em vários arquivos com `import` e `export`, assunto do tópico de funções.

### Quem executa: o motor

A parte do navegador que executa JavaScript se chama **motor**. O Chrome e o Edge usam o V8, o Firefox usa o SpiderMonkey e o Safari usa o JavaScriptCore. O V8 também é a base do **Node.js**, um programa que executa JavaScript fora do navegador, por exemplo em servidores e no terminal.

Isso explica por que `document` existe no navegador, mas não no Node.js. A **linguagem** é a mesma, com variáveis, funções e laços. O que muda é o **ambiente**, que oferece recursos extras: a página, no navegador; os arquivos do computador, no Node.js.

### Quem define as regras: os padrões

Se cada navegador criasse a sua versão da linguagem, você teria que escrever o mesmo site várias vezes. Um **padrão** é um documento público que descreve como algo deve funcionar, para que implementações diferentes se comportem igual.

| Organização | O que define                                                  |
| ----------- | ------------------------------------------------------------- |
| Ecma        | A linguagem, no padrão ECMA-262, chamado de **ECMAScript**    |
| WHATWG      | HTML, DOM e Fetch, em documentos atualizados continuamente    |
| W3C         | CSS, acessibilidade (WCAG) e várias outras tecnologias da web |

ECMAScript é o nome da linguagem no padrão, e JavaScript é o nome usado no dia a dia. O **DOM**, que permite ao script alterar a página, não faz parte do ECMAScript. Ele nasceu em padrões do W3C e hoje é mantido pelo WHATWG, por isso livros mais antigos citam só o W3C.

### Edições do ECMAScript

A primeira edição do ECMA-262 é de 1997. A sexta, de 2015, trouxe grande parte do que se considera JavaScript moderno: `let`, `const`, classes, módulos e funções de seta. Desde então sai uma edição por ano, com o ano no nome: ES2015, ES2016 e assim por diante. "ES6" e "ES2015" são a mesma edição.

As novidades são discutidas por um comitê da Ecma, o **TC39**, com participação de empresas que fazem navegadores. Cada proposta passa por estágios até entrar no padrão.

O recurso estar no padrão não significa que esteja no navegador de quem visita o seu site, pois há aparelhos desatualizados. Você tem três saídas:

1. Consultar tabelas de compatibilidade, como as da MDN Web Docs, antes de usar o recurso.
2. **Detectar o recurso** no código e oferecer uma alternativa.
3. Usar uma ferramenta que converte código novo em código equivalente mais antigo, processo chamado de **transpilação**.

A segunda saída fica assim:

```javascript
if (typeof structuredClone === "function") {
  console.log("Recurso disponível");
} else {
  console.log("Usar a alternativa");
}
```

Testar o recurso é mais confiável do que tentar adivinhar o nome e a versão do navegador.

### Linguagem, biblioteca e framework

Esses três nomes aparecem juntos e não são sinônimos. A **linguagem** é o JavaScript. Uma **biblioteca** é código pronto que você chama quando precisa. Um **framework** define a estrutura do programa e chama o seu código nos momentos certos. Bibliotecas e frameworks são escritos na linguagem, por isso aprender a linguagem primeiro facilita todos eles.

### Seu laboratório: o console

Nas ferramentas do desenvolvedor do navegador (F12 na maioria deles), a aba **Console** executa o que você digita e mostra erros, com arquivo e linha. No código, `console.log` escreve ali:

```javascript
console.log("Total:", 10 + 5);
```

```text
Total: 15
```

## Erros comuns

### Executar o script antes de o elemento existir

```html
<script>
  document.querySelector("#aviso").textContent = "Pronto";
</script>
<p id="aviso"></p>
```

O parágrafo ainda não foi lido, a busca devolve `null` e o console mostra um `TypeError`. Mova o script para depois do parágrafo ou use um arquivo externo com `defer`.

### Confundir JavaScript com Java

São linguagens diferentes, com regras e usos diferentes. O nome parecido vem da época do lançamento, em 1995, quando Java estava em evidência. Ao pesquisar uma dúvida, escreva "JavaScript" por inteiro.

### Confiar só na validação do navegador

O aviso de "campo obrigatório" em JavaScript ajuda quem se distraiu, mas uma pessoa pode enviar dados direto ao servidor, sem passar pela página. Valide no cliente para dar resposta rápida e no servidor para proteger os dados.

### Escrever código dentro de um script com src

```html
<script src="cadastro.js">
  console.log("nunca aparece");
</script>
```

Quando existe `src`, o conteúdo interno não é executado. Use dois elementos `script`, um para cada código.

## No dia a dia das empresas

**Escolha dos navegadores atendidos.** A equipe registra quais navegadores e versões o produto atende. Essa lista configura as ferramentas de transpilação e define onde os testes rodam. Sem ela, a pergunta "posso usar este recurso?" vira discussão a cada tarefa.

**Página em branco em produção.** Um script falha logo no início, e a tela que dependia dele não aparece. A primeira providência é abrir o console, ler a mensagem e localizar o arquivo e a linha. Relatos de erro que trazem esse texto são resolvidos com muito menos idas e vindas.

**Regra duplicada de propósito.** O desconto máximo é conferido na tela, para orientar quem vende, e de novo no servidor, que decide de verdade. Na revisão de código, uma regra que só existe no cliente é apontada como falha.
