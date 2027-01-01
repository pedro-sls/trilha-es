---
title: Noções de persistência de objetos
summary: Como fazer os dados dos objetos sobreviverem ao fim do programa, com arquivos, repositórios e bancos de dados relacionais.
estimatedMinutes: 60
requires:
  - banco-de-dados-1/consultas-simples
  - introducao-a-programacao/arquivos
  - programacao-orientada-a-objetos/colecoes
  - programacao-orientada-a-objetos/excecoes
  - programacao-orientada-a-objetos/interface-funcional
references:
  - author: DEITEL, Paul; DEITEL, Harvey
    title: "Java: como programar"
    publisher: Pearson
    year: 2010
  - author: SIERRA, Kathy; BATES, Bert
    title: "Use a cabeça: Java"
    publisher: Alta Books
    year: 2007
  - author: SANTOS, Ciro Meneses
    title: Desenvolvimento de aplicações comerciais com JAVA e NetBeans
    publisher: Ciência Moderna
    year: 2010
---

## Explicação

Seu programa de contatos funciona: cadastra, busca, ordena. Você o fecha, abre de novo, e a lista está vazia. Os objetos vivem na memória do processo e somem com ele.

**Persistir** um objeto é guardar o estado dele em um meio que sobrevive ao programa, como um arquivo ou um banco de dados, de modo que seja possível reconstruí-lo depois.

### O objeto não vai inteiro

O que se grava são os valores dos atributos, e não os métodos nem as referências. Uma referência indica um lugar na memória daquela execução, e não significa nada na seguinte. Por isso surgem três perguntas:

1. **Formato**: como transformar os atributos em texto, bytes ou linhas de uma tabela? Essa conversão se chama **serialização**, e o caminho de volta, **desserialização**.
2. **Identidade**: como saber que o contato lido hoje é o mesmo gravado ontem? É preciso um identificador que faça parte dos dados, como um código.
3. **Ligações**: se um pedido aponta para um cliente, o que gravar? Em geral, o identificador do cliente.

### Um repositório em arquivo de texto

O exemplo grava um contato por linha, com os campos separados por ponto e vírgula. A classe que sabe fazer isso é um **repositório**: oferece `salvar` e `carregar` e esconde onde os dados ficam.

```java
// Contatos.java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Contatos {
    public static void main(String[] args) throws IOException {
        Repositorio repositorio = new RepositorioEmArquivo(Path.of("contatos.txt"));
        repositorio.salvar(List.of(new Contato(1, "Ana"), new Contato(2, "Rui")));

        List<Contato> lidos = repositorio.carregar();
        System.out.println(lidos.size() + " contatos");
        System.out.println(lidos.get(1));
    }
}

record Contato(int id, String nome) {}

interface Repositorio {
    void salvar(List<Contato> contatos) throws IOException;

    List<Contato> carregar() throws IOException;
}

class RepositorioEmArquivo implements Repositorio {
    private final Path arquivo;

    RepositorioEmArquivo(Path arquivo) {
        this.arquivo = arquivo;
    }

    @Override
    public void salvar(List<Contato> contatos) throws IOException {
        List<String> linhas = contatos.stream()
                .map(contato -> contato.id() + ";" + contato.nome())
                .toList();
        Files.write(arquivo, linhas);
    }

    @Override
    public List<Contato> carregar() throws IOException {
        if (Files.notExists(arquivo)) {
            return List.of();
        }
        return Files.readAllLines(arquivo).stream()
                .map(linha -> linha.split(";", 2))
                .map(partes -> new Contato(Integer.parseInt(partes[0]), partes[1]))
                .toList();
    }
}
```

Saída:

```text
2 contatos
Contato[id=2, nome=Rui]
```

O arquivo `contatos.txt` ficou assim:

```text
1;Ana
2;Rui
```

Observe as decisões:

- Na primeira execução, o arquivo não existe. Isso não é um defeito, e `carregar` devolve uma lista vazia. Outras falhas de leitura continuam aparecendo como `IOException`.
- `split(";", 2)` divide no máximo em duas partes, e um nome com ponto e vírgula não quebra a leitura. Já um nome com quebra de linha quebraria. Formatos prontos, como **JSON**, tratam esses casos, e em projetos reais usa-se uma biblioteca para eles.
- O objeto lido é **igual** ao gravado, mas não é o mesmo objeto. A identidade vem do `id`.

A interface `Repositorio` separa a regra do armazenamento. O restante do programa não sabe que existe um arquivo, e a troca por um banco de dados exige só outra implementação. Em Java, classes com esse papel também são chamadas de **DAO**, de _data access object_.

### Por que um banco de dados

O arquivo é regravado inteiro a cada mudança. Dois programas gravando ao mesmo tempo podem apagar o trabalho um do outro, e uma queda de energia no meio pode deixar o arquivo pela metade. Um **sistema gerenciador de banco de dados** cuida disso: busca sem ler tudo, controla acessos simultâneos e agrupa alterações em **transações**, que valem por inteiro ou não valem.

Em um banco relacional, os dados ficam em tabelas:

| Objetos                   | Tabelas                                    |
| ------------------------- | ------------------------------------------ |
| Classe                    | Tabela                                     |
| Objeto                    | Linha                                      |
| Atributo                  | Coluna                                     |
| Identificador             | Chave primária                             |
| Referência a outro objeto | Chave estrangeira                          |
| Lista de objetos          | Linhas de outra tabela que apontam para cá |
| Herança                   | Não há equivalente direto                  |

As duas representações não se encaixam perfeitamente. Essa diferença é conhecida como **incompatibilidade objeto-relacional**.

### Java conversando com o banco: JDBC

**JDBC** é o conjunto de interfaces do pacote `java.sql` para acessar bancos relacionais. Cada banco fornece um **driver**, biblioteca que implementa essas interfaces. O método abaixo grava um contato:

```java
void inserir(Contato contato) throws SQLException {
    String sql = "INSERT INTO contato (id, nome) VALUES (?, ?)";
    try (Connection conexao = DriverManager.getConnection(url);
            PreparedStatement comando = conexao.prepareStatement(sql)) {
        comando.setInt(1, contato.id());
        comando.setString(2, contato.nome());
        comando.executeUpdate();
    }
}
```

As interrogações são parâmetros, preenchidos por `setInt` e `setString`, com posições contadas a partir de 1. O try com recursos fecha o comando e a conexão, mesmo se houver erro. Em uma consulta, `executeQuery` devolve um `ResultSet`, percorrido linha a linha para montar os objetos.

Esse trecho precisa de um banco, do driver no projeto e do endereço em `url`. Ele está aqui para você reconhecer as peças.

### Mapeamento objeto-relacional

Escrever a conversão entre linhas e objetos para cada classe é repetitivo. Uma ferramenta de **mapeamento objeto-relacional** (ORM) gera os comandos a partir de anotações nas classes. Em Java, a especificação é a **Jakarta Persistence** (JPA), e o Hibernate é uma implementação conhecida. O ORM poupa trabalho, mas não dispensa conhecer SQL: é preciso entender os comandos gerados quando algo fica lento.

### Em Python

O módulo `json` converte listas e dicionários em texto, e o contrário. Objetos das suas classes precisam ser convertidos em dicionários antes:

```python
import json

contatos = [{"id": 1, "nome": "Ana"}]
texto = json.dumps(contatos)
print(texto)
print(json.loads(texto)[0]["nome"])
```

```text
[{"id": 1, "nome": "Ana"}]
Ana
```

Com um arquivo aberto, `json.dump(contatos, arquivo)` grava direto nele, e `json.load(arquivo)` lê de volta.

## Erros comuns

### Montar SQL juntando textos

```java
String sql = "SELECT * FROM contato WHERE nome = '" + nome + "'";
```

Se a pessoa digitar `' OR '1'='1`, a condição passa a valer para todas as linhas. Esse ataque se chama **injeção de SQL**. Use `PreparedStatement` com parâmetros: o valor nunca é interpretado como comando.

### Espalhar a gravação pelo programa

Chamadas a `Files.write` em telas e regras tornam impossível trocar o formato ou testar sem disco. Concentre o acesso no repositório.

### Gravar referências ou posições na lista

Salvar "cliente na posição 3" funciona até alguém remover o cliente 1. Grave um identificador que não muda.

### Usar a serialização nativa sem pensar

Java tem um mecanismo próprio, com `Serializable` e `ObjectOutputStream`. Ele prende o arquivo à estrutura das classes, e ler dados de origem desconhecida com ele é um risco de segurança. Para guardar ou trocar dados, prefira JSON ou um banco.

## No dia a dia das empresas

**Trocar o armazenamento.** Um sistema interno começa com arquivos e cresce até precisar de um banco. Com o repositório atrás de uma interface, a equipe escreve a nova implementação, migra os dados com um programa curto e mantém as regras como estão.

**Testes rápidos.** Para testar o cálculo de cobranças, usa-se um repositório que guarda tudo em uma lista na memória. Os testes que falam com o banco existem, em menor número, e verificam só o repositório real.

**Formato que muda.** A nova versão acrescenta o campo telefone, mas os arquivos antigos não o têm. A leitura precisa aceitar os dois formatos, ou é preciso converter os dados na atualização. Em bancos, essas mudanças são feitas por scripts de migração, versionados junto com o código.
