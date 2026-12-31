# 0003. Progresso local primeiro e conta como fonte da verdade

- Status: Aceita
- Data: 2026-12-31

## Contexto

Estudar não pode exigir cadastro, mas quem entra quer ver o progresso em outros aparelhos. O
aparelho pode ser compartilhado.

## Decisão

Sem login, o progresso fica em `localStorage`. Ao entrar, o que só existe no aparelho é enviado à
conta, a cópia local é apagada depois que o envio dá certo e a conta passa a ser a fonte da
verdade. Na união, um item que já está guardado mantém a sua data. Ao sair, o progresso da conta
não fica no aparelho.

## Consequências

- O site funciona por completo sem conta.
- Uma falha de sincronização não apaga o progresso local; a sincronização é tentada de novo.
- Sem conta, limpar os dados do navegador apaga o progresso.
