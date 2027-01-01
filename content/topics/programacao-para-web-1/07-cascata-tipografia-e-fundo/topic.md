---
title: Cascata, herança, tipografia e plano de fundo
summary: Como o navegador decide entre regras em conflito e como compor textos legíveis sobre fundos adequados.
estimatedMinutes: 55
requires:
  - programacao-para-web-1/sintaxe-do-css
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

Você escreve `.destaque { color: green; }`, recarrega a página e o texto continua cinza. No inspetor, a sua declaração aparece riscada. Ela foi lida, mas perdeu para outra. Para corrigir sem tentativa e erro, é preciso conhecer o critério de desempate do navegador.

### A cascata

Quando duas ou mais declarações definem a mesma propriedade do mesmo elemento, a **cascata** escolhe uma. Os critérios são aplicados em ordem, e o seguinte só conta se houver empate no anterior:

1. **Origem e importância.** Os seus estilos vencem os padrões do navegador. Uma declaração com `!important` vence as comuns.
2. **Estilo no atributo.** O que está em `style="..."` vence as regras do CSS.
3. **Especificidade.** O seletor mais específico vence.
4. **Ordem.** No empate, vale a declaração que vem por último.

Há ainda as camadas, criadas com `@layer`, que projetos maiores usam para organizar prioridades antes da especificidade. Por enquanto, os quatro critérios bastam.

### Calcular a especificidade

Conte três quantidades no seletor:

- A: seletores de `id`.
- B: classes, atributos e pseudoclasses.
- C: elementos e pseudoelementos.

Compare primeiro A, depois B, depois C. O maior vence na primeira diferença:

| Seletor      | A   | B   | C   |
| ------------ | --- | --- | --- |
| `p`          | 0   | 0   | 1   |
| `nav a`      | 0   | 0   | 2   |
| `.destaque`  | 0   | 1   | 0   |
| `p.destaque` | 0   | 1   | 1   |
| `a:hover`    | 0   | 1   | 1   |
| `#menu a`    | 1   | 0   | 1   |

Não é uma soma: um seletor com uma classe vence outro com dez elementos, e um `id` vence qualquer quantidade de classes.

Agora o mistério do início tem solução:

```css
#conteudo p {
  color: gray;
}

.destaque {
  color: green;
}
```

Em `<p class="destaque">` dentro de `#conteudo`, a primeira regra tem (1, 0, 1) e a segunda tem (0, 1, 0). O `id` decide, e a ordem nem chega a ser consultada. A melhor saída é baixar a especificidade da primeira, trocando `#conteudo p` por `main p`. Com (0, 0, 2), ela perde para a classe.

### Herança

Algumas propriedades passam do elemento pai para os filhos. É a **herança**. Ela vale sobretudo para as propriedades de texto, como `color`, `font-family`, `font-size` e `line-height`. Por isso basta definir a fonte no `body`. Já margens, bordas, fundos e larguras não são herdados, o que evita que cada parágrafo repita a borda da caixa em que está.

Um valor herdado é o mais fraco de todos: qualquer regra que atinja o próprio elemento vence, mesmo com especificidade baixa. É por isso que links não ficam com a cor do parágrafo em volta: o navegador já tem uma regra própria para `a`.

Botões e campos também recebem do navegador uma fonte própria. Para que sigam a página, peça a herança:

```css
button,
input,
select,
textarea {
  font: inherit;
}
```

A palavra `inherit` funciona em qualquer propriedade.

### Tipografia

```css
body {
  font-family: "Segoe UI", Roboto, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #1f2937;
}
```

`font-family` recebe uma lista de alternativas. O navegador usa a primeira que estiver instalada, e o último item deve ser um nome genérico, como `sans-serif`, `serif` ou `monospace`, que sempre existe. Nomes com espaço vão entre aspas.

`line-height` é a altura da linha. Escrito sem unidade, o número multiplica o tamanho de letra de cada elemento, então títulos e textos ficam proporcionais. Para textos corridos, algo em torno de 1.5 é um bom começo.

Outras propriedades úteis são `font-weight`, com 400 para o peso normal e 700 para o negrito, `font-style`, `text-align`, `letter-spacing` e `text-transform`.

Linhas muito longas cansam, porque o olho se perde ao voltar para o começo da seguinte. Limite a largura com a unidade `ch`, que corresponde à largura do algarismo zero na fonte atual:

```css
article p {
  max-width: 65ch;
}
```

Para usar uma fonte que o visitante pode não ter, publique o arquivo e registre-o:

```css
@font-face {
  font-family: "Fonte da Marca";
  src: url("../fontes/marca.woff2") format("woff2");
  font-display: swap;
}
```

`font-display: swap` mostra o texto com uma fonte alternativa enquanto o arquivo não chega. Confira a licença da fonte e carregue só os pesos que usa, pois cada um é um arquivo.

### Plano de fundo

```css
.capa {
  background-color: #1b2a41;
  background-image: url("../imagens/campus.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: white;
}
```

- `background-size: cover` faz a imagem cobrir toda a área, cortando o que sobrar. Com `contain`, ela aparece inteira e pode deixar espaços.
- `background-position` escolhe a parte que fica visível.
- `background-repeat: no-repeat` impede a repetição, que é o padrão.
- `background-color` aparece enquanto a imagem carrega ou se ela falhar. Escolha uma cor em que o texto continue legível.

O endereço dentro de `url()` parte da pasta do **arquivo CSS**, e não da página.

Um **degradê** é uma imagem gerada pelo próprio CSS. Várias imagens podem ser empilhadas, e a primeira fica por cima. Com um degradê escuro e transparente sobre a foto, o texto claro fica legível:

```css
.capa {
  background-image:
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url("../imagens/campus.jpg");
}
```

Imagens que trazem informação devem ser `img` com `alt`, porque o fundo não tem texto alternativo.

### Contraste

O **contraste** compara a claridade do texto com a do fundo. A recomendação de acessibilidade WCAG, no nível AA, pede ao menos 4,5 para 1 em textos comuns e 3 para 1 em textos grandes. O seletor de cores do inspetor costuma mostrar essa razão. Cinza claro sobre branco parece elegante no seu monitor e some na tela de um celular ao sol.

Também não use só a cor para informar. "Os campos em vermelho são obrigatórios" não ajuda quem não distingue o vermelho. Acrescente um texto ou um ícone com rótulo.

## Erros comuns

### Resolver todo conflito com !important

Funciona na hora, mas a próxima mudança também precisará de `!important`, e as prioridades deixam de fazer sentido. Descubra no inspetor qual regra vence e ajuste a especificidade.

### Estilizar por id

`#menu` é difícil de sobrepor com classes. Reserve o `id` para links internos e rótulos de formulário, e use classes para o estilo.

### Achar que a ordem das classes no HTML importa

`class="aviso erro"` e `class="erro aviso"` são equivalentes. No empate de especificidade, vale a ordem das regras no **CSS**.

### Usar line-height com unidade no body

Com `line-height: 24px`, os filhos herdam 24px, inclusive um título de 40px, cujas linhas se sobrepõem. Sem unidade, cada elemento calcula a própria altura.

## No dia a dia das empresas

**CSS que ninguém quer tocar.** Em um sistema antigo, cada correção acrescentou um seletor mais longo que o anterior. A equipe passa a escrever regras com uma única classe e a remover os `id` do estilo. As mudanças voltam a ser previsíveis.

**Fonte que atrasa a página.** O time de marketing pede seis pesos da fonte da marca. Quem desenvolve mostra o tamanho dos arquivos na aba Rede e propõe dois. O visual quase não muda, e o texto aparece mais cedo no celular.

**Texto sobre foto.** O banner do site recebe uma foto nova a cada campanha. Com o degradê escuro definido no CSS, o título continua legível mesmo quando a foto é clara.
