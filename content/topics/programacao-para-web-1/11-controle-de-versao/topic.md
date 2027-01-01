---
title: Introdução ao controle de versão
summary: Como registrar a história de um projeto com Git, trabalhar em branches e resolver conflitos.
estimatedMinutes: 60
requires:
  - programacao-para-web-1/documento-html
references:
  - author: AQUILES, Alexandre
    title: Controlando versões com Git e GitHub
    publisher: Casa do Código
    year: 2014
---

## Explicação

O trabalho da equipe está em uma pasta com `site-final`, `site-final2` e `site-final-agora-vai`. Duas pessoas mudaram o mesmo arquivo, e uma cópia apagou o que a outra fez. Ninguém sabe qual versão funcionava na terça-feira. Um **sistema de controle de versão** resolve isso: ele registra cada mudança, com autoria, data e motivo, e permite comparar, voltar atrás e juntar o trabalho de várias pessoas.

### Git e GitHub

O **Git** é um programa que roda no seu computador e guarda a história de um projeto. O **GitHub** é um serviço na internet que hospeda projetos Git e acrescenta recursos de colaboração. Você pode usar o Git sem internet e sem conta. Há outros serviços semelhantes, como o GitLab.

Você usa o Git por comandos, digitados no **terminal**, um programa em que se escreve em vez de clicar. No Windows, use o **Git Bash**, que vem junto com o Git. Depois de instalar, informe uma vez o seu nome e e-mail, que aparecerão nas versões que você criar:

```bash
git config --global user.name "Ana Lima"
git config --global user.email "ana@example.com"
```

Em um repositório público, esse e-mail fica visível a todos. O GitHub oferece nas configurações um endereço que preserva a sua privacidade.

### Repositório e commit

Um **repositório** é a pasta do projeto acompanhada pelo Git. A história fica em uma subpasta oculta, `.git`. Para criar um:

```bash
git init -b main agenda
cd agenda
```

O `cd` entra na pasta criada. A opção `-b main` define o nome da branch inicial, conceito explicado adiante.

Um **commit** é uma versão registrada: um retrato do projeto naquele momento, com autoria, data, mensagem e um código único, como `a9f54c1`.

### Os três lugares de uma mudança

| Lugar                     | O que há nele                   | Como avançar |
| ------------------------- | ------------------------------- | ------------ |
| **Diretório de trabalho** | os arquivos que você edita      | `git add`    |
| **Área de preparação**    | o que entrará no próximo commit | `git commit` |
| **Histórico**             | os commits já registrados       |              |

A área de preparação existe para você escolher. Se corrigiu um título e também mexeu nas cores, pode registrar as duas coisas em commits separados.

O ciclo do dia a dia é este:

```bash
git status
git add index.html
git commit -m "Cria a página inicial"
```

`git status` mostra o que mudou e em que lugar está. Use-o sem economia, porque ele não altera nada. O resultado do commit é parecido com este:

```text
[main (root-commit) a9f54c1] Cria a página inicial
 1 file changed, 1 insertion(+)
 create mode 100644 index.html
```

Na sua máquina, o código será outro.

### Um bom commit

Um commit deve conter **uma** mudança com sentido próprio, e a mensagem deve dizer o que ela faz: "Corrige o link da página de provas" ajuda quem lê, e "ajustes" não. Se você precisa de "e também" para descrevê-lo, provavelmente são dois commits.

### Ver o que aconteceu

- `git diff` mostra as mudanças que ainda não foram preparadas. Com `--staged`, mostra as preparadas.
- `git log --oneline` lista os commits, um por linha, do mais novo ao mais antigo.
- `git show a9f54c1` mostra um commit específico.

No `diff`, linhas com `+` entraram e linhas com `-` saíram:

```text
-<h1>Agenda</h1>
+<h1>Agenda da turma</h1>
```

### Desfazer com segurança

| Situação                                        | Comando                           |
| ----------------------------------------------- | --------------------------------- |
| descartar mudanças não preparadas de um arquivo | `git restore index.html`          |
| tirar da preparação, mantendo a mudança         | `git restore --staged index.html` |
| anular um commit já compartilhado               | `git revert a9f54c1`              |

Cuidado com o primeiro: o que foi descartado nunca esteve em um commit, então o Git não consegue recuperar. O `revert` é diferente: ele cria um novo commit com o efeito contrário e preserva a história. Nesse comando, o Git abre um editor com a mensagem pronta. Se for o Vim, digite `:wq` e tecle Enter para salvar e sair.

### O que não deve entrar

Um arquivo `.gitignore` na raiz lista o que o Git não deve acompanhar, como arquivos gerados, pastas de dependências e configurações locais:

```text
.venv/
__pycache__/
.env
*.log
```

Senhas e chaves nunca devem ser registradas. Apagar o arquivo em um commit posterior não resolve, porque ele continua no histórico. Se isso acontecer, troque a senha ou a chave imediatamente. O `.gitignore` também não afeta arquivos que já estavam sendo acompanhados.

### Branches

Uma **branch** é uma linha de trabalho independente. Ela permite desenvolver algo novo sem mexer na versão que funciona, que costuma ficar na `main`:

```bash
git switch -c pagina-de-provas
git add provas.html
git commit -m "Cria a página de provas"
git switch main
git merge pagina-de-provas
```

`git switch -c` cria a branch e entra nela. O `git merge` traz para a branch **atual** os commits da outra. Por isso, antes de juntar, volte para a branch que vai receber o trabalho.

### Conflitos

O Git junta sozinho mudanças em lugares diferentes. Se as duas branches mudaram as mesmas linhas, ele não adivinha qual vale. Há um **conflito**, e o arquivo fica assim:

```text
<<<<<<< HEAD
<h1>Agenda da turma</h1>
=======
<h1>Agenda do semestre</h1>
>>>>>>> titulo-novo
```

Acima de `=======` está a versão da branch atual. Abaixo, a que está chegando. Para resolver:

1. Edite o arquivo até ficar como deve, o que pode ser uma das versões ou uma combinação.
2. Apague as três linhas de marcação.
3. Teste a página.
4. Execute `git add index.html` e `git commit -m "Junta o título novo"`.

Se preferir desistir e voltar ao estado anterior, use `git merge --abort`. Conflito não é defeito nem culpa de alguém. É o Git pedindo uma decisão humana. Branches curtas, juntadas com frequência, causam conflitos menores.

### Trabalhar com um repositório remoto

Um **remoto** é uma cópia do repositório em outro lugar, como o GitHub. O nome usual é `origin`:

```bash
git remote add origin https://github.com/ana-exemplo/agenda.git
git push -u origin main
```

- `git push` envia os seus commits ao remoto. Na primeira vez, ele pede que você entre na sua conta do GitHub. O `-u` liga a branch local à remota, e nas próximas vezes basta `git push`.
- `git pull` traz os commits do remoto e os junta à sua branch.
- `git clone URL` cria no seu computador uma cópia de um repositório que já existe, com toda a história.

No GitHub, o caminho comum em equipe é enviar uma branch e abrir um **pull request**, um pedido para que ela seja juntada à principal. Ali, colegas leem as mudanças, comentam e aprovam.

## Erros comuns

### Achar que commit envia ao GitHub

O `commit` registra no seu computador. Sem o `push`, ninguém mais vê o trabalho, e ele se perde se o disco falhar. Confira com `git status`, que avisa quando a sua branch está à frente da remota.

### Usar git add . sem olhar

O ponto prepara tudo o que mudou na pasta atual, inclusive uma foto pessoal ou um arquivo com senha. Execute `git status` antes de confirmar.

### Deixar marcações de conflito no arquivo

Se `<<<<<<<` ficar no HTML e você fizer o commit, a marcação aparece para o visitante. Procure por essas linhas e abra a página antes de concluir.

### Fazer um commit gigante no fim do dia

Quando um commit mistura dez assuntos, não dá para anular só o que causou o defeito. Registre cada etapa que funciona.

## No dia a dia das empresas

**Defeito que surgiu ontem.** O relatório parou de somar os descontos. A equipe olha os commits do dia anterior, encontra o que alterou o cálculo e entende o motivo pela mensagem. Um `git revert` devolve o comportamento correto enquanto a solução definitiva é feita.

**Revisão antes de publicar.** Ninguém envia mudanças direto para a `main`. Cada tarefa tem sua branch, e o pull request só é aceito depois que outra pessoa lê o código e os testes automáticos passam.

**Chave exposta.** Alguém publica sem querer a chave de um serviço pago. A primeira ação é cancelar a chave no serviço, e só depois limpar o repositório, porque ela pode ter sido copiada em poucos minutos.
