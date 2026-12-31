---
title: Manipulação de arquivos
summary: Como gravar dados em arquivos de texto, lê-los de volta e tratar a ausência de um arquivo.
estimatedMinutes: 50
requires:
  - introducao-a-programacao/strings
  - introducao-a-programacao/funcoes
references:
  - author: MENEZES, Nilo Ney Coutinho
    title: "Introdução à programação com Python: algoritmos e lógica de programação para iniciantes"
    publisher: Novatec
    year: 2010
  - author: BARRY, Paul
    title: "Use a cabeça: Python"
    publisher: Alta Books
    year: 2012
  - author: RAMALHO, Luciano
    title: "Python fluente: programação clara, concisa e eficaz"
    publisher: Novatec
    year: 2015
---

## Explicação

Você fez um programa que registra os gastos do mês em uma lista. Ele funciona, mas ao ser fechado perde tudo: variáveis e listas ficam na **memória principal**, e o espaço do programa é liberado quando ele termina. Para encontrar os gastos amanhã, você precisa guardá-los em um lugar que sobreviva ao fim da execução. A forma mais simples é um **arquivo**, um conjunto de dados com nome, gravado no disco.

### Gravando um arquivo de texto

```python
with open("gastos.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("almoço;25.50\n")
    arquivo.write("ônibus;4.90\n")
print("gravado")
```

Saída:

```text
gravado
```

Várias coisas acontecem aqui:

- `open` abre o arquivo e devolve um objeto que permite trabalhar com ele. O primeiro argumento é o **caminho**, isto é, onde o arquivo está. Só com o nome, o Python procura na pasta em que o programa está sendo executado.
- `"w"` é o **modo de abertura**, neste caso para escrita.
- `encoding="utf-8"` define a **codificação**, a regra que transforma caracteres em bytes. Informe-a sempre: o padrão pode variar de um computador para outro, e os acentos podem sair trocados.
- `with` garante que o arquivo seja **fechado** ao fim do bloco, mesmo se ocorrer um erro. Fechar assegura que o que foi escrito chegue ao arquivo e libera o recurso.
- `write` grava exatamente o texto recebido. Ele não pula linha sozinho; quem faz isso é o `\n`, que representa a **quebra de linha**.

### Modos de abertura

| Modo  | Para que serve       | Se o arquivo já existe        | Se não existe            |
| ----- | -------------------- | ----------------------------- | ------------------------ |
| `"r"` | ler (é o padrão)     | lê desde o início             | erro `FileNotFoundError` |
| `"w"` | escrever do zero     | **apaga o conteúdo** ao abrir | cria                     |
| `"a"` | acrescentar ao final | mantém o conteúdo e continua  | cria                     |

A diferença entre `"w"` e `"a"` merece atenção. Para incluir um gasto sem perder os anteriores, use `"a"`.

### Lendo linha por linha

Um arquivo aberto para leitura pode ser percorrido com `for`, que entrega uma linha por vez. Cada linha vem com o `\n` do final, e `strip()` o remove:

```python
with open("gastos.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("almoço;25.50\n")
    arquivo.write("ônibus;4.90\n")

with open("gastos.txt", encoding="utf-8") as arquivo:
    for linha in arquivo:
        print(linha.strip())
```

Saída:

```text
almoço;25.50
ônibus;4.90
```

Percorrer com `for` não carrega o arquivo inteiro na memória, o que importa quando ele é grande. Para arquivos pequenos, `arquivo.read()` devolve todo o conteúdo em uma única string.

### De linhas para dados

Um arquivo de texto só contém caracteres. A estrutura é uma combinação entre quem grava e quem lê. Aqui, cada linha é um gasto, e o ponto e vírgula separa a descrição do valor. Esse estilo, com um registro por linha e campos separados por um caractere, é a base do formato **CSV**. Para recuperar os dados, divida a linha com `split` e converta o que for número:

```python
def somar_gastos(caminho):
    total = 0
    with open(caminho, encoding="utf-8") as arquivo:
        for linha in arquivo:
            linha = linha.strip()
            if linha != "":
                descricao, valor = linha.split(";")
                total += float(valor)
    return total


with open("gastos.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("almoço;25.50\nônibus;4.90\n")

print(f"Total: R$ {somar_gastos('gastos.txt'):.2f}")
```

Saída:

```text
Total: R$ 30.40
```

A linha `descricao, valor = linha.split(";")` distribui as duas partes da lista em duas variáveis. Ela exige que haja exatamente duas partes. O teste de linha vazia evita um erro comum, porque muitos arquivos terminam com uma linha em branco.

A função combina o que você já conhece: um acumulador, um laço, os métodos de string e uma decisão. A novidade está só na origem dos dados, que antes vinham do teclado ou de uma lista.

Receber o caminho como parâmetro deixa a função independente de um arquivo específico. Nos testes, você pode usar um arquivo pequeno, criado só para isso.

### Quando o arquivo não existe

Na primeira execução do programa, ainda não há arquivo de gastos, e abri-lo para leitura causa `FileNotFoundError`. Um erro de execução desse tipo é uma **exceção**. Você pode prever essa situação com `try` e `except`:

```python
try:
    with open("inexistente.txt", encoding="utf-8") as arquivo:
        print(arquivo.read())
except FileNotFoundError:
    print("Nenhum gasto registrado ainda.")
```

Saída:

```text
Nenhum gasto registrado ainda.
```

O Python tenta executar o bloco do `try`. Se ocorrer a exceção indicada, ele abandona esse bloco e executa o do `except`. Informe sempre qual exceção você espera. Um `except` sem nome esconde qualquer problema, até um erro de digitação no seu código.

### O ciclo completo

Muitos programas pequenos seguem o mesmo roteiro: ler o arquivo no início e montar uma lista, trabalhar com ela na memória e gravar o resultado no final. Se vários programas precisarem alterar os mesmos dados ao mesmo tempo, ou se as buscas ficarem complexas, a ferramenta adequada passa a ser um banco de dados.

## Erros comuns

### Abrir com "w" para acrescentar

```python
with open("notas.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("primeira\n")
with open("notas.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("segunda\n")
with open("notas.txt", encoding="utf-8") as arquivo:
    print(arquivo.read())
```

A segunda abertura apagou o que havia:

```text
segunda
```

Para acrescentar ao final, use o modo `"a"` na segunda abertura.

### Esquecer a quebra de linha

```python
with open("nomes.txt", "w", encoding="utf-8") as arquivo:
    for nome in ["Ana", "Rui"]:
        arquivo.write(nome)
with open("nomes.txt", encoding="utf-8") as arquivo:
    print(arquivo.read())
```

Os nomes ficam colados:

```text
AnaRui
```

Diferentemente de `print`, `write` não pula linha. Use `arquivo.write(nome + "\n")`.

### Comparar a linha sem remover o \n

```python
with open("cores.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("azul\n")
with open("cores.txt", encoding="utf-8") as arquivo:
    for linha in arquivo:
        print(linha == "azul")
```

A linha lida é `"azul\n"`, e não `"azul"`:

```text
False
```

Limpe a linha antes de comparar: `linha.strip() == "azul"`.

### Gravar um número diretamente

```python
with open("total.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write(30)
```

`write` só aceita texto quando o arquivo está em modo texto:

```text
TypeError: write() argument must be str, not int
```

Converta com `str(30)` ou use uma f-string, que também permite incluir a quebra de linha: `f"{total}\n"`.

### Percorrer o mesmo arquivo duas vezes

```python
with open("itens.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("a\nb\n")
with open("itens.txt", encoding="utf-8") as arquivo:
    print(len(arquivo.readlines()))
    print(len(arquivo.readlines()))
```

`readlines` devolve uma lista com as linhas. Na segunda chamada, a leitura já está no fim do arquivo, e não resta nada:

```text
2
0
```

Guarde as linhas em uma lista na primeira leitura e trabalhe com ela.

## No dia a dia das empresas

**Importação de um arquivo do cliente.** Um parceiro envia todo dia um CSV com pedidos. O programa lê linha por linha, converte os campos e separa as linhas com problema em outro arquivo, com o número da linha e o motivo. Assim, um registro malformado não impede a carga dos demais, e alguém pode pedir a correção com uma indicação precisa.

**Leitura de logs.** Para descobrir quando um erro começou, uma pessoa do time escreve um script que percorre um arquivo de log e guarda as linhas que contêm `ERROR`. O arquivo pode ser enorme, então ela usa o `for` sobre o arquivo em vez de `read()`, que tentaria carregar tudo de uma vez.

**Configuração fora do código.** O endereço do banco de dados muda entre a máquina de quem desenvolve e o servidor. Em vez de ficar escrito no programa, ele é lido na inicialização, muitas vezes de um arquivo. Quando esse arquivo contém senhas, ele fica fora do repositório de código, e o time mantém ali só um exemplo com valores fictícios.
