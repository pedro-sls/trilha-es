---
title: Projeto de interface do usuário
summary: Como projetar telas a partir de tarefas reais, com estados, acessibilidade e testes com as pessoas que vão usá-las.
estimatedMinutes: 55
requires:
  - programacao-para-web-1/design-responsivo
  - projeto-integrador-1/requisitos-e-projeto-de-software
references:
  - author: "PRESSMAN, Roger S.; MAXIM, Bruce R."
    title: "Engenharia de software: uma abordagem profissional"
    publisher: "AMGH"
    year: 2016
  - author: "SOMMERVILLE, Ian"
    title: "Engenharia de software"
    publisher: "Pearson"
    year: 2019
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Análise e design orientados a objetos para sistemas de informação"
    publisher: "Elsevier"
    year: 2014
---

## Explicação

Manhã de sábado, fila na biblioteca. A voluntária abre o sistema, encontra 14 botões coloridos, clica em "Gerenciar entidades", desiste e pega o caderno. O sistema faz tudo o que foi pedido. A interface é que não acompanha a tarefa dela.

**Interface** é tudo aquilo por onde a pessoa se comunica com o sistema: telas, textos, botões, mensagens e a ordem em que aparecem. **Usabilidade** é o quanto pessoas determinadas conseguem alcançar seus objetivos, com eficácia, eficiência e satisfação, em um contexto determinado. Repare que ela depende de quem usa e de onde usa.

### Comece pela tarefa

Descreva a situação antes de desenhar:

- **Quem:** voluntária que atende uma vez por semana.
- **Onde:** balcão, com fila, tela pequena e barulho.
- **Tarefa:** emprestar um livro.
- **Informação disponível:** nome da pessoa e o livro na mão.
- **Frequência:** cerca de 15 vezes por manhã.

Daí saem decisões: emprestar e devolver ocupam o destaque; a busca aceita nome e título; os cadastros ficam em segundo plano; nada depende de decorar códigos.

### Do fluxo ao desenho

Primeiro, o fluxo em palavras:

```text
Início -> Buscar leitor -> Buscar livro -> Conferir -> Confirmado
              |                |
        Não encontrado     Já emprestado
        (cadastrar)        (mostrar prazo)
```

Depois, um **wireframe**, desenho simples da estrutura, sem se preocupar com cor:

```text
+--------------------------------------------+
| Emprestar livro                            |
| Leitor:  [ Ana So______________ ]          |
|          > Ana Souza, Rua das Flores       |
|          > Ana Soares, Rua da Feira        |
| Livro:   [ ____________________ ]          |
|                                            |
| Devolver até: 05/05/2026                   |
| [ Confirmar empréstimo ]   Cancelar        |
+--------------------------------------------+
```

A rua aparece para diferenciar pessoas com nomes parecidos. É um dado pessoal: mostre só o necessário e pense em quem consegue ver a tela no balcão. O bairro ou o ano de nascimento poderiam bastar. Decida com a biblioteca.

### Princípios que resolvem a maior parte dos problemas

1. **Mostre o que está acontecendo.** Depois do clique, indique que está salvando e confirme o resultado.
2. **Use as palavras da pessoa.** "Devolver", e não "finalizar transação".
3. **Mantenha consistência.** A mesma ação tem o mesmo nome e lugar.
4. **Previna erros.** Sugira datas, limite escolhas inválidas, confirme o que não pode ser desfeito.
5. **Permita voltar atrás.** Cancelar e desfazer dão confiança.
6. **Mostre opções em vez de exigir memória.** A lista de sugestões dispensa o código do leitor.
7. **Corte o que não ajuda agora.** Cada elemento a mais disputa atenção.

### Todos os estados da tela

Uma tela não é só a versão com dados perfeitos:

| Estado            | O que mostrar                                          |
| ----------------- | ------------------------------------------------------ |
| **Vazio**         | "Nenhum livro emprestado hoje." e a ação possível      |
| **Carregando**    | Indicação de espera, sem mudar os elementos de lugar   |
| **Sucesso**       | "Empréstimo registrado. Devolver até 05/05."           |
| **Erro**          | O que houve e o que fazer, mantendo os dados digitados |
| **Sem permissão** | Que a ação é restrita e a quem recorrer                |

Compare as mensagens:

- Ruim: "Erro 409: constraint violation."
- Boa: "Este exemplar já está emprestado até 02/05. Confira se há outro na estante."

### Acessibilidade é requisito

As diretrizes **WCAG**, do W3C, orientam conteúdo web acessível. Um ponto de partida:

- **Contraste** de pelo menos 4,5:1 entre texto comum e fundo, no nível AA.
- **Teclado:** todas as funções acessíveis sem mouse, com foco visível.
- **Rótulos:** cada campo ligado a um texto. O exemplo dentro do campo some ao digitar e não substitui o rótulo.
- **Cor não é a única pista:** escreva "Atrasado", além de usar vermelho.
- **Textos alternativos** em imagens que informam algo.
- **Ampliação:** a página continua utilizável com zoom.

```html
<label for="titulo">Título do livro</label>
<input id="titulo" name="titulo" aria-describedby="erro-titulo" aria-invalid="true" />
<p id="erro-titulo">Informe o título para buscar.</p>
```

O `for` liga o texto ao campo, e `aria-describedby` permite que um leitor de tela anuncie também a mensagem. Quando não houver erro, retire o parágrafo e os atributos `aria-invalid` e `aria-describedby`, que aponta para ele. Ferramentas automáticas ajudam, mas encontram só parte das barreiras. Teste com teclado, com leitor de tela e, sempre que possível, com pessoas com deficiência.

### Testar com quem usa

1. Escolha de três a cinco pessoas parecidas com o público.
2. Dê **tarefas**, não instruções: "Ana quer levar este livro."
3. Peça que pensem em voz alta e fique em silêncio.
4. Registre se concluiu, quanto demorou, onde hesitou e que erros ocorreram.
5. Corrija os problemas mais graves e teste de novo.

Exemplo: quatro pessoas tentam registrar uma devolução. Três concluem, uma confunde "Encerrar" com sair do sistema. Trocar o rótulo por "Registrar devolução" é barato. Com quatro pessoas, relate "três de quatro", e não uma taxa para toda a comunidade. O teste serve para achar problemas.

## Erros comuns

### Copiar a estrutura do banco para a tela

Uma tela por tabela obriga a pessoa a entender o modelo de dados. Organize por tarefa, mesmo que ela envolva quatro tabelas.

### Perguntar se a pessoa gostou

Muitos respondem "gostei" por gentileza. Observe a pessoa tentando concluir a tarefa. O comportamento mostra mais do que o elogio.

### Usar texto cinza claro para parecer elegante

No monitor antigo da biblioteca, com sol na janela, ele desaparece. Meça o contraste e teste no lugar de uso.

### Explicar a tela em vez de corrigi-la

Se todos precisam da mesma explicação, o problema é da interface. Um manual pode complementar, mas não deve sustentar a tarefa principal.

## No dia a dia das empresas

**Chamados repetidos.** O suporte recebe várias vezes a pergunta "como cancelo?". Em vez de escrever outra resposta pronta, a equipe revisa o lugar e o nome da ação e acompanha se os chamados diminuem.

**Biblioteca de componentes.** Produtos com muitas telas compartilham botões, campos e mensagens já testados quanto a teclado e contraste. A pessoa aprende uma vez, e a equipe corrige um defeito em um lugar só.
