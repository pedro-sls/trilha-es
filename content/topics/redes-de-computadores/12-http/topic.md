---
title: "Protocolos de aplicação: HTTP"
summary: Como são as requisições e respostas HTTP, o que métodos, códigos e cabeçalhos prometem e como usar isso para achar defeitos.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/fundamentos-da-web
  - redes-de-computadores/programacao-com-sockets
  - introducao-a-programacao/strings
references:
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
---

## Explicação

O botão "Salvar" do sistema não funciona, e a tela só diz "algo deu errado". No painel de rede do navegador, há uma linha vermelha com o número 403. Quem conhece HTTP já descartou metade das hipóteses: a rede está boa, o servidor recebeu o pedido, entendeu e **se recusou** a atendê-lo. Resta descobrir por que falta permissão.

O **HTTP** (_Hypertext Transfer Protocol_) é o protocolo da Web e da maioria das APIs. O cliente envia uma **requisição**, e o servidor devolve uma **resposta**.

### A requisição

Na versão 1.1, a mensagem é texto legível:

```text
GET /produtos/7?moeda=BRL HTTP/1.1
Host: loja.example.com
Accept: application/json

```

- **Linha inicial**: método, alvo e versão.
- **Cabeçalhos**: um por linha, com nome e valor. O nome não diferencia maiúsculas de minúsculas.
- **Linha vazia**: fim dos cabeçalhos.
- **Corpo**: opcional, ausente aqui.

Cada linha termina com dois caracteres, CR e LF. O cabeçalho `Host` é obrigatório no HTTP/1.1, porque um mesmo IP pode atender muitos sites. Sem ele, o servidor deve responder com erro 400.

### A resposta

```text
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 28
Cache-Control: max-age=60

{"id": 7, "nome": "Teclado"}
```

O TCP não marca onde a mensagem termina, então o HTTP precisa informar. `Content-Length` dá o tamanho do corpo em **bytes**. Quando o tamanho não é conhecido de antemão, o HTTP/1.1 usa `Transfer-Encoding: chunked`, em que cada pedaço vem precedido do seu tamanho.

### Métodos

O método diz a intenção:

| Método | Uso                              | Seguro? | Idempotente?    |
| ------ | -------------------------------- | ------- | --------------- |
| GET    | obter                            | sim     | sim             |
| HEAD   | obter só os cabeçalhos           | sim     | sim             |
| POST   | enviar para processamento, criar | não     | não             |
| PUT    | criar ou substituir por inteiro  | não     | sim             |
| PATCH  | alterar em parte                 | não     | não é garantido |
| DELETE | remover                          | não     | sim             |

**Seguro** significa que o cliente não pede mudança no servidor. **Idempotente** significa que repetir o pedido tem o mesmo efeito que fazê-lo uma vez. Isso tem consequência prática: se a conexão cai antes da resposta, o cliente pode repetir um PUT sem medo, mas repetir um POST pode criar dois pedidos.

São promessas que o **programador do servidor** precisa cumprir. Nada impede alguém de apagar dados em um GET, e robôs de busca que seguem links mostrarão por que isso é uma péssima ideia.

### Códigos de resposta

O primeiro dígito dá a classe:

| Classe | Significado              | Exemplos frequentes                                                                                         |
| ------ | ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 1xx    | informação               | 101 troca de protocolo, usado pelo WebSocket no HTTP/1.1                                                    |
| 2xx    | sucesso                  | 200 certo; 201 criado; 204 sem corpo                                                                        |
| 3xx    | redirecionamento e cache | 301 e 308 permanente; 302 e 307 temporário; 304 não modificado                                              |
| 4xx    | problema no pedido       | 400 malformado; 401 não autenticado; 403 proibido; 404 não encontrado; 409 conflito; 429 excesso de pedidos |
| 5xx    | falha no servidor        | 500 erro interno; 502 e 504 problema com o servidor de trás; 503 indisponível                               |

Dois pares confundem. **401** quer dizer "não sei quem você é", e **403**, "sei, mas você não pode". Já **502** e **504** vêm de um intermediário, um servidor que repassa os pedidos à aplicação: no primeiro, ela deu uma resposta inválida; no segundo, não respondeu a tempo.

### Sem memória, com cookies

O HTTP não guarda estado: cada requisição é independente. Para reconhecer uma sessão, o servidor envia um **cookie**, e o navegador o devolve nos pedidos seguintes:

```text
Set-Cookie: sessao=k3f9; HttpOnly; Secure; SameSite=Lax; Path=/
```

- `HttpOnly`: o JavaScript da página não consegue lê-lo.
- `Secure`: só é enviado por HTTPS.
- `SameSite`: limita o envio em pedidos que partem de outros sites.

### Cache

Evitar uma requisição é melhor do que acelerá-la. `Cache-Control: max-age=60` permite reutilizar a resposta por 60 segundos. `no-store` proíbe guardar. E `no-cache`, apesar do nome, permite guardar, mas obriga a **confirmar** antes de usar.

A confirmação usa uma etiqueta da versão, o **ETag**:

```text
Resposta:           ETag: "v12"
Pedido seguinte:    If-None-Match: "v12"
Se nada mudou:      304 Not Modified, sem corpo
```

### HTTPS

O HTTP em si não protege nada. O **HTTPS** é HTTP sobre **TLS**, que cifra o conteúdo, detecta alterações e comprova, por um certificado, que o servidor responde por aquele domínio. A porta padrão é a 443, e a do HTTP simples, a 80. O endereço completo e os cabeçalhos ficam cifrados, mas o IP de destino continua visível, assim como, em geral, o nome do domínio.

### As versões

| Versão   | Transporte | Diferença principal                                                        |
| -------- | ---------- | -------------------------------------------------------------------------- |
| HTTP/1.1 | TCP        | texto; reutiliza a conexão, mas as respostas vêm uma após a outra          |
| HTTP/2   | TCP        | binário; várias trocas misturadas na mesma conexão; cabeçalhos comprimidos |
| HTTP/3   | QUIC       | como o 2, mas a perda de um pacote não atrasa as outras trocas             |

Métodos, códigos e cabeçalhos têm o mesmo significado nas três. Muda o modo de transportar. A exceção são peças próprias do HTTP/1.1, como o código 101 e o `Transfer-Encoding`, que as outras versões não usam.

### Experimentar

```bash
curl -v https://www.example.com/          # mostra pedido e resposta
curl -I https://www.example.com/          # só os cabeçalhos, com HEAD
curl -X POST https://api.example.com/itens \
  -H "Content-Type: application/json" \
  -d '{"nome": "Mouse"}'
```

O segundo endereço é fictício. Troque-o pelo da sua aplicação.

## Erros comuns

### Responder 200 com erro no corpo

`200 OK` com `{"erro": "não encontrado"}` engana o cache, o monitoramento e quem integra. Use o código que corresponde ao resultado.

### Contar caracteres no Content-Length

"Olá" tem 3 caracteres e 4 bytes em UTF-8. Com o valor 3, o cliente corta o texto. Deixe a biblioteca calcular ou meça depois de codificar.

### Repetir qualquer pedido que falhou

Repetir um POST de pagamento pode cobrar duas vezes. Repita só o que for idempotente ou envie uma chave única que o servidor reconheça.

### Pôr dados sensíveis na URL

Mesmo com HTTPS, a URL aparece no histórico do navegador e nos registros dos servidores. Envie senhas no corpo e credenciais em cabeçalho próprio.

## No dia a dia das empresas

**Erro 502 depois de publicar.** O intermediário está no ar, mas a aplicação atrás dele não iniciou. O código já diz onde olhar: nos registros da aplicação, e não na rede do cliente.

**Página antiga após a atualização.** O arquivo `app.js` foi guardado por um ano no navegador. A equipe passa a incluir uma marca do conteúdo no nome, como `app.3f9a.js`, e mantém a página HTML com `no-cache`.

**Limite de uso.** Uma API parceira devolve 429 com o cabeçalho `Retry-After: 30`. O programa respeita a espera, em vez de insistir e ser bloqueado.
