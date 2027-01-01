---
title: Servidores Web e publicação com GitHub Pages
summary: O que um servidor Web faz com seus arquivos e como colocar um site estático no ar a partir de um repositório.
estimatedMinutes: 50
requires:
  - programacao-para-web-1/fundamentos-da-web
  - programacao-para-web-1/controle-de-versao
references:
  - author: AQUILES, Alexandre
    title: Controlando versões com Git e GitHub
    publisher: Casa do Código
    year: 2014
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

Sua página está pronta e abre com dois cliques. Você envia a um amigo o endereço que aparece no navegador, `file:///C:/Users/ana/agenda/index.html`, e ele não vê nada. Esse endereço aponta para um arquivo no **seu** computador. Para qualquer pessoa acessar, os arquivos precisam estar em um computador ligado à internet, com um programa que os entregue por HTTP.

### O que faz um servidor Web

Um **servidor Web** é o programa que recebe requisições HTTP e devolve respostas. Dois exemplos muito usados são o Nginx e o Apache HTTP Server. Ao servir arquivos estáticos, ele segue três passos:

1. Liga o caminho da URL a um arquivo dentro de uma pasta, a **raiz do site**.
2. Se o arquivo existe, responde com status 200, o conteúdo e o cabeçalho `Content-Type`, que informa o tipo, como `text/html` ou `image/png`.
3. Se não existe, responde com 404.

Quando o caminho termina em uma pasta, o servidor costuma entregar o `index.html` dela:

| Requisição        | Arquivo entregue    |
| ----------------- | ------------------- |
| `/`               | `index.html`        |
| `/provas/`        | `provas/index.html` |
| `/css/estilo.css` | `css/estilo.css`    |

### Um servidor na sua máquina

O Python traz um servidor simples para testes. Se ele não estiver no seu computador, instale-o a partir de `python.org`. No Linux e no macOS, o comando costuma ser `python3`. Na pasta do projeto, execute:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000/`. O nome `localhost` significa "este computador", e 8000 é a porta. O terminal mostra uma linha para cada requisição, com o caminho e o status. Encerre com Ctrl+C.

Vale testar assim antes de publicar, porque o comportamento se aproxima do real. Um caminho como `/css/estilo.css`, que começa na raiz, funciona no servidor e falha em `file://`, onde a raiz é o disco. Esse servidor é só para desenvolvimento, e não para um site público.

### Hospedagem estática

**Publicar** é copiar os arquivos para um servidor acessível na internet. Um site estático não executa programas no servidor, então a hospedagem é simples e muitas vezes gratuita.

O **GitHub Pages** publica os arquivos de um repositório do GitHub. Ele entrega HTML, CSS, JavaScript e imagens. Não executa Python nem PHP e não tem banco de dados.

### Publicar passo a passo

1. Confira se o `index.html` está na raiz do repositório.
2. Crie um repositório público no GitHub e envie os commits:

```bash
git remote add origin https://github.com/ana-exemplo/agenda.git
git push -u origin main
```

3. No repositório, abra **Settings** e depois **Pages**.
4. Em **Build and deployment**, na opção **Source**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/(root)`, e salve.
6. Aguarde. A publicação pode levar até dez minutos, e o endereço aparece nessa mesma página.

Como alternativa à raiz, você pode publicar a pasta `/docs`. Projetos que precisam gerar arquivos antes de publicar usam o **GitHub Actions**, um serviço que executa tarefas a cada envio.

A partir daí, cada `git push` para a branch escolhida atualiza o site. Em contas gratuitas, o repositório precisa ser público. E, em qualquer caso, não publique no site nada que seja confidencial.

### O endereço do site

| Tipo            | Nome do repositório     | Endereço                                |
| --------------- | ----------------------- | --------------------------------------- |
| site de projeto | qualquer, como `agenda` | `https://ana-exemplo.github.io/agenda/` |
| site da conta   | `ana-exemplo.github.io` | `https://ana-exemplo.github.io/`        |

Você pode ter um site da conta e um para cada projeto. Também é possível usar um domínio próprio, com um ajuste no DNS.

### A pegadinha dos caminhos

No site de projeto, o seu conteúdo fica **dentro** de `/agenda/`, e não na raiz do host. Compare, na página inicial:

| Escrito no HTML   | O navegador pede em `ana-exemplo.github.io` | Resultado |
| ----------------- | ------------------------------------------- | --------- |
| `css/estilo.css`  | `/agenda/css/estilo.css`                    | 200       |
| `/css/estilo.css` | `/css/estilo.css`                           | 404       |

A barra inicial leva à raiz do host, onde não está o seu projeto. Use caminhos relativos. Em uma página que está em uma subpasta, como `provas/index.html`, o caminho relativo é `../css/estilo.css`.

A segunda pegadinha são as maiúsculas. O Windows trata `Foto.JPG` e `foto.jpg` como o mesmo arquivo. O GitHub Pages, não. A página funciona no seu computador e perde a imagem depois de publicada.

### Conferir a publicação

1. Abra o endereço em uma janela anônima, para não ver uma cópia guardada pelo navegador.
2. Na aba Rede, procure respostas 404.
3. Percorra todos os links.
4. Abra no celular, fora do Wi-Fi de casa.
5. Confira se o endereço começa com `https`.

O navegador guarda cópias de arquivos no **cache**, para não baixá-los de novo. Se a mudança não aparecer, recarregue com Ctrl+F5. Se ainda assim nada mudar, veja a aba **Actions** do repositório: ela mostra se a publicação terminou ou falhou.

Você também pode criar um `404.html` na raiz. O GitHub Pages o exibe quando alguém pede um endereço que não existe.

### Limites

O GitHub Pages limita o site publicado a 1 GB e estabelece um limite flexível de 100 GB de tráfego por mês. As regras não permitem usá-lo para uma loja virtual ou outro site voltado a vendas, e ele não deve receber senhas nem dados de cartão. Para receber um cadastro e guardá-lo, você precisa de um servidor que execute um programa, assunto dos próximos tópicos.

## Erros comuns

### Usar caminhos do próprio computador

`src="C:/Users/ana/foto.jpg"` ou `file:///...` só existem na máquina de quem escreveu. Coloque o arquivo na pasta do projeto e use um caminho relativo.

### Deixar o index.html em uma subpasta

Se a página está em `site/index.html` e você publica a raiz, o endereço principal não a encontra. Mova os arquivos para a raiz ou para `docs` e escolha essa pasta na configuração.

### Esperar que o servidor execute Python

Um arquivo `app.py` enviado ao GitHub Pages não é executado. O serviço só entrega arquivos. Um backend precisa de outra hospedagem.

### Concluir que falhou cedo demais

A atualização não é instantânea. Antes de mudar o código às pressas, confira o andamento da publicação e recarregue sem cache.

## No dia a dia das empresas

**Documentação pública.** Uma empresa mantém o manual do produto em um repositório. Cada correção passa por revisão e, ao entrar na `main`, o site do manual é atualizado sem nenhuma cópia manual de arquivos.

**Funciona na minha máquina.** Depois da publicação, faltam os ícones. O arquivo se chama `Icones.svg`, e o HTML pede `icones.svg`. A equipe adota nomes sempre em minúsculas e uma verificação automática de links.

**Prévia para o cliente.** Antes de contratar a hospedagem definitiva, a equipe publica um protótipo estático e envia o link. O cliente comenta a partir do próprio celular, e não de uma imagem anexada ao e-mail.
