---
title: Meios de disseminação de resultados
summary: Como escolher formatos e contar resultados com honestidade para a comunidade, a instituição, outros desenvolvedores e a área acadêmica.
estimatedMinutes: 45
requires:
  - projeto-integrador-1/diretrizes-da-extensao-no-projeto
references:
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Metodologia de pesquisa para ciência da computação"
    publisher: "Elsevier"
    year: 2014
  - author: "LAKATOS, Eva Maria; MARCONI, Marina de Andrade"
    title: "Fundamentos da metodologia científica"
    publisher: "Atlas"
    year: 2010
---

## Explicação

O projeto terminou. A equipe envia ao parceiro o mesmo PDF de 40 páginas que entregou ao docente, com diagramas de classes e nomes de bibliotecas. Rosa, da biblioteca comunitária, agradece e não lê. O resultado foi publicado, mas não chegou a quem importa.

**Disseminar** é fazer o conhecimento circular de forma que cada público possa entendê-lo e usá-lo. Uma parte essencial é a **devolutiva**: o retorno à comunidade que participou.

### Público, pergunta, formato

| Público                | O que quer saber                            | Formatos adequados                                |
| ---------------------- | ------------------------------------------- | ------------------------------------------------- |
| Comunidade parceira    | O que mudou? Como usar? E agora?            | Encontro, demonstração, guia de uma página, áudio |
| Outras comunidades     | Serve para nós? Quanto trabalho dá?         | Vídeo curto, relato, guia de reaplicação          |
| Instituição e docentes | O que foi feito e aprendido?                | Relatório, registro da ação, apresentação         |
| Desenvolvedores        | Como instalar, usar e contribuir?           | Repositório com README, licença e exemplos        |
| Área acadêmica         | Qual pergunta, qual método, qual evidência? | Resumo, pôster, relato de experiência, artigo     |

Comece pelo público, e só depois escolha o formato. O mesmo resultado será contado de jeitos diferentes, sem mudar os fatos.

### O núcleo de qualquer relato

1. **Contexto e problema:** quem, onde, o que acontecia.
2. **O que foi feito**, incluindo a participação da comunidade.
3. **Resultado com evidência.**
4. **Limites:** o que não dá para concluir.
5. **Próximos passos** e como entrar em contato.

### Contar números com honestidade

A equipe cronometrou 10 consultas antes e 10 depois:

- antes: média de 120 segundos;
- depois: média de 30 segundos.

A redução foi de 90 segundos. Em porcentagem: 90 ÷ 120 = 0,75, ou 75%.

Formas de relatar:

- **Exagerada:** "O sistema revolucionou a biblioteca e quadruplicou a eficiência."
- **Adequada:** "Em 10 consultas observadas antes e 10 depois, o tempo médio caiu de 120 para 30 segundos, uma redução de 75%. As consultas foram feitas pelas mesmas duas voluntárias, em dias comuns. Não avaliamos semanas de grande movimento."

A segunda é mais convincente porque o leitor sabe de onde vem o número. Informe também o que não funcionou. Um resultado negativo bem descrito poupa trabalho a outra equipe.

### README: a porta do repositório

Um bom README responde, nesta ordem: o que é, para quem, como rodar, como contribuir, sob qual licença. Exemplo de estrutura:

```text
# Estante Aberta
Controle de empréstimos para bibliotecas comunitárias.

## Para quem serve
## Como instalar
## Como usar (com dados de exemplo)
## Limitações conhecidas
## Como contribuir
## Licença
## Créditos
```

Código visível **não** significa código livre para uso. Sem uma licença, vale a regra geral dos direitos autorais, e as outras pessoas não recebem permissão clara para modificar ou redistribuir. Antes de publicar, confirme com a equipe, o docente e a instituição quem pode autorizar. Se houver chance de pedido de patente, converse com o núcleo de inovação **antes** de divulgar.

### Formatos acadêmicos

- **Resumo:** texto curto com problema, objetivo, método, resultado e conclusão.
- **Pôster:** leitura rápida, com uma ideia central, pouco texto e figuras legíveis à distância.
- **Relato de experiência:** descreve a prática e reflete sobre ela, com base em referências.
- **Artigo:** responde a uma pergunta com método explícito.

Cada evento ou revista publica as próprias regras de tamanho, formato e autoria. Leia-as antes de escrever.

### Autoria, imagem e dados

- Liste quem contribuiu e como. Pergunte à comunidade como deseja ser citada.
- Peça autorização para usar fotos, vozes e depoimentos, dizendo onde aparecerão.
- Retire nomes, telefones e endereços de capturas de tela. Use dados fictícios.
- Trocar o nome por "R., 62 anos, coordenadora da única biblioteca do bairro" não torna ninguém anônimo.
- Se a pesquisa com pessoas for publicada, verifique com o orientador as exigências éticas desde o planejamento.

### Um plano pequeno

| Quando    | O quê                                       | Quem  |
| --------- | ------------------------------------------- | ----- |
| Semana 13 | Rascunho do guia testado com uma voluntária | Caio  |
| Semana 14 | README, licença e dados de exemplo          | Bia   |
| Semana 15 | Devolutiva de 30 minutos na biblioteca      | Todos |
| Depois    | Resumo para a mostra do campus              | Davi  |

## Erros comuns

### Deixar a comunidade por último

A equipe apresenta à banca, publica nas redes e esquece o parceiro. Faça a devolutiva antes ou junto das outras divulgações. Assim o parceiro pode corrigir algo e pedir a retirada de uma informação.

### Confundir divulgação com propaganda

"Solução inovadora e completa" não informa. Diga o que faz, para quem e com que limites.

### Publicar capturas com dados reais

Uma imagem se espalha e não volta. Prepare um banco de dados fictício e gere todas as telas a partir dele.

### Trocar porcentagem por ponto percentual

Se as devoluções no prazo passaram de 40% para 60%, o aumento foi de 20 **pontos percentuais**. Em relação ao valor inicial, 20 ÷ 40 = 50% de aumento. As duas contas estão certas, desde que nomeadas corretamente.

## No dia a dia das empresas

**Notas de versão.** Ao publicar uma atualização, a equipe escreve um texto para usuários ("agora é possível corrigir um lançamento") e outro para desenvolvedores ("a rota de lançamentos aceita PATCH"). O fato é o mesmo, e o público é diferente.

**Estudo de caso.** Empresas publicam relatos de projetos com clientes. Um bom relato tem autorização, situação inicial, resultado medido e limites. Sem isso, um leitor técnico desconfia.
