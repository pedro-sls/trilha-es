---
title: Álgebra relacional
summary: As operações que recebem tabelas e devolvem tabelas, base da SQL e do trabalho do otimizador.
estimatedMinutes: 60
requires:
  - banco-de-dados-1/modelo-relacional
references:
  - author: ELMASRI, Ramez; NAVATHE, Shamkant B.
    title: Sistemas de banco de dados
    publisher: Pearson/Addison Wesley
    year: 2019
  - author: SILBERSCHATZ, Abraham; KORTH, Henry; SUDARSHAN, S.
    title: Sistema de banco de dados
    publisher: GEN LTC
    year: 2020
  - author: DATE, C. J.
    title: Introdução a sistemas de bancos de dados
    publisher: GEN LTC
    year: 2004
---

## Explicação

"Quais são os nomes dos animais cujos tutores moram em Patos?" Para responder com papel e caneta, você faria algo assim: separa os tutores de Patos, procura os animais de cada um e anota só os nomes. Foram três passos, e cada um partiu de uma tabela e produziu outra.

A **álgebra relacional** dá nome e símbolo a esses passos. Assim como a soma recebe números e devolve um número, cada operação recebe relações e devolve uma **relação**. Por isso dá para encadear operações, usando o resultado de uma na seguinte.

Usaremos estas duas tabelas:

tutor:

| cod | nome  | cidade |
| --- | ----- | ------ |
| 10  | Marta | Patos  |
| 11  | João  | Sousa  |
| 12  | Nina  | Patos  |

animal:

| id  | apelido | especie | cod_tutor |
| --- | ------- | ------- | --------- |
| 1   | Miau    | gato    | 10        |
| 2   | Rex     | cão     | 11        |
| 3   | Mel     | cão     | 10        |

### Seleção: escolher linhas

A **seleção**, com a letra sigma, mantém as tuplas que atendem a uma condição:

$$
\sigma_{\text{cidade} = \text{'Patos'}}(\text{tutor})
$$

O resultado tem as linhas de Marta e Nina, com todas as colunas. A condição pode combinar comparações com $$\land$$ (e), $$\lor$$ (ou) e $$\lnot$$ (não).

### Projeção: escolher colunas

A **projeção**, com a letra pi, mantém só as colunas citadas:

$$
\pi_{\text{especie}}(\text{animal})
$$

| especie |
| ------- |
| gato    |
| cão     |

São duas linhas, não três. O resultado é um conjunto, então a repetição de "cão" desaparece. Na SQL é diferente: ela mantém as repetições, a menos que você peça o contrário.

### Encadear operações

Os nomes dos tutores de Patos:

$$
\pi_{\text{nome}}(\sigma_{\text{cidade} = \text{'Patos'}}(\text{tutor}))
$$

Leia de dentro para fora: primeiro a seleção, depois a projeção. A ordem inversa não funciona, porque após projetar só `nome` a coluna `cidade` já não existe para ser testada.

### Produto cartesiano

O **produto cartesiano** combina cada tupla de uma relação com cada tupla da outra:

$$
\text{tutor} \times \text{animal}
$$

Com 3 tutores e 3 animais, são $$3 \cdot 3 = 9$$ tuplas, e cada uma tem $$3 + 4 = 7$$ colunas. A maioria não faz sentido: Marta aparece ao lado de Rex, que não é dela. Só interessam as linhas em que os códigos coincidem.

### Junção: o produto que faz sentido

A **junção** é um produto cartesiano seguido de uma seleção:

$$
\text{tutor} \bowtie_{\text{cod} = \text{cod\_tutor}} \text{animal} = \sigma_{\text{cod} = \text{cod\_tutor}}(\text{tutor} \times \text{animal})
$$

| cod | nome  | cidade | id  | apelido | especie | cod_tutor |
| --- | ----- | ------ | --- | ------- | ------- | --------- |
| 10  | Marta | Patos  | 1   | Miau    | gato    | 10        |
| 11  | João  | Sousa  | 2   | Rex     | cão     | 11        |
| 10  | Marta | Patos  | 3   | Mel     | cão     | 10        |

Nina não aparece, pois não tem animal. A junção só traz tuplas que encontraram par.

Quando a ligação é feita por colunas **de mesmo nome** nas duas relações, existe a **junção natural**, escrita só com $$\bowtie$$. Ela iguala todas as colunas de nome comum e mantém uma cópia de cada. É prática e perigosa: se as duas tabelas tiverem uma coluna `nome` com significados diferentes, ela também será comparada.

Agora a pergunta do início tem resposta:

$$
\pi_{\text{apelido}}(\sigma_{\text{cidade} = \text{'Patos'}}(\text{tutor} \bowtie_{\text{cod} = \text{cod\_tutor}} \text{animal}))
$$

O resultado contém Miau e Mel.

### Renomear

A operação **rho** muda nomes. $$\rho_{T}(\text{tutor})$$ chama a relação de $$T$$. Ela é indispensável quando uma tabela se combina com ela mesma. Para achar pares de tutores da mesma cidade:

$$
\sigma_{A.\text{cidade} = B.\text{cidade} \,\land\, A.\text{cod} < B.\text{cod}}(\rho_{A}(\text{tutor}) \times \rho_{B}(\text{tutor}))
$$

O resultado tem uma linha, com Marta e Nina. A condição com $$<$$ evita que cada tutor forme par consigo e que o mesmo par apareça duas vezes.

### Operações de conjuntos

União, interseção e diferença exigem relações **compatíveis**: mesma quantidade de colunas e domínios correspondentes. Sejam

$$
A = \pi_{\text{cod}}(\text{tutor}) = \{10, 11, 12\}
$$

$$
B = \pi_{\text{cod\_tutor}}(\text{animal}) = \{10, 11\}
$$

| Operação       | Expressão    | Resultado    | Significado                    |
| -------------- | ------------ | ------------ | ------------------------------ |
| **União**      | $$A \cup B$$ | {10, 11, 12} | Códigos que estão em A ou em B |
| **Interseção** | $$A \cap B$$ | {10, 11}     | Tutores com animal             |
| **Diferença**  | $$A - B$$    | {12}         | Tutores sem nenhum animal      |

A diferença responde às perguntas com "nenhum", "nunca" e "sem". Ela não é comutativa: $$B - A$$ é vazia.

### Divisão: perguntas com "todos"

Considere `fez`, com as vacinas de cada animal, e `exigida`, com as vacinas obrigatórias:

| fez.id | fez.vacina |     | exigida.vacina |
| ------ | ---------- | --- | -------------- |
| 1      | raiva      |     | raiva          |
| 1      | múltipla   |     | múltipla       |
| 2      | raiva      |     |                |

A **divisão** $$\text{fez} \div \text{exigida}$$ devolve os valores de `id` que aparecem combinados com **todas** as vacinas exigidas. O resultado é {1}, porque o animal 2 não tomou a múltipla.

Ela pode ser montada com as operações anteriores, usando a ideia de "não falta nenhuma":

1. Todos os pares que deveriam existir: $$P = \pi_{\text{id}}(\text{fez}) \times \text{exigida}$$
2. Os que faltam: $$F = P - \text{fez}$$, que aqui é {(2, múltipla)}
3. Quem não tem falta: $$\pi_{\text{id}}(\text{fez}) - \pi_{\text{id}}(F) = \{1, 2\} - \{2\} = \{1\}$$

### Para que isso serve

Expressões diferentes podem dar sempre o mesmo resultado. Estas duas são equivalentes:

$$
\sigma_{\text{cidade} = \text{'Patos'}}(\text{tutor} \bowtie_{\text{cod} = \text{cod\_tutor}} \text{animal})
$$

$$
\sigma_{\text{cidade} = \text{'Patos'}}(\text{tutor}) \bowtie_{\text{cod} = \text{cod\_tutor}} \text{animal}
$$

A segunda filtra antes de juntar, e a junção lida com menos linhas. É assim que o otimizador do SGBD trabalha: traduz sua consulta para operações parecidas com estas e aplica equivalências para achar um plano mais barato.

## Erros comuns

### Trocar os papéis de sigma e pi

Sigma escolhe **linhas** por condição. Pi escolhe **colunas** por nome. A confusão aumenta porque o comando `SELECT` da SQL lista colunas, papel da projeção. Quem faz o papel da seleção na SQL é o `WHERE`.

### Usar a condição de desigualdade para dizer "nenhum"

Para achar tutores sem gato, parece natural escrever a junção com $$\text{especie} \neq \text{'gato'}$$. Ela devolve tutores que têm **algum** animal que não é gato. Marta apareceria, por causa da Mel, mesmo tendo o Miau. O correto é a diferença: todos os tutores menos os que têm gato.

### Unir relações incompatíveis

$$\text{tutor} \cup \text{animal}$$ não existe, pois as relações têm quantidades de colunas diferentes. Projete antes as colunas que se correspondem.

### Projetar cedo demais

Se você projeta `apelido` antes da junção, perde `cod_tutor`, e a junção fica impossível. Antes de projetar, verifique quais colunas ainda serão usadas.

## No dia a dia das empresas

**Ler o plano de uma consulta.** Quando uma tela está lenta, o time pede ao SGBD o plano de execução. Ele é uma árvore de filtros, junções e projeções. Quem conhece a álgebra reconhece os passos e percebe, por exemplo, uma junção feita antes de um filtro importante.

**As mesmas operações em outras ferramentas.** Bibliotecas de análise de dados e planilhas têm filtro, escolha de colunas e junção. Os nomes mudam, a ideia é igual.

**Traduzir a pergunta antes de escrever.** Um pedido como "clientes que compraram em todos os meses" costuma travar quem vai direto à SQL. Reconhecer que é uma divisão, ou seja, "clientes para os quais não falta nenhum mês", já indica o caminho.
