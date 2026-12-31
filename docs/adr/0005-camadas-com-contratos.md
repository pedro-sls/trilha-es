# 0005. Camadas com contratos e verificação automática

- Status: Aceita
- Data: 2026-12-31

## Contexto

O projeto recebe contribuições de pessoas com pouca experiência. As regras precisam ser
testáveis sem navegador nem Supabase, e a organização não pode depender só de revisão.

## Decisão

Separar em `domain`, `application`, `infrastructure`, `composition` e telas, com contratos em
`src/application/ports.ts`. As dependências apontam para dentro e são verificadas por
`npm run lint:layers` (dependency-cruiser), também na integração contínua. A única biblioteca
permitida em `application` é o MiniSearch, usado pela busca.

## Consequências

- Implementações podem ser trocadas e testadas contra o mesmo contrato.
- Uma importação fora da regra faz a verificação falhar.
- Há mais arquivos e uma camada de ligação para entender.
