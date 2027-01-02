# Como contribuir

Toda ajuda conta: um erro de digitação corrigido já melhora o material para a próxima turma. Se
é a sua primeira contribuição em um projeto, comece pela primeira seção.

Ao participar, você concorda com o [código de conduta](CODE_OF_CONDUCT.md). Ao enviar uma
contribuição, você concorda em publicá-la sob a licença da parte alterada: [MIT](LICENSE) para o
código e [CC BY-SA 4.0](content/LICENSE) para o que está em `content/`.

## Não quer editar arquivos?

No fim de cada tópico do site, **Avaliar este tópico** abre um formulário que não pede login. Se
preferir, [abra uma issue](https://github.com/pedro-sls/trilha-es/issues/new/choose) descrevendo o erro, o
problema ou o tópico que falta. Issues são públicas: não escreva dados pessoais.

## Corrigir um tópico pelo GitHub, sem instalar nada

Você só precisa de uma conta no GitHub.

1. Na página do tópico, no site, clique em **Sugerir correção no GitHub**. Se preferir, abra o arquivo em
   [`content/topics/`](content/topics/) e clique no ícone de lápis (**Edit this file**).
2. Se o GitHub pedir, clique em **Fork this repository**. Um _fork_ é a sua cópia do projeto.
3. Faça a correção. A aba **Preview** mostra como o texto fica.
4. Clique em **Commit changes** e escreva uma mensagem curta em inglês, como
   `content: fix typo in loops topic`.
5. Clique em **Propose changes** e depois em **Create pull request**. O _pull request_ (PR) é o
   pedido para incluir a sua mudança no projeto.
6. Aguarde as verificações automáticas e a revisão. Na primeira contribuição, as verificações
   podem esperar a aprovação de quem mantém o projeto. Se algo falhar, abra o item com erro em
   **Checks**: a mensagem aponta o arquivo e o campo.

## Escrever um tópico novo

O formato completo está em [docs/formato-do-conteudo.md](docs/formato-do-conteudo.md). Use como
exemplo um tópico de matéria parecida:

- Python: [Introdução à Programação](content/topics/introducao-a-programacao/);
- HTML e CSS: [Programação para Web I](content/topics/programacao-para-web-1/);
- JavaScript: [Programação para Web II](content/topics/programacao-para-web-2/);
- SQL: [Banco de Dados I](content/topics/banco-de-dados-1/);
- fórmulas: [Cálculo Diferencial e Integral I](content/topics/calculo-diferencial-e-integral-1/).

1. Antes de escrever, abra uma issue de **Novo tópico**. Assim duas pessoas não escrevem o mesmo.
2. Ache o `slug` da matéria em [`content/curriculum.json`](content/curriculum.json) e veja os
   tópicos previstos em `content/disciplines/<matéria>.yaml`.
3. Crie a pasta `content/topics/<matéria>/<NN>-<tópico>/`, em que `NN` é a ordem com dois
   dígitos e `<tópico>` usa letras minúsculas sem acento, separadas por hífen. No GitHub, use
   **Add file > Create new file** e digite o caminho inteiro no nome do arquivo; cada `/` cria uma
   pasta.
4. Escreva `topic.md`, com o cabeçalho e as três seções obrigatórias: `## Explicação`,
   `## Erros comuns` e `## No dia a dia das empresas`.
5. Escreva `exercises.yaml`, na mesma pasta, com o `quiz`, os exercícios de `code` (pode ser `[]`
   em matérias sem programação) e, se fizer sentido, os de `practice`, que são abertos e trazem a
   resolução comentada.
6. Se você tem o projeto na sua máquina, rode `npm test` e `npm run dev`. O teste confere o
   formato, executa cada solução e garante que o código inicial ainda não passa. As soluções em
   HTML precisam de um navegador e são conferidas por `npm run test:e2e`.
7. Abra o pull request. Os dois arquivos precisam estar no mesmo PR: pelo GitHub, faça o segundo
   commit no mesmo _branch_ criado no primeiro.

Depois de publicado, não mude o `id` de um exercício nem o nome da pasta de um tópico: eles
identificam o progresso de quem estudou.

## Originalidade e revisão

- Escreva com as suas palavras. **Não copie** livros, slides, apostilas, provas, listas de
  professores nem textos de outros sites, mesmo mudando algumas palavras.
- Os exercícios também precisam ser originais.
- Livros entram como referência (`references`), sem trechos reproduzidos.
- Teste os exemplos de código antes de enviar.
- Se usou alguma ferramenta para gerar um rascunho, você continua responsável por conferir a
  correção e a originalidade de cada frase.

Todo PR passa por revisão antes de entrar no site. A revisão olha a correção técnica, a clareza
para quem está começando, o formato e a originalidade. Pedidos de ajuste são normais.

## Revisar um PR na sua máquina

O código dos exercícios (`exercises.yaml`) é executado na máquina de quem roda `npm test`, e **não
há isolamento**:

- o JavaScript roda no Node, com `node:vm`, que não é um mecanismo de segurança e pode dar acesso
  aos seus arquivos;
- no Python, o acesso a JavaScript (`js`, `pyodide`) está bloqueado, mas isso apenas dificulta o
  abuso.

Antes de rodar o PR de outra pessoa, leia todo o YAML, incluindo `setup`, `solution`, `starterCode`
e o código dos testes. Na dúvida, não rode: deixe a integração contínua fazer isso.

## Contribuir com código

1. Faça um fork, clone o seu e prepare o ambiente como no [README](README.md#como-rodar).
2. Crie um branch: `git switch -c fix/descricao-curta`.
3. Faça a mudança, com testes de comportamento ao lado do código (`*.test.ts` ou `*.test.tsx`).
4. Rode as checagens abaixo e abra o pull request.

Para mudanças grandes, abra uma issue antes para combinar o caminho. O que está fora do escopo
está em [docs/design.md](docs/design.md#fora-do-escopo).

### Padrões

- Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em inglês
  e no imperativo: `feat: add topic search filter`, `fix: keep progress on sign out`.
- Identificadores e comentários em inglês; textos da interface, conteúdo e documentação em pt-BR
  com acentuação.
- TypeScript sem `any`. Funções curtas, nomes claros e sem código morto. Comentário só para
  explicar um porquê que não é óbvio.
- Respeite as camadas descritas em [docs/design.md](docs/design.md#camadas).
- Acessibilidade WCAG 2.2 AA: a tela precisa funcionar por teclado e com leitor de tela.
- Nunca envie chaves, senhas ou arquivos `.env.local`.

### Checagens antes do PR

```bash
npm run format
npm run lint
npm run lint:layers
npm run typecheck
npm test
```

Se mudou alguma tela ou fluxo, rode também:

```bash
npm run build
npm run test:e2e
```

## Para quem mantém o repositório

Configure uma vez no GitHub:

1. Em **Settings > Actions > General**, na opção **Approval for running fork pull request
   workflows from contributors**, escolha **Require approval for all external contributors**.
   Leia o PR antes de aprovar a execução.
2. Em **Settings > Rules > Rulesets**, crie um _ruleset_ para o branch `main` que exija pull
   request e as verificações `quality`, `e2e (chromium)`, `e2e (firefox)` e `e2e (webkit)`, e que
   bloqueie _force push_ e exclusão.
3. Ative o reporte privado de vulnerabilidades (**Private vulnerability reporting**), usado pelo
   [SECURITY.md](SECURITY.md) e pelo código de conduta.
