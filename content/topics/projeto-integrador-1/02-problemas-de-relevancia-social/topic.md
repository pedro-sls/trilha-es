---
title: Problemas de relevância social para resolver com software
summary: Como encontrar um problema que importa para a comunidade, verificar se software ajuda e delimitar um produto mínimo.
estimatedMinutes: 50
requires:
  - projeto-integrador-1/diretrizes-da-extensao-no-projeto
references:
  - author: "SOMMERVILLE, Ian"
    title: "Engenharia de software"
    publisher: "Pearson"
    year: 2019
  - author: "PRESSMAN, Roger S.; MAXIM, Bruce R."
    title: "Engenharia de software: uma abordagem profissional"
    publisher: "AMGH"
    year: 2016
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Metodologia de pesquisa para ciência da computação"
    publisher: "Elsevier"
    year: 2014
---

## Explicação

Três propostas chegam à mesa: um aplicativo de transporte para a cidade inteira, um site para o restaurante de um amigo e um controle de empréstimos para uma biblioteca comunitária. A primeira é importante, mas inviável em um semestre. A segunda é viável, mas de interesse particular. A terceira parece modesta e pode ser a melhor. Escolher bem exige olhar para **relevância**, **adequação** e **viabilidade** ao mesmo tempo.

### Relevância social não é tamanho

Um problema tem relevância social quando afeta direitos, renda, saúde, educação, participação ou qualidade de vida de um grupo, sobretudo de quem tem menos alternativas. Não precisa atingir milhares de pessoas. Pergunte:

- Quem perde quando o problema acontece? Perde o quê?
- Com que frequência?
- As pessoas afetadas concordam que isso é prioridade?
- Quem já tentou resolver e o que ocorreu?

A última pergunta evita repetir tentativas e revela aliados.

### Software resolve?

Muitas dificuldades têm causa em regras, dinheiro, relações ou infraestrutura. Separe com esta tabela:

| Sinal observado                                  | Software tende a ajudar? | Por quê                                     |
| ------------------------------------------------ | ------------------------ | ------------------------------------------- |
| O mesmo dado é copiado em três cadernos          | Sim                      | Um registro único elimina a repetição       |
| Ninguém sabe a situação atual de um item         | Sim                      | Consulta rápida a dados atualizados         |
| O regulamento permite duas interpretações        | Pouco                    | O sistema apenas repetiria a confusão       |
| Falta gente para fazer a entrega                 | Pouco                    | Informação não carrega caixas               |
| As pessoas não confiam em quem guarda o dinheiro | Depende                  | Transparência ajuda, mas o acordo vem antes |

Automatizar um processo ruim produz um processo ruim mais rápido. Ajuste a regra primeiro.

### Do problema ao produto mínimo

Um **produto mínimo viável** é a menor versão que permite a alguém realizar uma tarefa de verdade e à equipe aprender com o uso. "Mínimo" se refere à quantidade de funções, e não à qualidade: o que existir precisa funcionar e ser seguro.

Para a biblioteca, as tarefas são: cadastrar livro, cadastrar leitor, emprestar, devolver, consultar atrasos, gerar relatório e reservar pela internet. Qual é o menor conjunto que já substitui o caderno? Emprestar, devolver e consultar onde está o livro. Os cadastros de livro e leitor entram porque sem eles não há empréstimo. Reserva e relatório ficam para depois.

Para priorizar, use quatro faixas, conhecidas como **MoSCoW** (_must, should, could, won't_):

- **Precisa ter:** sem isso, a versão não serve.
- **Deveria ter:** importante, mas há um contorno temporário.
- **Poderia ter:** desejável, se sobrar tempo.
- **Não terá agora:** fora desta versão, por decisão registrada.

### Exemplo resolvido: comparar os três temas

| Critério                      | Transporte da cidade  | Restaurante do amigo  | Biblioteca         |
| ----------------------------- | --------------------- | --------------------- | ------------------ |
| Grupo afetado                 | Muito amplo           | Um negócio particular | Leitores do bairro |
| Relevância social             | Alta                  | Baixa ou a demonstrar | Alta para o grupo  |
| Acesso a quem vive o problema | Difícil               | Fácil                 | Fácil              |
| Dados necessários             | Dependem de terceiros | Disponíveis           | Disponíveis        |
| Cabe em 15 semanas            | Não                   | Sim                   | Sim                |

O tema do transporte poderia ser **recortado**: "avisar as famílias de uma escola quando a van atrasa". Recortar é uma saída melhor do que abandonar um assunto importante.

### Riscos de fazer o bem mal feito

- **Exclusão:** quem não tem celular, internet ou leitura fluente fica de fora? Mantenha um caminho alternativo.
- **Exposição:** listas de beneficiários, dados de saúde e endereços podem causar dano. A LGPD trata dados de saúde como sensíveis.
- **Dependência:** se o sistema parar, a comunidade consegue continuar?
- **Troca de poder:** quem passa a controlar a informação? Isso prejudica alguém?

Discuta esses pontos com o parceiro. Às vezes a decisão responsável é não coletar um dado ou não construir uma função.

### Verificar o que já existe

Antes de construir, pesquise ferramentas prontas, inclusive livres. Compare em uma tabela: atende às tarefas essenciais? Funciona sem internet? Tem custo? Está em português? Permite exportar os dados? Adaptar uma ferramenta pode liberar tempo para pesquisa, capacitação e acessibilidade. Combine com o docente como isso atende aos objetivos da disciplina.

## Erros comuns

### Medir relevância pelo número de downloads

Um aplicativo com mil downloads pode não mudar nada, e uma ferramenta usada por três voluntárias pode atender cem famílias. Olhe para o efeito, e não para a contagem de instalações.

### Fazer um mínimo que não conclui tarefa nenhuma

Entregar só "login e cadastros" não substitui o caderno. Escolha um caminho completo, mesmo que simples: emprestar um livro do início ao fim.

### Decidir a importância no lugar das pessoas

A equipe acha que faltam gráficos; a comunidade quer parar de perder livros. Leve evidências, ouça e deixe o motivo da prioridade por escrito.

### Supor que não existe nada parecido

"Nossa ideia é única" costuma significar que ninguém pesquisou. Procure e registre o que encontrou, inclusive o caderno e a planilha que já fazem o trabalho.

## No dia a dia das empresas

**Construir ou contratar.** Para emitir boletos, uma empresa pequena normalmente integra um serviço pronto e reserva sua equipe para o que a diferencia. A decisão compara custo, prazo, dependência e manutenção.

**Primeira versão enxuta.** Um sistema de agendamento pode começar atendendo uma única clínica, com marcação e cancelamento. O uso real mostra que a remarcação é mais frequente do que o relatório que parecia urgente.
