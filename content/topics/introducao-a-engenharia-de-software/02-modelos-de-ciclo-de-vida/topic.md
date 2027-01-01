---
title: Modelos de ciclo de vida
summary: Como os modelos cascata, incremental, evolutivo e espiral organizam o trabalho e como escolher entre eles.
estimatedMinutes: 45
requires:
  - introducao-a-engenharia-de-software/historia-e-areas
references:
  - author: SOMMERVILLE, I.
    title: Engenharia de software
    publisher: Pearson Prentice Hall
    year: 2011
  - author: PRESSMAN, R. S.
    title: "Engenharia de software: uma abordagem profissional"
    publisher: AMGH
    year: 2016
---

## Explicação

Uma escola quer um sistema com matrícula, notas e biblioteca. A equipe tem um ano. Ela pode passar três meses só levantando necessidades, depois projetar, programar e entregar tudo em dezembro. Ou pode entregar a matrícula em abril, as notas em agosto e a biblioteca em dezembro. O trabalho total é parecido, mas os riscos são bem diferentes. Decidir essa organização é escolher um modelo de ciclo de vida.

### Processo e ciclo de vida

Um **processo de software** é o conjunto de atividades, com responsáveis, resultados e regras, que leva à produção e à evolução de um software. Toda equipe tem um processo, mesmo que nunca o tenha escrito.

O **ciclo de vida** é o percurso do software, da ideia inicial até ser desativado. Um **modelo de ciclo de vida** é uma representação simplificada desse percurso: mostra como as atividades se organizam no tempo e quando há entregas. É um ponto de partida, que cada equipe adapta.

### Cascata

No modelo **cascata**, as fases vêm em sequência, e cada uma começa quando a anterior é aprovada:

```text
Requisitos -> Projeto -> Implementação -> Testes -> Operação e manutenção
```

A sequência facilita contratos e acompanhamento, e a documentação de cada fase serve de base para a seguinte. O preço é que o cliente só vê o sistema funcionando no fim. Se um requisito foi mal compreendido no primeiro mês, o engano atravessa todas as fases e aparece quando corrigi-lo exige refazer projeto, código e testes.

O modelo é razoável quando os requisitos são conhecidos e estáveis, ou quando mudar depois é muito difícil, como em software embarcado em um equipamento cujo hardware já foi definido.

### Incremental

No modelo **incremental**, o sistema é dividido em partes utilizáveis, os **incrementos**. Cada um passa por requisitos, projeto, código e testes, e se soma ao que já existe:

```text
Incremento 1: requisitos -> projeto -> código -> testes -> matrícula em uso
Incremento 2: requisitos -> projeto -> código -> testes -> + notas em uso
Incremento 3: requisitos -> projeto -> código -> testes -> + biblioteca em uso
```

O cliente recebe valor antes, e o que se aprende em um incremento melhora o próximo. Em troca, é preciso cuidar da estrutura do sistema para que as partes se encaixem, porque incrementos feitos às pressas degradam o código.

### Iterativo e evolutivo

Uma **iteração** é uma passagem pelo ciclo de atividades. No desenvolvimento **iterativo**, você volta à mesma parte para melhorá-la. Iterativo e incremental não são a mesma coisa:

- **Incremental**: acrescentar partes. Primeiro a matrícula, depois as notas.
- **Iterativo**: refinar partes. A matrícula começa com um formulário simples e, na volta seguinte, ganha envio de documentos.

Na prática, quase todos os processos atuais fazem as duas coisas.

Uma técnica evolutiva comum é a **prototipação**: construir uma versão rápida para tirar dúvidas. O protótipo **descartável** serve só para aprender e vai para o lixo depois. O protótipo **evolutivo** é construído com qualidade para se transformar no produto. A equipe precisa combinar com o cliente, desde o início, de qual dos dois se trata.

### Espiral

O modelo **espiral**, proposto por Barry Boehm nos anos 1980, organiza o projeto em voltas guiadas pelos **riscos**. Em cada volta, a equipe:

1. define objetivos, alternativas e restrições;
2. avalia os riscos e age para reduzi-los, por exemplo com um protótipo;
3. desenvolve e verifica a parte daquela volta;
4. avalia o resultado e planeja a próxima.

Se a maior incerteza é "o reconhecimento de voz entende nossos usuários?", ela é investigada na primeira volta, antes de gastar com o resto. O modelo pede pessoas capazes de analisar riscos e costuma ser pesado demais para projetos pequenos.

### Exemplo resolvido: quando o valor chega

Suponha que cada módulo da escola leve 4 meses e, depois de entregue, economize R$ 10 mil por mês. Quanto se economiza até o fim do mês 18?

**Entrega única no mês 12.** Os três módulos ficam em uso por 6 meses:

$$
3 \cdot 10 \cdot 6 = 180 \text{ mil reais}
$$

**Entregas nos meses 4, 8 e 12.** Os módulos ficam em uso por 14, 10 e 6 meses:

$$
10 \cdot (14 + 10 + 6) = 300 \text{ mil reais}
$$

O esforço foi o mesmo, e a diferença de R$ 120 mil veio só da ordem das entregas. O cálculo é simplificado: ignora o custo de implantar três vezes e supõe que cada módulo seja útil sozinho. Se a matrícula não servisse para nada sem as notas, essa vantagem desapareceria.

### Como escolher

| Situação do projeto                                         | Modelo que tende a ajudar   |
| ----------------------------------------------------------- | --------------------------- |
| Requisitos claros, estáveis e exigência de aprovação formal | Cascata                     |
| Dá para dividir em partes úteis, e há urgência por algumas  | Incremental                 |
| O cliente não sabe bem o que quer ou a ideia é nova         | Iterativo, com prototipação |
| Projeto grande, caro e com incertezas técnicas sérias       | Espiral                     |

Faça quatro perguntas: quanto os requisitos vão mudar? O cliente pode participar com frequência? O sistema pode ser entregue em partes? O que acontece se der errado? As respostas podem levar a uma combinação. Uma empresa pode seguir etapas formais para o módulo que controla um equipamento e trabalhar em ciclos curtos na tela de relatórios.

## Erros comuns

### Chamar qualquer divisão em fases de incremental

"Mês 1, banco de dados. Mês 2, regras. Mês 3, telas." Nenhuma dessas partes é utilizável sozinha, e o cliente só recebe algo no fim. Isso é uma cascata com outro nome. Um incremento atravessa todas as camadas e entrega algo que alguém consegue usar.

### Transformar o protótipo descartável em produto

O cliente vê a tela pronta e pede para colocar no ar. Como o protótipo foi feito sem validação, segurança nem testes, os problemas chegam junto com os usuários. Combine antes que o protótipo será jogado fora ou construa-o, desde o começo, com qualidade de produto.

### Considerar a cascata sempre errada

A crítica justa é a usá-la quando os requisitos são incertos. Se as regras estão fechadas e uma mudança tardia seria caríssima, planejar bastante no início faz sentido. Avalie o contexto antes de descartar o modelo.

### Iterar sem ouvir ninguém

A equipe trabalha em ciclos de duas semanas, mas só mostra o sistema ao cliente depois de seis meses. Os ciclos existem, e o benefício principal não. Sem retorno de quem usa, uma iteração é só um prazo mais curto.

## No dia a dia das empresas

**Contrato com escopo fechado.** Um órgão exige documento de requisitos aprovado e preço definido antes de começar. A empresa contratada cumpre as etapas formais e, dentro da implementação, faz demonstrações quinzenais para descobrir enganos cedo. É uma combinação comum.

**Prova de conceito.** Antes de vender uma integração com o sistema antigo de um cliente, a equipe passa uma semana testando se consegue ler os dados dele. É a lógica do espiral em pequena escala: atacar o maior risco antes de assumir o compromisso.

**Lançamento gradual.** Uma empresa troca o sistema de vendas por partes e começa por uma única loja. Os problemas aparecem com poucos usuários, e as outras lojas recebem uma versão já corrigida.
