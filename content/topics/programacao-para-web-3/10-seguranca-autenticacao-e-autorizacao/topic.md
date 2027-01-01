---
title: "Segurança: autenticação e autorização"
summary: Como confirmar quem é o usuário, guardar senhas corretamente, manter a sessão e verificar cada permissão no servidor.
estimatedMinutes: 65
requires:
  - programacao-para-web-3/construcao-de-apis
references:
  - author: HECKLER, Mark
    title: "Spring Boot: up and running: building cloud native Java and Kotlin applications"
    publisher: O'Reilly
    year: 2021
  - author: BROWN, Ethan
    title: "Programação web com Node e Express: Beneficiando-se da Stack JavaScript"
    publisher: Novatec
    year: 2020
---

## Explicação

Você entra no sistema da faculdade e abre `/boletins/1041`. Por curiosidade, troca o número para `1042` e vê as notas de outra pessoa. O login funcionou: o sistema sabe quem você é. O que faltou foi perguntar se você **pode** ver aquele boletim. São duas perguntas diferentes:

- **Autenticação**: quem é você? Falhou, a resposta é 401.
- **Autorização**: você pode fazer isto com este recurso? Falhou, a resposta é 403, ou 404 quando não se quer revelar que o recurso existe.

A segunda é a mais esquecida. Quebra de controle de acesso ocupa a primeira posição do OWASP Top 10 de 2025, a lista de riscos de aplicações Web mantida pela fundação OWASP. As recomendações deste tópico seguem os guias dela (_OWASP Cheat Sheet Series_). Como mudam com o tempo, consulte a versão atual ao implementar.

### Senhas: guardar sem conhecer

Se o banco vazar, as senhas não podem vazar junto. Por isso o sistema guarda o resultado de uma função de **hash**, que não tem operação inversa. Não serve qualquer hash. Funções rápidas, como SHA-256, permitem testar bilhões de palpites em pouco tempo. Para senhas usam-se funções **lentas e que consomem memória**, com dois ingredientes:

- **Sal** (_salt_): valor aleatório, diferente por usuário e guardado com o hash. Faz com que senhas iguais tenham hashes diferentes e inutiliza tabelas prontas.
- **Custo**: parâmetros de memória e repetições, que aumentam o preço de cada palpite.

A OWASP recomenda **Argon2id**, com no mínimo 19 MiB de memória, 2 iterações e paralelismo 1. Se ele não estiver disponível, **scrypt**. O bcrypt fica para sistemas legados, e o PBKDF2 para quando há exigência de FIPS-140.

O Node.js traz Argon2 no módulo `crypto`. A função entrou na versão 24.7, como candidata a estável (_release candidate_), e a documentação a marca como estável a partir da 24.19 e da 26.4:

```javascript
import { argon2, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derivar = promisify(argon2);
const CUSTO = { memory: 19456, passes: 2, parallelism: 1, tagLength: 32 };

export async function gerarRegistro(senha) {
  const sal = randomBytes(16);
  const hash = await derivar("argon2id", { ...CUSTO, message: senha, nonce: sal });
  return {
    algoritmo: "argon2id",
    ...CUSTO,
    sal: sal.toString("hex"),
    hash: hash.toString("hex"),
  };
}

export async function conferirSenha(senha, registro) {
  const calculado = await derivar(registro.algoritmo, {
    message: senha,
    nonce: Buffer.from(registro.sal, "hex"),
    memory: registro.memory,
    passes: registro.passes,
    parallelism: registro.parallelism,
    tagLength: registro.tagLength,
  });
  return timingSafeEqual(calculado, Buffer.from(registro.hash, "hex"));
}
```

O registro guarda os parâmetros usados. Assim, dá para aumentar o custo no futuro e gerar um novo registro no próximo login de cada pessoa. No Spring Security, a interface `PasswordEncoder` faz esse trabalho, com `Argon2PasswordEncoder` entre as implementações. Prefira sempre o que a plataforma ou uma biblioteca mantida oferece. Nunca invente um algoritmo.

### Regras de senha e tela de login

As orientações atuais valorizam comprimento, não símbolos obrigatórios:

- Mínimo de 15 caracteres quando a senha é o único fator, ou de 8 quando sempre há um segundo fator. Aceite pelo menos 64.
- Aceite espaços e qualquer caractere, sem exigir maiúsculas ou símbolos.
- Recuse senhas comuns ou já vazadas.
- Não force a troca periódica. Exija a troca quando houver sinal de vazamento.

No login, responda sempre "Usuário ou senha inválidos", sem dizer qual dos dois falhou, para não revelar quem tem conta. Mesmo quando o usuário não existe, calcule um hash com um registro fictício, porque a diferença de tempo também revela. Limite as tentativas e ofereça **autenticação multifator** (MFA), que combina a senha com algo que a pessoa possui, como o celular com um aplicativo autenticador.

### Lembrar quem entrou: sessão

O HTTP não guarda memória entre requisições. Na **sessão**, o servidor cria um identificador aleatório e imprevisível, guarda os dados do seu lado e envia o identificador em um cookie:

```text
Set-Cookie: __Host-sessao=<valor aleatório>; Secure; HttpOnly; SameSite=Lax; Path=/
```

- Prefixo `__Host-`: o navegador só aceita o cookie se ele tiver `Secure` e `Path=/` e não tiver `Domain`. Assim, um subdomínio não consegue sobrescrevê-lo.
- `Secure`: só trafega por HTTPS.
- `HttpOnly`: o JavaScript da página não lê o cookie, o que dificulta o roubo por um script injetado.
- `SameSite`: limita o envio em requisições vindas de outros sites. Ajuda contra **CSRF**, ataque em que outro site faz o navegador agir em seu nome, e complementa a proteção por token do framework, sem substituí-la.

Gere um novo identificador depois do login, para que um valor conhecido antes por outra pessoa não passe a valer. Defina prazos de expiração e destrua a sessão no servidor ao sair.

### Tokens JWT

Um **JWT** é um token com dados (_claims_) e uma assinatura. O servidor que o recebe confere a assinatura sem consultar uma sessão, o que é útil entre serviços. Dois pontos exigem atenção:

1. **O conteúdo é legível.** A assinatura impede alterar, não impede ler. Não coloque dados sigilosos.
2. **A revogação é difícil.** Um token assinado vale até expirar, mesmo que a conta seja bloqueada. Use validade curta e tenha uma forma de recusar tokens antes do prazo.

Ao validar, fixe o algoritmo aceito na sua configuração, nunca o indicado pelo próprio token, e confira emissor (`iss`), destinatário (`aud`) e expiração (`exp`). Use uma biblioteca mantida. No navegador, não guarde tokens em `localStorage`, que qualquer script da página consegue ler. Para uma aplicação Web com um único backend, sessão com cookie costuma ser mais simples e fácil de revogar.

### Autorização: negar por padrão

Três princípios sustentam o controle de acesso:

- **Negar por padrão**: o que não foi permitido explicitamente está proibido.
- **Menor privilégio**: cada usuário recebe só o necessário.
- **Verificar em toda requisição**, no servidor. Esconder um botão não protege a rota.

No modelo por **papéis** (RBAC), as permissões são ligadas a papéis, como aluno e professor. Só o papel, porém, não resolve o boletim: todo aluno pode ver boletins, mas apenas o seu. Falta a verificação **do objeto**, que compara o usuário com o recurso:

```javascript
function podeVerBoletim(usuario, boletim) {
  if (usuario.papel === "secretaria") return true;
  if (usuario.papel === "aluno") return boletim.alunoId === usuario.id;
  return false;
}

console.log(podeVerBoletim({ id: 1, papel: "aluno" }, { alunoId: 1 }));
console.log(podeVerBoletim({ id: 1, papel: "aluno" }, { alunoId: 2 }));
console.log(podeVerBoletim({ id: 3, papel: "visitante" }, { alunoId: 3 }));
```

```text
true
false
false
```

Uma defesa forte é incluir o dono na própria consulta, `WHERE id = $1 AND aluno_id = $2`, com o usuário vindo da sessão, nunca do corpo da requisição.

No Spring Security, a regra geral fica na cadeia de filtros, e a regra fina, no serviço:

```java
@Bean
SecurityFilterChain seguranca(HttpSecurity http) throws Exception {
    return http
        .authorizeHttpRequests(regras -> regras
            .requestMatchers(HttpMethod.GET, "/cursos/**").permitAll()
            .requestMatchers("/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .formLogin(Customizer.withDefaults())
        .build();
}
```

`anyRequest()` no fim garante que uma rota nova já nasça exigindo login. Para recusar todo acesso até que alguém escreva a regra, troque `authenticated()` por `denyAll()`. A verificação do dono pode ser feita no serviço ou com `@PreAuthorize`, que exige `@EnableMethodSecurity`.

### Segredos da aplicação

Senha do banco, chave de assinatura e chaves de API não vão para o código, nem para o repositório, nem para a imagem de contêiner. O histórico do Git guarda o que foi apagado depois. Use um gerenciador de segredos ou a injeção oferecida pela plataforma, com um valor por ambiente, e recuse iniciar se faltar algum. Se um segredo vazar, **troque-o**. Remover o arquivo não basta.

## Erros comuns

### Confiar no identificador enviado pelo cliente

`GET /pedidos?usuarioId=7` com filtro por esse parâmetro deixa qualquer um ver os pedidos do usuário 7. Tire a identidade da sessão ou do token já validado.

### Achar que UUID substitui autorização

Um identificador difícil de adivinhar reduz tentativas, mas ele aparece em links, registros e capturas de tela. A verificação de permissão continua necessária.

### Criptografar senhas em vez de aplicar hash

Criptografia tem volta. Quem obtiver a chave lê todas as senhas. O sistema nunca precisa saber a senha original, só conferir.

### Registrar dados sensíveis

Gravar o corpo de `/login` no log deixa senhas em texto puro em um lugar menos protegido que o banco. Registre o evento, o usuário e o resultado, nunca a senha ou o token.

## No dia a dia das empresas

**Teste de acesso cruzado.** Para cada rota com identificador, a equipe mantém um teste automático em que o usuário A tenta acessar o recurso de B. Uma rota nova sem verificação é barrada antes de chegar à produção.

**Chave publicada por engano.** Alguém envia uma chave de API para o repositório. O procedimento começa por revogar a chave e emitir outra. Depois a equipe verifica o uso no período e ativa a detecção de segredos nos envios.

**Desligamento de funcionário.** O acesso precisa cair na hora. Com sessões no servidor, basta apagá-las. Uma equipe que usava JWT com validade de 30 dias descobre o problema nesse momento e passa a usar tokens de curta duração, com renovação que pode ser revogada.
