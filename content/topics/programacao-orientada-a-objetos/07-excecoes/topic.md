---
title: Exceções
summary: Como sinalizar, capturar e investigar erros em Java sem escondê-los nem deixar recursos abertos.
estimatedMinutes: 55
requires:
  - programacao-orientada-a-objetos/heranca
references:
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
  - author: SIERRA, Kathy; BATES, Bert
    title: "Use a cabeça: Java"
    publisher: Alta Books
    year: 2007
---

## Explicação

Um método `sacar` descobre que não há saldo. Como avisar quem o chamou? Ele pode mostrar uma mensagem na tela, mas o método não sabe se existe uma tela. Pode devolver -1, mas nada obriga quem chamou a conferir. Se a conferência for esquecida, o programa entrega o dinheiro sem ter descontado do saldo.

Uma **exceção** é um objeto que representa um problema. Quando é **lançada**, a execução normal para e o problema sobe pela sequência de chamadas até encontrar quem saiba tratá-lo. Se ninguém tratar, o programa termina com uma mensagem de erro. O silêncio deixa de ser possível por esquecimento.

### Lançar e capturar

```java
// Caixa.java
public class Caixa {
    public static void main(String[] args) {
        Conta conta = new Conta(100);
        try {
            conta.sacar(30);
            System.out.println("Saque 1 feito");
            conta.sacar(500);
            System.out.println("Saque 2 feito");
        } catch (IllegalStateException erro) {
            System.out.println("Recusado: " + erro.getMessage());
        }
        System.out.println("Saldo: " + conta.getSaldo());
    }
}

class Conta {
    private int saldo;

    Conta(int saldo) {
        this.saldo = saldo;
    }

    void sacar(int valor) {
        if (valor <= 0) {
            throw new IllegalArgumentException("valor deve ser positivo");
        }
        if (valor > saldo) {
            throw new IllegalStateException("saldo insuficiente");
        }
        saldo -= valor;
    }

    int getSaldo() {
        return saldo;
    }
}
```

Saída:

```text
Saque 1 feito
Recusado: saldo insuficiente
Saldo: 70
```

- `throw` lança a exceção. As linhas seguintes de `sacar` não executam, e o saldo não muda.
- `try` delimita o trecho em que o problema pode ocorrer.
- `catch` captura exceções daquele tipo. A linha "Saque 2 feito" foi pulada, e o programa continuou depois do `catch`.

As conferências ficam no início do método, antes de qualquer alteração. Assim, uma chamada recusada deixa o objeto como estava.

### A família das exceções

Exceções são classes, organizadas por herança:

```text
Throwable
├── Error                   problemas graves da máquina virtual
└── Exception               verificadas
    ├── IOException
    └── RuntimeException    não verificadas
        ├── IllegalArgumentException
        ├── IllegalStateException
        └── NullPointerException
```

A divisão importa para o compilador:

- **Verificadas** (_checked_): o compilador obriga quem chama a capturar ou a declarar, com `throws`, que deixa passar. São usadas para problemas previsíveis fora do controle do programa, como um arquivo que não existe.
- **Não verificadas**: `RuntimeException` e suas subclasses. Em geral indicam uso incorreto do código, como passar um argumento inválido. Não há obrigação de capturar nem de declarar, o que também vale para `Error`.

Um `catch` captura o tipo indicado **e suas subclasses**. Com vários `catch`, vale o primeiro que servir, de cima para baixo. Por isso, os mais específicos vêm antes.

### Criar a sua exceção

Quando quem chama precisa distinguir o problema ou receber dados sobre ele, crie uma classe:

```java
// Reserva.java
public class Reserva {
    public static void main(String[] args) {
        try {
            reservar(5, 3);
        } catch (SemVagasException erro) {
            System.out.println(erro.getMessage() + " Restam " + erro.getVagas() + ".");
        }
    }

    static void reservar(int pessoas, int vagas) throws SemVagasException {
        if (pessoas > vagas) {
            throw new SemVagasException(vagas);
        }
    }
}

class SemVagasException extends Exception {
    private final int vagas;

    SemVagasException(int vagas) {
        super("Não há vagas suficientes.");
        this.vagas = vagas;
    }

    int getVagas() {
        return vagas;
    }
}
```

Saída:

```text
Não há vagas suficientes. Restam 3.
```

Como estende `Exception`, ela é verificada: sem o `throws` em `reservar` ou sem o `try` no `main`, o código não compila. Se estendesse `RuntimeException`, não haveria essa cobrança.

### Fechar o que foi aberto

Arquivos e conexões precisam ser fechados mesmo quando algo dá errado. O bloco `finally` executa ao fim do `try`, com ou sem exceção. Para recursos que se fecham, há uma forma mais curta e segura, o **try com recursos**:

```java
// Leitor.java
import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;

public class Leitor {
    public static void main(String[] args) {
        try (BufferedReader leitor = Files.newBufferedReader(Path.of("nao-existe.txt"))) {
            System.out.println(leitor.readLine());
        } catch (NoSuchFileException erro) {
            System.out.println("Arquivo não encontrado: " + erro.getFile());
        } catch (IOException erro) {
            System.out.println("Falha na leitura: " + erro.getMessage());
        }
    }
}
```

Saída:

```text
Arquivo não encontrado: nao-existe.txt
```

O recurso declarado entre parênteses é fechado automaticamente. `NoSuchFileException` é subclasse de `IOException`, então vem primeiro.

### Ler o rastro da pilha

Se o segundo saque do exemplo não estivesse protegido por um `catch`, o programa pararia e mostraria o **rastro da pilha** (_stack trace_), a lista das chamadas em andamento:

```text
Exception in thread "main" java.lang.IllegalStateException: saldo insuficiente
        at Conta.sacar(Caixa.java:29)
        at Caixa.main(Caixa.java:8)
```

Leia assim: a primeira linha diz **o quê**; a segunda, **onde** a exceção foi lançada; as de baixo, **quem chamou**. Em um rastro longo, procure de cima para baixo a primeira linha com uma classe do seu projeto. Se houver `Caused by:`, há uma causa original, e ela costuma ser a mais útil.

Para preservar essa causa ao trocar uma exceção por outra, passe-a no construtor: `throw new IllegalStateException("cadastro ilegível", erro)`.

### Onde tratar

Capture onde você puder fazer algo útil: tentar de novo, usar um valor alternativo ou explicar à pessoa o que houve. Nos métodos do meio do caminho, deixe passar. Um método de cálculo raramente sabe o que mostrar; a tela sabe.

### Em Python

`raise` equivale a `throw`, e `except` equivale a `catch`. Todas as exceções são não verificadas: nada obriga quem chama a tratá-las. O bloco `with` cumpre o papel do try com recursos.

```python
class SemVagas(Exception):
    pass

try:
    raise SemVagas("restam 3")
except SemVagas as erro:
    print(erro)
```

```text
restam 3
```

## Erros comuns

### Engolir a exceção

```java
try {
    salvar(pedido);
} catch (Exception erro) {
}
```

O pedido não foi salvo, e ninguém fica sabendo. Trate de verdade, registre o erro ou deixe a exceção seguir. Um `catch` vazio é pior do que nenhum.

### Capturar Exception para tudo

`catch (Exception erro)` também captura defeitos do seu código, como `NullPointerException`, e os apresenta como "falha ao ler o arquivo". Capture o tipo que você espera.

### Usar exceção como if

Percorrer um vetor até `ArrayIndexOutOfBoundsException` avisar que acabou funciona, mas esconde a intenção e pode mascarar um defeito real. Situações normais do fluxo pedem uma condição comum.

### Colocar o catch geral primeiro

Com `catch (IOException e)` antes de `catch (NoSuchFileException e)`, o segundo nunca seria alcançado, e o compilador acusa erro. Ordene do específico para o geral.

## No dia a dia das empresas

**Mensagem para a pessoa, detalhe para a equipe.** Uma compra falha porque o serviço de pagamento não respondeu. A tela mostra "Não foi possível concluir. Tente de novo em instantes". O registro interno guarda o rastro completo e o código do pedido. Mostrar o rastro ao cliente confunde e ainda revela detalhes do sistema.

**Investigação a partir do registro.** Chega um aviso de erro da madrugada. Pelo rastro, a pessoa de plantão vê a classe e a linha, segue o `Caused by:` até uma conexão recusada e descobre que o banco estava em manutenção.

**Operação pela metade.** Uma transferência debita uma conta e falha antes de creditar a outra. Só capturar a exceção não devolve o dinheiro. As equipes agrupam as duas alterações em uma transação do banco de dados, que desfaz tudo se uma parte falhar.
