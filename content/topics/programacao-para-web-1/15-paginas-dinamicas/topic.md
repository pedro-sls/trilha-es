---
title: Geração dinâmica de páginas no servidor
summary: Como combinar dados e modelos HTML no servidor, com repetição, condições e proteção contra código injetado.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/backend-rotas-e-respostas
  - programacao-para-web-1/formularios-no-servidor
  - programacao-para-web-1/componentes-web
references:
  - author: GRINBERG, Miguel
    title: "Desenvolvimento web com Flask: desenvolvendo aplicações web com Python"
    publisher: Novatec
    year: 2018
---

## Explicação

As inscrições da monitoria já são gravadas. Agora a coordenação quer uma página com a lista de inscritos, sempre atualizada. Editar o HTML a cada nova inscrição não faz sentido. O servidor tem os dados e pode escrever o HTML no momento do pedido.

### Montar HTML com texto

HTML é texto, e o Python sabe montar textos:

```python
def montar_lista(nomes):
    itens = ""
    for nome in nomes:
        itens += f"<li>{nome}</li>"
    return f"<ul>{itens}</ul>"


print(montar_lista(["Ana", "Rui"]))
```

Saída:

```text
<ul><li>Ana</li><li>Rui</li></ul>
```

O laço produz um `li` para cada dado, e a página acompanha a lista. A ideia é essa, mas o método tem dois problemas: misturar uma página inteira com código Python fica ilegível, e a função tem uma falha de segurança.

### A falha: o dado que vira código

Suponha que alguém se inscreva com o nome `<script>alert("oi")</script>`. A função coloca esse texto na página, e o navegador de **todos** os visitantes o executa. No lugar do `alert`, poderia haver um código que envia dados da pessoa a outro site. Esse ataque se chama **XSS**, sigla em inglês para _cross-site scripting_.

A defesa é **escapar** o dado, trocando os caracteres especiais por entidades:

```python
from html import escape

print(escape('<script>alert("oi")</script>'))
```

```text
&lt;script&gt;alert(&quot;oi&quot;)&lt;/script&gt;
```

O navegador mostra o texto na tela e não executa nada. O momento certo de escapar é ao colocar o dado no HTML, e não ao guardá-lo. O dado original continua intacto para outros usos, como uma planilha.

### Modelos

Um **modelo**, ou _template_, é um arquivo HTML com marcações para os dados. O Flask usa a linguagem de modelos **Jinja**. Os arquivos ficam em uma pasta chamada `templates`:

```text
monitoria/
  app.py
  static/
    estilo.css
  templates/
    base.html
    inscritos.html
```

A rota reúne os dados e indica o modelo:

```python
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/inscritos")
def listar_inscritos():
    inscritos = [
        {"nome": "Ana Lima", "vagas": 2},
        {"nome": "Rui Costa", "vagas": 1},
    ]
    return render_template("inscritos.html", inscritos=inscritos)
```

Cada inscrito é um dicionário. Aqui a lista está no código para simplificar, mas ela poderia vir do arquivo ou de um banco de dados. Em um sistema real, uma página com nomes de pessoas exigiria login. O argumento `inscritos=inscritos` entrega a lista ao modelo com esse nome.

### Mostrar valores, repetir e decidir

No modelo, há duas marcações principais: `{{ }}` mostra um valor, e `{% %}` contém uma instrução.

```html
<h1>Inscritos</h1>
{% if inscritos %}
<ul>
  {% for pessoa in inscritos %}
  <li>{{ pessoa.nome }}: {{ pessoa.vagas }} vaga(s)</li>
  {% endfor %}
</ul>
{% else %}
<p>Nenhuma inscrição até agora.</p>
{% endif %}
```

Resultado para os dois inscritos, sem as linhas vazias:

```html
<h1>Inscritos</h1>
<ul>
  <li>Ana Lima: 2 vaga(s)</li>
  <li>Rui Costa: 1 vaga(s)</li>
</ul>
```

Três observações:

- Os blocos precisam ser fechados com `endfor` e `endif`, porque o recuo não tem significado no modelo.
- Uma lista vazia conta como falsa, então o `else` cuida do **estado vazio**. Uma página em branco deixaria a dúvida entre "não há dados" e "deu defeito".
- O navegador nunca vê as marcações do Jinja. Ele recebe só o HTML pronto. Confira com a opção de exibir o código-fonte.

O melhor é que, em arquivos `.html`, o Flask liga o **escape automático**: tudo o que passa por `{{ }}` tem os caracteres especiais trocados. O filtro `|safe` desliga essa proteção para um valor. Nunca o use em algo que um usuário possa ter escrito.

### Um modelo de base

Todas as páginas repetem `head`, menu e rodapé. Com a **herança de modelos**, essa parte é escrita uma vez, em `base.html`:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{% block titulo %}Monitoria{% endblock %}</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='estilo.css') }}" />
  </head>
  <body>
    <nav><a href="{{ url_for('listar_inscritos') }}">Inscritos</a></nav>
    <main>{% block conteudo %}{% endblock %}</main>
  </body>
</html>
```

E cada página preenche os espaços:

```text
{% extends "base.html" %}

{% block titulo %}Inscritos{% endblock %}

{% block conteudo %}
<h1>Inscritos</h1>
{% endblock %}
```

Um `block` é uma lacuna com nome. Mudar o menu passa a ser editar um único arquivo. É a solução para a cópia de marcação que o tópico de componentes deixou em aberto.

`url_for` monta o endereço a partir do nome da **função** da rota, ou de um arquivo da pasta `static`. Se o caminho da rota mudar, os links continuam certos.

### O formulário que lembra o que foi digitado

Com modelos, o ciclo do tópico anterior melhora. Se houver erro, a rota devolve o formulário com os valores e as mensagens:

```python
return render_template("formulario.html", nome=nome, erros=erros), 400
```

```html
{% for erro in erros %}
<p class="alerta alerta-erro">{{ erro }}</p>
{% endfor %}
<form method="post">
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" value="{{ nome }}" required />
  <button type="submit">Enviar</button>
</form>
```

As aspas em `value="{{ nome }}"` são obrigatórias. Sem elas, um nome com espaço seria cortado, e o escape não bastaria para impedir que o valor criasse outros atributos.

### Separar responsabilidades

Deixe no Python o que é regra: quem pode ver, quanto custa, como ordenar. Deixe no modelo o que é apresentação: títulos, listas, a mensagem de lista vazia. Se o modelo está fazendo contas complicadas, faça-as antes, na rota ou em outra função, e entregue o resultado pronto.

### Servidor ou navegador?

O HTML também pode ser montado no navegador, com JavaScript, a partir de dados que o servidor envia. Montar no servidor entrega a página pronta, funciona mesmo que um script falhe e é mais simples para listas, textos e formulários. Montar no navegador permite telas que mudam sem nova página, como um mapa interativo. Muitos sistemas combinam os dois. Você estudará o segundo caminho em Programação para Web II.

## Erros comuns

### Modelo fora da pasta templates

O erro `TemplateNotFound` indica que o Flask não achou o arquivo. A pasta deve se chamar `templates`, no plural, e ficar ao lado do `app.py`. Confira também o nome do arquivo.

### Nome diferente entre a rota e o modelo

Se a rota envia `inscritos=lista` e o modelo usa `alunos`, a página sai vazia e sem mensagem de erro, porque o Jinja trata um nome desconhecido como vazio. Compare os nomes nos dois arquivos.

### Usar safe para consertar o visual

Ao ver `&lt;b&gt;` na página, é tentador usar `|safe`. Se o texto veio de um usuário, você acaba de abrir a porta para o XSS. Mantenha o escape e coloque a formatação no modelo.

### Esquecer a lista vazia

No teste, sempre há dados. No primeiro dia de uso, não há nenhum, e a pessoa vê um título sobre o nada. Escreva o `else` com uma mensagem que explique a situação.

## No dia a dia das empresas

**Área administrativa.** Muitos sistemas internos são listas, filtros e formulários. Uma equipe pequena entrega essas telas com modelos no servidor em pouco tempo e sem uma segunda aplicação para manter.

**Comentário malicioso.** Um teste de segurança publica um comentário com `<script>`. Na página do produto, ele aparece como texto. No painel interno, em que alguém havia usado `|safe`, ele é executado. A correção é retirar o filtro e procurar outros usos dele no código.

**Mudança no rodapé.** O departamento jurídico pede um novo aviso em todas as páginas. Como existe um modelo de base, a mudança é de uma linha, revisada em minutos.
