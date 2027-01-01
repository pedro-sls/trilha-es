---
title: Interface do usuário gráfica e textual
summary: Como ler e mostrar dados no terminal, montar uma janela com Swing, reagir a eventos e separar a tela das regras.
estimatedMinutes: 60
requires:
  - programacao-orientada-a-objetos/excecoes
  - programacao-orientada-a-objetos/interface-funcional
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

Você fez um conversor de temperatura que lê do terminal, calcula e mostra o resultado, tudo dentro do `main`. Agora pedem uma versão com janela e botão. Como a conta está misturada com a leitura e a escrita, resta copiar o trecho para o novo programa. A partir daí, há duas versões da regra para manter.

A **interface do usuário** é a parte do programa com que a pessoa interage. Ela muda com mais frequência do que as regras. Por isso, a primeira decisão não é qual botão usar, e sim onde passa a linha entre a tela e o resto.

### Separar em camadas

Comece pela regra, sem nenhuma menção a terminal ou janela:

```java
class Conversor {
    static double paraFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }
}
```

Uma divisão comum tem três papéis:

| Papel    | Responsabilidade                     | Não deve                      |
| -------- | ------------------------------------ | ----------------------------- |
| Modelo   | Dados e regras                       | Ler teclado, mostrar mensagem |
| Visão    | Mostrar dados e receber ações        | Conter regras de negócio      |
| Controle | Traduzir a ação em chamada ao modelo | Guardar os dados do negócio   |

Em programas pequenos, visão e controle podem ficar na mesma classe. O essencial é a dependência em um só sentido: a tela conhece o modelo, e o modelo não conhece a tela. Assim, a regra pode ser testada sem abrir janela, e as duas interfaces abaixo usam o mesmo `Conversor`.

### Interface textual

No terminal, a pessoa digita e o programa responde. A classe `Scanner` lê a entrada:

```java
// Terminal.java
import java.util.Scanner;

public class Terminal {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (true) {
            System.out.print("Celsius (ou sair): ");
            String texto = teclado.nextLine().trim();
            if (texto.equals("sair")) {
                break;
            }
            try {
                double celsius = Double.parseDouble(texto);
                System.out.println("Fahrenheit: " + Conversor.paraFahrenheit(celsius));
            } catch (NumberFormatException erro) {
                System.out.println("Digite um número, como 36.5");
            }
        }
    }
}

class Conversor {
    static double paraFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }
}
```

Uma sessão de uso:

```text
Celsius (ou sair): 25
Fahrenheit: 77.0
Celsius (ou sair): quente
Digite um número, como 36.5
Celsius (ou sair): sair
```

Três cuidados aparecem aqui: a pergunta diz o que se espera, o erro explica como corrigir, e uma entrada inválida não encerra o programa. Interfaces textuais continuam muito usadas em ferramentas de desenvolvimento, porque podem ser automatizadas por scripts.

### Interface gráfica e eventos

No terminal, o programa conduz: pergunta e espera. Em uma janela, quem conduz é a pessoa, que pode clicar em qualquer lugar, em qualquer ordem. O programa monta a tela, registra **o que fazer quando** algo acontecer e aguarda. Esse modelo é a **programação orientada a eventos**.

Java inclui a biblioteca **Swing**. As peças principais são:

- `JFrame`: a janela.
- `JPanel`: um painel que agrupa outros componentes.
- `JLabel`, `JTextField`, `JButton`: texto, campo de digitação e botão.
- **Gerenciador de leiaute**: define a posição dos componentes conforme o tamanho da janela. `FlowLayout` põe um ao lado do outro, `GridLayout` usa uma grade, e `BorderLayout` divide em centro e bordas.

```java
// Janela.java
import java.awt.FlowLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class Janela extends JFrame {
    private final JTextField campo = new JTextField(8);
    private final JLabel resultado = new JLabel("Digite um valor");

    Janela() {
        super("Conversor");
        JButton botao = new JButton("Converter");
        botao.addActionListener(evento -> converter());

        setLayout(new FlowLayout());
        add(new JLabel("Celsius:"));
        add(campo);
        add(botao);
        add(resultado);

        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        pack();
    }

    private void converter() {
        try {
            double celsius = Double.parseDouble(campo.getText().trim());
            resultado.setText(Conversor.paraFahrenheit(celsius) + " °F");
        } catch (NumberFormatException erro) {
            resultado.setText("Digite um número, como 36.5");
        }
        pack();
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new Janela().setVisible(true));
    }
}

class Conversor {
    static double paraFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }
}
```

O ponto central é `botao.addActionListener(evento -> converter())`. O botão guarda essa função e a chama a cada clique. A função registrada é um **ouvinte** (_listener_). `ActionListener` é uma interface funcional, por isso aceita uma lambda.

O método `pack` ajusta a janela ao tamanho dos componentes. Sem `setVisible(true)`, a janela existe, mas não aparece.

### Uma linha de execução para a tela

O Swing trata cliques, digitação e desenho em uma única linha de execução (_thread_), que atende um evento por vez. Daí vêm duas regras:

1. Crie e altere componentes nessa linha. É o que faz `SwingUtilities.invokeLater` no `main`.
2. Não faça trabalho demorado dentro de um ouvinte. Enquanto ele não terminar, nenhum outro evento é atendido, e a janela parece travada. Para tarefas longas, existe a classe `SwingWorker`, que trabalha em outra linha e devolve o resultado à tela.

### Outras opções

**JavaFX** é uma biblioteca gráfica mais recente que o Swing, distribuída separadamente do JDK desde o Java 11. Para sistemas usados por navegador, a tela costuma ser feita com HTML, CSS e JavaScript, e Java fica no servidor. As bibliotecas mudam; eventos, componentes e separação entre tela e regra continuam os mesmos.

### Uma boa interface, de qualquer tipo

- Mostra o resultado de cada ação. Um botão que grava em silêncio faz a pessoa clicar de novo.
- Usa as palavras de quem usa, e não as do código: "Nome obrigatório", e não "campo nulo".
- Pede confirmação antes do que não pode ser desfeito.
- Pode ser usada só com o teclado. Isso ajuda quem digita muito e é indispensável para parte das pessoas com deficiência.

### Em Python

No terminal, `input()` faz o papel de `nextLine`, e `print` mostra o texto. A separação é a mesma: a classe com as regras não chama nenhum dos dois. Para interpretar um comando digitado, `partition(" ")` divide o texto no primeiro espaço:

```python
comando, _, resto = "nova lavar a louça".partition(" ")
print(comando)
print(resto)
```

```text
nova
lavar a louça
```

O resultado tem três partes: o que vem antes, o próprio espaço e o que vem depois. O nome `_` indica um valor que não será usado.

## Erros comuns

### Misturar nextInt com nextLine

```java
int idade = teclado.nextInt();
String nome = teclado.nextLine();
```

`nextInt` lê o número e deixa a quebra de linha na entrada. O `nextLine` seguinte encontra essa quebra e devolve um texto vazio. Leia sempre com `nextLine` e converta: `Integer.parseInt(teclado.nextLine().trim())`.

### Colocar a regra dentro do ouvinte

Um cálculo de juros escrito no clique do botão não pode ser testado sem a tela nem reaproveitado. O ouvinte deve ler os campos, chamar o modelo e mostrar o resultado.

### Travar a janela

Baixar um arquivo ou chamar `Thread.sleep` no ouvinte congela a tela até o fim. Leve a tarefa para um `SwingWorker` e mostre que ela está em andamento.

### Confiar no que foi digitado

`Double.parseDouble("")` lança `NumberFormatException`. Toda entrada pode vir vazia, com espaços ou com vírgula no lugar do ponto. Trate esses casos na tela, e mantenha no modelo as regras que protegem os dados.

## No dia a dia das empresas

**A mesma regra em três telas.** Um cálculo de frete é usado no site, no aplicativo e em uma ferramenta interna de terminal. Com a regra em uma classe sem tela, as três mostram o mesmo valor. Quando ela muda, muda para todas.

**Ferramentas internas.** Nem tudo precisa de janela. Um comando de terminal que reprocessa pagamentos fica pronto mais cedo, pode ser agendado e deixa um registro do que fez. A equipe reserva a interface gráfica para quem não trabalha com terminal.

**Relato de "o sistema travou".** O relatório leva 40 segundos, e a janela não responde nesse tempo. A pessoa fecha o programa no meio. A correção não é só acelerar a consulta: é tirá-la da linha da tela e mostrar que o relatório está sendo gerado.
