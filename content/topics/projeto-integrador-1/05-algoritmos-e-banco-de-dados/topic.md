---
title: Algoritmos e banco de dados no projeto
summary: Como passar das regras do parceiro para tabelas, restrições, consultas e algoritmos testáveis em um sistema pequeno.
estimatedMinutes: 65
requires:
  - banco-de-dados-1/ddl-e-dml
  - projeto-integrador-1/requisitos-e-projeto-de-software
  - introducao-a-programacao/funcoes
references:
  - author: "WAZLAWICK, Raul Sidnei"
    title: "Análise e design orientados a objetos para sistemas de informação"
    publisher: "Elsevier"
    year: 2014
  - author: "BEZERRA, E."
    title: "Princípios de análise e projeto de sistemas com UML"
    publisher: "Elsevier"
    year: 2015
  - author: "SOMMERVILLE, Ian"
    title: "Engenharia de software"
    publisher: "Pearson"
    year: 2019
---

## Explicação

Duas voluntárias registram, no mesmo minuto, o empréstimo do mesmo exemplar. O programa verificou que ele estava disponível nas duas vezes, e agora existem dois empréstimos abertos para um livro só. O algoritmo parecia certo. Faltou combinar o que o **programa** verifica com o que o **banco de dados** garante.

Continuamos com a biblioteca comunitária. Os exemplos usam SQLite, um banco que guarda tudo em um arquivo e não exige servidor.

### Das regras às tabelas

Regras levantadas com o parceiro:

1. Um livro pode ter vários exemplares.
2. Um exemplar só pode estar em um empréstimo aberto por vez.
3. Cada leitor pode ter no máximo 2 empréstimos abertos.
4. O prazo é de 15 dias corridos.

```sql
CREATE TABLE livro (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL
);

CREATE TABLE exemplar (
  id INTEGER PRIMARY KEY,
  livro_id INTEGER NOT NULL REFERENCES livro(id)
);

CREATE TABLE leitor (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL,
  contato TEXT
);

CREATE TABLE emprestimo (
  id INTEGER PRIMARY KEY,
  exemplar_id INTEGER NOT NULL REFERENCES exemplar(id),
  leitor_id INTEGER NOT NULL REFERENCES leitor(id),
  saida TEXT NOT NULL,
  prazo TEXT NOT NULL,
  devolucao TEXT,
  CHECK (prazo >= saida)
);

CREATE UNIQUE INDEX um_emprestimo_aberto
  ON emprestimo (exemplar_id)
  WHERE devolucao IS NULL;
```

Leia as decisões:

- `contato` aceita vazio porque há leitores sem telefone.
- `devolucao` vazia significa **empréstimo aberto**. Não criamos também uma coluna "disponível", pois os dois dados poderiam se contradizer.
- O índice único **parcial** implementa a regra 2: entre as linhas sem devolução, o exemplar não se repete. O histórico continua livre.
- As datas ficam no formato `AAAA-MM-DD`, que o SQLite compara corretamente como texto.

No SQLite, a verificação das chaves estrangeiras precisa ser ligada em cada conexão com `PRAGMA foreign_keys = ON;`.

### Onde colocar cada regra

| Regra                             | Onde                   | Motivo                                              |
| --------------------------------- | ---------------------- | --------------------------------------------------- |
| Título obrigatório                | Banco e tela           | O banco garante; a tela explica com clareza         |
| Um empréstimo aberto por exemplar | Banco                  | Protege contra registros simultâneos                |
| Máximo de 2 por leitor            | Programa, em transação | Depende de contagem e pode mudar                    |
| Prazo de 15 dias                  | Programa               | É um cálculo com parâmetro definido pela biblioteca |

Uma **transação** agrupa operações para que todas valham ou nenhuma valha. Contar os empréstimos e inserir o novo devem ficar na mesma transação. Em bancos com muitos acessos simultâneos, é preciso ainda escolher o nível de isolamento ou bloquear a linha do leitor.

### O algoritmo antes do código

```text
emprestar(exemplar, leitor, hoje)
  se exemplar tem empréstimo aberto: recusar
  se leitor tem 2 ou mais empréstimos abertos: recusar
  prazo = hoje + 15 dias
  registrar empréstimo
```

Separar a decisão do acesso ao banco facilita o teste:

```python
from datetime import date, timedelta

LIMITE = 2
DIAS = 15


def avaliar_emprestimo(exemplar_livre, abertos_do_leitor, hoje):
    if not exemplar_livre:
        return False, "Este exemplar já está emprestado."
    if abertos_do_leitor >= LIMITE:
        return False, f"O leitor já tem {abertos_do_leitor} livros."
    return True, hoje + timedelta(days=DIAS)


print(avaliar_emprestimo(True, 1, date(2026, 4, 20)))
print(avaliar_emprestimo(True, 2, date(2026, 4, 20)))
```

Saída:

```text
(True, datetime.date(2026, 5, 5))
(False, 'O leitor já tem 2 livros.')
```

A função recebe `hoje` em vez de consultar o relógio. Assim, o teste dá o mesmo resultado em qualquer dia. Teste as **fronteiras**: 1, 2 e 3 empréstimos abertos, além da virada do mês.

### Consultas que respondem ao parceiro

"Quem está atrasado?", considerando a data de 20 de abril:

```sql
SELECT l.nome, v.titulo, e.prazo
FROM emprestimo AS e
JOIN leitor AS l ON l.id = e.leitor_id
JOIN exemplar AS x ON x.id = e.exemplar_id
JOIN livro AS v ON v.id = x.livro_id
WHERE e.devolucao IS NULL
  AND e.prazo < '2026-04-20'
ORDER BY e.prazo, l.nome;
```

`<` significa que vencer hoje ainda não é atraso. Esse sinal vem de uma decisão da biblioteca, e não do gosto de quem programa.

No programa, passe a data e os textos digitados como **parâmetros**, e nunca juntando pedaços de texto:

```python
conexao.execute("SELECT id FROM livro WHERE titulo = ?", (titulo,))
```

Isso evita a **injeção de SQL**, em que alguém digita um trecho de comando no lugar de um título, e também evita erros com apóstrofos, como em "Gota d'água".

### Dados de teste

Crie poucos registros fictícios que cubram casos diferentes: livro com três exemplares, leitor sem contato, dois leitores com o mesmo nome, empréstimo que vence hoje, empréstimo devolvido com atraso. Dez linhas bem escolhidas revelam mais do que mil linhas iguais. Nunca copie os dados reais da comunidade para o computador da equipe só para testar.

## Erros comuns

### Guardar o que pode ser calculado

Uma coluna `atrasado` fica errada à meia-noite se ninguém a atualizar. Calcule o atraso a partir do prazo, da devolução e da data atual.

### Confiar apenas na verificação da tela

Outro programa, outra aba ou um erro no código pode gravar um dado inválido. Use `NOT NULL`, chaves estrangeiras, `CHECK` e índices únicos para o que nunca pode ser violado.

### Comparar NULL com igualdade

```sql
SELECT * FROM emprestimo WHERE devolucao = NULL;
```

A consulta não traz nenhuma linha, porque a comparação com um valor ausente não resulta em verdadeiro. Use `IS NULL`.

### Apagar para corrigir

Excluir o empréstimo errado elimina o histórico e a chance de entender o que ocorreu. Prefira registrar a correção, com data e responsável. Já os dados pessoais têm outra regra: defina por quanto tempo serão guardados e como serão eliminados.

## No dia a dia das empresas

**Dois cliques no botão.** Um pedido é gravado duas vezes porque a rede demorou e a pessoa clicou de novo. Desabilitar o botão ajuda, mas a garantia vem de uma restrição única no banco ou de um identificador do pedido.

**Mudança de esquema.** Alterações em tabelas são escritas em arquivos versionados, chamados migrações. Cada ambiente aplica os mesmos passos, na mesma ordem, em vez de alguém alterar a produção de memória.
