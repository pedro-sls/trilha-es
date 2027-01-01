# 0004. Python no navegador com Pyodide em Web Worker

- Status: Aceita; complementada pela [0006](0006-javascript-html-e-sql-no-navegador.md)
- Data: 2026-12-31

## Contexto

Os exercícios de código precisam executar Python sem custo de servidor e sem rodar código de
estudantes em infraestrutura do projeto. Laços infinitos são comuns em quem está aprendendo.

## Decisão

Executar o código com Pyodide dentro de um Web Worker, com os arquivos servidos pelo próprio
site. Passado o tempo limite, o worker é encerrado e outro é criado na próxima execução.

## Consequências

- Nenhum código é enviado a servidores.
- A primeira execução baixa alguns megabytes.
- A política de segurança precisa permitir WebAssembly (`'wasm-unsafe-eval'`).
- Os exercícios vêm de contribuidores e rodam na origem do site: o worker só se conecta ao
  próprio site e não tem canais compartilhados com as abas. O limite de rede vem dos cabeçalhos de
  `public/_headers`: uma hospedagem que não os aplique perde essa proteção.
- Só há exercícios executáveis em Python.
