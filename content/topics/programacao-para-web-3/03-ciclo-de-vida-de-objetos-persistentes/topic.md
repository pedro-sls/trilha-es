---
title: Conceitos e ciclo de vida de objetos persistentes
summary: Os estados de uma entidade, o papel do contexto de persistência e em que momento o SQL realmente é enviado.
estimatedMinutes: 55
requires:
  - programacao-para-web-3/mapeamento-objeto-relacional
references:
  - author: KEITH, Mike; SCHINCARIOL, Merrick; KEITH, Jeremy
    title: "Pro JPA 2: mastering the Java Persistence API"
    publisher: Apress
    year: 2009
  - author: LEONARD, Anghel
    title: "Spring Boot Persistence Best Practices: Optimize Java Persistence Performance in Spring Boot Applications"
    publisher: Apress
    year: 2020
---

## Explicação

Observe este método Java. Ele muda o preço de um produto e não chama nenhum "salvar":

```java
@Transactional
public void reajustar(Long id, BigDecimal novoPreco) {
    Produto produto = em.find(Produto.class, id);
    produto.setPreco(novoPreco);
}
```

O preço é gravado no banco. Agora, este outro muda o objeto e nada é gravado:

```java
Produto produto = new Produto("Caneta");
produto.setPreco(new BigDecimal("2.50"));
```

A diferença não está no método `setPreco`. Está na relação de cada objeto com o **contexto de persistência**, o conjunto de objetos que a biblioteca está acompanhando naquele momento. Um **objeto persistente** é aquele cujo estado sobrevive ao fim do programa porque corresponde a dados gravados. Entender quando um objeto entra e sai desse conjunto evita a maior parte das surpresas com ORM.

### O contexto de persistência

Na JPA, o `EntityManager` é o objeto que dá acesso ao contexto. Em uma aplicação Web, um arranjo comum é um contexto por transação: ele nasce quando a operação começa e termina com ela. O contexto cumpre três funções:

- **Mapa de identidade**: dentro do contexto, uma linha do banco corresponde a um único objeto. Buscar o produto 7 duas vezes com `find` devolve a mesma referência, e a segunda busca nem vai ao banco.
- **Detecção de mudanças** (_dirty checking_): ele percebe quais objetos foram alterados desde que foram carregados.
- **Escrita adiada**: os comandos SQL são acumulados e enviados mais tarde.

### Os quatro estados

| Estado                  | Está no contexto? | Significado                                      |
| ----------------------- | ----------------- | ------------------------------------------------ |
| Novo (transiente)       | Não               | Criado com `new`, sem ligação com o banco        |
| Gerenciado              | Sim               | Acompanhado, mudanças serão gravadas             |
| Desanexado (_detached_) | Não               | Tem identidade no banco, mas ninguém o acompanha |
| Removido                | Sim               | Marcado para exclusão                            |

As operações movem o objeto entre os estados:

```text
new ──persist──> gerenciado ──remove──> removido
                  ^      │
     find/consulta│      │ fim do contexto, clear, detach
                  │      v
                merge ← desanexado
```

- `persist(obj)` torna gerenciado um objeto novo.
- `find` e as consultas de entidades devolvem objetos já gerenciados.
- `remove(obj)` marca um objeto gerenciado para exclusão.
- `detach(obj)`, `clear()` ou o fim do contexto desanexam.
- `merge(obj)` copia o estado do objeto recebido para um objeto gerenciado e **devolve o gerenciado**. O objeto que você passou continua como estava.

Agora o começo do tópico tem explicação. No primeiro trecho, `find` devolveu um objeto gerenciado, e a mudança foi detectada. No segundo, o objeto era novo e ninguém o acompanhava.

### Quando o SQL é enviado: flush

**Flush** é a sincronização do contexto com o banco: as mudanças acumuladas viram `INSERT`, `UPDATE` e `DELETE`. No modo padrão, ele acontece antes da confirmação da transação e também antes de uma consulta que possa ser afetada pelas mudanças pendentes. Você pode forçá-lo com `em.flush()`.

Flush não é commit. Depois do flush, os comandos já foram executados no banco, mas a transação ainda pode ser desfeita. Só o **commit** torna as mudanças definitivas.

Há um detalhe com chaves geradas. Se o banco gera o identificador durante o `INSERT` (estratégia `IDENTITY`), o Hibernate precisa executar a inserção já no `persist` para descobrir o valor. Com uma sequência, ele pode obter o próximo número e adiar o `INSERT`.

### Uma versão em miniatura

Em JavaScript, um contexto reduzido a poucas linhas mostra que não há mágica. Ele guarda, para cada objeto, uma fotografia do estado carregado:

```javascript
class Contexto {
  constructor(tabela) {
    this.tabela = tabela;
    this.gerenciados = new Map();
  }

  buscar(id) {
    if (this.gerenciados.has(id)) return this.gerenciados.get(id).objeto;
    const linha = this.tabela.get(id);
    if (!linha) return null;
    const objeto = { ...linha };
    this.gerenciados.set(id, { objeto, original: { ...linha } });
    return objeto;
  }

  sincronizar() {
    for (const [id, { objeto, original }] of this.gerenciados) {
      const mudou = Object.keys(objeto).some(
        (campo) => objeto[campo] !== original[campo],
      );
      if (!mudou) continue;
      this.tabela.set(id, { ...objeto });
      this.gerenciados.set(id, { objeto, original: { ...objeto } });
      console.log(`UPDATE ${id}`);
    }
  }
}

const tabela = new Map([
  [1, { id: 1, nome: "Caneta", preco: 2 }],
  [2, { id: 2, nome: "Lápis", preco: 1 }],
]);
const contexto = new Contexto(tabela);
const caneta = contexto.buscar(1);
contexto.buscar(2);
caneta.preco = 3;
console.log(caneta === contexto.buscar(1), tabela.get(1).preco);
contexto.sincronizar();
console.log(tabela.get(1).preco);
```

```text
true 2
UPDATE 1
3
```

O lápis foi carregado, não mudou e não gerou comando. A tabela só recebeu o novo preço na sincronização.

### Desanexados em aplicações Web

Uma tela de edição usa duas requisições: uma mostra o formulário, outra recebe os dados. O contexto da primeira já acabou quando a segunda chega. Há dois caminhos para gravar:

```java
@Transactional
public void renomear(Long id, String novoNome) {
    Produto produto = em.find(Produto.class, id);
    if (produto == null) throw new ProdutoNaoEncontrado(id);
    produto.setNome(novoNome);
}
```

Nesse primeiro caminho, você busca a entidade e altera só o que a operação permite. O segundo é montar um `Produto` com os dados recebidos e chamar `merge`. Ele copia **todos** os campos persistentes: o que não veio no formulário é copiado como nulo e apaga o valor do banco. Por isso, prefira buscar e alterar.

No Spring Data JPA, `repository.save(obj)` escolhe entre `persist`, para objetos que considera novos, e `merge`, para os demais. Em um objeto já gerenciado, a chamada não é necessária para que a mudança seja gravada.

### Igualdade entre entidades

Dentro de um contexto, `==` funciona para objetos da mesma linha. Entre contextos diferentes, a mesma linha vira dois objetos. Se você comparar entidades ou colocá-las em um `Set`, precisa definir `equals` e `hashCode`. O identificador gerado é nulo antes da gravação, então um `hashCode` baseado nele muda depois do `persist`, e o objeto "some" do `Set`. Uma chave natural imutável, como um código de barras, é a opção mais simples quando existe.

## Erros comuns

### Ignorar o retorno de merge

```java
em.merge(produto);
produto.setPreco(novoPreco);
```

A segunda linha altera o objeto desanexado, e a mudança se perde. O correto é `Produto gerenciado = em.merge(produto);` e trabalhar com `gerenciado`.

### Acessar uma lista preguiçosa depois do fim do contexto

O serviço devolve um pedido, o contexto se encerra e o controlador acessa `pedido.getItens()`. No Hibernate, o resultado é uma `LazyInitializationException`, porque não há mais contexto para fazer a busca. Carregue os itens na consulta do serviço e devolva um DTO pronto.

No Spring Boot, a opção `spring.jpa.open-in-view`, ligada por padrão, mantém o contexto aberto até o fim da requisição. A exceção então não aparece, mas as buscas passam a acontecer fora do serviço, sem aviso. A recomendação continua a mesma.

### Alterar um objeto gerenciado "só para exibir"

Trocar o nome do cliente por letras maiúsculas para montar um relatório, dentro de uma transação, grava o nome em maiúsculas no banco. Faça a formatação em outro objeto.

### Processar milhares de objetos em um só contexto

Cada objeto carregado fica na memória junto com a cópia usada na comparação, e cada flush verifica todos. Em importações, sincronize e limpe em lotes, com `flush()` seguido de `clear()`.

## No dia a dia das empresas

**O campo que some.** Usuários editam o telefone e o CPF do cadastro desaparece. O formulário não envia o CPF, e o código faz `merge` do objeto recebido. A correção é buscar o cadastro e alterar apenas o telefone.

**Importação que trava.** Uma carga de catálogo começa rápida e fica cada vez mais lenta, até faltar memória. O contexto acumula tudo o que já foi gravado. A equipe passa a processar em lotes, limpando o contexto a cada um.

**O UPDATE misterioso.** O registro do banco mostra atualizações em uma rotina que só deveria ler. Alguém ajustava valores nos objetos carregados para exibição. O caso vira exemplo na revisão de código sobre entidades gerenciadas.
