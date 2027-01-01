---
title: Construção de APIs
summary: Como projetar recursos, status, validação, erros e paginação de uma API HTTP previsível, e prepará-la para publicação.
estimatedMinutes: 60
requires:
  - redes-de-computadores/http
  - programacao-para-web-3/arquiteturas-de-aplicacoes-web
  - programacao-para-web-3/componentes-de-negocio
references:
  - author: HECKLER, Mark
    title: "Spring Boot: up and running: building cloud native Java and Kotlin applications"
    publisher: O'Reilly
    year: 2021
  - author: BROWN, Ethan
    title: "Programação web com Node e Express: Beneficiando-se da Stack JavaScript"
    publisher: Novatec
    year: 2020
---

## Explicação

Compare duas formas de cancelar um pedido em uma API:

```text
GET /cancelarPedido?id=7        →  200 {"ok": false, "msg": "deu erro"}
POST /pedidos/7/cancelamento    →  409 {"title": "Pedido já despachado"}
```

A primeira usa `GET` para alterar dados, e um navegador ou robô que siga o endereço pode cancelar o pedido. Ela também responde 200 para uma falha, e quem monitora a API não percebe o erro. Uma **API** (_application programming interface_) é um contrato: quem a usa não vê seu código, apenas o comportamento. Uma boa API é previsível e segue o que o HTTP já define.

### Recursos e métodos

No estilo **REST**, a API expõe **recursos**, identificados por URLs com substantivos, e os métodos HTTP dizem o que fazer com eles.

| Requisição          | Significado            | Sucesso comum       |
| ------------------- | ---------------------- | ------------------- |
| `GET /tarefas`      | Listar                 | 200                 |
| `GET /tarefas/3`    | Ver uma                | 200                 |
| `POST /tarefas`     | Criar                  | 201, com `Location` |
| `PUT /tarefas/3`    | Substituir por inteiro | 200 ou 204          |
| `PATCH /tarefas/3`  | Alterar parte          | 200 ou 204          |
| `DELETE /tarefas/3` | Remover                | 204                 |

Duas propriedades orientam a escolha. Um método **seguro** não pretende alterar dados: é o caso do `GET`. Um método **idempotente** pode ser repetido com o mesmo efeito final de uma vez só: `GET`, `PUT` e `DELETE` são. Isso importa quando a rede falha. Se a resposta de um `DELETE` se perder, o cliente pode repetir sem medo. Com `POST`, a repetição pode criar dois recursos.

Para criações que não podem duplicar, como pagamentos, uma prática é o cliente enviar uma chave única por tentativa. O servidor guarda a chave com o resultado e, na repetição, devolve o resultado já obtido.

### Status dizem o que aconteceu

- **400**: a requisição está malformada ou inválida. Algumas APIs usam 422 para dados bem formados que violam regras de validação. Escolha uma convenção e mantenha-a.
- **401**: falta autenticação válida.
- **403**: o usuário é conhecido, mas não tem permissão.
- **404**: o recurso não existe.
- **405**: a URL existe, mas não aceita esse método.
- **409**: a operação conflita com o estado atual, como cancelar um pedido despachado.
- **429**: requisições demais em pouco tempo.
- **500**: falha inesperada no servidor.

A família **4xx** diz que o cliente precisa mudar algo. A família **5xx** diz que o problema está do lado do servidor.

### Uma rota completa

Em Express 5:

```javascript
import express from "express";

export function criarApp(servicoDeTarefas) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.post("/tarefas", async (req, res) => {
    const erros = validarTarefa(req.body);
    if (erros.length > 0) {
      return res
        .status(400)
        .type("application/problem+json")
        .json({ title: "Dados inválidos", status: 400, erros });
    }
    const tarefa = await servicoDeTarefas.criar({ titulo: req.body.titulo.trim() });
    res
      .status(201)
      .location(`/tarefas/${tarefa.id}`)
      .json({ id: tarefa.id, titulo: tarefa.titulo });
  });

  app.use((erro, req, res, next) => {
    if (res.headersSent) return next(erro);
    const status = erro.status >= 400 && erro.status < 500 ? erro.status : 500;
    if (status === 500) console.error(erro);
    const title = status === 500 ? "Erro interno" : "Requisição inválida";
    res.status(status).type("application/problem+json").json({ title, status });
  });

  return app;
}

function validarTarefa(corpo) {
  if (typeof corpo?.titulo !== "string" || corpo.titulo.trim() === "") {
    return [{ campo: "titulo", mensagem: "Informe o título" }];
  }
  if (corpo.titulo.length > 120) {
    return [{ campo: "titulo", mensagem: "Use até 120 caracteres" }];
  }
  return [];
}
```

Observe as decisões:

- O corpo tem limite de tamanho, e a validação ocorre antes de qualquer regra.
- O serviço recebe só `titulo`, escolhido explicitamente. Repassar `req.body` inteiro permitiria ao cliente enviar campos como `donoId` ou `aprovada`, falha conhecida como **atribuição em massa** (_mass assignment_).
- A resposta também tem campos escolhidos, e não o objeto interno.
- O erro inesperado é registrado no servidor, e o cliente recebe uma mensagem genérica. Detalhes como o SQL e a pilha de chamadas ajudam um atacante.

Em Spring Boot, a mesma rota usa validação declarativa:

```java
public record NovaTarefa(@NotBlank @Size(max = 120) String titulo) {}

@RestController
@RequestMapping("/tarefas")
public class TarefaController {
    private final ServicoDeTarefas servico;

    public TarefaController(ServicoDeTarefas servico) {
        this.servico = servico;
    }

    @PostMapping
    public ResponseEntity<TarefaResposta> criar(@Valid @RequestBody NovaTarefa nova) {
        TarefaResposta tarefa = servico.criar(nova.titulo());
        return ResponseEntity.created(URI.create("/tarefas/" + tarefa.id())).body(tarefa);
    }
}
```

### Um formato único de erro

Se cada rota inventar seu formato, o cliente precisará tratar todos. A **RFC 9457** define o formato _problem details_, com o tipo `application/problem+json` e campos como `type`, `title`, `status` e `detail`. É permitido acrescentar outros, como a lista `erros` do exemplo. No Spring, a classe `ProblemDetail` representa esse formato.

### Listas: filtro, ordem e página

Toda lista que cresce precisa de paginação desde o início. Acrescentá-la depois quebra quem esperava tudo de uma vez.

```text
GET /tarefas?situacao=aberta&ordem=recentes&limite=20&cursor=eyJpZCI6OTgxfQ
```

A resposta traz os itens e o cursor da próxima página, ou nulo no fim. Defina um `limite` máximo no servidor.

### Evoluir sem quebrar

Acrescentar um campo opcional à resposta costuma ser compatível. Remover ou renomear campos, mudar tipos ou passar a exigir um dado quebra clientes. Quando for inevitável, publique uma nova versão, por exemplo em `/v2`, mantenha a antiga por um prazo anunciado e acompanhe quem ainda a usa.

O contrato pode ser descrito em **OpenAPI**, um formato padronizado que lista rotas, parâmetros e respostas. Dele saem documentação navegável, clientes gerados e testes que comparam a implementação com o contrato.

### Preparar para publicar

- **Configuração pelo ambiente**: porta e endereço do banco variam por ambiente. Segredos vêm de um gerenciador ou são injetados na execução, nunca do repositório.
- **Verificação de saúde**: uma rota que diz se a instância pode receber requisições. No Spring Boot, o Actuator oferece `/actuator/health`.
- **Encerramento gracioso**: ao receber o sinal de parada, deixar de aceitar conexões, terminar as requisições em andamento e fechar o banco.
- **Registros úteis**: método, rota, status, duração e um identificador da requisição, sem senhas nem tokens.
- **HTTPS** em todo o tráfego e limite de requisições nas rotas caras ou sensíveis.

## Erros comuns

### Responder 200 com erro no corpo

Clientes, caches e painéis de monitoramento confiam no status. Um erro com 200 passa por sucesso. Use o status correto e detalhe no corpo.

### Colocar verbos na URL

`/criarTarefa` e `/tarefas/3/excluir` repetem o que o método já diz. Quando a ação não é um CRUD simples, modele-a como recurso: `POST /pedidos/7/cancelamento`.

### Expor a estrutura do banco

Devolver a linha da tabela publica nomes internos e campos sigilosos, e qualquer mudança no banco vira mudança na API. Defina o formato da resposta separadamente.

### Tratar CORS como controle de acesso

O **CORS** diz ao navegador quais outras origens podem ler as respostas. Programas fora do navegador o ignoram. Quem protege os dados é a autenticação com autorização, no servidor.

## No dia a dia das empresas

**Contrato antes do código.** A equipe do aplicativo e a do servidor combinam o contrato em OpenAPI na segunda-feira. O aplicativo avança com respostas simuladas enquanto as rotas são escritas, e a integração traz menos surpresas.

**Campo renomeado.** Alguém troca `valor` por `total` na resposta para "ficar mais claro". O aplicativo instalado nos celulares, que não se atualiza na mesma hora, para de mostrar preços. A equipe volta com o campo antigo e mantém os dois até a versão velha sair de uso.

**Suporte com identificador.** O cliente envia uma captura de tela com "Erro interno, código a81f". Com o identificador, o suporte localiza a requisição exata nos registros, sem que a mensagem tenha revelado detalhes internos.
