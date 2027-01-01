---
title: "Aplicação Web com backend: rotas, requisições e respostas"
summary: Como um programa em Python recebe uma requisição, escolhe o que fazer pela rota e devolve uma resposta.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/fundamentos-da-web
  - introducao-a-programacao/funcoes
  - introducao-a-programacao/strings
references:
  - author: GRINBERG, Miguel
    title: "Desenvolvimento web com Flask: desenvolvendo aplicações web com Python"
    publisher: Novatec
    year: 2018
---

## Explicação

A biblioteca tem 4 mil livros, e cada um precisa de uma página com título e disponibilidade. Em um site estático, seriam 4 mil arquivos, desatualizados a cada empréstimo. O que muda de uma página para outra são só os dados. Faz mais sentido ter um programa no servidor que receba o pedido `/livros/27`, procure o livro 27 e monte a resposta na hora. Esse programa é o **backend**.

### Um framework cuida da parte repetida

Ler o texto da requisição HTTP, separar método, caminho e cabeçalhos e escrever a resposta no formato certo é igual em todas as aplicações. Um **framework** traz isso pronto e chama o seu código no momento adequado. Usaremos o **Flask**, um framework pequeno para Python.

Antes de instalá-lo, crie um **ambiente virtual**, uma pasta com as bibliotecas só deste projeto:

```bash
python -m venv .venv
```

Ative o ambiente e instale o Flask. A ativação muda conforme o sistema:

```bash
source .venv/Scripts/activate    # Windows, no Git Bash
source .venv/bin/activate        # Linux e macOS

pip install flask
```

No Prompt de Comando do Windows, a ativação é `.venv\Scripts\activate`. O PowerShell costuma recusá-la, porque vem configurado para não executar scripts.

### A menor aplicação

Grave este código em `app.py`:

```python
from flask import Flask

app = Flask(__name__)


@app.route("/")
def inicio():
    return "<h1>Biblioteca</h1>"


@app.route("/sobre")
def sobre():
    return "<h1>Sobre a biblioteca</h1>"
```

E execute:

```bash
flask --app app run --debug
```

Abra `http://127.0.0.1:5000/`. O endereço `127.0.0.1` é o próprio computador, e 5000 é a porta padrão do Flask. Com `--debug`, que liga o **modo de depuração**, o servidor reinicia quando você salva o arquivo e mostra detalhes dos erros no navegador. Nunca use esse modo em um site público: a tela de erro mostra o seu código e pode permitir que um estranho execute comandos no servidor. Mesmo sem ele, o `flask run` é só para desenvolvimento.

### Rotas

Uma **rota** liga um caminho a uma função. A linha `@app.route("/sobre")`, logo acima da função, é um **decorador**: ela registra a função na aplicação. Você não chama `sobre()`. O Flask chama, quando chega um pedido para `/sobre`.

Observe a diferença em relação ao site estático: não existe nenhum arquivo `sobre`. O caminho é só um nome que o programa sabe atender.

O que a função devolve vira o corpo da resposta, com status 200 e tipo HTML. Se nenhuma rota combinar com o caminho, o Flask responde com 404.

### Partes variáveis no caminho

Uma única rota atende a todos os livros:

```python
livros = {
    27: "Vidas secas",
    31: "A hora da estrela",
}


@app.route("/livros/<int:codigo>")
def mostrar_livro(codigo):
    if codigo not in livros:
        return "<h1>Livro não encontrado</h1>", 404
    return f"<h1>{livros[codigo]}</h1>"
```

`livros` é um **dicionário**, uma coleção que associa uma chave a um valor. `livros[27]` devolve `"Vidas secas"`, e `codigo in livros` verifica se a chave existe.

O trecho `<int:codigo>` aceita só números inteiros e entrega o valor à função, já convertido. O nome entre os sinais deve ser igual ao do parâmetro. Veja alguns pedidos:

| Pedido        | O que acontece                           | Status |
| ------------- | ---------------------------------------- | ------ |
| `/livros/27`  | a função recebe `27` e acha o livro      | 200    |
| `/livros/99`  | a função recebe `99` e devolve o aviso   | 404    |
| `/livros/abc` | nenhuma rota combina, e o Flask responde | 404    |

Para devolver um status diferente de 200, retorne o corpo e o número separados por vírgula.

### Ler a requisição

O objeto `request` guarda os dados do pedido que está sendo atendido. Os parâmetros da consulta, depois do `?`, ficam em `request.args`:

```python
from flask import request
from markupsafe import escape


@app.route("/busca")
def buscar():
    termo = request.args.get("termo", "")
    return f"<p>Você buscou: {escape(termo)}</p>"
```

Em `/busca?termo=web`, a página mostra "Você buscou: web". O `get` devolve o segundo argumento, aqui um texto vazio, quando o parâmetro não veio. Isso é comum: qualquer pessoa pode abrir `/busca` sem nada depois.

O `escape` troca `<` por `&lt;` e faz o mesmo com outros caracteres especiais. Sem ele, um link preparado por alguém mal-intencionado poderia inserir um script na sua página. A regra vale para todo dado que vem de fora. O último tópico volta a esse assunto.

### Caminho ou consulta?

Use o caminho para **identificar** um recurso, como `/livros/27`. Use a consulta para **filtrar ou ajustar** uma lista, como `/livros?ordem=titulo`. O recurso existe sem a consulta, e o caminho diz qual ele é.

### Métodos

Por padrão, uma rota aceita `GET`. Para outros métodos, declare:

```python
@app.route("/reservas", methods=["GET", "POST"])
def reservas():
    if request.method == "POST":
        return "<p>Reserva recebida.</p>", 201
    return "<p>Lista de reservas</p>"
```

Se o caminho existe e o método não foi previsto, a resposta é `405 Method Not Allowed`. O status 201 significa que algo foi criado.

Uma regra que evita desastres: `GET` só consulta. Navegadores e buscadores fazem pedidos `GET` por conta própria, para adiantar carregamentos ou indexar páginas. Se `/livros/27/apagar` apagasse o livro com um `GET`, um robô poderia esvaziar o acervo seguindo links.

### Escolher o status

| Status | Quando usar                                  |
| ------ | -------------------------------------------- |
| 200    | a resposta tem o que foi pedido              |
| 201    | algo foi criado                              |
| 303    | o resultado deve ser visto em outro endereço |
| 400    | os dados enviados são inválidos              |
| 404    | o recurso não existe                         |
| 405    | o caminho existe, mas não aceita esse método |
| 500    | o seu programa falhou                        |

O 500 aparece quando a função gera um erro não tratado, como acessar uma chave que não existe no dicionário. Sem o modo de depuração, a descrição do erro fica no terminal do servidor, e não na página do visitante.

### Cada requisição é independente

O HTTP não guarda memória entre pedidos. O servidor não sabe, por si só, que os pedidos de `/livros/27` e `/reservas` vieram da mesma pessoa. É por isso que existem os **cookies**, pequenos dados que o navegador reenvia ao mesmo site a cada pedido e que permitem manter alguém conectado.

As variáveis do programa também são frágeis: elas voltam ao valor inicial quando o servidor reinicia. O que precisa durar vai para um arquivo ou para um banco de dados.

## Erros comuns

### Esquecer o return

Uma função que monta o texto e não o devolve entrega `None`. O Flask não sabe transformar isso em resposta e gera um erro 500. Toda rota precisa devolver algo em **todos** os caminhos do código, inclusive no `else`.

### Parâmetro com nome diferente

Com `/livros/<int:codigo>` e `def mostrar_livro(id)`, o Flask chama a função com `codigo=27`, que ela não conhece, e a resposta é 500. Use o mesmo nome nos dois lugares.

### Devolver uma página de erro com status 200

`return "Livro não encontrado"` mostra o aviso, mas diz aos programas que deu tudo certo. Um buscador pode até indexar essa página. Acrescente o `404`.

### Abrir o app.py no navegador

Abrir o arquivo mostra o código ou o baixa. Quem responde é o programa em execução. Rode o comando `flask` e acesse o endereço com a porta 5000.

## No dia a dia das empresas

**Contrato entre equipes.** Antes de programar, frontend e backend escrevem uma tabela com método, caminho, parâmetros e status de cada rota. As dúvidas aparecem no papel, onde custam pouco.

**Erro 500 de madrugada.** O monitoramento avisa que `/pedidos` está respondendo com 500. A pessoa de plantão abre os registros do servidor, encontra a linha do erro e descobre um cliente sem endereço cadastrado, caso que ninguém havia testado.

**Endereço que dura.** Uma loja usa `/produtos/482` como endereço do produto. O link continua válido em mensagens e buscadores, mesmo que o servidor seja reescrito em outra linguagem.
