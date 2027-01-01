---
title: Fundamentos da Web e arquitetura cliente-servidor
summary: O que acontece entre digitar um endereço e ver a página, e qual é o papel de URL, HTTP, HTML e CSS.
estimatedMinutes: 45
requires: []
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
  - author: GRINBERG, Miguel
    title: "Desenvolvimento web com Flask: desenvolvendo aplicações web com Python"
    publisher: Novatec
    year: 2018
---

## Explicação

Uma colega avisa: "o site da turma não abre". O problema pode estar no endereço digitado, na internet dela, no computador que guarda o site ou na própria página. Para descobrir onde procurar, você precisa saber quais peças participam quando uma página é aberta e o que cada uma faz.

### Internet e Web não são a mesma coisa

A **internet** é a rede que liga computadores do mundo todo. A **Web** é um dos serviços que funcionam sobre essa rede: um conjunto de documentos e aplicações, ligados por links e acessados por endereços. O envio de e-mails entre servidores e as chamadas de vídeo também usam a internet, com regras próprias.

### Cliente e servidor

Na Web, dois papéis conversam:

- O **cliente** é o programa que pede. O mais comum é o navegador, como Firefox ou Chrome. Um aplicativo de celular também pode ser cliente.
- O **servidor** é o programa que espera pedidos e responde. Ele costuma ficar em um computador ligado o tempo todo, que também é chamado de servidor.

A conversa sempre começa pelo cliente. Ele envia uma **requisição** e o servidor devolve uma **resposta**. Um servidor atende muitos clientes, e um mesmo computador pode fazer os dois papéis: ao testar um site na sua máquina, o navegador e o servidor estão nela.

### URL: o endereço de um recurso

Cada página, imagem ou arquivo é um **recurso**, e cada recurso tem um endereço, a **URL**. Veja um endereço completo:

```text
https://biblioteca.example:8080/livros/busca?tema=web&pagina=2#resultados
```

| Parte                | Nome      | Para que serve                                        |
| -------------------- | --------- | ----------------------------------------------------- |
| `https`              | esquema   | diz qual conjunto de regras usar na conversa          |
| `biblioteca.example` | host      | identifica o servidor                                 |
| `8080`               | porta     | indica qual programa do servidor deve atender         |
| `/livros/busca`      | caminho   | identifica o recurso dentro do servidor               |
| `tema=web&pagina=2`  | consulta  | envia parâmetros, no formato `nome=valor`             |
| `resultados`         | fragmento | aponta um trecho da página, e não vai para o servidor |

Quase nunca você vê a porta, porque cada esquema tem uma porta padrão: 80 para `http` e 443 para `https`. O caminho parece uma pasta, mas pode não existir nenhum arquivo com aquele nome: o servidor decide o que devolver.

### DNS: do nome ao número

Os computadores se localizam na rede por números, os **endereços IP**. O **DNS** é o serviço que traduz um nome, como `biblioteca.example`, no endereço IP correspondente. Se essa tradução falha, o navegador nem chega a falar com o servidor.

### HTTP: as regras da conversa

O **HTTP** é o protocolo da Web, ou seja, o acordo sobre o formato das requisições e das respostas. Na versão 1.1, as mensagens são texto legível. Uma requisição pode ser assim:

```text
GET /livros HTTP/1.1
Host: biblioteca.example
Accept: text/html
```

`GET` é o **método**, que expressa a intenção. `/livros` é o caminho. As linhas seguintes são **cabeçalhos**, informações extras no formato `Nome: valor`. A resposta tem estrutura parecida:

```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8

<h1>Livros</h1>
```

O número é o **código de status**, que resume o resultado. Depois dos cabeçalhos vem uma linha vazia e, por fim, o **corpo**, que é o conteúdo.

Os dois métodos mais usados no começo são `GET`, para obter um recurso, e `POST`, para enviar dados que o servidor vai processar, como um cadastro. Os códigos de status se dividem pelo primeiro dígito:

| Faixa | Significado                    | Exemplo                     |
| ----- | ------------------------------ | --------------------------- |
| 2xx   | deu certo                      | `200 OK`                    |
| 3xx   | é preciso ir a outro lugar     | `301 Moved Permanently`     |
| 4xx   | há um problema na requisição   | `404 Not Found`             |
| 5xx   | o servidor falhou ao processar | `500 Internal Server Error` |

O **HTTPS** é o HTTP dentro de uma conexão cifrada. Quem estiver no caminho, como o dono do Wi-Fi, não consegue ler o conteúdo, nem alterá-lo sem ser notado. Isso protege a conversa, mas não prova que o site é honesto: um golpista também pode ter HTTPS.

### HTML, CSS e JavaScript

O corpo da resposta de uma página é escrito em **HTML**, uma linguagem de marcação: ela marca o que cada trecho é, como título, parágrafo ou link. A aparência fica no **CSS**, uma linguagem de estilo, que define cores, tamanhos e posições. O comportamento, como reagir a um clique sem trocar de página, fica no **JavaScript**.

Separar essas funções compensa. O mesmo HTML pode ter um visual na tela e outro no papel, e um leitor de tela, usado por pessoas cegas, consegue anunciar "título" ou "botão" porque a marcação diz o que cada coisa é.

### O caminho completo

Suponha que você digite `https://biblioteca.example/livros` e tecle Enter:

1. O navegador separa as partes da URL.
2. O DNS informa o IP de `biblioteca.example`.
3. O navegador abre uma conexão segura com esse IP, na porta 443.
4. Ele envia `GET /livros`.
5. O servidor responde com status 200 e um HTML.
6. Ao ler o HTML, o navegador encontra referências a CSS e imagens e faz uma nova requisição para cada arquivo.
7. Com tudo em mãos, ele desenha a página.

O passo 6 surpreende muita gente: uma página é o resultado de várias requisições. Se o CSS der 404, o texto aparece sem estilo, embora a página em si tenha dado 200.

### Veja você mesmo

Abra qualquer site, tecle F12 e escolha a aba **Rede** (ou **Network**). Recarregue a página. Cada linha é uma requisição, com método, status e tamanho. Clique em uma delas para ver os cabeçalhos. Essa aba será sua primeira parada quando algo não carregar.

### Site estático e aplicação com backend

Em um site **estático**, o servidor entrega arquivos prontos, iguais para todos. Em uma aplicação com **backend**, um programa no servidor monta a resposta na hora, por exemplo com as notas de quem fez login. O código que roda no navegador é chamado de **frontend**. Nesta matéria você começa pelo frontend estático e termina com um pequeno backend.

## Erros comuns

### Achar que o fragmento chega ao servidor

Em `/ajuda#senha`, o navegador pede apenas `/ajuda` e depois rola a tela até o trecho `senha`. Se o servidor precisa da informação, ela deve ir no caminho ou na consulta, como em `/ajuda?topico=senha`.

### Tratar todo erro como "o site caiu"

Um 404 é uma resposta: o servidor está no ar e disse que não encontrou aquele recurso. Um servidor realmente fora do ar não devolve código nenhum, e o navegador mostra uma mensagem própria, como a de tempo esgotado. Olhe o status antes de concluir.

### Confiar no cadeado como selo de honestidade

O HTTPS garante que a conversa com aquele endereço está protegida. Ele não avalia quem está do outro lado. Confira o host letra por letra antes de digitar uma senha.

### Enviar segredo na URL

Uma URL como `/entrar?senha=1234` fica no histórico do navegador e pode ser registrada pelo servidor. Dados sensíveis vão no corpo de uma requisição `POST`, sob HTTPS.

## No dia a dia das empresas

**Triagem de chamados.** Um cliente relata que a tela de pedidos está em branco. A pessoa do suporte pede o status que aparece na aba Rede. Com 404, a investigação começa pelo endereço ou por um arquivo que não foi publicado. Com 500, começa pelos registros de erro do servidor.

**Divisão do trabalho.** Uma equipe combina que `GET /pedidos` devolve a lista e `POST /pedidos` cria um pedido. Com esse acordo escrito, quem cuida do frontend e quem cuida do backend trabalham ao mesmo tempo.

**Página lenta.** Antes de comprar um servidor maior, alguém abre a aba Rede e vê que a página carrega uma foto de vários megabytes. Reduzir a imagem resolve sem tocar no backend.
