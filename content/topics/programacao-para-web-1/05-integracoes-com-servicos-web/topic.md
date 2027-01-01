---
title: Integrações com serviços Web
summary: Como incorporar vídeos, criar links de compartilhamento e controlar a prévia da página em redes sociais.
estimatedMinutes: 45
requires:
  - programacao-para-web-1/fundamentos-da-web
  - programacao-para-web-1/textos-imagens-listas-e-links
references:
  - author: DUCKETT, Jon
    title: "HTML e CSS: projete e construa websites"
    publisher: Alta Books
    year: 2016
---

## Explicação

A página da semana de tecnologia precisa mostrar o vídeo da palestra, ter um botão para enviar o evento pelo WhatsApp e aparecer com foto e título quando alguém colar o endereço em uma rede social. Você não vai construir um serviço de vídeo nem uma rede social. Vai se integrar aos que já existem, e as três necessidades se resolvem com HTML.

### Três formas de integrar

| Forma        | O que faz                                                | Custo para a página                             |
| ------------ | -------------------------------------------------------- | ----------------------------------------------- |
| Link         | leva a pessoa ao serviço, às vezes com dados preenchidos | nenhum até o clique                             |
| Incorporação | mostra um pedaço do serviço dentro da sua página         | arquivos do serviço são baixados pelo visitante |
| Script       | executa na sua página um código do serviço               | o código externo tem acesso à sua página        |

Comece pelo link e só suba na tabela se houver um ganho claro para quem usa a página.

### Incorporar com iframe

O elemento `iframe` abre uma janela para outra página dentro da sua. Serviços de vídeo e mapas oferecem um código pronto, em geral na opção **Compartilhar** e depois **Incorporar**. Para um vídeo do YouTube, o resultado ajustado fica assim:

```html
<iframe
  src="https://www.youtube-nocookie.com/embed/ID_DO_VIDEO"
  title="Palestra: carreira em tecnologia"
  width="560"
  height="315"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen
></iframe>
```

Troque `ID_DO_VIDEO` pelo código que aparece depois de `v=` no endereço do vídeo. O que cada atributo faz:

- `src`: o endereço próprio para incorporação, que é diferente do endereço da página do vídeo. O domínio `youtube-nocookie.com` é o modo de privacidade avançada do YouTube.
- `title`: o nome do quadro, que o leitor de tela anuncia. Sem ele, a pessoa encontra um quadro sem saber o que há dentro.
- `loading="lazy"`: adia o carregamento até o quadro se aproximar da área visível.
- `referrerpolicy`: controla quanto do endereço da sua página é informado ao serviço. Nesse valor, outro site recebe só o esquema e o host, sem o caminho. O YouTube exige essa informação. Ela falta quando você abre a página com dois cliques, direto do disco, e aí aparece o erro 153 no lugar do vídeo. Com a página publicada em um servidor, isso não acontece.
- `allowfullscreen`: permite a tela cheia.

Para o vídeo acompanhar a largura disponível, use CSS:

```css
iframe {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 0;
}
```

`aspect-ratio` mantém a proporção de 16 por 9 em qualquer largura. O estudo do CSS começa no próximo tópico.

Muitos sites proíbem ser abertos em um `iframe`, para evitar golpes em que a página legítima fica invisível por cima de outra e recebe os cliques sem que a pessoa perceba. Por isso, colocar o endereço comum de um site no `src` costuma mostrar um quadro vazio ou um erro. Use só os endereços de incorporação oferecidos pelo serviço.

### Links que já levam dados

Alguns serviços aceitam parâmetros na URL. O WhatsApp recebe a mensagem pronta neste formato e pede que a pessoa escolha o contato:

```text
https://wa.me/?text=mensagem
```

Para abrir a conversa com um número específico, use `https://wa.me/NUMERO?text=mensagem`. Troque `NUMERO` pelo código do país, o DDD e o telefone, só com algarismos.

Falta um cuidado. A mensagem pode ter espaços, `&`, `?` e `#`, caracteres que têm função na URL. Eles precisam ser **codificados**: cada um vira `%` seguido de dois dígitos hexadecimais.

| Caractere | Codificado | Por que codificar                 |
| --------- | ---------- | --------------------------------- |
| espaço    | `%20`      | espaços não são permitidos na URL |
| `&`       | `%26`      | separaria um novo parâmetro       |
| `=`       | `%3D`      | separa o nome do valor            |
| `?`       | `%3F`      | marca o início da consulta        |
| `#`       | `%23`      | marca o início do fragmento       |
| `:`       | `%3A`      | separa o esquema do restante      |
| `/`       | `%2F`      | separa partes do caminho          |

Para compartilhar `Veja: https://evento.example/?dia=2`, o link é este:

```html
<a href="https://wa.me/?text=Veja%3A%20https%3A%2F%2Fevento.example%2F%3Fdia%3D2">
  Compartilhar no WhatsApp
</a>
```

Letras acentuadas também têm código, e o navegador as converte ao abrir o link. Você não precisa codificar à mão. O Python faz isso:

```python
from urllib.parse import quote

print(quote("Veja: https://evento.example/?dia=2", safe=""))
```

```text
Veja%3A%20https%3A%2F%2Fevento.example%2F%3Fdia%3D2
```

O Facebook tem um link semelhante, que recebe o endereço da página no parâmetro `u`: `https://www.facebook.com/sharer/sharer.php?u=`. Esses endereços pertencem aos serviços e podem mudar. O do WhatsApp está descrito na Central de Ajuda dele, mas o do Facebook não aparece na documentação atual, então teste os botões de vez em quando.

### Abrir em outra aba

`target="_blank"` abre o link em uma nova aba. Use com moderação e avise no texto, porque a troca inesperada confunde. Acrescente `rel="noopener"`, que impede a página aberta de controlar a aba de origem. Os navegadores atuais já fazem isso por padrão, mas escrever deixa a intenção clara e cobre versões antigas.

### A prévia nas redes sociais

Ao colar um endereço em uma rede social, aparece um cartão com título, descrição e imagem. O serviço baixa o HTML e procura no `head` as marcações **Open Graph**:

```html
<meta property="og:title" content="Semana de Tecnologia" />
<meta property="og:type" content="website" />
<meta property="og:description" content="Palestras gratuitas de 10 a 14 de maio." />
<meta property="og:image" content="https://evento.example/imagens/capa.jpg" />
<meta property="og:url" content="https://evento.example/" />
```

`og:type` diz de que tipo é o conteúdo, e `website` serve para páginas comuns. O endereço da imagem deve ser absoluto, pois o serviço o lê fora do contexto da sua página. Muitos serviços guardam uma cópia da prévia, e por isso uma correção pode demorar a aparecer.

### Scripts de terceiros

Alguns recursos, como a exibição de uma postagem da rede X com o visual original, pedem um elemento `script` do próprio serviço. Esse código roda **na sua página**: pode ler o que está nela e alterar o conteúdo. Já um `iframe` de outro site fica isolado, sem acesso ao HTML em volta. Antes de incluir um script, pergunte se um link ou uma captura com texto alternativo resolveria.

### Privacidade e falhas

Ao abrir uma página com conteúdo incorporado, o navegador do visitante conversa também com o outro serviço, que recebe ao menos o endereço IP dele. Isso faz parte do tratamento de dados do seu site e deve constar no aviso de privacidade.

Serviços externos também saem do ar. Coloque perto do vídeo um link comum para ele e um resumo do conteúdo. Se o quadro falhar, a informação continua acessível.

## Erros comuns

### Usar o endereço da página do vídeo no iframe

`https://www.youtube.com/watch?v=...` é a página completa, que recusa ser incorporada. O endereço certo tem `/embed/` seguido do código do vídeo.

### Colar a mensagem sem codificar

Em `?text=Veja https://evento.example/?turma=1&dia=2`, o `&` encerra a mensagem, e `dia=2` vira outro parâmetro. A pessoa recebe um link incompleto. Codifique o texto inteiro que vai depois de `text=`.

### Codificar a URL inteira

Se `https://wa.me/?text=` também for codificado, o navegador deixa de reconhecer o esquema e o host. Só o **valor** do parâmetro é codificado.

### Incorporar tudo na página inicial

Três vídeos, um mapa e uma linha do tempo fazem o visitante baixar muito mais do que o seu próprio conteúdo. Deixe o essencial, use `loading="lazy"` e troque o restante por links.

## No dia a dia das empresas

**Botão de atendimento.** Uma loja coloca em cada produto um link de WhatsApp com a mensagem "Tenho interesse no produto 482". O atendente já começa a conversa sabendo do que se trata, e não foi preciso programar um chat.

**Prévia errada em campanha.** Antes de divulgar uma página, a equipe cola o endereço em uma conversa de teste e percebe que aparece a imagem de outro produto. Corrigir as marcações Open Graph antes do anúncio evita retrabalho.

**Revisão de terceiros.** De tempos em tempos, a equipe lista tudo o que as páginas carregam de outros domínios. Costuma encontrar scripts de ferramentas abandonadas, que só deixavam o site mais lento e compartilhavam dados sem necessidade.
