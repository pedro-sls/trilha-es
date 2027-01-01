---
title: Armazenamento em cache
summary: Quando guardar resultados para reutilizar, como expirar e invalidar as cópias e quais dados não podem ir para um cache compartilhado.
estimatedMinutes: 50
requires:
  - programacao-para-web-3/apis-e-linguagens-para-consultas
references:
  - author: CASCIARO, Mario; MAMMINO, Luciano
    title: "Node.js design patterns: design and implement production-grade Node.js applications using proven patterns and techniques"
    publisher: Packt Publishing
    year: 2020
  - author: LEONARD, Anghel
    title: "Spring Boot Persistence Best Practices: Optimize Java Persistence Performance in Spring Boot Applications"
    publisher: Apress
    year: 2020
---

## Explicação

A página inicial de uma loja mostra as categorias do catálogo. A consulta leva 80 ms, e o resultado muda uma ou duas vezes por semana. Com 200 visitas por segundo, o banco responde à mesma pergunta 200 vezes por segundo, sempre com a mesma resposta. Guardar essa resposta por algum tempo elimina quase todo o trabalho.

**Cache** é uma cópia de um dado, guardada em um lugar mais rápido ou mais próximo de quem usa. Encontrar o dado na cópia é um **acerto** (_hit_), e não encontrar é uma **falha** (_miss_). A **taxa de acerto** é a proporção de acertos entre todas as consultas ao cache.

O preço é sempre o mesmo: a cópia pode estar desatualizada. Antes de criar um cache, responda por quanto tempo o negócio aceita um valor velho. Para categorias, dez minutos. Para o saldo usado em uma transferência, nem um segundo.

### Vale a pena?

O tempo médio ajuda a decidir. Com taxa de acerto de 90%, 2 ms para ler do cache e 80 ms para consultar o banco, e somando os dois tempos em caso de falha:

$$
0{,}9 \times 2 + 0{,}1 \times (2 + 80) = 10 \text{ ms}
$$

Com taxa de acerto de 5%, a conta dá 78 ms: quase nenhum ganho, com toda a complexidade. O cache compensa para dados muito lidos, pouco alterados e caros de obter. E, antes dele, confira se não falta apenas um índice na consulta.

### Cache ao lado (cache-aside)

É a estratégia mais comum. A aplicação procura no cache, e, em caso de falha, consulta a fonte e guarda o resultado:

```javascript
function criarCache(ttl, agora) {
  const entradas = new Map();
  return {
    async obter(chave, carregar) {
      const entrada = entradas.get(chave);
      if (entrada && agora() < entrada.expiraEm) return entrada.valor;
      const valor = await carregar();
      entradas.set(chave, { valor, expiraEm: agora() + ttl });
      return valor;
    },
    invalidar(chave) {
      entradas.delete(chave);
    },
  };
}

let instante = 0;
const cache = criarCache(1000, () => instante);
const consultar = async () => {
  console.log("consultou o banco");
  return ["Livros", "Jogos"];
};
await cache.obter("categorias", consultar);
await cache.obter("categorias", consultar);
instante = 1500;
await cache.obter("categorias", consultar);
```

```text
consultou o banco
consultou o banco
```

Foram três leituras e duas consultas. A segunda leitura foi um acerto. A terceira ocorreu depois do **TTL** (_time to live_), o prazo de validade da entrada. O relógio é recebido como parâmetro para que o teste não precise esperar.

Um cache em memória também precisa de limite de tamanho, senão cresce até esgotar a memória. Uma política usual é a **LRU** (_least recently used_), que descarta a entrada há mais tempo sem uso.

### Expirar e invalidar

O TTL limita por quanto tempo o dado pode ficar velho. Para refletir mudanças antes disso, **invalide**: apague a entrada quando o dado mudar.

```javascript
async function renomearCategoria(id, nome) {
  await repositorio.renomear(id, nome);
  cache.invalidar("categorias");
}
```

A ordem importa. Se a entrada fosse apagada antes da gravação, outra requisição poderia ler o valor antigo do banco e colocá-lo de volta no cache. Apagar depois de confirmar a transação reduz muito essa janela, mas não a elimina: uma leitura iniciada antes da mudança ainda pode terminar depois da invalidação. Por isso, mantenha um TTL mesmo quando houver invalidação.

A **chave** deve conter tudo o que muda a resposta. Se o preço depende da região, a chave é `preco:{produto}:{regiao}`. Uma chave incompleta entrega a resposta de uma pessoa para outra.

### Onde o cache pode ficar

| Lugar                                    | Alcance                 | Cuidado                                        |
| ---------------------------------------- | ----------------------- | ---------------------------------------------- |
| Navegador                                | Um usuário              | Você não consegue apagar a cópia à distância   |
| CDN ou proxy                             | Todos os usuários       | Nunca guardar respostas pessoais               |
| Memória do processo                      | Uma instância           | Instâncias podem ter valores diferentes        |
| Cache compartilhado (Redis, por exemplo) | Todas as instâncias     | Mais um serviço para operar, e que pode falhar |
| Contexto de persistência                 | Uma transação, em geral | É o cache de primeiro nível da JPA             |

A JPA ainda prevê um **cache de segundo nível**, opcional, compartilhado entre contextos. Ele serve a entidades muito lidas e raramente alteradas. Se outro sistema alterar o banco diretamente, o cache não ficará sabendo.

No Spring, com `@EnableCaching` na configuração, anotações aplicam o cache ao lado sem código manual:

```java
@Cacheable("categorias")
public List<CategoriaDto> listar() {
    return repositorio.listar();
}

@CacheEvict(cacheNames = "categorias", allEntries = true)
public void renomear(Long id, String nome) {
    repositorio.renomear(id, nome);
}
```

O TTL não é definido nessas anotações, e sim na configuração do provedor de cache.

### Cache HTTP

O servidor orienta navegadores e intermediários pelo cabeçalho `Cache-Control`:

- `public, max-age=600`: qualquer cache pode reutilizar por 600 segundos.
- `private, max-age=60`: só o navegador do usuário pode guardar.
- `no-cache`: pode guardar, mas precisa confirmar com o servidor antes de cada uso.
- `no-store`: não guardar.

A confirmação usa o **ETag**, um identificador da versão do conteúdo. O navegador envia o valor que tem em `If-None-Match`. Se nada mudou, o servidor responde `304 Not Modified`, sem corpo.

Arquivos com o conteúdo refletido no nome, como `app.3f9a1c.js`, podem ter validade longa, já que uma nova versão terá outro nome.

### Quando a entrada mais popular expira

No instante em que uma chave muito acessada expira, centenas de requisições falham juntas e todas consultam o banco. É a **debandada** (_cache stampede_). Uma defesa é fazer com que as requisições simultâneas à mesma chave compartilhem uma única busca, guardando a promessa em andamento. Outra é somar uma variação aleatória ao TTL, para que muitas chaves criadas juntas não expirem no mesmo segundo.

## Erros comuns

### Confundir no-cache com no-store

`no-cache` permite guardar e exige revalidação. Para um extrato bancário, que não deve ficar armazenado, use `no-store`.

### Tratar um valor vazio como falha

```javascript
if (cache.get(chave)) return cache.get(chave);
```

Se o valor guardado for `0`, `false` ou `null`, cada leitura volta ao banco. Verifique a existência da entrada, e não o valor dela.

### Guardar dado pessoal em chave comum

Guardar a resposta de `/minha-conta` com a chave `minha-conta` mostra os dados do primeiro usuário a todos. Inclua a identidade do usuário na chave e marque a resposta HTTP como `private` ou `no-store`.

### Fazer o sistema depender do cache

Se o cache cair e a aplicação parar junto, ele virou um ponto único de falha. Uma cópia pode ser perdida a qualquer momento. Trate o erro, consulte a fonte e verifique se o banco suporta a carga nessa situação.

## No dia a dia das empresas

**Campanha de vendas.** Antes de uma promoção, a equipe coloca em cache a vitrine e os textos, que são iguais para todos. O estoque exibido pode atrasar alguns segundos, mas a conferência na hora da compra é feita direto no banco.

**"Já alterei e não mudou".** O suporte recebe reclamações de que o preço antigo ainda aparece. Com duas instâncias e cache na memória de cada uma, a invalidação só atingiu a que recebeu a alteração. A equipe passa para um cache compartilhado e documenta o prazo máximo de atraso.

**Medir antes e depois.** O painel acompanha taxa de acerto e tempo de resposta por chave. Um cache com 8% de acertos é removido, porque só acrescentava código e risco.
