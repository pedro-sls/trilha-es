---
title: Herança
summary: Como criar uma classe a partir de outra em Java, redefinir métodos, usar super e reconhecer quando a herança não é a melhor escolha.
estimatedMinutes: 55
requires:
  - programacao-orientada-a-objetos/classe-e-objeto
  - programacao-orientada-a-objetos/relacionamento
references:
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
  - author: SIERRA, Kathy; BATES, Bert
    title: "Use a cabeça: Java"
    publisher: Alta Books
    year: 2007
  - author: HORSTMANN, Cay; CORNELL, Gary
    title: "Core Java, v. I: fundamentos"
    publisher: Pearson Education
    year: 2009
---

## Explicação

Uma empresa paga aos funcionários um salário fixo. Os vendedores recebem o salário e mais uma comissão. Fora isso, vendedor e funcionário são iguais: nome, salário, cadastro. Copiar a classe `Funcionario` inteira para criar `Vendedor` funciona no primeiro dia. No segundo, alguém corrige um defeito em uma das cópias e esquece a outra.

A **herança** permite declarar que `Vendedor` é um `Funcionario` com algo a mais, escrevendo só a diferença.

### Superclasse e subclasse

A palavra `extends` cria uma **subclasse** a partir de uma **superclasse**. A subclasse recebe os atributos e os métodos da superclasse, pode acrescentar os seus e pode **redefinir** os métodos herdados, isto é, dar a eles outro corpo.

```java
// Folha.java
public class Folha {
    public static void main(String[] args) {
        Funcionario rui = new Funcionario("Rui", 3000);
        Vendedor bia = new Vendedor("Bia", 2500, 800);

        System.out.println(rui.getNome() + " " + rui.pagamento());
        System.out.println(bia.getNome() + " " + bia.pagamento());
    }
}

class Funcionario {
    private final String nome;
    private final int salario;

    Funcionario(String nome, int salario) {
        this.nome = nome;
        this.salario = salario;
    }

    String getNome() {
        return nome;
    }

    int pagamento() {
        return salario;
    }
}

class Vendedor extends Funcionario {
    private final int comissao;

    Vendedor(String nome, int salario, int comissao) {
        super(nome, salario);
        this.comissao = comissao;
    }

    @Override
    int pagamento() {
        return super.pagamento() + comissao;
    }
}
```

Saída:

```text
Rui 3000
Bia 3300
```

`getNome` não aparece em `Vendedor`, mas funciona, porque foi herdado. Já `pagamento` foi redefinido. A palavra `super` tem dois usos:

- `super(nome, salario)`, no construtor, chama o construtor da superclasse.
- `super.pagamento()` executa a versão da superclasse. Sem o `super.`, o método chamaria a si mesmo sem parar.

A anotação `@Override` pede ao compilador que confira se existe mesmo um método igual na superclasse. Sem ela, um erro de digitação como `pagamentos()` criaria um método novo em silêncio.

### Construtores: de cima para baixo

Construtores não são herdados. Todo construtor de subclasse executa um da superclasse, para que a parte herdada esteja pronta antes da nova. Se você não escrever `super(...)`, Java tenta chamar `super()`, sem argumentos. Como `Funcionario` só tem o construtor com dois parâmetros, esquecer a chamada em `Vendedor` é erro de compilação.

### O que a subclasse enxerga

O atributo `salario` é `private`. O objeto `Vendedor` o contém, mas o código da classe `Vendedor` não consegue acessá-lo diretamente. Por isso usamos `super.pagamento()`.

| Modificador | Quem acessa                                        |
| ----------- | -------------------------------------------------- |
| `private`   | Só a própria classe                                |
| (nenhum)    | Classes do mesmo pacote, ou seja, da mesma pasta   |
| `protected` | Mesmo pacote e também subclasses de outros pacotes |
| `public`    | Todas as classes                                   |

Atributos `protected` são tentadores, mas cada subclasse que mexe neles é mais um lugar capaz de quebrar as regras da superclasse. Mantenha os atributos privados e ofereça métodos.

### Classes abstratas

Às vezes a superclasse é só uma ideia incompleta. Uma empresa de energia tem clientes residenciais e comerciais, e não existe um cliente que não seja de um dos tipos. Uma classe `abstract` não pode ser criada com `new` e pode declarar métodos sem corpo, que as subclasses não abstratas são obrigadas a escrever:

```java
// Contas.java
public class Contas {
    public static void main(String[] args) {
        System.out.println(new Residencial(100).fatura());
        System.out.println(new Comercial(100).fatura());
    }
}

abstract class Consumidor {
    private static final int TAXA_FIXA = 500;
    private final int kwh;

    Consumidor(int kwh) {
        this.kwh = kwh;
    }

    abstract int precoPorKwh();

    final int fatura() {
        return kwh * precoPorKwh() + TAXA_FIXA;
    }
}

class Residencial extends Consumidor {
    Residencial(int kwh) {
        super(kwh);
    }

    @Override
    int precoPorKwh() {
        return 80;
    }
}

class Comercial extends Consumidor {
    Comercial(int kwh) {
        super(kwh);
    }

    @Override
    int precoPorKwh() {
        return 95;
    }
}
```

Saída, em centavos:

```text
8500
10000
```

O cálculo da fatura fica em um lugar só, e cada subclasse informa apenas o preço. O `final` em `fatura` proíbe que uma subclasse redefina o método. Em uma classe, `final` proíbe criar subclasses.

Compare com a interface. A classe abstrata pode ter atributos e construtor, mas uma classe só estende **uma** superclasse. Interfaces não guardam o estado de objetos, mas uma classe implementa quantas quiser. Para compartilhar só um contrato, prefira a interface.

### Toda classe herda de Object

Uma classe sem `extends` herda de `Object`, que fornece métodos como `toString`, usado quando o objeto vira texto. A versão original mostra algo como `Funcionario@1b6d3586`, pouco útil. Redefina-a:

```java
@Override
public String toString() {
    return nome + " (" + salario + ")";
}
```

Agora `System.out.println(rui)` mostra `Rui (3000)`. O método é `public` em `Object`, e a redefinição não pode ser menos acessível.

### Herança ou composição

Use herança quando a frase "todo X **é um** Y" for verdadeira em qualquer situação em que o programa use um Y. Se a frase natural for "X **tem um** Y", use um atributo.

Mesmo com "é um", desconfie de características que mudam. Se Rui passar de funcionário comum a vendedor, o objeto criado como `Funcionario` não pode virar `Vendedor`, pois a classe de um objeto é definida na criação. Se a forma de remuneração for um atributo do funcionário, basta trocar o atributo.

### Em Python

A superclasse vem entre parênteses, e `super()` dá acesso a ela:

```python
class Funcionario:
    def __init__(self, nome, salario):
        self.nome = nome
        self.salario = salario

    def pagamento(self):
        return self.salario

class Vendedor(Funcionario):
    def __init__(self, nome, salario, comissao):
        super().__init__(nome, salario)
        self.comissao = comissao

    def pagamento(self):
        return super().pagamento() + self.comissao

print(Vendedor("Bia", 2500, 800).pagamento())
```

```text
3300
```

Há uma diferença perigosa: se a subclasse tiver `__init__` e não chamar `super().__init__`, Python não reclama, e os atributos da superclasse simplesmente não existem.

## Erros comuns

### Herdar só para reaproveitar código

Uma classe `Pilha extends ArrayList` ganha métodos prontos, mas também `add(0, x)` e `remove(3)`, que furam a regra de só mexer no topo. Uma pilha **tem** uma lista: guarde-a em um atributo privado e exponha só as operações corretas.

### Declarar de novo o atributo da superclasse

```java
class Vendedor extends Funcionario {
    private int salario;
}
```

Agora cada vendedor tem dois salários, e os métodos herdados usam o outro. Não repita o atributo. Passe o valor pelo `super(...)`.

### Redefinir com parâmetros diferentes

Escrever `int pagamento(int bonus)` em `Vendedor` não redefine `pagamento()`: cria um segundo método. Com `@Override`, o compilador acusa o engano.

### Montar hierarquias profundas

Com cinco níveis de herança, entender um método exige ler cinco arquivos, e uma mudança no topo afeta todos abaixo. Um ou dois níveis atendem à maioria dos casos. Acima disso, verifique se parte da variação cabe em um atributo.

## No dia a dia das empresas

**Extensão de bibliotecas.** Ferramentas prontas costumam oferecer classes para você estender. Uma biblioteca de telas, por exemplo, tem uma classe de janela, e você cria uma subclasse com os seus botões. A documentação informa quais métodos redefinir.

**Mudança que se espalha.** A equipe altera um método da superclasse para atender a um relatório, e o cálculo de três subclasses muda junto. Testes para cada subclasse mostram o problema antes de o código chegar ao cliente.

**Tipos que se combinam.** Um sistema começa com `ClienteVip` e `ClienteEmpresa` como subclasses de `Cliente`. Surge então um cliente que é as duas coisas. Criar `ClienteEmpresaVip` leva a uma classe por combinação. Trocar a herança por atributos, como tipo e plano, resolve.
