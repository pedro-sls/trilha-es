---
title: "Componentes Web: criação e reutilização"
summary: Como transformar pedaços repetidos da interface em componentes consistentes, próprios ou de bibliotecas.
estimatedMinutes: 50
requires:
  - programacao-para-web-1/cascata-tipografia-e-fundo
  - programacao-para-web-1/box-model-e-layout
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
  - author: GRINBERG, Miguel
    title: "Desenvolvimento web com Flask: desenvolvendo aplicações web com Python"
    publisher: Novatec
    year: 2018
---

## Explicação

O sistema da secretaria tem sete telas, e cada pessoa da equipe criou o próprio botão "Salvar". Há três tons de verde, dois tamanhos e um que não aceita teclado. Quem usa o sistema não sabe se são a mesma coisa, e corrigir um defeito exige procurar sete cópias. A saída é decidir uma vez como é um botão e usar essa decisão em toda parte.

### O que é um componente

Um **componente** é uma parte da interface com uma função clara, que pode ser usada em vários lugares: botão, alerta, cartão, menu, campo com rótulo. Um bom componente tem:

- uma marcação HTML definida;
- um estilo próprio, que não depende da página em que está;
- variações previstas, como alerta de sucesso e de erro;
- estados, como foco, desativado e aberto;
- um exemplo de uso para quem for reutilizá-lo.

### Classe de base e classes de variação

Reúna em uma classe o que é comum e, em outras, só o que muda:

```html
<p class="alerta alerta-sucesso">Inscrição enviada.</p>
<p class="alerta alerta-erro">Erro: informe o e-mail.</p>
```

```css
.alerta {
  padding: 12px 16px;
  border-left: 4px solid var(--alerta-cor);
  background-color: #f8fafc;
}

.alerta-sucesso {
  --alerta-cor: #14532d;
}

.alerta-erro {
  --alerta-cor: #991b1b;
}
```

A base usa a variável `--alerta-cor`, e cada variação só define o valor. Para criar um alerta de aviso, bastam três linhas. O texto "Erro:" está na mensagem porque a cor, sozinha, não informa todo mundo.

Prefira nomes que digam a função, e não a aparência. `alerta-erro` continua verdadeiro se a cor mudar. `caixa-vermelha`, não. Também é comum usar o nome do componente nas partes internas, como `cartao-titulo` e `cartao-acoes`. Assim, um título de cartão não afeta outros títulos, e quem lê o HTML entende o conjunto.

### Um botão e seus estados

```css
.botao {
  padding: 10px 18px;
  border: 2px solid transparent;
  border-radius: 6px;
  background-color: #14532d;
  color: white;
  font: inherit;
  cursor: pointer;
}

.botao:hover {
  background-color: #166534;
}

.botao:focus-visible {
  outline: 3px solid #b45309;
  outline-offset: 2px;
}

.botao:disabled {
  background-color: #6b7280;
  cursor: not-allowed;
}

.botao-secundario {
  border-color: #14532d;
  background-color: white;
  color: #14532d;
}
```

Há um defeito escondido aqui. `.botao:hover` tem especificidade (0, 2, 0) e vence `.botao-secundario`, com (0, 1, 0). Com o ponteiro em cima, o botão secundário fica com texto verde sobre fundo verde. Toda variação precisa ser testada em todos os estados, e a correção é prever o caso:

```css
.botao-secundario:hover {
  background-color: #dcfce7;
}
```

Quanto à marcação, use `<button>` para ações e `<a>` para ir a outro endereço. Uma `div` com aparência de botão não recebe foco pelo teclado nem é anunciada como botão.

### Componentes que o HTML já traz

Antes de construir, veja se o navegador oferece. O par `details` e `summary` cria um trecho que abre e fecha, com teclado e leitor de tela funcionando, sem nenhum script:

```html
<details>
  <summary>Como renovo um livro?</summary>
  <p>Acesse a sua conta e escolha a opção Renovar.</p>
</details>
```

O `summary` fica sempre visível, e o restante aparece ao ser aberto. O atributo booleano `open` faz o trecho começar aberto. Nos navegadores atuais, vários `details` com o mesmo `name` formam um grupo em que só um fica aberto por vez.

### A galeria de componentes

Uma **galeria** é uma página que mostra todos os componentes, com variações e estados lado a lado:

```html
<section>
  <h2>Botões</h2>
  <button class="botao" type="button">Principal</button>
  <button class="botao botao-secundario" type="button">Secundário</button>
  <button class="botao" type="button" disabled>Desativado</button>
</section>
```

Ela tem três usos. Quem vai construir uma tela consulta o que existe antes de criar algo novo. Quem muda o CSS vê o efeito em todos os casos de uma vez. E a equipe percebe duplicações, como dois cartões quase iguais.

Teste os componentes com conteúdo difícil: um título de três linhas, uma palavra longa, nenhum texto opcional. O exemplo bonito sempre funciona.

### Reutilizar de terceiros

Bibliotecas como o **Bootstrap** trazem componentes prontos. Depois de incluir o CSS da biblioteca, você aplica as classes da documentação:

```html
<link rel="stylesheet" href="css/bootstrap.min.css" />

<button class="btn btn-primary" type="button">Salvar</button>
<div class="alert alert-success" role="status">Inscrição enviada.</div>
```

Repare que é o mesmo padrão: `btn` é a base e `btn-primary` é a variação. Alguns componentes, como menus suspensos, também precisam do arquivo JavaScript da biblioteca.

Você pode baixar o arquivo para o projeto ou usar uma **CDN**, uma rede de servidores que distribui arquivos prontos. No segundo caso, fixe a versão exata no endereço e copie da documentação os atributos `integrity` e `crossorigin`. Com os dois, o navegador recusa um arquivo que tenha sido alterado.

| Vantagens                                    | Custos                                                   |
| -------------------------------------------- | -------------------------------------------------------- |
| a primeira versão sai rápido                 | o visitante baixa também o que você não usa              |
| os componentes já passaram por muitos testes | a aparência fica parecida com a de outros sites          |
| há documentação e exemplos                   | atualizar para outra versão pode exigir mudanças no HTML |

Antes de adotar, confira a licença, a data das últimas versões, a acessibilidade dos componentes e se eles podem receber as suas cores. Depois de escolher, evite misturar duas bibliotecas visuais: elas disputam os mesmos elementos.

Para personalizar, não edite o arquivo da biblioteca, porque a próxima atualização apagaria a mudança. Escreva suas regras em outro arquivo, carregado depois.

### O limite do HTML puro

O CSS é reaproveitado com facilidade, mas a **marcação** continua sendo copiada de página em página. Há três formas de resolver isso: montar as páginas no servidor com modelos, o que você verá no fim desta matéria; usar bibliotecas de JavaScript, assunto de Programação para Web II; ou criar novos elementos com os _Web Components_, um conjunto de recursos do navegador que também depende de JavaScript. As ideias daqui, de base, variação, estado e galeria, valem para as três.

## Erros comuns

### Copiar e mudar um detalhe

Duplicar o bloco `.cartao` inteiro para criar `.cartao-azul` gera duas versões que se afastam com o tempo. Mantenha a base e crie uma variação só com a diferença.

### Fazer o componente depender do lugar

`#pagina-inicial .botao` só funciona naquela página. Escreva `.botao` e deixe a posição e as margens externas por conta de quem o usa, por exemplo com o `gap` do elemento pai.

### Usar a variação sem a base

`class="alerta-erro"` sozinha só define a variável. O espaçamento e a borda estão em `.alerta`. As duas classes vão juntas no HTML.

### Criar um componente para algo que aparece uma vez

Abstrair cedo demais custa caro, porque você inventa opções que ninguém pediu. Espere a segunda ou a terceira repetição, quando já dá para ver o que é comum e o que varia.

## No dia a dia das empresas

**Design system.** Empresas com vários produtos mantêm um conjunto documentado de componentes, cores e espaçamentos. Uma correção de contraste no botão é publicada uma vez e chega a todos os sistemas que atualizam a versão.

**Sistema interno com prazo curto.** Para um painel usado por dez pessoas, a equipe adota uma biblioteca pronta e muda só as cores. A aparência comum não atrapalha, e o tempo vai para as regras do negócio.

**Revisão de código.** Alguém da equipe cria `.btn-novo`. Antes de a mudança ser aceita, outra pessoa lê o código e aponta a galeria, em que já existe o botão secundário. A tela perde código e ganha consistência.
