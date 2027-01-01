---
title: Tabelas e formulários
summary: Como apresentar dados em linhas e colunas e coletar informações com campos claros e bem rotulados.
estimatedMinutes: 55
requires:
  - programacao-para-web-1/documento-html
  - programacao-para-web-1/textos-imagens-listas-e-links
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

A monitoria precisa de uma página que mostre os horários de atendimento e receba inscrições. A grade de horários cruza duas informações, o dia e o turno. A inscrição faz o caminho contrário: quem preenche é o visitante. Para a primeira parte existe a tabela, e para a segunda, o formulário.

### Tabelas são para dados

Use uma tabela quando cada valor depende da linha **e** da coluna em que está:

```html
<table>
  <caption>
    Monitorias da semana
  </caption>
  <thead>
    <tr>
      <th scope="col">Matéria</th>
      <th scope="col">Dia</th>
      <th scope="col">Vagas</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Web</th>
      <td>Terça</td>
      <td>12</td>
    </tr>
    <tr>
      <th scope="row">Programação</th>
      <td>Quinta</td>
      <td>8</td>
    </tr>
  </tbody>
</table>
```

| Elemento  | Papel                                                   |
| --------- | ------------------------------------------------------- |
| `caption` | título da tabela, o primeiro filho de `table`           |
| `thead`   | grupo de linhas do cabeçalho                            |
| `tbody`   | grupo de linhas dos dados                               |
| `tr`      | uma linha                                               |
| `th`      | célula de cabeçalho, com `scope="col"` ou `scope="row"` |
| `td`      | célula de dado                                          |

O `scope` diz se o cabeçalho vale para a coluna ou para a linha. Com ele, um leitor de tela pode anunciar "Vagas, Web, 12" em vez de um "12" solto.

Uma célula pode ocupar mais de uma coluna com `colspan` ou mais de uma linha com `rowspan`. Com três colunas, `<td colspan="3">Sem monitoria</td>` preenche a linha inteira. Conte sempre: a soma das colunas ocupadas deve ser a mesma em todas as linhas.

Não use tabela para dividir a página em colunas visuais. Isso confunde a leitura por programas e se adapta mal ao celular. O CSS resolve esse caso.

### O formulário e o seu destino

```html
<form action="/inscricoes" method="post">
  <p>
    <label for="nome">Nome completo</label>
    <input id="nome" name="nome" type="text" autocomplete="name" required />
  </p>
  <button type="submit">Enviar inscrição</button>
</form>
```

- `action` é o endereço que recebe os dados.
- `method` é o método HTTP. Com `get`, os valores vão na URL, como em `/busca?termo=web`, o que é bom para buscas, porque o resultado pode ser salvo e compartilhado. Com `post`, eles vão no corpo da requisição, a escolha para cadastros e qualquer envio que altere dados.
- `name` é o nome com que o valor chega ao servidor. **Campo sem `name` não é enviado.**

Se a pessoa digitar "Ana Lima", o corpo do envio será `nome=Ana+Lima`. O servidor que recebe isso é assunto do fim da matéria.

### Todo campo tem um rótulo

O `label` diz o que preencher. A ligação é feita pelo `for`, que repete o `id` do campo. Ela tem dois efeitos: o leitor de tela anuncia o rótulo ao chegar ao campo, e um clique no texto leva o cursor até ele. Também é possível colocar o campo dentro do `label`, sem `for`.

O `placeholder` mostra um exemplo em cinza dentro do campo e some quando a pessoa digita. Ele pode acompanhar o rótulo, mas não substituí-lo.

### Escolha o tipo certo

| Necessidade                    | Marcação                      |
| ------------------------------ | ----------------------------- |
| texto curto                    | `<input type="text">`         |
| e-mail                         | `<input type="email">`        |
| senha                          | `<input type="password">`     |
| quantidade                     | `<input type="number">`       |
| data                           | `<input type="date">`         |
| texto longo                    | `<textarea></textarea>`       |
| uma opção entre poucas         | vários `<input type="radio">` |
| marcar ou não, várias escolhas | `<input type="checkbox">`     |
| uma opção entre muitas         | `<select>` com `<option>`     |

O tipo muda o teclado do celular, o controle exibido e a verificação automática. Use `number` para quantidades, e não para CPF, CEP ou telefone, que são códigos: ninguém soma dois CEPs, e um zero à esquerda pode se perder. Para eles, use `type="text"` com `inputmode="numeric"`, ou `type="tel"` no telefone.

### Grupos de opções

Os botões de rádio com o mesmo `name` formam um grupo em que só um pode ser marcado. O `value` é o que vai para o servidor. A pergunta que vale para o grupo fica em `fieldset` e `legend`:

```html
<fieldset>
  <legend>Turno preferido</legend>
  <label><input type="radio" name="turno" value="manha" required /> Manhã</label>
  <label><input type="radio" name="turno" value="noite" /> Noite</label>
</fieldset>
```

Sem a `legend`, quem ouve a página encontra "Manhã" e "Noite" sem saber qual foi a pergunta.

Em uma lista de seleção, a primeira opção com `value=""` obriga a uma escolha consciente quando o campo é obrigatório:

```html
<label for="materia">Matéria</label>
<select id="materia" name="materia" required>
  <option value="">Escolha uma matéria</option>
  <option value="web">Programação para Web I</option>
  <option value="ip">Introdução à Programação</option>
</select>
```

### Validação no navegador

Atributos simples barram enganos antes do envio:

- `required`: o preenchimento é obrigatório.
- `minlength` e `maxlength`: quantidade de caracteres.
- `min` e `max`: limites de números e datas.
- `pattern`: formato descrito por uma expressão regular, como `pattern="[0-9]{5}-?[0-9]{3}"` para CEP.

Se algo estiver errado, o navegador não envia e aponta o campo. Isso ajuda a pessoa, mas **não protege o servidor**: qualquer um pode retirar os atributos com as ferramentas do navegador ou enviar a requisição por outro programa. O servidor precisa conferir tudo de novo.

### Botões

Dentro de um formulário, `<button>` sem `type` é um botão de envio. Se ele fizer outra coisa, como mostrar a senha, declare `type="button"`. O texto deve dizer a ação: "Enviar inscrição" é melhor que "OK".

### Um roteiro para montar formulários

1. Liste os dados realmente necessários e corte o resto.
2. Escolha o elemento e o tipo de cada um.
3. Dê a cada campo `id`, `name` e `label`.
4. Marque obrigatoriedade e limites.
5. Percorra tudo só com a tecla Tab, preencha errado de propósito e veja se as mensagens fazem sentido.

## Erros comuns

### Campo com id e sem name

```html
<label for="email">E-mail</label> <input id="email" type="email" />
```

A tela funciona, mas o servidor não recebe o e-mail. O `id` serve à página, e o `name` serve ao envio. Você quase sempre precisa dos dois.

### Usar o placeholder como rótulo

Ao digitar, a dica some e a pessoa esquece o que era pedido. Ao revisar o formulário preenchido, não há como saber qual campo é qual. Mantenha um `label` visível.

### Botões de rádio com nomes diferentes

Com `name="manha"` em um e `name="noite"` no outro, os dois podem ser marcados juntos, porque formam grupos separados. Use o mesmo `name` e mude o `value`.

### Enviar senha ou cadastro por get

Quando `method` é omitido, vale `get`. Os valores aparecem na barra de endereços e no histórico. Declare `method="post"` em qualquer formulário que crie, altere ou envie dados pessoais.

## No dia a dia das empresas

**Cadastro abandonado.** Uma equipe observa pessoas usando um formulário de 18 campos e percebe que metade das informações nunca é usada. O formulário cai para sete campos, com tipos adequados ao teclado do celular, e fica mais rápido de preencher.

**Relatórios internos.** Um sistema administrativo exibe pedidos em tabela. Com `caption`, `thead` e `scope`, a mesma marcação atende à tela, à impressão e a quem usa leitor de tela.

**Chamado difícil de entender.** Clientes dizem que o telefone some após o envio. A pessoa desenvolvedora abre a aba Rede, vê que o campo não está no corpo da requisição e descobre que o `name` foi apagado em uma mudança de layout.
