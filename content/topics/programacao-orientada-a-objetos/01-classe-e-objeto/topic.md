---
title: Classe e objeto
summary: Como juntar dados e comportamento em uma classe Java, criar objetos e proteger o estado deles.
estimatedMinutes: 65
requires:
  - introducao-a-programacao/funcoes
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

Uma biblioteca guarda o título e a quantidade de exemplares de cada livro. Com o que você já sabe, dá para usar dois vetores, um de títulos e outro de quantidades, e combinar que a posição 0 dos dois fala do mesmo livro. Funciona até alguém ordenar só um deles, ou até um trecho perdido do programa gravar uma quantidade negativa. Os dados do livro estão espalhados, e nada os protege.

A orientação a objetos resolve isso juntando, em uma só unidade, os dados e as operações que podem mexer neles.

### Classe é o molde, objeto é o exemplar

Uma **classe** descreve um tipo de coisa: quais dados ela guarda e o que sabe fazer. Um **objeto** é uma coisa concreta criada a partir da classe, também chamada de **instância**. A classe `Livro` é uma só; os objetos podem ser milhares, cada um com os próprios valores.

- **Atributos** são as variáveis de cada objeto. O conjunto dos valores em certo momento é o **estado**.
- **Métodos** são as operações do objeto.
- O **construtor** prepara o objeto recém-criado. Tem o nome da classe e não declara tipo de retorno.

```java
// Biblioteca.java
public class Biblioteca {
    public static void main(String[] args) {
        Livro duna = new Livro("Duna", 1);
        Livro iracema = new Livro("Iracema", 3);

        System.out.println(duna.emprestar());
        System.out.println(duna.emprestar());
        System.out.println(duna.getTitulo() + ": " + duna.getDisponiveis());
        System.out.println(iracema.getTitulo() + ": " + iracema.getDisponiveis());
    }
}

class Livro {
    private String titulo;
    private int disponiveis;

    Livro(String titulo, int disponiveis) {
        this.titulo = titulo;
        this.disponiveis = disponiveis;
    }

    boolean emprestar() {
        if (disponiveis == 0) {
            return false;
        }
        disponiveis--;
        return true;
    }

    String getTitulo() {
        return titulo;
    }

    int getDisponiveis() {
        return disponiveis;
    }
}
```

Saída:

```text
true
false
Duna: 0
Iracema: 3
```

Emprestar "Duna" não mexeu em "Iracema": cada objeto tem os seus atributos. Dentro de um método, `this` é o objeto que recebeu a chamada. Em `duna.emprestar()`, `this` é o mesmo objeto que a variável `duna` indica. No construtor, `this.titulo` é o atributo e `titulo` é o parâmetro.

### Lendo Java pela primeira vez

Se você vem de Python, quatro diferenças explicam quase tudo no código acima:

| Em Java                        | O que significa                                            |
| ------------------------------ | ---------------------------------------------------------- |
| `int disponiveis`              | Toda variável tem um tipo, conferido antes da execução     |
| `{ }` e `;`                    | Chaves delimitam blocos e ponto e vírgula encerra comandos |
| `void`                         | O método não devolve valor                                 |
| `public static void main(...)` | Ponto de partida do programa                               |

Para executar, salve o código em `Biblioteca.java`, o nome da classe pública, e use o terminal:

```bash
javac Biblioteca.java
java Biblioteca
```

O `javac` compila, isto é, traduz o texto para arquivos `.class`, e o `java` executa. Se os acentos saírem trocados em uma instalação do Java 17 no Windows, compile com `javac -encoding UTF-8 Biblioteca.java`.

### Encapsulamento: o objeto cuida do próprio estado

A palavra `private` impede que outras classes acessem o atributo. Este comando, escrito em `Biblioteca`, nem compila:

```java
duna.disponiveis = -5;
```

O único caminho para diminuir a quantidade é `emprestar`, que confere se há exemplares. Esconder os dados e oferecer operações que mantêm as regras é o **encapsulamento**. Uma regra que vale sempre, como "a quantidade nunca é negativa", é uma **invariante** da classe.

O construtor também precisa defendê-la. Na versão acima, `new Livro("Duna", -5)` ainda é aceito. A correção é recusar o valor:

```java
Livro(String titulo, int disponiveis) {
    if (disponiveis < 0) {
        throw new IllegalArgumentException("quantidade negativa");
    }
    this.titulo = titulo;
    this.disponiveis = disponiveis;
}
```

O comando `throw` interrompe a criação do objeto com um erro. Você verá os detalhes no tópico de exceções.

Repare que não existe `setDisponiveis`. Um método que só grava qualquer valor devolveria ao resto do programa o poder que o `private` tirou. Prefira operações com significado, como `emprestar` e `devolver`.

### Variáveis guardam referências

Uma variável de tipo classe não contém o objeto. Ela contém uma **referência**, que indica onde o objeto está. Copiar a variável copia a referência, e não o objeto:

```java
// Referencias.java
public class Referencias {
    public static void main(String[] args) {
        Contador a = new Contador();
        Contador b = a;
        Contador c = new Contador();
        b.somar();

        System.out.println(a.valor() + " " + b.valor() + " " + c.valor());
        System.out.println(a == b);
        System.out.println(a == c);
    }
}

class Contador {
    private int valor;

    void somar() {
        valor++;
    }

    int valor() {
        return valor;
    }
}
```

Saída:

```text
1 1 0
true
false
```

Só há dois objetos, porque só houve dois `new`. Entre objetos, `==` pergunta "é o mesmo objeto?". Para comparar o conteúdo de textos, use `equals`: `nome.equals("Ana")`. A referência especial `null` indica que não há objeto, e chamar um método por meio dela interrompe o programa com `NullPointerException`.

A classe `Contador` não tem construtor escrito. Nesse caso, Java fornece um sem parâmetros, e os atributos numéricos começam em 0.

### static: da classe, e não do objeto

Um membro `static` pertence à classe e existe uma vez só, por mais objetos que haja. Serve para constantes, como `static final int PRAZO_EM_DIAS = 14;`, em que `final` proíbe nova atribuição, e para métodos que não usam o estado de nenhum objeto, como `Math.max(3, 8)`. O `main` é `static` porque é chamado antes de existir qualquer objeto.

### O desenho da classe

Em diagramas UML, a classe é uma caixa com nome, atributos e métodos. O sinal `-` indica membro privado, e `+`, público (os métodos do código acima, sem modificador, só ficam abertos às classes da mesma pasta):

```text
+------------------------+
| Livro                  |
+------------------------+
| - titulo: String       |
| - disponiveis: int     |
+------------------------+
| + emprestar(): boolean |
| + devolver(): void     |
+------------------------+
```

### A mesma ideia em Python

Em Python, o construtor se chama `__init__`, e o objeto atual aparece como primeiro parâmetro, `self`:

```python
class Contador:
    def __init__(self):
        self._valor = 0

    def somar(self):
        self._valor += 1

    def valor(self):
        return self._valor

contador = Contador()
contador.somar()
print(contador.valor())
```

```text
1
```

Python não tem `private`. O sublinhado em `_valor` é uma convenção que pede para não acessar o atributo de fora. Em Java, a proibição é verificada pelo compilador.

## Erros comuns

### Esquecer o this no construtor

```java
Livro(String titulo, int disponiveis) {
    titulo = titulo;
    disponiveis = disponiveis;
}
```

O código compila, mas cada parâmetro recebe o próprio valor. Os atributos ficam com os valores iniciais, `null` e 0. Escreva `this.titulo = titulo`.

### Comparar textos com ==

`==` compara referências. Dois textos iguais podem ser objetos diferentes, e o teste falha, às vezes só para textos digitados ou lidos de arquivo. Use `a.equals(b)`.

### Declarar a variável e não criar o objeto

`Livro livro;` cria só uma variável. Em um método, usá-la sem atribuir valor é erro de compilação. Se ela for um atributo, vale `null`, e a primeira chamada de método causa `NullPointerException`. É preciso `new Livro(...)`.

### Gerar get e set para tudo, sem pensar

Atributos privados com um `set` para cada um continuam abertos a qualquer valor. Comece sem nenhum `set` e crie operações conforme a necessidade, com as conferências dentro delas.

## No dia a dia das empresas

**Regra em um lugar só.** O saldo de pontos de um cliente não pode ficar negativo. Se cinco telas subtraem pontos diretamente, uma delas acaba esquecendo a conferência. Com o método `resgatar` na classe `ContaDePontos`, a regra é escrita, testada e corrigida em um ponto.

**Depuração mais curta.** Aparece um pedido com total errado. Como o atributo é privado, só os métodos daquela classe podem tê-lo alterado. A equipe investiga um arquivo, e não o sistema inteiro.

**Revisão de código.** Um comentário frequente em revisões é pedir que um `setStatus` genérico dê lugar a `cancelar()` ou `enviar()`. O nome da operação deixa clara a intenção e permite recusar, por exemplo, o cancelamento de um pedido já entregue.
