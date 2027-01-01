---
title: Introdução à Engenharia de Testes
summary: O que um teste pode e não pode provar, a diferença entre verificar e validar e como montar um caso de teste.
estimatedMinutes: 45
requires:
  - introducao-a-engenharia-de-software/introducao-aos-testes
  - introducao-a-programacao/funcoes
  - introducao-a-programacao/estruturas-de-decisao
references:
  - author: MALDONADO, José C.; DELAMARO, Márcio E.; JINO, Mario
    title: Introdução ao teste de software
    publisher: Campus
    year: 2007
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson
    year: 2018
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
---

## Explicação

Uma loja dá 10% de desconto em compras a partir de R$ 100. A função abaixo foi testada com R$ 50 e com R$ 200, e os dois resultados saíram certos. Na semana seguinte, uma cliente com uma compra de exatamente R$ 100 reclamou que pagou o valor cheio.

```python
def preco_com_desconto(valor):
    if valor > 100:
        return valor * 0.9
    return valor


print(preco_com_desconto(50))
print(preco_com_desconto(200))
print(preco_com_desconto(100))
```

Saída:

```text
50
180.0
100
```

O sinal deveria ser `>=`. O teste foi feito, mas não com o valor que revelaria o problema. **Engenharia de testes** é o trabalho de escolher, organizar, executar e avaliar testes com método, para que achar defeitos não dependa de sorte.

### Engano, defeito, erro e falha

No dia a dia, tudo vira "bug". Para investigar um problema, vale separar quatro termos:

- **Engano:** a ação humana incorreta. A pessoa leu "a partir de 100" e pensou "acima de 100".
- **Defeito:** o resultado do engano no produto. É o `>` no lugar de `>=`.
- **Erro:** um estado interno incorreto durante a execução. Com valor 100, a condição resulta em falso quando deveria ser verdadeira.
- **Falha:** o comportamento incorreto que se percebe por fora. A cliente paga R$ 100 em vez de R$ 90.

Os nomes variam entre livros e empresas, mas a sequência é útil. Um defeito pode ficar anos no código sem causar falha, se ninguém usar a entrada que o alcança. O **teste** executa o programa e procura falhas. A **depuração** parte de uma falha conhecida, localiza o defeito e o corrige. São atividades diferentes.

### O que o teste pode mostrar

Testar tudo não é viável. Uma função que recebe dois inteiros de 32 bits tem 2⁶⁴ combinações de entrada, cerca de 18 quintilhões. Executando um bilhão por segundo, seriam mais de 500 anos.

Duas consequências importam:

1. **Testes mostram a presença de defeitos, e não a ausência.** Se todos passaram, você sabe que aqueles casos funcionam. É uma evidência, e não uma prova.
2. **Um bom teste é o que tem boa chance de revelar um defeito.** Repetir casos parecidos com 50 e 60 acrescenta pouco. O caso 100, na fronteira da regra, acrescenta muito.

Por isso, teste é seleção: poucos casos, escolhidos com critério. As técnicas de seleção aparecem no tópico sobre inspeções e testes.

### Verificação e validação

São duas perguntas diferentes, resumidas em uma formulação clássica da área:

| Atividade       | Pergunta                             | Compara com                    |
| --------------- | ------------------------------------ | ------------------------------ |
| **Verificação** | Estamos construindo certo o produto? | a especificação                |
| **Validação**   | Estamos construindo o produto certo? | a necessidade real das pessoas |

Imagine que o requisito diz "o relatório mostra as vendas por mês", e o sistema faz exatamente isso. A verificação passa. Ao ver o relatório, a gerente explica que toma decisões por semana, e o relatório mensal não serve. A validação falhou: o problema está no requisito, e nenhum teste baseado nele o apontaria.

As técnicas também se dividem em dois grupos:

- **Estáticas:** examinam documentos ou código sem executá-lo. São as revisões, as inspeções e as ferramentas de análise.
- **Dinâmicas:** executam o programa. São os testes.

As duas servem à verificação e à validação. Um protótipo mostrado ao cliente valida antes de existir o sistema, e a leitura de um requisito verifica antes de existir o código.

### Anatomia de um caso de teste

Um **caso de teste** descreve uma situação e o que se espera dela. Ele contém, no mínimo:

1. **Pré-condições:** o estado necessário antes de começar.
2. **Entradas** e ações.
3. **Resultado esperado**, definido **antes** da execução.

| Caso | Pré-condição | Entrada       | Resultado esperado |
| ---- | ------------ | ------------- | ------------------ |
| CT1  | nenhuma      | compra de 99  | paga 99            |
| CT2  | nenhuma      | compra de 100 | paga 90            |
| CT3  | nenhuma      | compra de 101 | paga 90,90         |

Quem decide se o resultado está certo é o **oráculo**. Ele pode ser a especificação, um cálculo feito à mão, um sistema antigo confiável ou uma especialista. Sem oráculo, você só observa que o programa respondeu algo.

### Do papel para o código

Um teste automatizado repete a comparação sem esforço. O comando `assert` não faz nada quando a condição é verdadeira e interrompe com `AssertionError` quando é falsa:

```python
def preco_corrigido(valor):
    if valor >= 100:
        return valor * 0.9
    return valor


def testar_preco():
    assert preco_corrigido(99) == 99, "abaixo do limite não há desconto"
    assert preco_corrigido(100) == 90, "no limite já há desconto"
    assert abs(preco_corrigido(101) - 90.9) < 0.001, "acima do limite há desconto"


testar_preco()
print("todos os casos passaram")
```

Saída:

```text
todos os casos passaram
```

O terceiro caso usa uma tolerância porque números decimais são aproximados no computador. Se alguém trocar o `>=` por `>` no futuro, o segundo `assert` avisará na hora.

### Quem testa e quando

O teste não é uma etapa que começa quando o código termina. Escrever os casos de teste ao ler um requisito já revela dúvidas: o que acontece com valor negativo? O desconto vale para o frete? Quanto mais tarde uma dúvida aparece, mais coisas já foram construídas sobre a resposta errada, e mais caro fica corrigir.

Desenvolvedores testam o próprio código, e outras pessoas o testam com um olhar independente. Quem escreveu tende a repetir nos testes a mesma interpretação que usou no código. Quem não escreveu traz perguntas novas.

## Erros comuns

### Definir o resultado esperado copiando a saída do programa

Executar a função, ver que ela devolveu 100 e escrever `assert preco_com_desconto(100) == 100` transforma o defeito em regra. O teste sempre passará. Calcule o esperado a partir do requisito, sem olhar a resposta do programa.

### Concluir que não há defeitos porque tudo passou

Dez testes que passam com valores altos não dizem nada sobre o limite. Ao relatar, diga o que foi testado e o que ficou de fora. "Testamos compras até o limite e acima dele; não testamos devoluções" informa muito mais que "está funcionando".

### Tratar validação como sinônimo de teste final

Mostrar o sistema ao cliente só no fim deixa para descobrir tarde que o requisito estava errado. Valide cedo, com esboços, protótipos e entregas pequenas.

### Relatar o defeito no lugar da falha

"O `if` está errado" é uma hipótese. "Compra de R$ 100 cobrou R$ 100, e o esperado era R$ 90" é um fato que outra pessoa consegue repetir. Registre primeiro a falha, com entrada, resultado obtido e resultado esperado.

## No dia a dia das empresas

**Conversa antes de programar.** Uma equipe lê a tarefa "aplicar desconto a partir de R$ 100", e a pessoa responsável pelos testes pergunta se o limite considera o valor antes ou depois do cupom. Dois minutos de conversa evitam uma correção depois da entrega.

**Defeito que volta.** Um problema corrigido em março reaparece em agosto, após outra alteração. Muitas equipes adotam a regra de escrever um teste que reproduz a falha antes de corrigi-la. O teste fica no projeto e impede o retorno silencioso.

**Decidir se pode publicar.** Na véspera da entrega, a pergunta não é se o sistema é perfeito. A equipe avalia o que foi testado, quais falhas conhecidas restam e qual é o risco de cada uma, e só então decide.
