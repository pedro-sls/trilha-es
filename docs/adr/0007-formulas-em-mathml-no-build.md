# 0007. Fórmulas convertidas em MathML no build

- Status: Aceita
- Data: 2026-12-31

## Contexto

Cálculo e Álgebra dependem de fórmulas. Elas precisam ser fáceis de escrever, legíveis por leitor
de tela e leves no celular.

## Decisão

Escrever as fórmulas em LaTeX, entre `$$`, e convertê-las em MathML durante o build, com o KaTeX. O
próprio navegador desenha o MathML. Uma fórmula inválida interrompe o build e informa o arquivo, o
campo e o trecho.

## Consequências

- A página não baixa JavaScript nem fontes por causa das fórmulas.
- Leitores de tela recebem a estrutura da fórmula, e não uma imagem.
- É preciso um navegador com suporte a MathML. No Chrome e no Edge, isso vale a partir da versão 109.
- Os navegadores ignoram parte do MathML que o KaTeX gera, como `mathvariant`. O build adapta a
  árvore (`mathml-core.ts`), e o CSS define o espaço entre as células das matrizes.
- A adaptação usa uma função interna do KaTeX, que pode mudar sem aviso. Nesse caso, os testes de
  fórmulas falham ao atualizar a biblioteca.
- O desenho varia um pouco conforme a fonte matemática do aparelho.
