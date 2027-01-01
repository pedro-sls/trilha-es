---
title: Métricas de qualidade de produto
summary: Como escolher, calcular e interpretar medidas como densidade de defeitos, complexidade ciclomática e disponibilidade sem tirar conclusões erradas.
estimatedMinutes: 55
requires:
  - verificacao-validacao-e-teste-de-software/normas-e-modelos-de-qualidade
  - verificacao-validacao-e-teste-de-software/inspecoes-e-testes
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson
    year: 2018
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: MALDONADO, José C.; DELAMARO, Márcio E.; JINO, Mario
    title: Introdução ao teste de software
    publisher: Campus
    year: 2007
---

## Explicação

O módulo de vendas teve 30 defeitos registrados no ano, e o de relatórios teve 12. Qual deles precisa de mais atenção? Antes de responder "vendas", falta saber o tamanho. Se vendas tem 60 mil linhas de código e relatórios tem 4 mil, a situação se inverte. Um número isolado engana. Uma boa **métrica** relaciona medidas para responder a uma pergunta.

### Medida, métrica e indicador

- **Medida:** um valor observado, como 30 defeitos ou 60 mil linhas.
- **Métrica:** uma forma definida de medir ou de combinar medidas, como defeitos por mil linhas.
- **Indicador:** uma métrica interpretada em um contexto e usada para decidir, como "acima de 2 defeitos por mil linhas, revisamos o módulo".

### Comece pela pergunta

Medir é barato, e por isso é comum acumular números que ninguém usa. A abordagem **GQM** (_goal, question, metric_) propõe a ordem inversa:

1. **Objetivo:** reduzir as falhas percebidas pelos clientes.
2. **Pergunta:** em que partes do sistema elas se concentram?
3. **Métrica:** falhas relatadas por módulo, em relação ao tamanho de cada um.

Se você não consegue dizer que decisão mudaria conforme o valor, a métrica é dispensável.

### Densidade de defeitos

A densidade divide os defeitos pelo tamanho, em geral em mil linhas de código (KLOC):

$$
\text{densidade} = \frac{\text{defeitos}}{\text{tamanho em KLOC}}
$$

| Módulo     | Defeitos | Linhas | Densidade     |
| ---------- | -------- | ------ | ------------- |
| Vendas     | 30       | 60.000 | 30 / 60 = 0,5 |
| Relatórios | 12       | 4.000  | 12 / 4 = 3,0  |

Relatórios tem seis vezes mais defeitos por mil linhas. É um bom candidato a revisão e a mais testes.

Interprete com cuidado. Só entram na conta os defeitos **encontrados**: um módulo sem uso e sem testes terá densidade zero e pode ser o pior de todos. Linhas de código também variam conforme a linguagem e o estilo, então compare módulos parecidos do mesmo sistema.

### Complexidade ciclomática

A **complexidade ciclomática**, proposta por Thomas McCabe, conta quantos caminhos linearmente independentes existem em uma função. Em uma função estruturada, basta contar as decisões e somar 1:

$$
V(G) = \text{decisões} + 1
$$

Cada `if`, `elif`, `for` e `while` conta como uma decisão. O `else` não conta, porque não testa nada. Muitas ferramentas também somam 1 para cada `and` e `or`, pois eles criam desvios dentro da condição.

```python
def situacao(media, faltas):
    if faltas > 25:
        return "reprovado por falta"
    if media >= 7:
        return "aprovado"
    if media >= 4:
        return "prova final"
    return "reprovado"


print(situacao(5, 10))
```

Saída:

```text
prova final
```

São três decisões, então V(G) = 4. O valor tem um uso direto em testes: ele é o tamanho de um conjunto de **caminhos básicos**. Quatro casos, um por resultado, percorrem todos eles aqui.

A definição original usa o grafo da função, em que os nós são trechos de código e as arestas são os desvios: $$V(G) = E - N + 2$$, com E arestas e N nós.

McCabe sugeriu 10 como limite de referência. Trate o número como um alerta: acima dele, pergunte se a função faz coisas demais. Uma sequência longa de casos simples pode ter valor alto e ser fácil de ler, e uma função com valor 3 pode ser incompreensível.

### Acoplamento e coesão

Duas propriedades influenciam a facilidade de manutenção:

- **Acoplamento:** quanto um módulo depende de outros. Um indicador simples é o número de módulos que ele usa. Acoplamento alto espalha o efeito das mudanças.
- **Coesão:** quanto as partes de um módulo tratam do mesmo assunto. Um módulo chamado "utilidades", com envio de e-mail e cálculo de juros, tem coesão baixa.

Busca-se acoplamento baixo e coesão alta.

### Confiabilidade e disponibilidade

Com o sistema em uso, medem-se as falhas ao longo do tempo:

- **MTTF** (_mean time to failure_): tempo médio de funcionamento até falhar.
- **MTTR** (_mean time to repair_): tempo médio para restaurar o serviço.
- **MTBF** (_mean time between failures_): tempo médio entre falhas, igual a MTTF + MTTR.

A **disponibilidade** é a fração do tempo em que o sistema está pronto para uso:

$$
\text{disponibilidade} = \frac{MTTF}{MTTF + MTTR}
$$

Se um serviço funciona em média 198 horas e leva 2 horas para voltar, a disponibilidade é 198 / 200 = 0,99, ou 99%. Parece ótimo, mas em um mês de 30 dias são 7,2 horas parado:

| Disponibilidade | Tempo parado em 30 dias |
| --------------- | ----------------------- |
| 99%             | 7,2 horas               |
| 99,9%           | 43,2 minutos            |
| 99,99%          | cerca de 4,3 minutos    |

A fórmula mostra dois caminhos para melhorar: falhar menos ou voltar mais rápido. O segundo costuma ser mais barato.

### Eficácia dos testes

A **eficiência na remoção de defeitos** (DRE) compara o que foi encontrado antes da entrega, E, com o que os usuários encontraram depois, D:

$$
DRE = \frac{E}{E + D}
$$

Com 45 defeitos achados antes e 5 depois, o DRE é 45 / 50 = 0,9. Ele só pode ser calculado algum tempo depois da entrega, e os períodos comparados precisam ser iguais.

### Interpretar com responsabilidade

Uma medida útil para entender o sistema perde valor quando vira meta individual. Se as pessoas são avaliadas pela quantidade de defeitos que registram, surgem registros duplicados. Se são avaliadas pelos defeitos que produzem, eles deixam de ser registrados. Use métricas para fazer perguntas sobre o produto, olhe a **tendência** em vez de um valor isolado e combine mais de uma.

## Erros comuns

### Comparar números absolutos de tamanhos diferentes

Dizer que vendas é pior porque tem 30 defeitos ignora que o módulo é 15 vezes maior. Divida pelo tamanho ou pelo uso antes de comparar.

### Tratar a cobertura como nota de qualidade

90% de cobertura significa que 90% do código foi executado nos testes, e não que está 90% correto. Um projeto com 70% e boas conferências pode estar mais protegido.

### Confundir confiabilidade com disponibilidade

Um serviço que cai por 1 segundo a cada hora fica disponível em mais de 99,9% do tempo, mas interrompe quem está no meio de uma operação longa várias vezes ao dia. Escolha a medida conforme o que prejudica quem usa.

### Calcular a média de porcentagens

Um módulo de 100 linhas com 100% de cobertura e outro de 900 linhas com 50% não dão 75% no total. São 100 + 450 = 550 linhas executadas em 1.000, ou seja, 55%. Some as partes antes de dividir.

## No dia a dia das empresas

**Onde investir a próxima semana.** A equipe tem poucos dias para melhorar o sistema. Cruza os arquivos mais alterados com os mais complexos e os com mais defeitos. O que aparece nas três listas é o primeiro candidato a testes e a uma reorganização.

**Painel de operação.** Tempo de resposta, taxa de erros e disponibilidade ficam visíveis para todos. Quando a taxa de erros sobe logo após uma publicação, a equipe volta à versão anterior antes de investigar.

**Limites na verificação automática.** O projeto recusa alterações que criem funções com complexidade acima do limite combinado. A regra permite exceções justificadas, porque o número aponta onde olhar e não decide sozinho.
