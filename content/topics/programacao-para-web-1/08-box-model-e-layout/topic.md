---
title: Box model, posicionamento e layout com CSS
summary: Como calcular o espaço de cada caixa e organizar a página com flexbox, grid e posicionamento.
estimatedMinutes: 65
requires:
  - programacao-para-web-1/cascata-tipografia-e-fundo
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

Você cria duas colunas de 300 pixels, cada uma com uma borda fina, em um espaço de 600 pixels, e a segunda cai para a linha de baixo. A conta parece certa: 300 mais 300 são 600. O detalhe é que `width`, por padrão, não é o tamanho total da caixa. Para montar layouts sem surpresas, comece pela medida das caixas.

### As quatro camadas de uma caixa

Todo elemento visível ocupa uma caixa retangular. De dentro para fora:

1. **Conteúdo**: o texto, a imagem ou os filhos.
2. **`padding`**: espaço interno, entre o conteúdo e a borda. O fundo aparece nele.
3. **`border`**: a borda.
4. **`margin`**: espaço externo, entre a caixa e as vizinhas. É sempre transparente.

```css
.cartao {
  width: 300px;
  padding: 20px;
  border: 2px solid #64748b;
  margin: 16px;
}
```

No modo padrão, `width` mede só o conteúdo. A largura visível é 300 + 2 × 20 + 2 × 2 = **344px**. Com as margens laterais, a caixa ocupa 376px. Com `box-sizing: border-box`, `width` passa a incluir o `padding` e a borda, e a largura visível é exatamente 300px, com 256px para o conteúdo. É tão mais prático que muitos projetos começam assim:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

A margem continua do lado de fora nos dois modos.

Nas formas abreviadas, a ordem segue o relógio a partir do topo: `margin: 10px 20px 30px 40px` é topo, direita, base, esquerda. Com dois valores, o primeiro é o vertical, e o segundo, o horizontal. `margin: 0 auto` em um bloco com largura definida o centraliza na horizontal.

As margens verticais de dois blocos vizinhos não se somam: vale a maior. É o **colapso de margens**. Um título com `margin-bottom: 24px` seguido de um parágrafo com `margin-top: 16px` fica a 24px dele, e não a 40px. Isso não ocorre entre os itens de flexbox e grid.

### Bloco e linha

- Um elemento de **bloco**, como `p`, `div` e `h1`, começa em uma nova linha e ocupa a largura disponível.
- Um elemento de **linha**, como `a`, `strong` e `span`, fica no meio do texto e ocupa só o necessário. Nele, `width` e `height` não têm efeito. A imagem é uma exceção: fica na linha e aceita as duas.

A propriedade `display` muda esse comportamento. `inline-block` mantém o elemento na linha, mas aceita dimensões, e `none` o retira da página, inclusive para leitores de tela.

### Flexbox: uma direção

O **flexbox** distribui itens em uma linha ou em uma coluna. Você o liga no elemento pai:

```css
.topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
```

- `justify-content` distribui os itens no **eixo principal**, que é o horizontal por padrão. Com `space-between`, o primeiro vai para uma ponta, e o último, para a outra.
- `align-items` alinha no **eixo cruzado**, o vertical neste caso.
- `gap` cria espaço só entre os itens.
- `flex-direction: column` troca os eixos. Aí `justify-content` passa a agir na vertical.
- `flex-wrap: wrap` permite que itens sem espaço passem para outra linha.

Nos filhos, `flex: 1` faz o item crescer e dividir o espaço que sobra. Em uma busca com campo e botão, `flex: 1` no campo o estica, e o botão mantém o tamanho natural.

### Grid: linhas e colunas

O **grid** organiza nas duas direções. Você define as colunas, e os itens as preenchem em ordem:

```css
.grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

A unidade `fr` é uma fração do espaço livre. `repeat(3, 1fr)` cria três colunas que dividem o espaço por igual. Em uma grade de 600px com dois intervalos de 16px, cada coluna mede (600 − 32) / 3, cerca de 189px.

Colunas podem ter medidas diferentes. Uma lateral fixa com conteúdo flexível fica assim:

```css
.pagina {
  display: grid;
  grid-template-columns: 200px 1fr;
}
```

Um item ocupa mais de uma coluna com `grid-column: span 2`.

Para escolher: **flexbox** para alinhar itens em uma direção, como menus e barras. **Grid** quando linhas e colunas precisam combinar, como galerias e a estrutura da página. Os dois convivem: um cartão dentro do grid pode usar flexbox por dentro.

### Posicionamento

Por padrão, os elementos seguem o fluxo da página. A propriedade `position` permite sair dele:

| Valor      | Efeito                                                                            |
| ---------- | --------------------------------------------------------------------------------- |
| `static`   | padrão, no fluxo                                                                  |
| `relative` | continua no fluxo, pode ser deslocado e serve de referência para filhos absolutos |
| `absolute` | sai do fluxo e se posiciona em relação ao ancestral posicionado mais próximo      |
| `fixed`    | fica preso à janela durante a rolagem                                             |
| `sticky`   | acompanha o fluxo até um limite e então gruda, como em `top: 0`                   |

O caso mais comum é um selo no canto de um cartão:

```css
.cartao {
  position: relative;
}

.selo {
  position: absolute;
  top: 8px;
  right: 8px;
}
```

Sem o `relative` no cartão, o selo iria para o canto da página. Quando elementos posicionados se sobrepõem, `z-index` define quem fica na frente.

Use `absolute` para detalhes sobrepostos, e não para montar a página. Elementos absolutos não reservam espaço, então um texto maior acaba coberto por outro.

### Quando o conteúdo não cabe

Definir `height` em uma caixa de texto é arriscado: com a letra ampliada, o texto vaza. Prefira `min-height`, que permite crescer. Para tabelas largas, `overflow-x: auto` cria uma barra de rolagem só naquela área.

### Enxergar as caixas

No inspetor, passe o mouse sobre um elemento para ver as camadas coloridas, com as medidas. Ao lado de elementos com flex ou grid, há um marcador que desenha as linhas na tela. Se preferir, acrescente temporariamente `outline: 1px solid red`. O `outline` não ocupa espaço, então não altera o layout que você está investigando.

## Erros comuns

### Somar largura e padding sem perceber

`width: 100%` com `padding: 20px`, no modo padrão, faz a caixa passar 40px da largura do pai, e aparece uma rolagem horizontal. Use `box-sizing: border-box`.

### Colocar display flex no elemento errado

`display: flex` em cada item não os coloca lado a lado. A propriedade vai no **pai** dos elementos que você quer organizar, e só alcança os filhos diretos.

### Posicionar tudo com absolute

O layout parece pronto na sua tela e se desmonta quando o texto muda ou a tela diminui. Monte a estrutura com grid ou flexbox e reserve `absolute` para sobreposições.

### Mudar a ordem visual e esquecer a do HTML

`order` e `row-reverse` mudam só a aparência. A tecla Tab e os leitores de tela seguem o HTML, e o foco passa a saltar pela tela. Ordene o HTML pela leitura e só então cuide do visual.

## No dia a dia das empresas

**Barra que quebra em outro idioma.** O menu de um sistema tinha larguras fixas ajustadas ao português. Na versão em alemão, os textos maiores se sobrepõem. A equipe troca as medidas por flexbox com `gap`, e os itens passam a se ajustar ao conteúdo.

**Reunião entre design e código.** O desenho da tela indica espaçamentos de 8, 16 e 24 pixels. Quem implementa os transforma em `padding` e `gap` com variáveis, e a conferência fica objetiva: basta medir no inspetor.

**Rolagem horizontal misteriosa.** Uma página ganha uma barra de rolagem lateral no celular. Com um `outline` em todos os elementos, a pessoa encontra em instantes a caixa mais larga que a tela.
