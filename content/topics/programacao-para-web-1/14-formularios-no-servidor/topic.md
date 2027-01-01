---
title: Integração entre formulários e o servidor
summary: Como receber, validar e guardar os dados de um formulário e responder sem repetir o envio.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/tabelas-e-formularios
  - programacao-para-web-1/backend-rotas-e-respostas
  - introducao-a-programacao/arquivos
references:
  - author: GRINBERG, Miguel
    title: "Desenvolvimento web com Flask: desenvolvendo aplicações web com Python"
    publisher: Novatec
    year: 2018
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

O formulário da monitoria já existe em HTML, mas o botão Enviar leva a uma página de erro, porque ninguém recebe os dados. Falta a outra metade: um programa que leia o que foi digitado, recuse o que estiver errado, guarde o que estiver certo e avise a pessoa. Este é o ciclo mais comum de um sistema na Web.

### O que chega ao servidor

Considere este formulário:

```html
<form action="/inscricoes" method="post">
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" required />

  <label for="vagas">Vagas desejadas</label>
  <input id="vagas" name="vagas" type="number" min="1" max="5" required />

  <button type="submit">Enviar</button>
</form>
```

Ao enviar "Ana Lima" e 2, o navegador faz esta requisição:

```text
POST /inscricoes HTTP/1.1
Host: monitoria.example
Content-Type: application/x-www-form-urlencoded

nome=Ana+Lima&vagas=2
```

O corpo usa pares `nome=valor` separados por `&`, com os espaços trocados por `+` e os caracteres especiais codificados. O nome de cada par vem do atributo `name`.

### Ler os campos

No Flask, os valores já decodificados ficam em `request.form`:

```python
from flask import Flask, request

app = Flask(__name__)


@app.route("/inscricoes", methods=["POST"])
def inscrever():
    nome = request.form.get("nome", "").strip()
    vagas = request.form.get("vagas", "").strip()
    ...
```

Dois cuidados estão nessas linhas:

- `get` com valor padrão evita uma falha quando o campo não vem. Isso acontece com caixas de seleção desmarcadas, que não são enviadas, e com requisições feitas fora do formulário.
- `strip` retira espaços das pontas, para que um nome feito só de espaços seja tratado como vazio.

Todo valor chega como **texto**, até o de um campo `number`. Para comparar ou calcular, converta.

### Validar no servidor

Os atributos `required`, `min` e `max` ajudam quem preenche, mas podem ser ignorados: basta enviar a requisição por outro programa. A validação que protege os dados é a do servidor. Separe-a em uma função, que fica fácil de testar:

```python
def validar(nome, vagas):
    erros = []
    if nome == "":
        erros.append("Informe o nome.")
    if not vagas.isdecimal() or not 1 <= int(vagas) <= 5:
        erros.append("Escolha de 1 a 5 vagas.")
    return erros


print(validar("Ana Lima", "2"))
print(validar("", "9"))
```

Saída:

```text
[]
['Informe o nome.', 'Escolha de 1 a 5 vagas.']
```

A função devolve **todos** os erros. Se parasse no primeiro, a pessoa corrigiria um campo, enviaria de novo e só então descobriria o próximo.

A ordem da segunda condição importa. Com `"abc"`, `isdecimal()` é falso, o `or` já tem a resposta e `int(vagas)` não é executado. Sem essa proteção, a conversão geraria um erro 500.

### Guardar os dados

Uma variável do programa se perde quando o servidor reinicia. Para começar, um arquivo CSV resolve:

```python
import csv


def guardar(nome, vagas):
    with open("inscricoes.csv", "a", newline="", encoding="utf-8") as arquivo:
        csv.writer(arquivo).writerow([nome, vagas])
```

O modo `"a"` acrescenta uma linha no fim. O módulo `csv` cuida de nomes que contêm vírgula, colocando aspas em volta deles.

Um arquivo tem limites: duas inscrições no mesmo instante podem se atrapalhar, e procurar ou corrigir um registro é trabalhoso. Sistemas reais usam um **banco de dados**, assunto de outras matérias. A sequência receber, validar e guardar continua igual.

### Responder: redirecionar depois do POST

Se a rota devolver uma página de confirmação na resposta do `POST`, surge um problema. Ao recarregar a página, o navegador repete o último pedido e a inscrição é gravada de novo. A solução é o padrão **Post/Redirect/Get**:

1. O navegador envia o `POST`.
2. O servidor guarda os dados e responde com um **redirecionamento**, o status 303 e o novo endereço.
3. O navegador faz um `GET` para esse endereço.

Recarregar agora repete só o `GET`, que é inofensivo.

```python
from flask import redirect


@app.route("/inscricoes", methods=["POST"])
def inscrever():
    nome = request.form.get("nome", "").strip()
    vagas = request.form.get("vagas", "").strip()

    erros = validar(nome, vagas)
    if erros:
        return "<br>".join(erros), 400

    guardar(nome, int(vagas))
    return redirect("/inscricoes/confirmada", code=303)


@app.route("/inscricoes/confirmada")
def confirmada():
    return "<p>Inscrição recebida.</p>"
```

| Envio                     | Status | O que a pessoa vê         |
| ------------------------- | ------ | ------------------------- |
| nome preenchido e 2 vagas | 303    | a página de confirmação   |
| nome vazio e 9 vagas      | 400    | as duas mensagens de erro |

### Mostrar os erros de um jeito útil

Uma lista de erros em uma página vazia obriga a pessoa a voltar e, às vezes, a preencher tudo de novo. O ideal é devolver o próprio formulário com três coisas: os valores já digitados, a mensagem perto de cada campo e um aviso no topo. Para isso, a página precisa ser montada com dados, o que você verá no próximo tópico.

Escreva mensagens que digam como corrigir. "Escolha de 1 a 5 vagas" ajuda mais que "Valor inválido". E nunca devolva a senha digitada.

### Cuidados com o que vem de fora

- **Não confie em campos ocultos.** `<input type="hidden" name="preco" value="50">` pode ser alterado por qualquer pessoa. O servidor deve consultar o preço, e não aceitá-lo.
- **Peça só o necessário.** Cada dado pessoal guardado é uma responsabilidade, inclusive pela Lei Geral de Proteção de Dados (LGPD).
- **Use HTTPS**, para que os dados não trafeguem abertos.
- **Conheça o CSRF**, um ataque em que outro site faz o navegador da vítima enviar um formulário ao seu, aproveitando que ela está conectada. Frameworks e extensões oferecem um código secreto por formulário para impedir isso. Procure essa proteção quando houver login.

### Testar o ciclo

Teste o caminho certo e também os errados: campos vazios, só espaços, letras no lugar de números, valores no limite e fora dele. Você pode retirar o `required` no inspetor do navegador e enviar, para confirmar que o servidor não depende dele.

## Erros comuns

### Comparar texto com número

`vagas > 5`, com `vagas` vindo do formulário, gera um erro, porque o Python não compara texto com inteiro. Converta com `int` depois de verificar que o texto tem só algarismos.

### Validar só no navegador

Um formulário com `required` parece protegido, até alguém enviar a requisição por um script. Repita no servidor toda regra que importa.

### Procurar no lugar errado

`request.args` traz a consulta da URL, e `request.form` traz o corpo do formulário enviado com `POST`. Trocar um pelo outro resulta em campos sempre vazios. Se o campo não aparece em nenhum dos dois, confira o atributo `name`.

### Devolver a confirmação direto do POST

Funciona no primeiro teste e cria registros repetidos quando alguém recarrega. Guarde e redirecione.

## No dia a dia das empresas

**Pedido em dobro.** Clientes relatam cobranças repetidas. A causa é uma página de sucesso devolvida pelo próprio `POST` e recarregada no celular. A equipe adota o redirecionamento e ainda verifica, no servidor, se o mesmo pedido já foi registrado.

**Desconto alterado.** Uma auditoria mostra que o valor do desconto vinha de um campo oculto. O backend passa a calcular o desconto a partir das regras do sistema, e o formulário informa só o código do cupom.

**Regras em um só lugar.** O cadastro chega pelo site e também por um aplicativo. Como a validação está em uma função separada da rota, os dois caminhos usam as mesmas regras, cobertas pelos mesmos testes.
