---
title: Formação ética profissional do engenheiro de software
summary: Teorias éticas, código profissional e um método para decidir quando o prazo, o cliente e o bem público entram em conflito.
estimatedMinutes: 55
requires:
  - sociologia/direitos-humanos
references:
  - author: BARGER, R. N.
    title: "Ética na computação: uma abordagem baseada em casos"
    publisher: LTC
    year: 2011
  - author: MASIERO, Paulo Cesar
    title: Ética em computação
    publisher: EDUSP
    year: 2008
---

## Explicação

Na véspera da entrega, você descobre que um aplicativo de medicamentos pode mostrar a dose errada quando o celular muda de fuso horário. O caso é raro. O gerente diz: "Entrega amanhã, e corrigimos na próxima versão. Não precisa contar ao cliente". Você não escreveu esse trecho e pode se prejudicar se insistir. O que fazer?

Conhecer a linguagem de programação não responde a essa pergunta. A **ética** é a reflexão sobre o que é correto fazer e por quê.

### Ética, moral e lei

- **Moral** é o conjunto de normas e valores praticados por um grupo.
- **Ética** é a análise crítica dessas normas e das razões para agir.
- **Lei** é a norma criada pelo Estado, com sanções próprias.

Elas se cruzam, mas não coincidem. Uma conduta pode ser legal e eticamente ruim, como esconder uma opção de cancelamento em um menu confuso onde nenhuma regra específica a proíba. "É permitido?" é só a primeira pergunta.

### Três formas de raciocinar

| Abordagem         | Pergunta principal                                   | Aplicada ao defeito da dose                     | Limite                                   |
| ----------------- | ---------------------------------------------------- | ----------------------------------------------- | ---------------------------------------- |
| Consequencialista | Que opção traz os melhores resultados para todos?    | O dano a um paciente pesa mais que o atraso     | Consequências são difíceis de prever     |
| Deontológica      | Que deveres e direitos devo respeitar?               | O cliente tem direito de saber do risco         | Deveres podem entrar em conflito         |
| Das virtudes      | O que faria uma pessoa honesta, prudente e corajosa? | Ela falaria do problema e ajudaria a resolvê-lo | Pode orientar pouco em detalhes técnicos |

O utilitarismo de Jeremy Bentham e John Stuart Mill é o exemplo mais conhecido do consequencialismo. Immanuel Kant é a referência da ética do dever: uma de suas ideias é tratar as pessoas sempre também como fim, e nunca só como meio. A ética das virtudes remonta a Aristóteles.

Use as três como lentes. Quando concordam, a decisão ganha força. Quando divergem, você descobre onde está o conflito.

### O código profissional

Uma profissão lida com conhecimentos que o público não consegue avaliar sozinho. O paciente não tem como ler o código do aplicativo. Essa **assimetria** aumenta a responsabilidade de quem desenvolve.

A Sociedade Brasileira de Computação (SBC) aprovou em 2024 a versão atualizada de seu Código de Ética e Conduta Profissional. É uma tradução do código da federação internacional IFIP, que adapta o da ACM, associação internacional da área. Ele se organiza em quatro partes:

1. **Princípios gerais:** contribuir para a sociedade, evitar danos, ser honesto, não discriminar, respeitar o trabalho criativo, a privacidade e a confidencialidade.
2. **Responsabilidades profissionais:** buscar qualidade, manter a competência, conhecer as regras, avaliar sistemas e riscos, trabalhar nas áreas em que se tem competência e projetar sistemas seguros.
3. **Liderança:** colocar o bem público no centro e criar condições para que a equipe aja bem.
4. **Conformidade:** apoiar o código e tratar suas violações como incompatíveis com ele.

O código não funciona como uma tabela que dá a resposta. **Confidencialidade** e **evitar danos** podem apontar para lados diferentes, e então é preciso justificar a escolha.

### Dano, risco e responsabilidade

**Dano** é uma consequência negativa, física, econômica, psicológica ou social. **Risco** combina a probabilidade e a gravidade. Um erro raro com efeito grave pode exigir ação antes de um erro frequente e leve.

Em um projeto, muitas pessoas participam, e cada uma pode pensar que o problema é de outra. É a **diluição da responsabilidade**. Ter pouca autoridade para decidir não significa não ter nenhuma responsabilidade: você ainda pode registrar, avisar e recusar uma fraude.

### Um método para decidir

1. **Fatos.** O que se sabe, o que é suposição e o que falta verificar?
2. **Afetados.** Quem ganha, quem perde e quem não está na sala?
3. **Valores e deveres.** Que princípios, leis e contratos se aplicam?
4. **Alternativas.** Liste ao menos três. Quase nunca há só "obedecer" ou "pedir demissão".
5. **Testes.** Eu explicaria a decisão em público? Aceitaria estar no lugar de quem é afetado? O que ocorreria se todos agissem assim?
6. **Ação e registro.** Quem fará o quê, até quando, e como será acompanhado?

### Aplicando ao aplicativo

- **Fatos:** a falha foi reproduzida em dois aparelhos. Não se sabe quantos usuários viajam.
- **Afetados:** pacientes, familiares, cliente e equipe.
- **Deveres:** evitar danos, ser honesto, avaliar riscos.
- **Alternativas:** adiar tudo, entregar sem a função de dose, entregar com bloqueio quando o fuso mudar ou entregar calado.
- **Testes:** a última opção não resiste à publicidade nem à troca de lugar.
- **Ação:** mostrar a evidência ao gerente, propor o bloqueio imediato e informar o cliente.

Uma mensagem possível: "Reproduzi uma falha que pode exibir dose errada após mudança de fuso. Recomendo não liberar essa função. Consigo entregar o restante amanhã e a correção testada na quinta. Precisamos avisar o cliente ainda hoje."

Ela traz fato, risco, alternativa e prazo, o que abre mais espaço do que uma acusação.

### Quando o aviso não é ouvido

Procure os canais internos em ordem razoável: a liderança técnica, a gestão, a área de qualidade, a ouvidoria. Guarde registros do que você comunicou, sem copiar dados sigilosos de forma indevida.

Levar uma irregularidade a um canal externo é o que se chama, em inglês, de _whistleblowing_. A decisão envolve a gravidade, a evidência, a tentativa interna, o canal adequado e os riscos de retaliação. Em casos graves, busque orientação jurídica. A urgência de um dano iminente pode mudar a ordem dos passos.

### Conflitos frequentes

- **Conflito de interesses:** recomendar uma ferramenta de uma empresa da qual se recebe comissão, sem informar.
- **Propriedade intelectual:** copiar código sem respeitar a licença.
- **Acesso indevido:** consultar dados de um conhecido só porque o sistema permite.
- **Padrões enganosos:** desenhar a interface para levar a pessoa a escolher o que não queria.
- **Competência:** aceitar um sistema crítico sem conhecimento nem apoio e não avisar.

## Erros comuns

### Dizer que a tecnologia é neutra e parar aí

Um sistema incorpora escolhas sobre dados, padrões e prioridades. Quem usa também tem responsabilidade, mas isso não apaga a de quem projetou.

### Usar "eu só cumpri ordens" como resposta final

A hierarquia influencia o peso de cada responsabilidade, mas não transforma uma fraude em conduta correta.

### Confundir ética com opinião pessoal

Há discordâncias, mas os argumentos podem ser avaliados por fatos, coerência, deveres e efeitos. "É a minha opinião" não encerra a análise.

### Começar pela denúncia pública sem verificar

Uma acusação errada também causa dano. Confirme os fatos e use o canal adequado, salvo quando a urgência exigir ação imediata.

## No dia a dia das empresas

**Dados reais em testes.** Para ganhar tempo, alguém copia o banco de clientes para o computador pessoal. A equipe interrompe a prática, apaga a cópia de forma segura e cria dados fictícios.

**Estimativa pressionada.** O comercial quer prometer em duas semanas o que exige seis. A pessoa desenvolvedora mostra as incertezas e propõe uma primeira parte viável. Dizer sim para agradar também engana o cliente.

**Código com licença.** Antes de incluir uma biblioteca, a equipe verifica se a licença é compatível com o produto e mantém os créditos exigidos. Estar público em um repositório não significa estar livre de condições.
