---
title: Validação de sistemas críticos
summary: Como identificar perigos, reduzir riscos e reunir evidências quando uma falha de software pode ferir pessoas ou causar grandes perdas.
estimatedMinutes: 55
requires:
  - verificacao-validacao-e-teste-de-software/inspecoes-e-testes
  - verificacao-validacao-e-teste-de-software/metricas-de-qualidade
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

Em 4 de junho de 1996, o primeiro foguete Ariane 5 se desintegrou menos de um minuto após a decolagem. O relatório da investigação apontou uma conversão numérica sem proteção no software do sistema de referência inercial. Esse software vinha do Ariane 4, em que os valores eram menores e a conversão nunca havia falhado. O Ariane 5 tinha outra trajetória. O programa era o mesmo, mas o contexto havia mudado, e as premissas antigas não foram validadas de novo.

Nem todo sistema exige o mesmo cuidado. Um **sistema crítico** é aquele cuja falha pode causar danos graves:

| Tipo                 | Consequência da falha              | Exemplo                            |
| -------------------- | ---------------------------------- | ---------------------------------- |
| Crítico de segurança | morte, ferimento ou dano ambiental | freio de um trem, bomba de infusão |
| Crítico de missão    | perda do objetivo de uma operação  | navegação de uma sonda espacial    |
| Crítico de negócio   | grande prejuízo financeiro         | processamento de pagamentos        |

### Perigo, risco e acidente

- **Acidente:** o evento com dano. Um paciente recebe medicamento em excesso.
- **Perigo:** a condição que pode levar ao acidente. A bomba infunde mais rápido que o prescrito.
- **Risco:** a combinação da probabilidade de o perigo causar um acidente com a gravidade dele.

Um sistema pode ser **confiável e inseguro**: ele cumpre a especificação sem falhar, mas a especificação ignorou um perigo. Também pode ser seguro e pouco confiável: um equipamento que desliga por qualquer dúvida não fere ninguém, mas vive parado.

### Encontrar os perigos antes que aconteçam

A análise começa com pessoas de áreas diferentes perguntando o que poderia dar errado. Para cada perigo, avaliam-se a gravidade e a probabilidade, e o risco é classificado:

- **Intolerável:** precisa ser eliminado ou reduzido, custe o que custar, ou o sistema não deve ser usado.
- **Tão baixo quanto razoavelmente praticável:** reduz-se até que uma nova melhoria tenha custo totalmente desproporcional ao benefício.
- **Aceitável:** não exige medidas adicionais.

Uma técnica muito usada para investigar as causas é a **árvore de falhas**. Parte-se do perigo, no topo, e desce-se perguntando "o que poderia causar isto?". As causas são ligadas por portas lógicas:

```text
                 dose excessiva aplicada
                           |
                          (E)
              /                        \
   dose errada calculada        limite de segurança
              |                  não atua
            (OU)                     |
          /      \                 (OU)
   peso digitado  defeito no     /       \
   errado         cálculo   limite mal   sensor de
                            configurado  fluxo falha
```

- Na porta **OU**, basta uma das causas.
- Na porta **E**, todas precisam ocorrer juntas.

A porta E do topo mostra o valor de uma proteção independente. Se o cálculo erra em 1 a cada 1.000 usos, e o limite falha em 1 a cada 100, a chance de os dois ocorrerem juntos é 1 em 100.000. Essa multiplicação só vale se as causas forem **independentes**. Se o cálculo e o limite leem o mesmo peso digitado errado, uma única causa derruba os dois.

### Estratégias de redução

Em ordem de preferência:

1. **Evitar o perigo.** Usar uma embalagem com quantidade que não seja perigosa.
2. **Detectar e neutralizar.** Um limitador interrompe a infusão acima do máximo.
3. **Limitar o dano.** Um alarme chama a equipe imediatamente.

Dois princípios de projeto aparecem sempre:

- **Falha segura** (_fail-safe_): na dúvida, vá para o estado que não causa dano. Um semáforo de trens sem informação mostra vermelho. Nem sempre o estado seguro é desligar: um avião em voo precisa continuar funcionando.
- **Redundância:** ter mais de um componente para a mesma função. Copiar o mesmo programa em três computadores protege contra defeitos de hardware, e não contra um defeito do programa, que se repete nas três cópias. Daí o interesse em **diversidade**, com soluções feitas de modos diferentes.

O código deve tratar a falta de informação como um caso previsto:

```python
def pode_abrir_valvula(pressao, limite=80):
    if pressao is None:
        return False
    return 0 <= pressao <= limite


print(pode_abrir_valvula(50), pode_abrir_valvula(95), pode_abrir_valvula(None))
print(pode_abrir_valvula(float("nan")))
```

Saída:

```text
True False False
False
```

`None` representa um sensor que não respondeu, e `nan` é um valor que não é um número, produzido por certas contas inválidas. Toda comparação com `nan` é falsa. Escrita como permissão, a condição nega nesse caso. Se fosse `if pressao > limite: return False`, o `nan` passaria.

### Testar muito não basta

Quantas horas sem falha seriam necessárias para afirmar, com 95% de confiança, que um sistema falha menos de uma vez a cada bilhão de horas? Uma regra prática da estatística diz que são cerca de 3 bilhões de horas, mais de 300 mil anos. O teste sozinho não consegue demonstrar uma confiabilidade tão alta.

Por isso, a validação reúne evidências de naturezas diferentes:

- revisões e inspeções rigorosas, com pessoas independentes de quem desenvolveu;
- análise estática e, em partes específicas, **métodos formais**, que usam matemática para provar propriedades;
- testes com simuladores e injeção de falhas, como desligar um sensor no meio da operação;
- cobertura estrutural mais exigente;
- registro de todo o processo, para permitir auditoria.

O conjunto é organizado em um **argumento de segurança** (_safety case_): um documento que afirma que o sistema é seguro para certo uso, com os argumentos e as evidências de cada afirmação.

### Cobertura de condições: MC/DC

Considere a decisão `porta_fechada and temperatura_ok`. A cobertura de desvios aceita dois testes, um verdadeiro e um falso. O critério **MC/DC** exige mais: cada condição precisa mostrar que, **sozinha**, altera o resultado.

| Teste | porta_fechada | temperatura_ok | Resultado |
| ----- | ------------- | -------------- | --------- |
| 1     | V             | V              | V         |
| 2     | F             | V              | F         |
| 3     | V             | F              | F         |

Os testes 1 e 2 diferem só na porta, e o resultado muda. Os testes 1 e 3 fazem o mesmo com a temperatura. Com n condições independentes, bastam em geral n + 1 testes, em vez das 2ⁿ combinações.

### Normas por área

Setores regulados classificam o software pela gravidade das consequências e aumentam as exigências conforme o nível:

| Área                          | Norma     | Classificação                    |
| ----------------------------- | --------- | -------------------------------- |
| Aviação                       | DO-178C   | níveis de A, o mais grave, a E   |
| Sistemas industriais em geral | IEC 61508 | SIL 1 a SIL 4, o mais exigente   |
| Automóveis                    | ISO 26262 | ASIL A a ASIL D, o mais exigente |
| Software médico               | IEC 62304 | classes A, B e C, a mais grave   |

Na DO-178C, por exemplo, o nível A exige cobertura MC/DC. Repare que a letra A indica o caso mais grave na aviação e o menos grave no software médico e nos automóveis.

## Erros comuns

### Reaproveitar sem revalidar

"Funciona há anos no outro produto" vale para as condições do outro produto. Ao reutilizar, liste as premissas, como faixas de valores, tempos e ambiente, e confira cada uma no contexto novo.

### Tratar ausência de resposta como valor normal

Substituir um sensor mudo por 0 faz o programa acreditar em uma leitura inexistente. Diferencie "a pressão é zero" de "não sei a pressão" e leve o segundo caso ao estado seguro.

### Contar cópias iguais como proteção contra defeitos de software

Três computadores com o mesmo programa produzem o mesmo resultado errado. Pergunte sempre qual causa única poderia derrubar todas as proteções ao mesmo tempo.

### Culpar só quem operou

"Digitou o peso errado" costuma ser o começo da análise. Por que o sistema aceitou 700 kg? Uma validação de faixa e uma tela mais clara são defesas que o projeto poderia ter.

## No dia a dia das empresas

**Limites em operações financeiras.** Um sistema de pagamentos recusa ou retém para conferência transferências fora do padrão. É uma proteção independente do cálculo principal, a mesma ideia do limitador da bomba.

**Simulação de falhas.** Uma equipe desliga de propósito, em ambiente controlado, um dos servidores para conferir se o serviço continua e se o alarme toca. Descobrir em um teste que o alarme não funciona é muito melhor que descobrir em uma emergência.

**Análise sem culpados.** Depois de um incidente sério, o grupo reconstrói a sequência dos fatos e procura as várias condições que o permitiram. O resultado é uma lista de melhorias com responsáveis e prazos, e não o nome de um culpado.
