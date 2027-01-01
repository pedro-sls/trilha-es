---
title: "Deadlocks: prevenção, detecção e recuperação"
summary: Por que processos podem travar esperando uns pelos outros e o que fazer antes, durante e depois disso.
estimatedMinutes: 55
requires:
  - sistemas-operacionais/comunicacao-e-sincronizacao
references:
  - author: SILBERSCHATZ, Abraham; GALVIN, Peter Baer; GAGNE, Greg
    title: Fundamentos de sistemas operacionais
    publisher: LTC
    year: 2010
  - author: TANENBAUM, Andrew S.; WOODHULL, Albert S.
    title: "Sistemas operacionais: projeto e implementação"
    publisher: Bookman
    year: 2008
  - author: OLIVEIRA, Rômulo Silva de; CARISSIMI, Alexandre da Silva; TOSCANI, Simão Sirineo
    title: Sistemas operacionais
    publisher: Sagra Luzzatto
    year: 2004
---

## Explicação

Um sistema de banco transfere dinheiro entre contas. Para que ninguém altere os saldos no meio da operação, ele trava as duas contas. Ana transfere para Bruno, e Bruno transfere para Ana, no mesmo instante:

| Passo | Transferência 1 (Ana para Bruno) | Transferência 2 (Bruno para Ana) |
| ----- | -------------------------------- | -------------------------------- |
| 1     | trava a conta de Ana             |                                  |
| 2     |                                  | trava a conta de Bruno           |
| 3     | espera a conta de Bruno          |                                  |
| 4     |                                  | espera a conta de Ana            |

Nenhuma das duas vai avançar. Isso é um **deadlock**, ou impasse: um conjunto de processos em que cada um espera por algo que só outro do mesmo conjunto pode liberar. Não há erro na tela nem uso de CPU. O sistema só para de responder.

### As quatro condições

Um deadlock só pode ocorrer se estas quatro condições valerem ao mesmo tempo:

1. **Exclusão mútua:** o recurso só pode ser usado por um processo de cada vez.
2. **Posse e espera:** um processo mantém o que já tem enquanto espera por mais.
3. **Não preempção:** ninguém pode tomar o recurso à força.
4. **Espera circular:** P1 espera P2, que espera P3, e assim por diante, até alguém que espera P1.

Basta quebrar uma delas para o deadlock se tornar impossível. Toda técnica de prevenção faz isso.

### Desenhar para enxergar

O **grafo de alocação de recursos** mostra a situação. Uma seta do recurso para o processo indica posse. Uma seta do processo para o recurso indica espera. No caso das contas:

```text
conta de Ana   -> T1   (T1 possui)
T1 -> conta de Bruno   (T1 espera)
conta de Bruno -> T2   (T2 possui)
T2 -> conta de Ana     (T2 espera)
```

Siga as setas: conta de Ana, T1, conta de Bruno, T2, conta de Ana. Há um ciclo. Quando cada recurso tem **uma única unidade**, um ciclo significa deadlock. Quando há várias unidades iguais, o ciclo é só um sinal de alerta, porque alguém de fora dele pode devolver uma unidade e desfazer a espera.

### Estratégia 1: prevenir

A prevenção elimina uma das condições por meio de uma regra seguida por todo o código.

| Condição        | Como quebrar                                                          | Custo                                       |
| --------------- | --------------------------------------------------------------------- | ------------------------------------------- |
| Exclusão mútua  | Usar recursos que possam ser compartilhados, como dados só de leitura | Nem sempre é possível                       |
| Posse e espera  | Pedir tudo de uma vez, ou nada                                        | Recursos ficam reservados sem uso           |
| Não preempção   | Se não conseguir o próximo, soltar o que tem e tentar de novo         | O trabalho feito pode precisar ser desfeito |
| Espera circular | Numerar os recursos e pedi-los sempre em ordem crescente              | Exige disciplina em todo o código           |

A quarta opção costuma ser a mais prática. No exemplo do banco, basta travar sempre primeiro a conta de menor número:

```python
def transferir(origem, destino, valor):
    if origem.numero == destino.numero:
        raise ValueError("as contas devem ser diferentes")
    primeira, segunda = sorted([origem, destino], key=lambda c: c.numero)
    with primeira.trava:
        with segunda.trava:
            origem.saldo -= valor
            destino.saldo += valor
```

Se Ana tem a conta 1 e Bruno a 2, as duas transferências pedem primeiro a conta 1. Uma consegue, e a outra espera **sem segurar nada**. O ciclo não se forma.

### Estratégia 2: evitar

Aqui, o sistema analisa cada pedido e só o atende se a situação continuar segura. Um **estado seguro** é aquele em que existe ao menos uma ordem em que todos conseguem terminar, mesmo que cada um peça o máximo que declarou. O **algoritmo do banqueiro** faz essa análise.

Há 7 unidades do recurso A e 5 do recurso B:

| Processo | Alocado (A, B) | Máximo (A, B) | Ainda pode pedir (A, B) |
| -------- | -------------- | ------------- | ----------------------- |
| P1       | 1, 1           | 6, 3          | 5, 2                    |
| P2       | 2, 1           | 4, 2          | 2, 1                    |
| P3       | 2, 1           | 5, 4          | 3, 3                    |

Somando a segunda coluna, estão alocados 5 de A e 3 de B. Sobram 2 de A e 2 de B. O algoritmo procura alguém que possa terminar com o que há:

1. P2 precisa de até (2, 1), e há (2, 2). Ele termina e devolve o que tinha: (2, 2) + (2, 1) = (4, 3).
2. P3 precisa de até (3, 3), e há (4, 3). Termina e devolve: (4, 3) + (2, 1) = (6, 4).
3. P1 precisa de até (5, 2), e há (6, 4). Termina.

A sequência P2, P3, P1 prova que o estado é **seguro**. E se P1 pedir mais 1 unidade de A? Há unidades livres, mas veja o que restaria: disponível (1, 2). P1 ainda poderia pedir (4, 2), P2 (2, 1) e P3 (3, 3). Todos precisam de ao menos 2 de A, e ninguém tem garantia de terminar. O estado seria **inseguro**, e o banqueiro faz P1 esperar.

Inseguro não quer dizer deadlock. Quer dizer que o sistema perdeu a garantia de evitá-lo. O banqueiro é pouco usado em sistemas de uso geral, porque exige conhecer de antemão o máximo de cada processo. Ele vale pelo raciocínio.

### Estratégia 3: detectar e recuperar

O sistema atende os pedidos livremente e, de tempos em tempos, procura ciclos. Ao encontrar um, precisa quebrá-lo:

- **Encerrar** um dos processos envolvidos.
- **Tomar** um recurso e entregá-lo a outro.
- **Desfazer** o trabalho de um deles até um ponto anterior e tentar de novo.

A escolha da vítima considera quanto trabalho seria perdido. É preciso evitar que a vítima seja sempre a mesma, o que causaria inanição.

Bancos de dados são o melhor exemplo dessa estratégia. O PostgreSQL detecta o ciclo entre transações, cancela uma delas com um erro e deixa as outras seguirem. A aplicação deve repetir a transação cancelada.

### Estratégia 4: ignorar

Verificar cada pedido custa caro, e o deadlock entre programas comuns é raro. Por isso Linux e Windows, em geral, não impedem que os programas travem entre si. A responsabilidade fica com quem programa, e o usuário pode encerrar o programa travado. Ignorar é uma decisão de custo, aceitável em um notebook e inaceitável no controle de um trem.

## Erros comuns

### Chamar qualquer lentidão de deadlock

Um processo que espera uma trava ocupada por alguém que está trabalhando vai avançar depois. No deadlock, a espera nunca acaba, porque há um ciclo. Antes de concluir, descubra quem segura o recurso e o que esse processo espera.

### Confundir deadlock com inanição

Na inanição, o recurso continua sendo usado e liberado, mas um processo nunca é o escolhido. No deadlock, o recurso não é liberado. A inanição se resolve com uma política justa, e o deadlock exige quebrar uma das quatro condições.

### Ordenar as travas só em uma parte do código

Se a transferência respeita a ordem, mas o relatório trava as contas na ordem em que aparecem na tela, o ciclo volta a ser possível. A regra vale para todo código que usa aqueles recursos. O melhor é concentrar a aquisição das travas em uma única função.

### Repetir a tentativa sem nenhuma pausa

Dois processos que soltam tudo e tentam de novo no mesmo ritmo podem repetir o conflito sem parar. Eles não estão bloqueados, mas também não avançam: é um **livelock**. Uma pausa de duração aleatória antes da nova tentativa costuma desfazer a sincronia.

## No dia a dia das empresas

**Erro de deadlock no banco de dados.** O log mostra que uma transação foi cancelada. Duas rotinas atualizavam as mesmas linhas em ordens opostas. A equipe passa a ordenar os registros pelo identificador antes de atualizar e acrescenta uma nova tentativa automática para os casos restantes.

**Limite de tempo em toda espera.** Um serviço aguarda outro, que aguarda o primeiro. Sem limite, os dois ficam presos. A equipe define um tempo máximo para cada chamada. O pedido falha com uma mensagem clara, e os recursos são liberados.

**Conexões esgotadas.** Cada requisição pega uma conexão do banco e, antes de devolvê-la, pede outra. Com 10 conexões e 10 requisições simultâneas, todas podem ficar esperando para sempre. A correção é usar uma única conexão por requisição, o que elimina a posse e espera.
