---
title: "Protocolos de aplicação: SMTP e POP3"
summary: O caminho de um e-mail do remetente ao destinatário, como ler um diálogo SMTP e POP3 e por que mensagens não chegam.
estimatedMinutes: 50
requires:
  - redes-de-computadores/camada-de-transporte
references:
  - author: "KLENSIN, John C."
    title: "Simple Mail Transfer Protocol (RFC 5321)"
    publisher: "IETF"
    year: 2008
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
---

## Explicação

O sistema envia um e-mail de recuperação de senha. O registro diz "enviado com sucesso". A pessoa jura que não recebeu nada, nem na pasta de spam. Os dois podem estar certos, porque "enviado" significa apenas que o **primeiro** servidor aceitou a mensagem. Entre ele e a caixa do destinatário há outras etapas, e cada uma pode falhar.

### O caminho

```text
programa de e-mail ou aplicação
        | envio autenticado (SMTP, porta 465 ou 587)
servidor do remetente
        | entre servidores (SMTP, porta 25)
servidor do destinatário
        | caixa postal
        | leitura (POP3 ou IMAP)
programa de e-mail do destinatário
```

O **SMTP** (_Simple Mail Transfer Protocol_) **empurra** a mensagem adiante. O **POP3** e o **IMAP** servem para o destinatário **buscá-la**. São papéis diferentes, porque o computador de quem recebe nem sempre está ligado, e o servidor precisa guardar a mensagem.

Para descobrir a qual servidor entregar, o servidor do remetente consulta no DNS o registro **MX** do domínio que vem depois do `@`. Havendo vários, tenta primeiro o de **menor** número de preferência.

O SMTP trabalha por **guardar e encaminhar**: cada servidor aceita, armazena e assume a responsabilidade de entregar ou de avisar que falhou. Se o próximo estiver fora do ar, ele tenta de novo mais tarde, por vários dias.

### Um diálogo SMTP

`C:` é o cliente e `S:`, o servidor. Os prefixos não fazem parte do protocolo.

```text
S: 220 mx.example.org pronto
C: EHLO mail.example.com
S: 250-mx.example.org
S: 250-SIZE 20000000
S: 250 STARTTLS
C: MAIL FROM:<avisos@example.com>
S: 250 OK
C: RCPT TO:<rui@example.org>
S: 250 OK
C: RCPT TO:<ninguem@example.org>
S: 550 caixa inexistente
C: DATA
S: 354 envie a mensagem, termine com um ponto
C: From: Sistema <avisos@example.com>
C: To: Rui <rui@example.org>
C: Subject: Redefinir senha
C:
C: Use o link para criar uma nova senha.
C: .
S: 250 mensagem aceita
C: QUIT
S: 221 até logo
```

- `EHLO` apresenta o cliente. O servidor lista as extensões que aceita. O hífen depois do 250 indica que há mais linhas.
- `MAIL FROM` e `RCPT TO` formam o **envelope**. Há um `RCPT TO` para cada destinatário, e um pode ser recusado sem prejudicar os outros.
- Depois de `DATA` vem a mensagem: cabeçalhos, linha vazia e corpo.
- Uma linha só com um ponto encerra. Se uma linha do texto começar com ponto, o cliente acrescenta outro, e o receptor o retira.

Neste diálogo, o servidor ofereceu `STARTTLS`, e o cliente não usou. Um cliente bem configurado enviaria `STARTTLS` logo depois, faria a negociação de TLS e repetiria o `EHLO` já com a conexão cifrada.

### Envelope não é cabeçalho

O envelope orienta a entrega, como o endereço escrito por fora de uma carta. Os cabeçalhos `From` e `To` são o que a pessoa vê, como o timbre no papel de dentro. Eles **podem ser diferentes**, o que explica duas coisas:

- **Cópia oculta**: o endereço aparece em um `RCPT TO`, mas não nos cabeçalhos.
- **Falsificação**: o SMTP original não verifica se o `From` é verdadeiro.

### Códigos de resposta

| Classe | Significado          | O que o cliente faz               |
| ------ | -------------------- | --------------------------------- |
| 2xx    | aceito               | segue adiante                     |
| 3xx    | aguarda continuação  | envia o que falta                 |
| 4xx    | falha **temporária** | guarda e tenta de novo mais tarde |
| 5xx    | falha **permanente** | desiste e avisa o remetente       |

Um 450 com "tente mais tarde" pode ser uma defesa contra spam, já que remetentes legítimos repetem a tentativa. Insistir após um 550, por outro lado, só prejudica a reputação do remetente.

### Portas e proteção

| Porta | Uso                                                           |
| ----- | ------------------------------------------------------------- |
| 25    | entre servidores; muitos provedores a bloqueiam para clientes |
| 587   | envio por usuários e aplicações, com autenticação e STARTTLS  |
| 465   | envio por usuários e aplicações, com TLS desde o início       |
| 110   | POP3 sem TLS desde o início                                   |
| 995   | POP3 com TLS desde o início                                   |

Usuário e senha só devem trafegar sobre TLS. A RFC 8314 considera obsoleto o acesso sem criptografia e prefere o TLS desde o início.

### Provar que o remetente é legítimo

Três mecanismos, publicados no DNS do domínio, cobrem a falha de origem:

- **SPF**: lista os servidores autorizados a enviar pelo domínio do envelope.
- **DKIM**: o servidor **assina** a mensagem, e a chave pública está no DNS.
- **DMARC**: exige que o domínio do `From` visível combine com o que passou no SPF ou no DKIM e diz o que fazer quando não combina.

Sem eles, as mensagens do seu sistema têm boa chance de cair no spam ou ser recusadas.

### POP3: buscar a correspondência

```text
S: +OK servidor pronto
C: USER rui
S: +OK
C: PASS ********
S: +OK 2 mensagens
C: LIST
S: +OK
S: 1 1200
S: 2 3400
S: .
C: RETR 1
S: +OK
S: (conteúdo da mensagem)
S: .
C: DELE 1
S: +OK marcada
C: QUIT
S: +OK
```

As respostas são apenas `+OK` ou `-ERR`. A sessão passa por três estados:

1. **Autorização**: identificação.
2. **Transação**: listar, ler e **marcar** para apagar.
3. **Atualização**: começa com o `QUIT`, e só então as marcadas são apagadas. Se a conexão cair antes, nada é removido. O comando `RSET` desfaz as marcas.

### POP3 ou IMAP

| Aspecto                 | POP3                                | IMAP          |
| ----------------------- | ----------------------------------- | ------------- |
| Onde ficam as mensagens | em geral, baixadas para um aparelho | no servidor   |
| Vários aparelhos        | ruim                                | sincronizados |
| Pastas e marcas de lido | não                                 | sim           |
| Complexidade            | mínima                              | maior         |

O POP3 continua útil quando um programa precisa consumir uma caixa: buscar, processar, apagar.

## Erros comuns

### Tratar o aceite como entrega

O `250` final diz que aquele servidor ficou com a mensagem. A recusa pode vir depois, em um e-mail de devolução enviado ao endereço do envelope. Use ali um endereço que alguém ou algum programa leia.

### Tratar 4xx e 5xx do mesmo jeito

Desistir em um 4xx perde mensagens que seriam aceitas minutos depois. Insistir em um 5xx prejudica sua reputação.

### Montar cabeçalhos com texto do usuário

Se o assunto aceita quebras de linha, alguém pode inserir `Bcc:` e usar seu formulário para mandar spam. Use uma biblioteca que valide os campos.

### Achar que DELE apaga na hora

Ele só marca. Se o programa encerra sem `QUIT`, na próxima execução lê tudo outra vez.

## No dia a dia das empresas

**E-mails do sistema no spam.** A empresa passou a enviar por um serviço externo e não o incluiu no SPF nem configurou o DKIM. Os servidores de destino veem um desconhecido usando o domínio. Dois registros no DNS resolvem.

**Envio fora da requisição.** O cadastro travava porque esperava o servidor de e-mail responder. A equipe grava a mensagem em uma fila, e um programa separado a envia, repete quando o erro é temporário e registra as falhas permanentes.
