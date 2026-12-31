# 0002. Conteúdo versionado e validado no build

- Status: Aceita
- Data: 2026-12-31

## Contexto

Textos e exercícios são escritos por várias pessoas e precisam de revisão. Um erro de formato não
pode chegar ao site.

## Decisão

Guardar o conteúdo em `content/` (JSON, YAML e Markdown), no mesmo repositório, e validá-lo no
build conforme [formato-do-conteudo.md](../formato-do-conteudo.md). Um arquivo fora do formato
interrompe o build. HTML embutido no Markdown é descartado.

## Consequências

- Toda mudança passa por pull request, com histórico e autoria.
- Os testes executam as soluções dos exercícios.
- Quem contribui precisa de uma conta no GitHub e de seguir o formato.
