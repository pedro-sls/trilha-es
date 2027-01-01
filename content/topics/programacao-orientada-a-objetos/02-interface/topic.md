---
title: Interface
summary: Como definir contratos em Java para que partes do programa trabalhem juntas sem conhecer os detalhes umas das outras.
estimatedMinutes: 50
requires:
  - programacao-orientada-a-objetos/classe-e-objeto
references:
  - author: SIERRA, Kathy; BATES, Bert
    title: "Use a cabeça: Java"
    publisher: Alta Books
    year: 2007
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
---

## Explicação

Uma clínica avisa os pacientes sobre as consultas por e-mail. A classe `Agenda` cria um `EnviadorDeEmail` e chama seus métodos. Um dia, a clínica quer avisar também por SMS. Depois, por um aplicativo de mensagens. Se a cada canal novo for preciso abrir a classe `Agenda` e acrescentar um `if`, o código que trata de consultas passa a conhecer detalhes de todos os meios de envio.

A `Agenda` só precisa de uma coisa: algo que saiba enviar um texto para um destino. Em Java, essa exigência pode ser escrita como uma **interface**.

### Um contrato com nome

Uma **interface** declara métodos sem dizer como funcionam. Uma classe que **implementa** a interface, com a palavra `implements`, assume o compromisso de fornecer esses métodos. O compilador cobra: se faltar um, a classe não compila.

```java
// Clinica.java
public class Clinica {
    public static void main(String[] args) {
        Agenda porEmail = new Agenda(new Email());
        Agenda porSms = new Agenda(new Sms());

        porEmail.lembrar("ana@exemplo.com", "9h");
        porSms.lembrar("83 90000-0000", "10h");
    }
}

interface Notificador {
    void enviar(String destino, String texto);
}

class Email implements Notificador {
    @Override
    public void enviar(String destino, String texto) {
        System.out.println("E-mail para " + destino + ": " + texto);
    }
}

class Sms implements Notificador {
    @Override
    public void enviar(String destino, String texto) {
        System.out.println("SMS para " + destino + ": " + texto);
    }
}

class Agenda {
    private final Notificador notificador;

    Agenda(Notificador notificador) {
        this.notificador = notificador;
    }

    void lembrar(String contato, String horario) {
        notificador.enviar(contato, "Sua consulta é às " + horario);
    }
}
```

Saída:

```text
E-mail para ana@exemplo.com: Sua consulta é às 9h
SMS para 83 90000-0000: Sua consulta é às 10h
```

Aqui os envios só mostram um texto, para que o exemplo rode sem serviços externos. Observe três pontos:

1. O atributo e o parâmetro de `Agenda` têm o tipo `Notificador`. Aceitam um objeto de qualquer classe que implemente a interface.
2. `Agenda` não menciona `Email` nem `Sms`. Um terceiro canal exige uma classe nova e nenhuma mudança em `Agenda`.
3. Quem escolhe o canal é o `main`, que entrega o objeto pronto pelo construtor. Essa técnica se chama **injeção de dependência**.

A anotação `@Override` pede ao compilador que confira se o método corresponde mesmo a um declarado na interface. Um erro de digitação no nome é acusado na hora.

### O que uma interface pode conter

Em uma interface, métodos sem modificador são públicos. Por isso as classes precisam declará-los com `public`. Uma interface não tem construtor nem guarda o estado de objetos, e `new Notificador()` não compila: um contrato não é um objeto.

Ela pode oferecer métodos com corpo, marcados com `default`, construídos sobre os outros:

```java
// Avisos.java
public class Avisos {
    public static void main(String[] args) {
        Canal canal = new Tela();
        canal.enviarUrgente("servidor fora do ar");
    }
}

interface Canal {
    void enviar(String texto);

    default void enviarUrgente(String texto) {
        enviar("URGENTE: " + texto);
    }
}

class Tela implements Canal {
    @Override
    public void enviar(String texto) {
        System.out.println(texto);
    }
}
```

Saída:

```text
URGENTE: servidor fora do ar
```

`Tela` escreveu um método e ganhou o outro. Se quiser um comportamento diferente, pode redefinir `enviarUrgente`.

### Uma classe, vários contratos

Uma classe pode implementar várias interfaces, separadas por vírgula. Cada parte do programa enxerga só o contrato de que precisa:

```java
class Documento implements Imprimivel, Exportavel {
    // métodos exigidos por Imprimivel e por Exportavel
}
```

Quem recebe um `Imprimivel` consegue imprimir, mas não exportar, embora o objeto saiba fazer as duas coisas. O tipo da variável define o que você pode **pedir**; a classe do objeto define como o pedido é **atendido**.

Isso favorece interfaces pequenas. Se `Notificador` exigisse também `agendarEnvio` e `consultarEntrega`, toda classe teria de escrever os três, mesmo sem suporte a eles.

### Uma interface que você já vai usar: Comparable

A biblioteca de Java usa interfaces por toda parte. O método `Arrays.sort` não sabe o que é uma tarefa, mas ordena qualquer vetor de objetos que implementem `Comparable`:

```java
// Fila.java
import java.util.Arrays;

public class Fila {
    public static void main(String[] args) {
        Tarefa[] tarefas = {new Tarefa("relatório", 3), new Tarefa("backup", 1), new Tarefa("teste", 2)};
        Arrays.sort(tarefas);
        for (Tarefa tarefa : tarefas) {
            System.out.println(tarefa.nome);
        }
    }
}

class Tarefa implements Comparable<Tarefa> {
    final String nome;
    final int prioridade;

    Tarefa(String nome, int prioridade) {
        this.nome = nome;
        this.prioridade = prioridade;
    }

    @Override
    public int compareTo(Tarefa outra) {
        return Integer.compare(prioridade, outra.prioridade);
    }
}
```

Saída:

```text
backup
teste
relatório
```

O contrato de `compareTo` diz: devolva um número negativo se este objeto vem antes do outro, zero se empatam e positivo se vem depois. O `<Tarefa>` informa com que tipo a comparação é feita.

O contrato vai além do nome do método. O compilador confere nomes e tipos, mas não o significado. Uma classe com `compareTo` devolvendo sempre 1 compila, e a ordenação sai errada. Por isso vale documentar o que se espera de cada método.

### Em Python

Python não exige a declaração do contrato. Se o objeto tiver o método chamado, funciona:

```python
class Email:
    def enviar(self, texto):
        print("E-mail:", texto)

class Sms:
    def enviar(self, texto):
        print("SMS:", texto)

for canal in [Email(), Sms()]:
    canal.enviar("olá")
```

```text
E-mail: olá
SMS: olá
```

Esse estilo se chama **duck typing**. A falta de um método só aparece quando a chamada executa; em Java, aparece na compilação.

## Erros comuns

### Esquecer o public ao implementar

```java
class Sms implements Notificador {
    void enviar(String destino, String texto) { }
}
```

O compilador recusa: o método da interface é público, e a implementação não pode ser menos acessível. Escreva `public void enviar(...)`.

### Depender da classe concreta sem necessidade

Declarar `private final Email notificador;` na `Agenda` a prende ao e-mail, mesmo com a interface existindo. Declare atributos e parâmetros com o tipo da interface e deixe o nome da classe concreta só onde o objeto é criado.

### Criar interface para toda classe

Uma interface `ICalculadora` com uma única implementação e nenhuma outra à vista só acrescenta um arquivo a manter. Crie a interface quando houver mais de uma implementação ou quando você quiser isolar algo externo, como um serviço de envio ou um banco de dados.

### Fingir que cumpre o contrato

Uma classe que implementa `enviarAnexo` com corpo vazio, só para compilar, engana quem a usa: a chamada parece dar certo e nada acontece. Se um método não faz sentido para várias classes, a interface está grande demais. Divida-a.

## No dia a dia das empresas

**Trocar de fornecedor.** Uma loja virtual usa um serviço de pagamento e resolve mudar para outro. Se o sistema conversa com uma interface `ServicoDePagamento`, a equipe escreve uma nova implementação e troca o objeto criado no início do programa. As regras do pedido ficam intactas.

**Testes sem efeitos reais.** Para testar a agenda, ninguém quer enviar SMS de verdade. A equipe cria uma implementação que apenas guarda as mensagens em uma lista, e o teste confere a lista. O teste roda rápido e não depende da rede.

**Trabalho em paralelo.** Duas pessoas combinam a interface primeiro. Uma desenvolve a tela usando uma implementação provisória com dados fixos, enquanto a outra escreve a versão que acessa o banco. No fim, basta trocar uma pela outra.
