---
title: Mudanças estruturais de dados persistentes
summary: Como evoluir o esquema do banco com migrações versionadas, sem perder dados e sem derrubar a aplicação.
estimatedMinutes: 50
requires:
  - programacao-para-web-3/mapeamento-objeto-relacional
references:
  - author: HECKLER, Mark
    title: "Spring Boot: up and running: building cloud native Java and Kotlin applications"
    publisher: O'Reilly
    year: 2021
  - author: LEONARD, Anghel
    title: "Spring Boot Persistence Best Practices: Optimize Java Persistence Performance in Spring Boot Applications"
    publisher: Apress
    year: 2020
---

## Explicação

Você acrescenta o campo `cupom` à classe `Pedido`, cria a coluna no seu banco local e tudo funciona. Um colega baixa o código e recebe o erro "coluna cupom não existe". Em produção acontece o mesmo, só que com clientes esperando. O código está no Git, mas a mudança do banco ficou só na sua máquina.

Código pode ser substituído inteiro a cada versão. O banco não: ele contém dados que precisam sobreviver à mudança. Por isso o **esquema**, a definição de tabelas, colunas e restrições, evolui por passos pequenos e registrados.

### Migrações versionadas

Uma **migração** é um arquivo com a mudança que leva o banco de uma versão à seguinte. Os arquivos ficam no repositório, junto do código, e têm ordem:

```text
V1__criar_pedido.sql
V2__adicionar_cupom.sql
V3__indice_por_cliente.sql
```

Uma ferramenta guarda no próprio banco uma tabela com as migrações já aplicadas. Ao executar, ela compara a tabela com os arquivos e aplica apenas os que faltam. Assim, um banco vazio e um banco que parou na versão 2 chegam ao mesmo ponto.

O núcleo da ideia cabe em poucas linhas:

```javascript
function migrar(banco, migracoes) {
  for (const { versao, aplicar } of migracoes) {
    if (banco.aplicadas.includes(versao)) continue;
    aplicar(banco);
    banco.aplicadas.push(versao);
    console.log(`aplicada ${versao}`);
  }
}

const banco = { aplicadas: ["V1"], colunas: ["id", "total"] };
const migracoes = [
  { versao: "V1", aplicar: (b) => b.colunas.push("id", "total") },
  { versao: "V2", aplicar: (b) => b.colunas.push("cupom") },
];
migrar(banco, migracoes);
migrar(banco, migracoes);
console.log(banco.colunas.join(", "));
```

```text
aplicada V2
id, total, cupom
```

A segunda chamada não fez nada, porque tudo já estava registrado. Ferramentas reais acrescentam proteções: executam cada migração em uma transação quando o banco permite, impedem duas execuções simultâneas e conferem se um arquivo antigo foi alterado.

Em projetos Spring Boot, as ferramentas mais comuns são Flyway e Liquibase. No Node.js, muitos ORMs e construtores de consulta trazem a sua. A regra é a mesma em todas: **migração já aplicada em um ambiente compartilhado não se edita**. Para corrigir, crie outra.

### Por que não deixar o ORM alterar o banco

O Hibernate pode ajustar o esquema na inicialização, conforme `spring.jpa.hibernate.ddl-auto`:

| Valor         | O que faz                                              | Onde usar                     |
| ------------- | ------------------------------------------------------ | ----------------------------- |
| `create-drop` | Cria ao iniciar e apaga ao encerrar                    | Testes descartáveis           |
| `update`      | Tenta acrescentar o que falta                          | No máximo, em protótipo local |
| `validate`    | Só confere se tabelas e colunas batem com as entidades | Junto com migrações           |
| `none`        | Não faz nada                                           | Junto com migrações           |

O modo `update` parece prático, mas não sabe que a coluna `fone` virou `telefone`. Ele cria a nova e deixa a antiga com os dados. Também não preenche valores e não deixa um registro revisável do que mudou. Em produção, use migrações.

### Uma mudança que move dados

A tabela `cliente` tem as colunas `cidade` e `uf`, repetidas em muitas linhas. Você decide criar a tabela `municipio`. São três passos: criar a estrutura, copiar os dados e ligar as tabelas.

```sql
CREATE TABLE municipio (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL,
  uf TEXT NOT NULL,
  UNIQUE (nome, uf)
);

INSERT INTO municipio (nome, uf)
SELECT DISTINCT cidade, uf FROM cliente WHERE cidade IS NOT NULL AND uf IS NOT NULL;

ALTER TABLE cliente ADD COLUMN municipio_id INTEGER REFERENCES municipio (id);

UPDATE cliente
SET municipio_id = (
  SELECT m.id FROM municipio m WHERE m.nome = cliente.cidade AND m.uf = cliente.uf
);
```

O exemplo usa SQLite, como os exercícios, em que `INTEGER PRIMARY KEY` já gera o número. No PostgreSQL, escreva `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY`.

O preenchimento de dados antigos em uma estrutura nova se chama **backfill**. Note o que a migração não faz: apagar `cidade` e `uf`. Primeiro confira o resultado, por exemplo contando clientes com cidade preenchida e `municipio_id` nulo. Só depois remova, em outra migração.

Antes de escrever o backfill, examine os dados reais. "Joao Pessoa" e "João Pessoa" gerariam dois municípios.

### Expandir e contrair

Durante a publicação de uma versão, é comum que instâncias antigas e novas rodem ao mesmo tempo por alguns minutos. Se a migração renomear `fone` para `telefone`, as instâncias antigas passam a falhar na hora. E, se for preciso voltar à versão anterior, ela não encontrará a coluna.

O padrão **expandir e contrair** divide a mudança em etapas nas quais o banco sempre serve à versão atual e à anterior:

1. **Expandir**: criar `telefone`, aceitando nulo. O código antigo nem percebe.
2. **Gravar nos dois lugares**: publicar uma versão que grava em `fone` e `telefone` e ainda lê de `fone`.
3. **Preencher**: copiar os valores antigos, em lotes se a tabela for grande.
4. **Trocar a leitura**: publicar uma versão que lê de `telefone`. Ela continua gravando nos dois lugares, para que ainda seja possível voltar.
5. **Contrair**: parar de gravar em `fone` e, quando nenhuma versão em uso depender dela, remover a coluna.

São mais passos, mas cada um pode ser publicado e desfeito separadamente. Em um sistema interno que pode parar por dez minutos à noite, uma mudança direta com aviso prévio é uma escolha legítima.

### O que pode travar ou falhar

- **`NOT NULL` em tabela com dados**: no PostgreSQL e no SQLite, uma coluna obrigatória sem valor padrão é recusada, porque as linhas existentes não teriam o que colocar nela. O MySQL aceita e preenche as linhas antigas com texto vazio ou zero, o que esconde a falta do dado. Dê um padrão, ou crie aceitando nulo, preencha e só então imponha a restrição.
- **Bloqueios**: alterações de estrutura podem bloquear a tabela. Em tabelas grandes, consulte a documentação do seu banco. No PostgreSQL, por exemplo, `CREATE INDEX CONCURRENTLY` cria o índice sem impedir gravações, e não pode rodar dentro de um bloco de transação.
- **Restrições novas**: um `UNIQUE` falha se já houver repetição. Procure as repetições antes.

### E se der errado?

Algumas ferramentas aceitam uma migração de volta (_down_). Ela funciona para mudanças de estrutura, como remover uma coluna recém-criada, mas não recupera dados apagados. Por isso, a prática mais segura é **corrigir para a frente**, com uma nova migração, e ter backup recente e com restauração testada antes de qualquer remoção.

## Erros comuns

### Editar uma migração já aplicada

Você corrige um tipo em `V2` depois que ela rodou em produção. Lá ela não roda de novo, e os ambientes ficam diferentes. Ferramentas que conferem o conteúdo recusam a execução. Crie `V4` com a correção.

### Mudar o banco à mão em produção

Um `ALTER TABLE` digitado direto resolve o problema do dia, mas os outros ambientes não o recebem, e a próxima migração pode falhar por encontrar a coluna criada. Toda mudança passa pelo repositório.

### Usar as entidades dentro da migração

Uma migração que chama a classe `Cliente` do sistema funciona hoje. Daqui a um ano, a classe terá outros campos, e montar um banco do zero vai quebrar. Escreva a migração em SQL ou com estruturas próprias dela, que não mudam.

### Apagar na mesma entrega em que cria

Remover a coluna antiga junto com a criação da nova elimina a chance de voltar atrás. Separe a remoção em uma entrega posterior.

## No dia a dia das empresas

**Publicação automatizada.** O processo de entrega aplica as migrações em um banco de homologação com volume parecido com o real antes de chegar à produção. Uma migração que levaria uma hora é descoberta ali, e não com clientes on-line.

**Dois desenvolvedores, mesma versão.** Duas pessoas criam `V12` em ramos diferentes. O conflito aparece na integração, e uma delas renumera a sua. Algumas equipes usam data e hora no nome do arquivo para diminuir esses choques.

**Restrição que revela dados ruins.** Ao criar um `UNIQUE` em e-mail, a migração falha na homologação porque há cadastros repetidos. A equipe combina com o suporte como unificar os cadastros antes de impor a regra.
