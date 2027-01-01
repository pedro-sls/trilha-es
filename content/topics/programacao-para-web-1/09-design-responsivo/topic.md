---
title: Design responsivo e mobile-first
summary: Como construir uma página que funciona do celular ao monitor, começando pela tela menor.
estimatedMinutes: 55
requires:
  - programacao-para-web-1/sintaxe-do-css
  - programacao-para-web-1/box-model-e-layout
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

A página da biblioteca ficou ótima no computador do laboratório. No celular, a letra aparece minúscula, é preciso arrastar a tela para os lados e dois links tão próximos fazem o dedo errar. Criar uma segunda versão só para celular dobraria o trabalho, e ainda existem tablets, monitores largos e janelas pela metade. **Design responsivo** é fazer uma única página que se ajusta ao espaço que tem.

### A linha que ativa tudo

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

O **viewport** é a área em que a página é desenhada. Sem essa linha, o navegador do celular simula uma tela larga, em geral de 980px, e depois encolhe o resultado, para acomodar sites antigos. Com ela, a largura da página passa a ser a do aparelho. Se suas media queries "não funcionam no celular", confira isso primeiro.

Não acrescente `user-scalable=no`. Quem enxerga pouco precisa poder ampliar a página.

### Comece fluido

Uma página HTML sem CSS já cabe em qualquer tela: os blocos ocupam a largura disponível, e o texto quebra sozinho. Quem costuma estragar isso são as larguras fixas. Troque a medida exata por um limite:

```css
.conteudo {
  width: 100%;
  max-width: 60rem;
  margin: 0 auto;
}

img {
  max-width: 100%;
  height: auto;
}
```

O conteúdo ocupa tudo o que houver, até 960px, e então para de crescer e se centraliza. A imagem encolhe se o espaço for menor que ela, e `height: auto` preserva a proporção.

### Mobile-first

Há dois sentidos possíveis: escrever para o monitor e ir desfazendo, ou escrever para o celular e ir acrescentando. O segundo se chama **mobile-first**. As regras de base, fora de qualquer media query, atendem à tela estreita. Cada `min-width` acrescenta algo quando há espaço:

```css
.livros {
  display: grid;
  gap: 16px;
}

@media (min-width: 600px) {
  .livros {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 900px) {
  .livros {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

| Largura da página | Condições verdadeiras | Colunas |
| ----------------- | --------------------- | ------- |
| 400px             | nenhuma               | 1       |
| 600px             | a primeira            | 2       |
| 1200px            | as duas               | 3       |

Em 1200px, as duas valem, e a última vence por estar depois no arquivo. Por isso as media queries de `min-width` ficam **da menor para a maior** e depois das regras de base.

A mesma condição pode ser escrita como intervalo, em navegadores atuais: `@media (width >= 600px)`.

O ganho vai além do código. A tela pequena obriga a decidir o que é essencial, e essa ordem de importância também serve à tela grande.

### Onde colocar os pontos de quebra

O **ponto de quebra** é a largura em que o layout muda. Não o escolha pelo modelo de um aparelho, porque há aparelhos demais. Alargue a janela aos poucos e observe: quando a linha de texto ficar longa ou sobrar um vazio, ali está o ponto de quebra. A maioria das páginas precisa de dois ou três.

### Layouts que se ajustam sem media query

O grid pode calcular quantas colunas cabem:

```css
.livros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 16px;
}
```

Leia assim: "crie quantas colunas couberem, cada uma com ao menos 220px, e divida a sobra". Em um espaço de 700px, cabem duas de 220 com um intervalo de 16, o que dá 456. Três precisariam de 692, e também cabem. O `min(100%, 220px)` evita que a coluna fique mais larga que uma área muito estreita.

No flexbox, `flex-wrap: wrap` tem efeito parecido em menus e grupos de botões.

A função `clamp(mínimo, ideal, máximo)` faz o tamanho variar dentro de limites:

```css
h1 {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
}
```

`1vw` é 1% da largura do viewport. A parcela em `rem` garante que o título também cresça para quem aumenta a letra.

### Imagens do tamanho certo

`max-width: 100%` reduz a imagem na tela, mas o arquivo baixado continua grande. Com `srcset`, você oferece versões, e o navegador escolhe:

```html
<img
  src="imagens/acervo-800.jpg"
  srcset="
    imagens/acervo-400.jpg   400w,
    imagens/acervo-800.jpg   800w,
    imagens/acervo-1600.jpg 1600w
  "
  sizes="(min-width: 900px) 33vw, 100vw"
  alt="Estantes do acervo, com mesas de leitura ao centro"
  width="800"
  height="600"
/>
```

`400w` informa a largura real de cada arquivo. `sizes` diz quanto espaço a imagem ocupará: um terço da janela nas telas largas e a janela toda nas demais. O navegador combina isso com a densidade da tela e baixa a versão adequada.

### Dedos, foco e zoom

- Deixe botões e links com uma área confortável e afastados entre si. A WCAG, no nível AA, pede ao menos 24 por 24 pixels para os alvos, com algumas exceções. Muitas equipes adotam 44 ou 48.
- Não esconda informação só no `:hover`, pois o toque não tem ponteiro parado sobre o elemento.
- Com zoom de 400% em uma janela de 1280px, sobram 320px de largura para a página. Um layout que funciona nessa medida atende ao celular pequeno e a quem amplia.

### Como testar

1. Estreite a janela até o mínimo e alargue devagar, observando cada mudança.
2. No inspetor, ative o modo de dispositivo e teste 320px de largura.
3. Procure rolagem horizontal: ela indica uma caixa maior que a tela.
4. Aumente a letra do navegador.
5. Abra em um celular de verdade antes de publicar. O simulador não mostra a lentidão da rede nem o tamanho do dedo.

## Erros comuns

### Esquecer o meta viewport

A página aparece encolhida, e as regras de tela pequena não são aplicadas, porque a largura informada é de cerca de 980px. A correção é uma linha no `head`.

### Ordenar as media queries ao contrário

Se a regra de `min-width: 900px` vier antes da de `600px`, em uma tela larga as duas valem, e a última, de duas colunas, vence. Escreva da menor para a maior.

### Fixar larguras em pixels

`width: 960px` provoca rolagem em qualquer tela menor. Use `max-width: 960px`, que é um limite, e não uma exigência.

### Esconder conteúdo no celular

`display: none` em telas pequenas tira a informação justamente de quem só tem o celular. Se o conteúdo importa, reorganize. Se não importa, ele não faz falta nem na tela grande.

## No dia a dia das empresas

**Prioridade definida por dados.** Uma equipe consulta as próprias métricas e vê que a maior parte das compras vem do celular. As telas passam a ser desenhadas e revisadas primeiro em 360px, e a versão larga deixa de ser o ponto de partida.

**Tabela que não cabe.** O relatório de vendas tem oito colunas. No celular, a equipe mantém a tabela em uma área com rolagem própria e mostra acima dela um resumo com os três números mais consultados.

**Critério de aceite.** Em cada tarefa de interface, a revisão inclui abrir a página em 320px, 768px e 1280px. A checagem leva um minuto e evita que o defeito volte como reclamação de cliente.
