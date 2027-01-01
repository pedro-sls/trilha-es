---
title: Práticas e estratégias para implementação de testes
summary: Como escrever testes automatizados com unittest, isolar dependências com dublês, praticar TDD e distribuir os testes entre os níveis.
estimatedMinutes: 70
requires:
  - verificacao-validacao-e-teste-de-software/inspecoes-e-testes
  - verificacao-validacao-e-teste-de-software/processos-da-engenharia-de-testes
references:
  - author: MALDONADO, José C.; DELAMARO, Márcio E.; JINO, Mario
    title: Introdução ao teste de software
    publisher: Campus
    year: 2007
  - author: PRESSMAN, Roger S.; MAXIM, Bruce R.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
  - author: ANICHE, M.
    title: "Test-Driven Development: teste e design no mundo real"
    publisher: Casa do Código
    year: 2012
---

## Explicação

Antes de cada entrega, uma equipe gasta dois dias repetindo à mão os mesmos 80 roteiros. Com o prazo curto, repete só 20, e uma falha escapa. Automatizar parece a solução, mas a primeira tentativa também dá errado: os testes demoram uma hora, quebram quando a internet oscila, e todos passam a ignorá-los. Automatizar é escrever software, e testes precisam de projeto como qualquer outro código.

### Um teste legível

Um bom teste tem três partes, conhecidas como **preparar, agir e verificar**:

```python
import unittest


def aplicar_cupom(total, cupom):
    if cupom == "DEZ" and total >= 50:
        return total - 10
    return total


class TestAplicarCupom(unittest.TestCase):
    def test_desconta_dez_a_partir_do_minimo(self):
        total = 50                              # preparar
        resultado = aplicar_cupom(total, "DEZ")  # agir
        self.assertEqual(resultado, 40)         # verificar

    def test_nao_desconta_abaixo_do_minimo(self):
        self.assertEqual(aplicar_cupom(49.99, "DEZ"), 49.99)

    def test_ignora_cupom_desconhecido(self):
        self.assertEqual(aplicar_cupom(100, "XYZ"), 100)


testes = unittest.defaultTestLoader.loadTestsFromTestCase(TestAplicarCupom)
resultado = unittest.TextTestRunner().run(testes)
print(resultado.testsRun, "testes, sucesso:", resultado.wasSuccessful())
```

Saída do `print`:

```text
3 testes, sucesso: True
```

O **unittest** vem com o Python. Cada classe de testes herda de `unittest.TestCase`, e cada método cujo nome começa com `test` é executado separadamente. Em um projeto, você salva os testes em arquivos como `test_cupom.py` e executa `python -m unittest` no terminal, sem as três últimas linhas do exemplo.

As conferências mais usadas:

| Método                            | Confere                                   |
| --------------------------------- | ----------------------------------------- |
| `assertEqual(a, b)`               | `a == b`                                  |
| `assertTrue(x)`, `assertFalse(x)` | se `x` é tratado como verdadeiro ou falso |
| `assertAlmostEqual(a, b)`         | igualdade aproximada, para decimais       |
| `assertIn(x, colecao)`            | se `x` está na coleção                    |
| `assertRaises(Erro)`              | se o bloco `with` causa a exceção         |

O nome do teste deve contar a regra. Quando `test_nao_desconta_abaixo_do_minimo` falha, já se sabe o que quebrou.

### Testes independentes

Cada teste deve preparar o que precisa e não depender da ordem de execução nem do que outro deixou. O método `setUp` é executado antes de **cada** teste e cria um estado novo:

```python
class TestCarrinho(unittest.TestCase):
    def setUp(self):
        self.carrinho = ["livro"]

    def test_adiciona(self):
        self.carrinho.append("caneta")
        self.assertEqual(len(self.carrinho), 2)

    def test_comeca_com_um_item(self):
        self.assertEqual(len(self.carrinho), 1)
```

Se a lista fosse criada uma só vez e compartilhada, um teste veria a caneta deixada pelo outro.

### Dublês: isolar o que não se controla

Uma função que consulta a data de hoje dá um resultado diferente a cada dia. Uma que envia e-mail não pode mandar mensagens de verdade a cada teste. A solução é receber a dependência de fora, técnica chamada **injeção de dependência**:

```python
def saudacao(nome, hora, enviar):
    periodo = "Bom dia" if hora < 12 else "Boa tarde"
    enviar(f"{periodo}, {nome}!")


mensagens = []
saudacao("Ana", 9, mensagens.append)
saudacao("Rui", 12, mensagens.append)
print(mensagens)
```

Saída:

```text
['Bom dia, Ana!', 'Boa tarde, Rui!']
```

No sistema real, `enviar` é a função que manda o e-mail. No teste, é o `append` de uma lista, que registra as mensagens para conferência. Um substituto usado em testes se chama **dublê**. Os tipos mais comuns:

- **_Stub_:** devolve respostas prontas, como uma cotação fixa do dólar.
- **_Fake_:** funciona de forma simplificada, como um banco de dados na memória.
- **_Mock_:** registra como foi usado, para conferir as chamadas.

Use dublês nas fronteiras do sistema: rede, relógio, sorteio, arquivos. Se tudo for substituído, o teste confere apenas os substitutos.

### Quanto testar em cada nível

A **pirâmide de testes** é um guia de distribuição:

```text
          /\
         /  \        poucos: sistema, pela interface
        /----\
       /      \      alguns: integração entre partes
      /--------\
     /          \    muitos: unidade
    /____________\
```

Testes de unidade são rápidos e apontam o lugar do problema. Testes de sistema dão mais confiança no conjunto, mas são lentos, mais frágeis e dizem pouco sobre a causa. A proporção exata depende do produto: um sistema que quase só liga serviços pode precisar de mais testes de integração. A ideia central é conferir cada regra no nível mais baixo que consegue revelar o problema.

### TDD: o teste antes do código

No **desenvolvimento guiado por testes** (TDD), trabalha-se em ciclos curtos:

1. **Vermelho:** escreva um teste para o próximo comportamento e veja-o falhar.
2. **Verde:** escreva o código mais simples que o faça passar.
3. **Refatorar:** melhore o código sem mudar o comportamento, com os testes passando.

Ver o teste falhar importa. Um teste que passa antes de o código existir está conferindo a coisa errada. O TDD também influencia o projeto: uma função difícil de testar costuma ter dependências demais, e o desconforto aparece cedo. Ele não substitui os outros testes, porque seus casos vêm da visão de quem programa.

### Integração contínua

Na **integração contínua** (CI), todos integram o próprio trabalho ao menos uma vez por dia, e cada alteração enviada ao repositório dispara automaticamente a montagem do projeto e a execução dos testes. Se algo falha, a equipe descobre em minutos, com uma mudança pequena para investigar.

Para funcionar, os testes precisam ser rápidos e confiáveis. Um teste que ora passa, ora falha, sem mudança no código, é um **teste instável** (_flaky_). As causas comuns são esperas por tempo fixo, dependência de ordem, relógio e rede. Corrija-o logo: a equipe se acostuma a ignorar o vermelho e passa a ignorar também as falhas verdadeiras.

### Por onde começar em um sistema sem testes

1. Escolha uma área de risco alto, e não a mais fácil.
2. Antes de alterar um código antigo, escreva testes que registrem o comportamento atual.
3. A cada defeito relatado, escreva primeiro o teste que o reproduz e só depois corrija.

Em alguns meses, as partes que mais mudam estarão protegidas.

## Erros comuns

### Testar o modo como foi feito

Um teste que confere a ordem das chamadas internas quebra a cada melhoria, mesmo com o resultado certo. Verifique o que quem usa a função percebe: o retorno, a exceção, a mensagem enviada.

### Repetir a fórmula no teste

`assertEqual(imposto(100), 100 * TAXA + 5)` copia o código testado, inclusive os enganos. Escreva o valor calculado à parte: `assertEqual(imposto(100), 23)`.

### Escrever a conferência de exceção fora do lugar

```python
def test_recusa_negativo(self):
    with self.assertRaises(ValueError):
        conta = Conta()
        conta.depositar(-5)
```

Se o próprio `Conta()` causar `ValueError`, o teste passa sem testar o depósito. Deixe dentro do `with` só a linha que deve falhar.

### Automatizar tudo pela interface

Testar vinte combinações de desconto clicando na tela leva minutos e quebra quando um botão muda de lugar. Teste as combinações na função de cálculo e deixe um ou dois casos pela tela, para conferir a ligação entre as partes.

## No dia a dia das empresas

**Alteração bloqueada.** O repositório só aceita a mudança quando os testes automáticos passam e outra pessoa a revisa. A regra vale para todos, inclusive para correções urgentes, que são as mais propensas a enganos.

**Defeito vira teste.** Um cliente relata que o frete some em pedidos com brinde. A primeira alteração é um teste com um brinde no pedido, que falha. A correção vem depois, e os dois ficam registrados juntos.

**Roteiro exploratório.** A automação cobre o que já se sabe que deve funcionar. Antes de uma entrega importante, alguém dedica uma hora a explorar a função nova, com um objetivo e anotações, tentando usos que ninguém previu. O que ela descobre vira novos testes automáticos.
