---
title: Arquiteturas de aplicações Web
summary: Como dividir uma aplicação Web entre cliente e servidor, em camadas e em unidades de implantação, e o que cada escolha custa.
estimatedMinutes: 50
requires:
  - programacao-para-web-2/ajax-e-fetch
  - introducao-a-programacao/funcoes
references:
  - author: CASCIARO, Mario; MAMMINO, Luciano
    title: "Node.js design patterns: design and implement production-grade Node.js applications using proven patterns and techniques"
    publisher: Packt Publishing
    year: 2020
  - author: HECKLER, Mark
    title: "Spring Boot: up and running: building cloud native Java and Kotlin applications"
    publisher: O'Reilly
    year: 2021
---

## Explicação

Uma escola vende cursos on-line. A primeira versão da matrícula coube em uma função:

```javascript
app.post("/matriculas", async (req, res) => {
  const { rows } = await db.query(
    `SELECT vagas > (SELECT COUNT(*) FROM matricula WHERE curso_id = $1) AS tem_vaga
     FROM curso WHERE id = $1`,
    [req.body.cursoId],
  );
  if (!rows[0].tem_vaga) return res.status(409).json({ erro: "Turma cheia" });
  await db.query("INSERT INTO matricula (curso_id, aluno_id) VALUES ($1, $2)", [
    req.body.cursoId,
    req.body.alunoId,
  ]);
  res.status(201).end();
});
```

Meses depois, a secretaria quer importar matrículas de uma planilha. A regra "turma cheia não aceita aluno" está presa dentro de uma rota HTTP, misturada com SQL. Quem fizer a importação vai copiar a regra, e as cópias vão divergir. **Arquitetura** é o conjunto de decisões sobre como dividir o sistema em partes e quem pode depender de quem. Em uma aplicação Web, há três divisões a decidir, e elas são independentes.

### Primeira divisão: cliente e servidor

O **cliente** (em geral, o navegador) envia uma requisição HTTP, e o **servidor** devolve uma resposta. A pergunta é quem monta o HTML da tela.

| Estilo                            | Quem monta a tela                                | Ponto forte                             | Custo                                               |
| --------------------------------- | ------------------------------------------------ | --------------------------------------- | --------------------------------------------------- |
| Páginas geradas no servidor (MPA) | O servidor, a cada navegação                     | Simples, primeira tela rápida           | Interações ricas exigem JavaScript adicional        |
| Aplicação de página única (SPA)   | O navegador, com dados vindos de API             | Interface fluida, API serve outros apps | Mais JavaScript no cliente e dois lados a coordenar |
| Híbrido                           | O servidor na primeira carga, depois o navegador | Junta primeira tela rápida e interação  | Ferramentas e depuração mais complexas              |

Em todos os casos vale uma regra: o cliente está fora do seu controle. Qualquer pessoa pode enviar requisições sem usar a sua tela. Validar no navegador melhora a experiência, mas a validação que protege os dados é a do servidor.

### Segunda divisão: camadas dentro do servidor

Uma **camada** agrupa código com o mesmo tipo de responsabilidade. A organização mais comum no backend tem três:

- **Apresentação** (controlador): traduz HTTP. Lê a requisição, chama o serviço e escolhe o status da resposta.
- **Negócio** (serviço): aplica as regras. Não sabe o que é uma requisição.
- **Persistência** (repositório): lê e grava dados. É a única que conhece SQL.

A chamada desce de uma camada para a seguinte. A regra de matrícula, separada, fica assim:

```javascript
class TurmaCheia extends Error {}

function criarServicoDeMatricula(cursos) {
  return {
    matricular(cursoId, alunoId) {
      const curso = cursos.buscar(cursoId);
      if (curso.alunos.length >= curso.vagas) throw new TurmaCheia();
      cursos.adicionarAluno(cursoId, alunoId);
    },
  };
}

function criarControlador(servico) {
  return (requisicao) => {
    try {
      servico.matricular(requisicao.corpo.cursoId, requisicao.corpo.alunoId);
      return { status: 201 };
    } catch (erro) {
      if (erro instanceof TurmaCheia) return { status: 409 };
      throw erro;
    }
  };
}
```

O serviço recebe o repositório `cursos` como parâmetro em vez de criá-lo. Isso é **injeção de dependência**: quem monta a aplicação decide qual implementação entregar. Em produção, um repositório que usa o banco. Em um teste, um objeto em memória:

```javascript
const dados = new Map([[1, { vagas: 1, alunos: [] }]]);
const cursos = {
  buscar: (id) => dados.get(id),
  adicionarAluno: (id, aluno) => dados.get(id).alunos.push(aluno),
};
const matricular = criarControlador(criarServicoDeMatricula(cursos));

console.log(matricular({ corpo: { cursoId: 1, alunoId: 10 } }).status);
console.log(matricular({ corpo: { cursoId: 1, alunoId: 11 } }).status);
```

```text
201
409
```

A importação da planilha agora chama `servico.matricular` diretamente, sem HTTP e sem repetir a regra. Em Spring Boot, as mesmas três peças aparecem como classes marcadas com `@RestController`, `@Service` e `@Repository`, e o próprio framework faz a injeção.

### Terceira divisão: quantas unidades implantar

Um **monólito** é publicado como uma unidade só. Chamar outro módulo é chamar uma função, e uma única transação de banco pode cobrir tudo. O defeito aparece quando os módulos se misturam: qualquer mudança atinge tudo. O **monólito modular** mantém a implantação única, mas impõe fronteiras internas. O módulo de cobrança só usa o que o módulo de matrículas oferece publicamente, nunca as tabelas dele.

**Microsserviços** são unidades publicadas separadamente, cada uma dona dos próprios dados. Equipes entregam sem esperar umas pelas outras, e cada serviço pode ganhar mais máquinas sozinho. Em troca, o que era chamada de função vira chamada de rede, que pode demorar, falhar ou ser repetida. Uma operação que atravessa dois serviços perde a transação única. É preciso ter monitoramento, implantação automatizada e gente para operar tudo isso.

Para um produto novo e uma equipe pequena, o monólito modular costuma ser o melhor começo. Se um dia um módulo precisar sair, a fronteira já existe.

### Servidor sem estado e escala horizontal

Quando uma instância do servidor não basta, coloca-se outra igual ao lado e um **balanceador de carga** distribui as requisições. Isso é **escala horizontal**. Ela só funciona bem se a aplicação for **sem estado** (_stateless_): nada do que uma requisição precisa pode existir apenas na memória de uma instância.

Imagine o carrinho de compras guardado em uma variável do processo. O aluno adiciona um curso e é atendido pela instância A. A próxima requisição cai na B, e o carrinho está vazio. O estado precisa ir para um lugar compartilhado: banco de dados, armazenamento de sessões ou o próprio cliente, quando o dado não for sensível.

Pelo mesmo motivo, o endereço do banco e outras opções que mudam entre desenvolvimento e produção vêm da configuração do ambiente. O mesmo pacote roda em todas as instâncias e em todos os ambientes.

## Erros comuns

### Confundir camada com máquina

Três camadas de código podem rodar no mesmo processo. Separar controlador, serviço e repositório organiza dependências e não obriga a criar três servidores. A separação física é outra decisão, com outros custos.

### Deixar o HTTP vazar para o serviço

```javascript
function cancelar(req, res) {
  if (pedidoJaEnviado(req.params.id)) res.status(409).end();
}
```

Se esse é o "serviço", ele só pode ser usado por uma rota. Receba valores simples, como `cancelar(pedidoId)`, e sinalize a falha com um erro do negócio. O controlador traduz o erro em status.

### Criar camadas que só repassam

Um serviço cujos métodos apenas chamam o método de mesmo nome do repositório não protege regra nenhuma. Em um cadastro muito simples, é aceitável o controlador falar com o repositório. Crie o serviço quando houver regra ou coordenação a guardar.

### Começar por microsserviços por prestígio

Dividir cedo demais fixa fronteiras antes de conhecer o negócio. O resultado comum é o "monólito distribuído": serviços que precisam ser publicados juntos, com os custos da rede e nenhuma independência. Divida quando houver uma necessidade concreta, como equipes que se bloqueiam ou uma parte com carga muito diferente.

## No dia a dia das empresas

**Dois canais, uma regra.** Uma empresa tem site e aplicativo, e o cálculo do frete está duplicado nos dois. Um deles é corrigido, o outro não, e o cliente vê preços diferentes. A correção é mover o cálculo para o servidor e fazer os dois canais consultarem a mesma API.

**Sessões que somem.** Depois de subir a segunda instância, usuários reclamam que são desconectados ao acaso. A sessão estava na memória do processo. A equipe move as sessões para um armazenamento compartilhado, e o balanceador pode enviar cada requisição para qualquer instância.

**Revisão de dependências.** Em uma revisão de código, alguém nota que o módulo de relatórios lê as tabelas de cobrança diretamente. A equipe pede uma função pública no módulo de cobrança. O ganho aparece quando a tabela muda e só um módulo precisa ser alterado.
