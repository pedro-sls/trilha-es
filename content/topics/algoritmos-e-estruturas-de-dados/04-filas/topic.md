---
title: Filas
summary: Como atender por ordem de chegada com custo constante usando uma fila encadeada, uma fila circular ou deque.
estimatedMinutes: 50
requires:
  - algoritmos-e-estruturas-de-dados/listas
  - algoritmos-e-estruturas-de-dados/pilhas
references:
  - author: CELES, Waldemar; CERQUEIRA, Renato; RANGEL, José Lucas
    title: "Introdução a estruturas de dados: com técnicas de programação em C"
    publisher: Elsevier
    year: 2004
  - author: TENENBAUM, Aaron M.; LANGSAM, Yedidyah; AUGENSTEIN, Moshe J.
    title: Estruturas de dados usando C
    publisher: Makron Books
    year: 1995
  - author: LAMBERT, Kenneth A.
    title: "Fundamentos de Python: estrutura de dados"
    publisher: Cengage Learning
    year: 2022
---

## Explicação

Cinco pessoas mandam documentos para a mesma impressora. Ela imprime um de cada vez, e o justo é seguir a ordem de envio. Enquanto um documento sai, outros chegam. O programa precisa guardar os que esperam, acrescentar os novos no fim e retirar sempre o mais antigo.

### A regra da fila

Uma **fila** é uma estrutura linear em que se insere por uma ponta, o **fim**, e se remove pela outra, o **começo**. O primeiro a entrar é o primeiro a sair, em inglês **FIFO** (_first in, first out_).

| Operação          | O que faz                      |
| ----------------- | ------------------------------ |
| `enfileirar(x)`   | coloca `x` no fim              |
| `desenfileirar()` | remove o primeiro e o devolve  |
| `primeiro()`      | devolve o primeiro sem remover |
| `vazia()`         | diz se não há elementos        |

```text
enfileirar(A)    começo -> [A] <- fim
enfileirar(B)    começo -> [A][B] <- fim
enfileirar(C)    começo -> [A][B][C] <- fim
desenfileirar()  começo -> [B][C] <- fim        devolveu A
```

Com as mesmas entradas, uma pilha devolveria C. A diferença entre as duas estruturas está só em qual ponta se remove.

### A solução óbvia é lenta

Dá para usar uma lista com `append` para entrar e `pop(0)` para sair. A ordem fica certa, mas `pop(0)` faz todos os outros elementos andarem uma casa, o que custa O(n). Atender uma fila de `n` elementos inteira custaria (n - 1) + (n - 2) + ... + 1 movimentos, ou seja, O(n²).

Queremos O(1) nas duas pontas. Há duas soluções clássicas.

### Fila encadeada

Uma lista encadeada com referências para o primeiro e para o último nó resolve. Remove-se no começo e insere-se no fim, sem percorrer nada:

```text
comeco                        fim
  |                            |
  v                            v
[A | *]--> [B | *]--> [C | None]
```

```python
class No:
    def __init__(self, valor):
        self.valor = valor
        self.proximo = None


class Fila:
    def __init__(self):
        self._comeco = None
        self._fim = None

    def vazia(self):
        return self._comeco is None

    def enfileirar(self, valor):
        novo = No(valor)
        if self.vazia():
            self._comeco = novo
        else:
            self._fim.proximo = novo
        self._fim = novo

    def desenfileirar(self):
        if self.vazia():
            raise IndexError("a fila está vazia")
        valor = self._comeco.valor
        self._comeco = self._comeco.proximo
        if self._comeco is None:
            self._fim = None
        return valor


impressao = Fila()
impressao.enfileirar("contrato")
impressao.enfileirar("boleto")
print(impressao.desenfileirar())
impressao.enfileirar("foto")
print(impressao.desenfileirar())
print(impressao.desenfileirar())
print(impressao.vazia())
```

Saída:

```text
contrato
boleto
foto
True
```

Os dois `if` cuidam das transições entre vazia e não vazia. Ao entrar o primeiro elemento, ele é começo e fim ao mesmo tempo. Ao sair o último, as duas referências voltam a `None`.

Por que remover no começo e não no fim? Porque, na lista encadeada simples, remover o último nó exige achar o penúltimo, o que custa O(n).

### Fila circular

A segunda solução usa um vetor de tamanho fixo. Em vez de mover os elementos, movemos os índices. Quando o índice passa da última posição, ele volta a 0, como se o vetor fosse um círculo. O resto da divisão faz essa volta: `(i + 1) % capacidade`.

Com capacidade 4, guardamos o índice do `começo` e a `quantidade` de elementos. O próximo lugar livre é `(começo + quantidade) % 4`:

```text
índices:                 0    1    2    3
entram A, B, C, D      [ A ][ B ][ C ][ D ]   começo = 0, quantidade = 4
saem A e B             [   ][   ][ C ][ D ]   começo = 2, quantidade = 2
entra E                [ E ][   ][ C ][ D ]   começo = 2, quantidade = 3
```

O E foi para a posição (2 + 2) % 4 = 0. A ordem da fila é C, D, E, embora o E esteja antes no vetor. Todas as operações custam O(1), e a memória não cresce. Quando `quantidade` é igual à capacidade, a fila está cheia, e é preciso decidir: recusar o novo, descartar o mais antigo ou criar um vetor maior.

Por que guardar a quantidade? Se guardássemos só os índices de começo e fim, eles seriam iguais tanto na fila vazia quanto na cheia, e não haveria como distinguir os casos.

### No Python: deque

Depois de entender o mecanismo, use a versão pronta. `collections.deque` é uma fila com duas pontas, em que inserir e remover custam O(1) em ambas:

```python
from collections import deque

fila = deque()
fila.append("ana")
fila.append("bia")
print(fila.popleft())
print(len(fila))
```

Saída:

```text
ana
1
```

### Aplicação: revezamento

Um computador com um só processador executa vários programas dando uma fatia de tempo a cada um. Quem não terminou volta para o fim da fila. Este código recebe pares com nome e tempo necessário:

```python
def revezar(tarefas, fatia):
    fila = deque(tarefas)
    ordem = []
    while fila:
        nome, restante = fila.popleft()
        restante -= fatia
        if restante > 0:
            fila.append((nome, restante))
        else:
            ordem.append(nome)
    return ordem


print(revezar([("A", 5), ("B", 2), ("C", 4)], 2))
```

Saída:

```text
['B', 'C', 'A']
```

| Rodada | Executa | Falta  | Fila depois |
| ------ | ------- | ------ | ----------- |
| 1      | A       | 3      | B, C, A     |
| 2      | B       | acabou | C, A        |
| 3      | C       | 2      | A, C        |
| 4      | A       | 1      | C, A        |
| 5      | C       | acabou | A           |
| 6      | A       | acabou | vazia       |

### Fila de prioridade

Em um pronto-socorro, o caso mais grave passa na frente. Uma **fila de prioridade** devolve sempre o elemento de maior prioridade, e não o mais antigo. Apesar do nome, ela não segue a regra FIFO e costuma ser implementada com uma árvore chamada _heap_, em que inserir e remover custam O(log n). Em Python, o módulo `heapq` oferece essas operações.

## Erros comuns

### Usar pop(0) em filas grandes

O código funciona nos testes com dez itens e se arrasta com cem mil. Troque a lista por `deque` e `pop(0)` por `popleft()`. A mudança é pequena e reduz cada retirada de O(n) para O(1).

### Esquecer de atualizar o fim quando a fila esvazia

Sem o segundo `if` de `desenfileirar`, `_fim` continuaria indicando um nó que já saiu. Nesta implementação, o `if self.vazia()` da entrada ainda evitaria a falha, mas o objeto ficaria incoerente, e qualquer método novo que confiasse em `_fim` daria errado. Teste sempre a sequência: esvaziar e voltar a inserir.

### Esquecer o resto da divisão na fila circular

Escrever `começo += 1` sem `% capacidade` funciona até o índice passar da última posição, quando ocorre um erro de índice. O defeito só aparece depois de várias operações, então teste com mais entradas do que a capacidade, intercaladas com saídas.

### Percorrer a fila enquanto a altera

Um `for` sobre um `deque` que recebe ou perde elementos dentro do bloco causa `RuntimeError`. Use `while fila:` e retire um elemento por vez, como em `revezar`.

## No dia a dia das empresas

**Tarefas em segundo plano.** Ao finalizar uma compra, o site responde logo e coloca o envio do e-mail em uma fila. Outro programa retira as mensagens e as envia. Se o serviço de e-mail demora, a fila cresce, mas a compra não trava.

**Acompanhar o tamanho da fila.** Se chegam mais tarefas por minuto do que o sistema processa, a fila cresce sem parar. Equipes monitoram esse tamanho e criam alertas, porque ele revela o problema antes das reclamações.

**Limite com fila circular.** Um serviço mantém na memória só os últimos mil registros de uso. A fila de tamanho fixo descarta o mais antigo quando chega um novo, e o consumo de memória fica previsível. Em Python, `deque(maxlen=1000)` faz exatamente isso.
