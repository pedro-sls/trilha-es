---
title: Componentes de negócio
summary: Como concentrar regras em componentes coesos, com dependências explícitas, sem estado compartilhado e fáceis de testar.
estimatedMinutes: 50
requires:
  - programacao-orientada-a-objetos/interface
  - programacao-para-web-3/arquiteturas-de-aplicacoes-web
references:
  - author: HECKLER, Mark
    title: "Spring Boot: up and running: building cloud native Java and Kotlin applications"
    publisher: O'Reilly
    year: 2021
  - author: CASCIARO, Mario; MAMMINO, Luciano
    title: "Node.js design patterns: design and implement production-grade Node.js applications using proven patterns and techniques"
    publisher: Packt Publishing
    year: 2020
---

## Explicação

"Um pedido pode ser cancelado até o despacho. Se já foi pago, o valor é estornado, o estoque volta e o cliente é avisado." Essa frase é uma regra da empresa. Ela existiria mesmo que o sistema fosse feito em outra linguagem ou que os pedidos fossem anotados em papel. Um **componente de negócio** é a parte do código que guarda e executa regras assim, com uma interface clara para quem o usa e sem depender de detalhes como HTTP, SQL ou o fornecedor de pagamento.

### Onde cada regra mora

Nem toda regra vai para o mesmo lugar. Uma divisão útil:

- **Na entidade**, quando a regra depende só dos dados dela. "Pedido despachado não pode ser cancelado" é uma regra do pedido.
- **No serviço**, quando é preciso coordenar várias partes: carregar o pedido, estornar, devolver o estoque, gravar.
- **No controlador**, nenhuma regra de negócio. Ele verifica o formato da entrada e traduz resultados.

```javascript
class RegraVioladaError extends Error {}

class Pedido {
  #status;

  constructor(id, status) {
    this.id = id;
    this.#status = status;
  }

  get status() {
    return this.#status;
  }

  cancelar() {
    if (this.#status === "despachado")
      throw new RegraVioladaError("Pedido já despachado");
    if (this.#status === "cancelado")
      throw new RegraVioladaError("Pedido já cancelado");
    const precisaEstornar = this.#status === "pago";
    this.#status = "cancelado";
    return { precisaEstornar };
  }
}

const pedido = new Pedido(7, "pago");
console.log(pedido.cancelar().precisaEstornar, pedido.status);
```

```text
true cancelado
```

O campo `#status` é privado. Ninguém consegue escrever `pedido.status = "cancelado"` e pular a verificação. O oposto disso é o **modelo anêmico**: entidades só com dados e acessos livres, e a mesma regra repetida em cada serviço que as altera.

### O serviço coordena

O serviço recebe suas dependências pelo construtor:

```javascript
class ServicoDeCancelamento {
  constructor({ pedidos, estoque, estornos }) {
    this.pedidos = pedidos;
    this.estoque = estoque;
    this.estornos = estornos;
  }

  async cancelar(pedidoId) {
    const pedido = await this.pedidos.buscar(pedidoId);
    if (!pedido) throw new RegraVioladaError("Pedido não encontrado");
    const { precisaEstornar } = pedido.cancelar();
    await this.estoque.devolver(pedidoId);
    if (precisaEstornar) await this.estornos.solicitar(pedidoId);
    await this.pedidos.salvar(pedido);
  }
}
```

Leia o método em voz alta: ele conta a mesma história da regra. Para que o estoque e o pedido sejam gravados juntos, é preciso uma transação, assunto do próximo tópico. O estorno, feito por outra empresa, não entra nela, e lá você verá como tratar esse caso.

`estornos` é uma **porta**: o serviço define de que operação precisa (`solicitar`), e um **adaptador** a implementa com o fornecedor contratado. Trocar de fornecedor significa escrever outro adaptador, sem tocar na regra.

### Contêiner de componentes

Alguém precisa criar os objetos e ligá-los. Em aplicações Node.js pequenas, isso é feito à mão em um arquivo de montagem. No Spring, quem faz é o **contêiner**: ele encontra as classes anotadas, cria as instâncias (chamadas de _beans_) e entrega as dependências.

```java
@Service
public class ServicoDeCancelamento {
    private final PedidoRepository pedidos;
    private final Estornos estornos;

    public ServicoDeCancelamento(PedidoRepository pedidos, Estornos estornos) {
        this.pedidos = pedidos;
        this.estornos = estornos;
    }
}
```

`Estornos` é uma interface, e o contêiner injeta a classe que a implementa. A injeção pelo construtor tem vantagens sobre a injeção em campos: a dependência fica visível, o campo pode ser `final`, e um teste cria o objeto com `new`, sem subir o framework.

Além de criar objetos, o contêiner pode envolver as chamadas com serviços técnicos, como transações, segurança e cache. A ideia vem de antes do Spring: no Java corporativo, os _session beans_ da especificação EJB são componentes de negócio administrados por um contêiner. Podem ser sem estado (_stateless_), com estado por cliente (_stateful_) ou de instância única (_singleton_).

### Componentes compartilhados não guardam dados da requisição

Por padrão, o contêiner do Spring cria **uma** instância de cada componente, usada por todas as requisições ao mesmo tempo. Em Node.js, um serviço criado na inicialização também é um só. Veja o que ocorre quando ele guarda algo da operação em um campo:

```javascript
const esperar = () => new Promise((resolve) => setTimeout(resolve, 0));

class ServicoComDefeito {
  async saudar(nome) {
    this.nome = nome;
    await esperar();
    return `Olá, ${this.nome}`;
  }
}

const servico = new ServicoComDefeito();
const respostas = await Promise.all([servico.saudar("Ana"), servico.saudar("Bruno")]);
console.log(respostas.join(" | "));
```

```text
Olá, Bruno | Olá, Bruno
```

Durante a espera da primeira chamada, a segunda sobrescreveu o campo. Ana recebeu a resposta de Bruno. Com dados reais, isso é vazamento de informação. Use parâmetros e variáveis locais para o que pertence à operação, e campos só para dependências e configuração que não mudam.

### Avisar sem acoplar: eventos

O cancelamento agora precisa avisar o cliente, atualizar o painel e informar o parceiro de entrega. Se o serviço chamar os três, ele conhecerá partes que nada têm a ver com a regra. Uma alternativa é publicar um **evento de domínio**, como `PedidoCancelado`, e deixar cada interessado reagir. O serviço fica mais simples, e em troca o fluxo fica menos visível no código: é preciso procurar quem escuta. Use eventos para consequências secundárias e chamadas diretas para o que é parte da regra.

### Testando a regra

Como as dependências chegam de fora, o teste usa versões simples em memória. Teste os casos do negócio: pedido pago gera estorno, pedido aberto não gera, pedido despachado é recusado e nada é gravado. Esses testes rodam em milissegundos porque não há banco nem servidor.

## Erros comuns

### Guardar dados da operação em campos do serviço

É o defeito do exemplo acima. Ele raramente aparece com um usuário só e surge em produção, de forma intermitente. Passe os dados por parâmetro.

### Criar a dependência dentro do método

```javascript
async function cancelar(id) {
  const estornos = new EstornoDoFornecedor();
  await estornos.solicitar(id);
}
```

Todo teste desse método chamaria o fornecedor real. Receba a dependência pelo construtor.

### Acumular tudo em um "serviço de pedidos" gigante

Uma classe com quarenta métodos e quinze dependências é difícil de entender e de alterar. Separe por caso de uso ou por assunto. O número de parâmetros do construtor é um bom sinal: muitos indicam responsabilidades demais.

### Criar interface para tudo

Uma interface com uma única implementação, sem fronteira externa e sem necessidade em testes, só acrescenta um arquivo. Reserve as portas para o que varia ou está fora do sistema: pagamento, e-mail, relógio.

## No dia a dia das empresas

**Troca de fornecedor.** A empresa muda o serviço de envio de SMS. Como só o adaptador conhecia o fornecedor, a alteração se resume a uma classe nova e uma linha na configuração.

**Regra em dois lugares.** O aplicativo permite cancelar pedidos que o site recusa. Cada equipe tinha escrito sua verificação. A regra vai para a entidade, e os dois canais passam a usar o mesmo serviço.

**Data que muda o resultado.** Um teste de "cupom vencido" começa a falhar na virada do ano, porque o código consulta o relógio da máquina. A equipe passa a injetar o relógio e fixa a data nos testes.
