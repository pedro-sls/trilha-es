---
title: Codificação no processo de software
summary: Como uma equipe escreve, versiona, revisa, integra e melhora código que outras pessoas terão de entender.
estimatedMinutes: 50
requires:
  - introducao-a-engenharia-de-software/arquitetura-de-software
  - introducao-a-programacao/funcoes
references:
  - author: VALENTE, M. T.
    title: "Engenharia de software moderna: princípios e práticas para desenvolvimento de software com produtividade"
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
---

## Explicação

Você encontra esta função em um sistema que acabou de assumir:

```python
def calc(a, b):
    if a > 200:
        return 0
    return b * 1.5 + 10
```

Ela funciona. Mas o que é `a`? O que são 200, 1,5 e 10? Se pedirem "frete grátis a partir de 250 reais", você troca o 200 sem medo? Em um exercício da faculdade, o autor do código está sempre por perto. Em uma empresa, ele pode ter saído há dois anos. Codificar em equipe é escrever para o computador **e** para quem virá depois.

### Código que se explica

A mesma função, com o mesmo comportamento:

```python
LIMITE_FRETE_GRATIS = 200
TAXA_FIXA = 10
PRECO_POR_KM = 1.5


def calcular_frete(valor_da_compra, distancia_km):
    if valor_da_compra > LIMITE_FRETE_GRATIS:
        return 0
    return distancia_km * PRECO_POR_KM + TAXA_FIXA


print(calcular_frete(120, 8))
print(calcular_frete(250, 8))
```

```text
22.0
0
```

Agora a mudança pedida é óbvia. E uma dúvida ficou visível: compra de exatamente 200 reais paga frete, porque a condição usa `>`. Era essa a intenção? "A partir de 250" inclui o 250, o que exigiria `>=`. Com nomes ruins, essa pergunta nem seria feita.

Alguns princípios:

- **Nomes revelam intenção.** `distancia_km` informa até a unidade.
- **Funções fazem uma coisa.** Se a descrição precisa de vários "e", divida.
- **Números com significado ganham nome.** 200 vira `LIMITE_FRETE_GRATIS`.
- **Comentários explicam o porquê.** "Soma 1 ao contador" repete o código. "O fornecedor conta a partir de 1" acrescenta algo.

### Padrão de codificação

Recuo, nomes, organização de arquivos: há várias formas aceitáveis, e misturá-las cansa quem lê. O **padrão de codificação** registra a escolha da equipe. Em Python, o ponto de partida mais comum é o guia PEP 8. **Formatadores** aplicam o estilo automaticamente, e **linters** apontam trechos suspeitos, como variáveis nunca usadas. Com isso, ninguém gasta a revisão discutindo espaços.

### Controle de versão

Um **sistema de controle de versão**, como o Git, guarda o histórico do projeto. Cada **commit** é um conjunto de alterações com autor, data e uma mensagem. Compare:

| Mensagem fraca      | Mensagem útil                                         |
| ------------------- | ----------------------------------------------------- |
| `ajustes`           | `Corrige frete cobrado em compras acima de 200 reais` |
| `mudei umas coisas` | `Separa o cálculo do frete da página do carrinho`     |

Uma **branch** é uma linha de trabalho paralela. Você altera o código em uma branch sem afetar a principal e a integra depois. Se duas pessoas mudarem as mesmas linhas, o Git acusa um **conflito** e pede uma decisão humana. Ninguém apaga o trabalho do outro sem perceber.

### Revisão de código

Antes de integrar, outra pessoa lê a alteração. Nas plataformas de hospedagem de código, isso acontece em um _pull request_, um pedido de integração com o que mudou e um espaço para comentários. A revisão encontra defeitos, espalha conhecimento e mantém o padrão.

Para ela funcionar:

- **mantenha a alteração pequena.** É difícil achar um defeito em 1.500 linhas de uma vez;
- **explique o motivo** da mudança e como testá-la;
- **comente o código, e não a pessoa.** "Se a lista vier vazia, esta divisão falha" ajuda mais que "você esqueceu de novo".

### Integração contínua

Duas pessoas trabalham três semanas em branches separadas. No dia de juntar, tudo entra em choque. A **integração contínua** evita isso: todos integram com frequência, ao menos diariamente, e a cada integração um servidor monta o sistema e executa verificações.

```text
alteração -> formatação e linter -> testes automáticos -> revisão -> branch principal
```

Se algo falhar, a causa está nas poucas linhas recentes. A ferramenta sozinha não basta: um servidor que testa uma branch com um mês de atraso não é integração contínua.

### Refatoração e dívida técnica

**Refatorar** é melhorar a estrutura do código sem mudar o comportamento que se vê de fora. A troca de `calc` por `calcular_frete` foi uma refatoração. Alterar o limite de 200 para 250 não é, porque o resultado muda.

A **dívida técnica** é o custo futuro de uma solução apressada. Como em um empréstimo, há **juros**: cada mudança naquele trecho demora mais. Suponha que um atalho economize 2 dias hoje e acrescente meio dia a cada alteração. Na quarta alteração, $$4 \cdot 0{,}5 = 2$$ dias, a economia acabou. Da quinta em diante, é prejuízo.

Assumir a dívida pode ser razoável, por exemplo para testar uma ideia que talvez seja descartada. O problema é assumi-la sem registrar e sem planejar o pagamento.

### Reutilizar com critério

Raramente se escreve tudo do zero. Bibliotecas prontas economizam tempo, mas passam a fazer parte do seu sistema. Antes de adotar uma, confira se ela recebe atualizações, se a **licença** permite o seu uso e se o ganho compensa a dependência.

O mesmo vale para código gerado por ferramentas ou copiado da internet. Quem o integra responde por ele. Se você não consegue explicar o que o trecho faz, ainda não está na hora de incluí-lo.

## Erros comuns

### Refatorar e mudar o comportamento no mesmo commit

Se um defeito aparece, ninguém sabe se ele veio da reorganização ou da regra nova. Faça em dois commits: primeiro a refatoração, com os testes passando, e depois a mudança.

### Trabalhar semanas sem integrar

A branch parece segura e acumula diferenças a cada dia. Divida o trabalho em partes que possam ser integradas logo, mesmo que a função ainda não apareça para o usuário.

### Guardar versões copiando arquivos

`relatorio_final.py`, `relatorio_final2.py`, `relatorio_final_agora_vai.py`. Em pouco tempo, ninguém sabe qual está em uso. O controle de versão guarda todas as versões, com data e motivo, em um único arquivo visível.

### Gravar senhas no código

A senha do banco vai junto no commit e continua no histórico mesmo depois de apagada do arquivo. Guarde segredos fora do código, em configurações do ambiente. Se uma senha vazou, **troque-a**: apagar a linha não resolve.

## No dia a dia das empresas

**Primeira semana.** Uma tarefa comum para quem chega é uma correção pequena, que passa por branch, revisão e integração. O objetivo é aprender o fluxo, e não entregar algo grande.

**Investigar um defeito antigo.** O histórico mostra quando uma linha mudou, quem mudou e com qual mensagem. "Corrige arredondamento exigido pela nota fiscal" impede que alguém desfaça um ajuste que parecia estranho.

**Negociar a dívida.** Pedir "um mês para refatorar" costuma ser recusado. Mostrar que toda mudança de frete leva três dias em vez de um, e propor a limpeza junto da próxima mudança, tem mais chance.
