# 0001. Site estático com Supabase opcional

- Status: Aceita
- Data: 2026-12-31

## Contexto

O projeto precisa ter custo zero, ser mantido por estudantes e continuar legível sem login e com
serviços externos fora do ar. Projetos gratuitos do Supabase pausam quando ficam sem uso.

## Decisão

Gerar o site inteiro no build (export estático do Next.js) e servi-lo como arquivos na
Cloudflare. O Supabase é usado somente para login com Google e progresso, direto do navegador,
protegido por RLS. Sem as variáveis de ambiente, o site funciona sem contas.

Alternativas descartadas: tudo na Cloudflare com login próprio, e conteúdo em banco com painel.
A comparação está em [design.md](../design.md#abordagens-consideradas).

## Consequências

- Não há servidor próprio para manter, e o conteúdo não depende do banco.
- Toda regra de acesso precisa estar no banco, porque o navegador não é confiável.
- Há dois fornecedores, e publicar conteúdo exige um novo build.
