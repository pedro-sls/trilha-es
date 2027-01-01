---
title: Títulos, parágrafos, ênfase, imagens, listas e links
summary: Como marcar o conteúdo de uma página para que ela faça sentido na tela, no teclado e no leitor de tela.
estimatedMinutes: 50
requires:
  - programacao-para-web-1/documento-html
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

Uma receita de família chegou por mensagem, em um bloco único de texto. Para cozinhar com ela, você precisa achar os ingredientes, seguir os passos em ordem e notar o aviso sobre a panela quente. No papel, você usaria um título, uma lista, números e um grifo. No HTML, cada um desses recursos tem um elemento próprio.

### Títulos formam um sumário

Há seis níveis de título, de `h1` a `h6`. O `h1` dá nome à página, `h2` marca as partes principais e `h3` divide uma parte:

```html
<h1>Bolo de milho</h1>
<h2>Ingredientes</h2>
<h2>Modo de preparo</h2>
<h3>Massa</h3>
<h3>Cobertura</h3>
```

Escolha o nível pela posição no sumário, e não pelo tamanho da letra, que o CSS muda depois. Quem usa leitor de tela costuma navegar de título em título, como quem corre os olhos pela página. Use um `h1` por página e não pule níveis ao descer: depois de um `h2`, a subdivisão é `h3`.

### Parágrafos e quebras

Cada parágrafo vai em um `p`. O elemento `br` quebra a linha dentro do mesmo parágrafo e serve para casos em que a quebra faz parte do conteúdo, como versos e endereços:

```html
<p>
  Rua das Flores, 120<br />
  Bairro Centro
</p>
```

Para aumentar a distância entre parágrafos, use CSS, e não vários `br` seguidos.

### Importância e ênfase

- `strong` indica que o trecho é importante: `<strong>Não abra o forno antes de 30 minutos.</strong>`
- `em` indica ênfase, a palavra que você acentuaria ao falar: `Use fubá <em>fino</em>.`

Os navegadores mostram `strong` em negrito e `em` em itálico, mas a aparência é consequência. Se você quer só o negrito, sem importância especial, a escolha é o CSS.

### Listas

Use `ul` quando a ordem não importa e `ol` quando importa. Nas duas, cada item é um `li`:

```html
<ul>
  <li>3 espigas de milho</li>
  <li>2 ovos</li>
</ul>

<ol>
  <li>Bata tudo no liquidificador.</li>
  <li>Despeje na forma untada.</li>
  <li>Asse por 40 minutos.</li>
</ol>
```

O navegador numera os itens da `ol`. Se você incluir um passo no meio, a numeração se ajusta. Os filhos diretos de `ul` e `ol` devem ser `li`. Para criar uma sublista, coloque a nova lista **dentro** do `li` a que ela pertence:

```html
<ul>
  <li>
    Cobertura
    <ul>
      <li>Coco ralado</li>
      <li>Leite condensado</li>
    </ul>
  </li>
</ul>
```

Há também a lista de descrição, `dl`, com termos em `dt` e explicações em `dd`. Ela serve para glossários e pares como "Rendimento: 12 fatias".

### Links

O elemento `a` cria um link, e `href` informa o destino:

```html
<a href="https://www.example.com/">Site de exemplo</a>
<a href="receitas/bolo.html">Receita do bolo</a>
<a href="#preparo">Ir para o modo de preparo</a>
<a href="mailto:contato@example.com">Escrever para a cozinha</a>
```

O primeiro endereço é **absoluto**, com esquema e host. O segundo é **relativo**: parte da pasta em que está a página atual. O terceiro leva ao elemento da mesma página que tem `id="preparo"`.

Suponha que a página atual seja `/cozinha/index.html`:

| `href`          | Destino                                                     |
| --------------- | ----------------------------------------------------------- |
| `bolo.html`     | `/cozinha/bolo.html`                                        |
| `doces/pe.html` | `/cozinha/doces/pe.html`                                    |
| `../sobre.html` | `/sobre.html`, porque `..` sobe uma pasta                   |
| `/sobre.html`   | `/sobre.html`, porque a barra inicial parte da raiz do site |

O texto do link deve dizer para onde ele leva. Leitores de tela podem listar todos os links da página, e uma lista com seis "clique aqui" não ajuda ninguém. Prefira "Baixar o plano de ensino (PDF)".

### Imagens

```html
<img
  src="imagens/bolo.jpg"
  alt="Bolo de milho cortado, com coco ralado por cima"
  width="800"
  height="600"
/>
```

- `src` é o endereço do arquivo e segue as mesmas regras do `href`.
- `alt` é o **texto alternativo**. Ele é lido pelo leitor de tela e aparece se a imagem não carregar.
- `width` e `height` informam o tamanho original em pixels. Com eles, o navegador reserva o espaço, e o texto não pula quando a foto chega.

O `alt` depende da função da imagem na página:

| Situação                                        | O que escrever                                      |
| ----------------------------------------------- | --------------------------------------------------- |
| A imagem traz informação                        | a informação que ela traz, em uma frase curta       |
| A imagem é o único conteúdo de um link          | o destino do link, como `alt="Página inicial"`      |
| A imagem é só enfeite ou repete o texto ao lado | `alt=""`, vazio, para que o leitor de tela a ignore |

Vazio é diferente de ausente. Sem o atributo, alguns leitores de tela anunciam o nome do arquivo.

Quando a imagem precisa de legenda, use `figure`:

```html
<figure>
  <img src="imagens/bolo.jpg" alt="Bolo de milho cortado, com coco ralado por cima" />
  <figcaption>O bolo rende 12 fatias.</figcaption>
</figure>
```

A legenda complementa a imagem, e o `alt` a substitui. Por isso os dois textos não devem ser iguais.

Quanto ao formato, JPEG, WebP e AVIF são adequados a fotos, PNG serve para imagens com transparência ou capturas de tela, e SVG é ideal para logotipos e ícones, pois é um desenho que cresce sem perder nitidez.

### Um exemplo completo

```html
<main>
  <h1>Bolo de milho</h1>
  <p>Fica pronto em <strong>50 minutos</strong>.</p>
  <h2>Ingredientes</h2>
  <ul>
    <li>3 espigas de milho</li>
    <li>2 ovos</li>
  </ul>
  <h2 id="preparo">Modo de preparo</h2>
  <ol>
    <li>Bata tudo no liquidificador.</li>
    <li>Asse por 40 minutos.</li>
  </ol>
  <p><a href="index.html">Ver todas as receitas</a></p>
</main>
```

Leia só as tags, sem o texto: ainda dá para perceber que há um título, uma lista sem ordem e uma sequência de passos. Esse é um bom teste para a sua marcação.

## Erros comuns

### Escolher o título pelo tamanho

Usar `h4` porque "a letra do `h2` é grande demais" quebra o sumário da página. Use o nível correto e ajuste o tamanho com CSS.

### Imitar uma lista com traços

```html
<p>- ovos<br />- milho<br />- leite</p>
```

Para o navegador, isso é um parágrafo só. O leitor de tela não informa quantos itens existem nem permite pular entre eles. Use `ul` com um `li` para cada item.

### Usar o caminho do seu computador

`src="C:\Users\ana\bolo.jpg"` só faz sentido na máquina da Ana. No site publicado, ninguém tem acesso a essa pasta. Copie a imagem para a pasta do projeto e use um endereço relativo com barras normais, como `imagens/bolo.jpg`.

### Escrever alt genérico

`alt="imagem"` ou `alt="IMG_2041.jpg"` não informa nada. Pense no que você diria a alguém por telefone para que a pessoa entendesse a página sem ver a foto.

## No dia a dia das empresas

**Central de ajuda.** Uma empresa publica um passo a passo como lista ordenada, com `id` em cada seção. O atendente envia ao cliente um link que termina em `#trocar-senha`, e a página abre no ponto certo.

**Revisão de acessibilidade.** Antes de lançar uma loja virtual, a equipe percorre a página com o leitor de tela. Aparecem três problemas: fotos sem `alt`, títulos fora de ordem e links chamados "saiba mais". São correções de minutos no HTML.

**Links quebrados.** Alguém renomeia uma pasta de imagens e dezenas de páginas perdem as fotos. Muitas equipes rodam um verificador de links antes da publicação para descobrir isso antes dos visitantes.
