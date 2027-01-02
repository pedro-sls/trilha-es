# 0006. JavaScript, HTML e SQL no navegador

- Status: Aceita
- Data: 2026-12-31

## Contexto

As matérias de Web e de Banco de Dados precisam de exercícios executáveis em JavaScript, HTML, CSS
e SQL. Os exercícios vêm de contribuidores, e JavaScript executado na origem do site poderia ler a
sessão do estudante.

## Decisão

- **SQL:** SQLite compilado para WebAssembly (sql.js) em um Web Worker, como o Python da
  [0004](0004-python-no-navegador.md). Cada teste começa com um banco novo, criado pelo `setup`.
- **JavaScript e HTML:** uma página isolada, `public/sandbox/runner.html`, aberta em um `iframe`
  com `sandbox="allow-scripts"`. Ela tem origem própria e uma política de segurança própria, que
  bloqueia conexões. Cada teste usa uma página nova, removida no fim ou ao passar do tempo limite.

A permissão para avaliar código (`'unsafe-eval'`) vale só para a página isolada.

## Consequências

- Nenhum código é enviado a servidores, e o código de um exercício não alcança a sessão nem o
  armazenamento do site. `tests/e2e/security.spec.ts` confere isso.
- A própria página recusa rodar fora de uma origem opaca e só aceita mensagens do site, o que vale
  também onde os cabeçalhos de `_headers` não são aplicados.
- A política da página isolada bloqueia `fetch` e WebSocket, mas não cobre WebRTC. O código também
  pode levar o próprio `iframe` a outro endereço; quem impede isso é a política do site, que depende
  de `_headers`. Ali não há dados do estudante além do código do exercício.
- A página isolada pode dividir a thread com o site. Por isso, cada laço dos elementos `<script>`
  recebe uma verificação de tempo. Laços em atributos, como `onclick`, não recebem: o Chromium
  descarta a página isolada e segue (a execução seguinte pode demorar cerca de 10 s a mais). No
  Firefox e no WebKit, o motor do Safari, um laço infinito ali trava a aba, e é preciso fechá-la.
- O WebKit esconde da página isolada o texto dos erros dos scripts. Nele, o estudante fica sabendo
  que há um erro e recebe a sugestão de usar outro navegador para ver a mensagem.
- SQLite e PostgreSQL diferem em alguns pontos. O conteúdo de Banco de Dados precisa avisar onde
  isso importa.
- Nos testes locais, o JavaScript roda no Node (`node:vm`), que não isola. Veja
  [Revisar um PR na sua máquina](../../CONTRIBUTING.md#revisar-um-pr-na-sua-máquina).
- Java continua sem execução e usa exercícios abertos, com resolução comentada.
