---
title: Estrutura de um documento HTML
summary: Como elementos, atributos e entidades formam uma página válida, organizada e fácil de manter.
estimatedMinutes: 45
requires:
  - programacao-para-web-1/fundamentos-da-web
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

Você digita o aviso de uma reunião em um editor de texto simples, como o Bloco de Notas, com título, data e lista de assuntos. Salva com o nome `aviso.html` e, com dois cliques no arquivo, ele abre no navegador. Tudo aparece emendado em uma linha só. As quebras de linha que você digitou sumiram, e nada indica o que é título. O navegador precisa que você marque o papel de cada trecho. Essa marcação é o HTML.

### Elementos

Um **elemento** é um pedaço da página com um papel definido. Em geral ele tem uma **tag** de abertura, um conteúdo e uma tag de fechamento:

```html
<p>A reunião começa às 14h.</p>
```

`<p>` abre, `</p>` fecha, e o conjunto é um elemento de parágrafo. Alguns elementos não têm conteúdo e por isso não têm fechamento, como `<br>`, que quebra a linha, e `<img>`, que mostra uma imagem. São os **elementos vazios**.

Elementos podem ficar dentro de outros, desde que fechem na ordem inversa à da abertura:

```html
<p>A sala mudou para a <strong>203</strong>.</p>
```

Aqui, `strong` é **filho** de `p`. Com esse encaixe, a página forma uma árvore, e você usará essa ideia o tempo todo no CSS.

### Atributos

Um **atributo** dá uma informação extra ao elemento e fica na tag de abertura, no formato `nome="valor"`:

```html
<a href="pauta.html" id="link-pauta">Ver a pauta</a>
```

`href` diz para onde o link leva. `id` dá ao elemento um nome que não pode se repetir na página. Já `class` indica um grupo, pode se repetir e aceita vários nomes separados por espaço, como em `class="aviso urgente"`. Alguns atributos são **booleanos**: basta estarem presentes para valerem, como `disabled` em um botão.

### O esqueleto de uma página

Todo documento parte desta estrutura:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Reunião da turma</title>
  </head>
  <body>
    <h1>Reunião da turma</h1>
    <p>A reunião começa às 14h.</p>
  </body>
</html>
```

| Trecho                     | Papel                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `<!doctype html>`          | pede ao navegador que siga as regras atuais, e não um modo de compatibilidade antigo  |
| `<html lang="pt-BR">`      | é a raiz da árvore e informa o idioma, o que orienta a pronúncia dos leitores de tela |
| `<head>`                   | guarda informações sobre a página, que não aparecem no corpo dela                     |
| `<meta charset="utf-8" />` | diz como os caracteres foram gravados, para os acentos saírem certos                  |
| `<meta name="viewport" …>` | faz a página usar a largura real do celular                                           |
| `<title>`                  | é o texto da aba do navegador e dos favoritos                                         |
| `<body>`                   | contém tudo o que aparece na página                                                   |

A barra em `<meta … />` é opcional nos elementos vazios. Alguns formatadores de código a acrescentam. Com ou sem ela, o resultado é igual.

### Espaços e comentários

O navegador trata uma sequência de espaços e quebras de linha como um único espaço. Por isso o recuo do código não altera a página. Use dois espaços por nível para enxergar quem está dentro de quem.

Um comentário fica entre `<!--` e `-->`. Ele não aparece na tela, mas qualquer visitante o lê ao pedir o código-fonte. Não escreva senhas nem recados internos ali.

### Entidades: escrever caracteres reservados

Como mostrar na página o texto `<p>`, sem que o navegador crie um parágrafo? Com **entidades**, códigos que começam com `&` e terminam com `;`:

| Entidade | Mostra                                               |
| -------- | ---------------------------------------------------- |
| `&lt;`   | `<`                                                  |
| `&gt;`   | `>`                                                  |
| `&amp;`  | `&`                                                  |
| `&quot;` | `"`, útil dentro do valor de um atributo             |
| `&nbsp;` | um espaço que impede a quebra de linha naquele ponto |

Exemplo:

```html
<p>A tag &lt;p&gt; cria um parágrafo.</p>
<p>Taxa: R$&nbsp;25,00</p>
```

Na tela, a primeira linha mostra "A tag `<p>` cria um parágrafo." Na segunda, o valor nunca se separa do "R$". Letras acentuadas não precisam de entidade quando o arquivo é gravado em UTF-8 e declara isso.

### Regiões da página

Uma página costuma ter topo, menu, conteúdo e rodapé. O HTML tem elementos para cada região:

```html
<body>
  <header>
    <h1>Agenda da turma</h1>
    <nav>
      <a href="index.html">Início</a>
      <a href="provas.html">Provas</a>
    </nav>
  </header>
  <main>
    <section>
      <h2>Esta semana</h2>
      <p>Entrega do trabalho na sexta-feira.</p>
    </section>
  </main>
  <footer>
    <p>Mantida pela representação da turma.</p>
  </footer>
</body>
```

- `header`: abertura da página ou de uma seção.
- `nav`: grupo de links de navegação.
- `main`: conteúdo principal, um só visível por página.
- `section`: parte temática, em geral com título.
- `article`: conteúdo que faz sentido sozinho, como uma notícia.
- `footer`: encerramento.

Quando nenhum deles descreve o trecho e você só precisa agrupar elementos, use `div`, que não tem significado. Para um pedaço de texto dentro de uma linha, o equivalente é `span`. Usar o elemento que corresponde ao significado se chama **HTML semântico**. Com ele, quem usa leitor de tela pula direto para o conteúdo principal, e quem mantém o código entende a página mais rápido.

### Os arquivos de um projeto

Uma aplicação simples de frontend cabe nesta organização:

```text
agenda/
  index.html
  provas.html
  css/
    estilo.css
  imagens/
    turma.jpg
```

`index.html` é o nome que os servidores normalmente procuram quando a URL termina em uma pasta. O estilo é ligado à página dentro do `head`:

```html
<link rel="stylesheet" href="css/estilo.css" />
```

Use nomes de arquivos em minúsculas, sem espaços nem acentos. Em muitos servidores, `Foto.jpg` e `foto.jpg` são arquivos diferentes.

### Conferir a página

O navegador é tolerante: ele tenta consertar o HTML errado sem avisar. Por isso, "aparece certo" não quer dizer que esteja certo. O W3C mantém um validador em `validator.w3.org`, que aponta tags sem fechamento, atributos inexistentes e encaixes inválidos. Outra ferramenta é o painel **Elementos** ou **Inspetor**, aberto com F12, que mostra a árvore que o navegador realmente montou.

## Erros comuns

### Fechar as tags na ordem errada

```html
<p>Prazo: <strong>sexta-feira</p></strong>
```

O `strong` abriu dentro do parágrafo e precisa fechar dentro dele: `<p>Prazo: <strong>sexta-feira</strong></p>`. O navegador até tenta corrigir, mas a árvore resultante pode não ser a que você imaginou.

### Repetir o mesmo id

Dois elementos com `id="aviso"` tornam ambíguos o link `#aviso` e outros recursos que dependem do `id`. Para marcar vários elementos do mesmo tipo, use `class="aviso"`.

### Esquecer o charset e ver acentos trocados

Se "reunião" aparece como "reuniÃ£o", o arquivo foi gravado em UTF-8 e lido como se fosse outra codificação. Coloque `<meta charset="utf-8" />` no início do `head` e confira se o editor grava em UTF-8.

### Colocar conteúdo visível no head

Um `<h1>` escrito no `head` obriga o navegador a encerrar essa parte antes da hora. As informações que vierem depois, como o `<title>`, acabam no corpo da página montada. No `head` ficam só dados sobre a página.

## No dia a dia das empresas

**Validação automática.** Uma equipe roda um verificador de HTML a cada alteração enviada ao repositório. Um `id` repetido ou um campo sem rótulo aparece no relatório antes de chegar aos clientes.

**Texto que vem de pessoas.** Um sistema de chamados mostra na página o que o cliente escreveu. Se alguém digitar `<b>`, o sistema precisa exibir esses caracteres, e não interpretá-los. Trocar `<` por `&lt;` na hora de montar o HTML também evita que um texto malicioso vire código.

**Manutenção por outra pessoa.** Quem herda uma página com `header`, `main` e `footer` localiza cada parte em segundos. Uma página feita só de `div` aninhadas exige ler quase tudo antes de mexer.
