---
title: Programação de aplicação cliente-servidor
summary: Como dividir responsabilidades entre navegador, servidor e banco, combinar uma API e tratar erros, segurança e falhas de rede.
estimatedMinutes: 65
requires:
  - programacao-para-web-2/ajax-e-fetch
  - projeto-integrador-1/algoritmos-e-banco-de-dados
references:
  - author: "PRESSMAN, Roger S.; MAXIM, Bruce R."
    title: "Engenharia de software: uma abordagem profissional"
    publisher: "AMGH"
    year: 2016
  - author: "SOMMERVILLE, Ian"
    title: "Engenharia de software"
    publisher: "Pearson"
    year: 2019
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Análise e design orientados a objetos para sistemas de informação"
    publisher: "Elsevier"
    year: 2014
---

## Explicação

Bia terminou a tela de empréstimo e Caio terminou o servidor. Na integração, nada funciona: a tela envia `idLeitor`, o servidor espera `leitor_id`; a tela imagina uma mensagem de erro, o servidor devolve uma página em HTML. Os dois códigos estão "prontos". Faltou o **contrato** entre eles.

### Quem faz o quê

Em uma aplicação **cliente-servidor**, o cliente pede e o servidor responde.

| Parte                   | Faz                                              | Não deve fazer                       |
| ----------------------- | ------------------------------------------------ | ------------------------------------ |
| **Cliente** (navegador) | Mostra telas, coleta dados, dá retorno imediato  | Ser a única barreira para uma regra  |
| **Servidor**            | Autentica, valida, aplica regras, acessa o banco | Confiar no que o cliente enviou      |
| **Banco**               | Guarda dados e garante restrições                | Ficar exposto diretamente à internet |

O usuário controla o próprio navegador e pode alterar a página ou enviar pedidos por outra ferramenta. Por isso, **toda regra importante é verificada no servidor**, ainda que a tela também verifique para ajudar.

### Combinar a API primeiro

**API** é o conjunto de operações que o servidor oferece, com formato definido. Escreva o contrato antes do código:

| Operação             | Pedido                          | Sucesso              | Erros esperados     |
| -------------------- | ------------------------------- | -------------------- | ------------------- |
| Buscar livros        | `GET /livros?titulo=vidas`      | `200` e lista        | `401`               |
| Registrar empréstimo | `POST /emprestimos`             | `201` e o empréstimo | `400`, `401`, `409` |
| Registrar devolução  | `POST /emprestimos/7/devolucao` | `200` e o empréstimo | `401`, `404`, `409` |

Os números são **códigos de status** do HTTP:

- `200`: deu certo. `201`: algo foi criado.
- `400`: o pedido está malformado ou incompleto.
- `401`: falta autenticação válida. `403`: a pessoa está identificada, mas não tem permissão.
- `404`: o recurso não existe.
- `409`: o pedido conflita com a situação atual, como um exemplar já emprestado.
- `500`: falha inesperada no servidor.

Um exemplo completo vale mais do que uma descrição longa. Pedido:

```json
{ "exemplarId": 10, "leitorId": 3 }
```

Resposta de conflito, com status `409`:

```json
{ "codigo": "EXEMPLAR_EMPRESTADO", "mensagem": "Este exemplar já está emprestado." }
```

O `codigo` serve ao programa, e a `mensagem` serve à pessoa. Com esse combinado, Bia pode construir a tela com respostas simuladas enquanto Caio escreve o servidor.

### O caminho de um pedido

1. A voluntária clica em "Emprestar".
2. A tela verifica se os campos foram preenchidos e envia o pedido.
3. O servidor confere quem está pedindo e se tem permissão.
4. Valida os dados recebidos.
5. Aplica as regras e grava, em uma transação.
6. Responde com o status e o corpo combinados.
7. A tela mostra o resultado.

### O cliente que trata falhas

`fetch` envia o pedido pelo navegador. Um detalhe engana muita gente: ele **não** gera erro para respostas como `409` ou `500`. É preciso verificar `resposta.ok`.

```javascript
async function registrarEmprestimo(exemplarId, leitorId) {
  let resposta;
  try {
    resposta = await fetch("/emprestimos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exemplarId, leitorId }),
    });
  } catch {
    return {
      ok: false,
      mensagem: "Sem conexão. Confira na lista se o empréstimo foi salvo.",
    };
  }

  const corpo = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    return { ok: false, mensagem: corpo?.mensagem ?? "Não foi possível registrar." };
  }
  return { ok: true, emprestimo: corpo };
}
```

A mensagem de conexão é cuidadosa por um motivo: o pedido pode ter chegado e só a **resposta** ter se perdido. Dizer "não foi salvo" seria uma afirmação sem prova.

### O servidor que não confia

Independentemente do framework, a lógica do servidor segue esta ordem:

```javascript
function validarPedido(corpo) {
  const ids = [corpo?.exemplarId, corpo?.leitorId];
  return ids.every((id) => Number.isInteger(id) && id > 0);
}

console.log(validarPedido({ exemplarId: 10, leitorId: 3 }));
console.log(validarPedido({ exemplarId: "10", leitorId: 3 }));
console.log(validarPedido(null));
```

```text
true
false
false
```

Depois da validação de formato vêm as regras de negócio, que dependem do banco. Não misture as duas: "o identificador não é um número" é `400`, e "o exemplar está emprestado" é `409`.

### Cuidados mínimos de segurança

- Use **HTTPS** fora do computador de desenvolvimento.
- Guarde senhas apenas com uma função própria para isso, como Argon2 ou bcrypt, por meio de uma biblioteca confiável. Melhor ainda é usar o login pronto do framework.
- Verifique permissão em cada operação do servidor. Esconder o botão não protege a rota.
- Deixe chaves e senhas em variáveis de ambiente, fora do repositório.
- Devolva somente os campos necessários. A lista de livros não precisa trazer o contato do leitor.
- Não mostre detalhes internos do erro ao usuário. Registre-os no servidor, sem dados pessoais.

### Integrar cedo

Na primeira semana de desenvolvimento, faça uma **fatia vertical**: uma tela simples, uma rota e uma tabela, funcionando juntas no ambiente em que o sistema será usado. Isso revela problemas de rede, versão e hospedagem quando ainda há tempo. Se o local tem internet instável, avalie rodar o servidor na rede local ou manter um registro temporário para lançar depois.

## Erros comuns

### Validar só no navegador

O campo com `required` ajuda a preencher, mas não impede um pedido enviado por fora da página. Repita a validação no servidor.

### Responder 200 para tudo

Um corpo com `"erro": true` e status `200` obriga cada cliente a adivinhar. Use o status adequado e um corpo de erro com formato constante.

### Repetir automaticamente um POST

Se a primeira tentativa gravou e a resposta se perdeu, repetir cria um segundo registro. Consulte a situação antes ou envie um identificador único da operação, para que o servidor reconheça a repetição.

### Deixar a integração para a última semana

Cada metade foi testada com suposições próprias. Combine o contrato, integre uma fatia cedo e mantenha a versão principal sempre funcionando.

## No dia a dia das empresas

**Contrato entre equipes.** Quando o aplicativo e o servidor são feitos por equipes diferentes, a API é documentada e versionada. Trocar o nome de um campo sem aviso quebra versões do aplicativo já instaladas.

**Chave publicada por engano.** Alguém envia uma senha de banco ao repositório. Apagar o arquivo não basta, pois o histórico a preserva. O correto é trocar a senha imediatamente e verificar se houve acesso indevido.
