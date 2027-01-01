---
title: Frameworks e bibliotecas
summary: Entender componentes, propriedades e estado, com React como exemplo, e saber quando usar uma ferramenta assim.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/componentes-web
  - programacao-para-web-2/api-dom
  - programacao-para-web-2/funcoes
  - programacao-para-web-2/ajax-e-fetch
references:
  - author: SILVA, Maurício Samy
    title: React Aprenda Praticando
    publisher: Novatec
    year: 2021
  - author: MACHADO, Kheronn Khennedy
    title: "Angular 11 e Firebase: Construindo uma aplicação integrada com a plataforma do Google"
    publisher: Casa do Código
    year: 2021
  - author: HAVERBEKE, Marijn
    title: "Eloquent JavaScript: a modern introduction to programming"
    publisher: No Starch Press
    year: 2018
---

## Explicação

O carrinho de uma loja aparece em três lugares: o número no topo, a lista lateral e o total no rodapé. Ao remover um item, o seu código precisa lembrar de atualizar os três. Alguém acrescenta um quarto lugar, esquece uma das atualizações, e a tela mostra "2 itens" com um item só na lista. O difícil não é alterar o DOM. É **manter a tela de acordo com os dados** quando os dois crescem.

Bibliotecas e frameworks de interface atacam esse problema.

### Biblioteca e framework

- **Biblioteca**: um conjunto de funções prontas. O seu código está no comando e a chama quando quer.
- **Framework**: uma estrutura pronta para o programa inteiro. Ele está no comando e chama o seu código nos pontos previstos.

React se apresenta como biblioteca para interfaces. Angular é um framework completo, com rotas, formulários e pedidos HTTP incluídos. Vue fica entre os dois, pois permite começar pequeno e acrescentar peças. Na conversa do dia a dia, muita gente chama todos de "framework".

### A ideia central: a tela é função do estado

**Estado** são os dados que mudam enquanto a página está aberta: os itens do carrinho, o texto da busca, a aba escolhida. A ideia comum a essas ferramentas é esta:

> Você descreve como a tela deve ser para cada estado. A ferramenta cuida de alterar o DOM.

Esse estilo é chamado de **declarativo**, pois você declara o resultado. O estilo de `append` e `remove`, em que você dá cada passo, é o **imperativo**.

Você já fez uma versão simples disso no tópico sobre DOM, com uma função `desenhar` que refaz a lista a partir de um array. Ela pode ser generalizada em poucas linhas:

```javascript
function criarEstado(inicial, aoMudar) {
  let estado = inicial;
  return {
    ler: () => estado,
    mudar(parcial) {
      estado = { ...estado, ...parcial };
      aoMudar(estado);
    },
  };
}

const carrinho = criarEstado({ itens: 0, cupom: null }, (estado) => {
  console.log(`Tela: ${estado.itens} itens, cupom ${estado.cupom ?? "nenhum"}`);
});

carrinho.mudar({ itens: 2 });
carrinho.mudar({ cupom: "VOLTA10" });
```

```text
Tela: 2 itens, cupom nenhum
Tela: 2 itens, cupom VOLTA10
```

Como só existe um caminho para mudar o estado, `mudar`, a tela nunca é esquecida. O que as ferramentas reais acrescentam é fazer isso **com eficiência**, alterando no DOM só o que ficou diferente.

### Componentes

Um **componente** é um pedaço da interface com nome, que pode ser reutilizado: um botão, um cartão de produto, a página inteira. Componentes contêm outros componentes, em árvore, como o próprio HTML.

Em React, um componente é uma função que recebe dados e devolve a descrição da tela:

```jsx
function Produto({ nome, preco }) {
  return (
    <li>
      {nome}: R$ {preco.toFixed(2)}
    </li>
  );
}

function Vitrine({ produtos }) {
  return (
    <ul>
      {produtos.map((produto) => (
        <Produto key={produto.id} nome={produto.nome} preco={produto.preco} />
      ))}
    </ul>
  );
}
```

O que parece HTML dentro do JavaScript é o **JSX**. O navegador não o entende: uma ferramenta o converte antes em chamadas de função. Entre chaves simples entra qualquer expressão JavaScript.

- Os dados recebidos são as **propriedades**, ou **props**. Elas vêm do componente pai, e o filho não as altera.
- `key` identifica cada item da lista, para o React saber qual mudou, entrou ou saiu. Use um identificador do dado, e não a posição, se a lista puder ser reordenada.
- Textos entre chaves são inseridos como texto, o que protege contra XSS na maioria dos casos.

### Estado em React

```jsx
import { useState } from "react";

function Contador() {
  const [quantidade, setQuantidade] = useState(1);

  return (
    <div>
      <p>Quantidade: {quantidade}</p>
      <button type="button" onClick={() => setQuantidade(quantidade + 1)}>
        Mais
      </button>
    </div>
  );
}
```

`useState` recebe o valor inicial e devolve um par: o valor atual e a função que o troca. O que ocorre no clique:

1. `setQuantidade(2)` avisa o React de que o estado mudou.
2. O React chama `Contador` de novo, e `quantidade` agora vale 2.
3. Ele compara a descrição nova com a anterior e altera no DOM só o texto do parágrafo.

Cada `Contador` na tela tem o seu próprio estado. Funções com nome iniciado por `use` são chamadas de **hooks** e devem ser chamadas no nível principal do componente, fora de `if` e de laços.

### Para onde vai o estado

Os dados descem dos pais para os filhos, por props. Os avisos sobem por callbacks: o pai passa uma função, como `aoRemover`, e o filho a chama. Se dois componentes precisam do mesmo dado, o estado fica no **pai comum**, e não duplicado em cada um. Foi a duplicação que causou o defeito do carrinho.

### Props e estado lado a lado

| Pergunta                 | Props             | Estado                          |
| ------------------------ | ----------------- | ------------------------------- |
| De onde vem?             | Do componente pai | Do próprio componente           |
| O componente pode mudar? | Não               | Sim, pela função de atualização |
| Exemplo em um cartão     | O nome do produto | Se os detalhes estão abertos    |

Um valor que pode ser **calculado** não precisa ser estado. O total do carrinho é a soma dos itens. Guardá-lo separado cria mais um valor para manter de acordo.

### Vale a pena usar?

| Situação                                       | Sugestão                      |
| ---------------------------------------------- | ----------------------------- |
| Página de conteúdo com um menu que abre        | JavaScript puro               |
| Sistema com muitas telas, formulários e estado | Uma ferramenta de componentes |
| Projeto existente que já usa uma delas         | A que já está lá              |

O custo existe: mais código para baixar, ferramentas para configurar e versões para atualizar. Se a escolha for sua, compare documentação, tamanho da comunidade e o que a equipe já conhece.

Para experimentar o React no seu computador, com o Node.js instalado, uma opção é o Vite:

```bash
npm create vite@latest minha-loja -- --template react
cd minha-loja
npm install
npm run dev
```

Nos exercícios abaixo, você reproduz os conceitos em JavaScript puro, sem instalar nada.

## Erros comuns

### Alterar o estado diretamente

Em React, `itens.push(novo); setItens(itens);` não atualiza a tela, porque a referência é a mesma e o React entende que nada mudou. Crie outro array: `setItens([...itens, novo])`.

### Ler o estado logo depois de mudá-lo

Após `setQuantidade(5)`, a variável `quantidade` ainda tem o valor antigo até o componente ser chamado de novo. Se precisar do valor novo na mesma função, guarde-o em uma constante antes.

### Chamar a função no onClick

`onClick={remover(id)}` executa `remover` enquanto a tela é montada. Use `onClick={() => remover(id)}`. É o mesmo engano que você viu em `addEventListener`.

### Pular a linguagem

Quem começa pelo framework costuma atribuir ao React dúvidas que são de JavaScript: `map`, desestruturação, promessas, referências. Quando algo falhar, pergunte primeiro se o trecho funcionaria fora do componente.

## No dia a dia das empresas

**Biblioteca de componentes interna.** Empresas com vários produtos mantêm botões, campos e tabelas em um pacote comum. Uma correção de acessibilidade no botão chega a todos os sistemas que atualizarem o pacote.

**Dependências que envelhecem.** Um projeto pequeno pode baixar centenas de pacotes indiretos. As equipes usam ferramentas que avisam sobre falhas de segurança conhecidas e reservam tempo para atualizar, porque pular várias versões de uma vez é bem mais trabalhoso.

**Defeito de estado duplicado.** O topo mostra "3 mensagens", e a lista, duas. A investigação encontra o mesmo dado guardado em dois lugares. A correção é deixar uma única fonte, no componente pai, e calcular a contagem a partir dela.
