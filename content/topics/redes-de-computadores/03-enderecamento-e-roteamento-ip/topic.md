---
title: Endereçamento e roteamento IP
summary: Como dividir uma rede em sub-redes, calcular faixas de endereços e prever que rota um pacote vai seguir.
estimatedMinutes: 70
requires:
  - arquitetura-e-organizacao-de-computadores/conversoes-entre-bases
  - redes-de-computadores/protocolos-de-inter-rede
  - introducao-a-programacao/funcoes
references:
  - author: "COMER, Douglas E."
    title: "Interligação em redes com TCP/IP, v. 1"
    publisher: "Campus"
    year: 2006
  - author: "KUROSE, James F.; ROSS, Keith W."
    title: "Redes de computadores e a Internet: uma abordagem top-down"
    publisher: "Pearson"
    year: 2006
  - author: "TANENBAUM, Andrew S.; WETHERALL, David"
    title: "Redes de computadores"
    publisher: "Pearson"
    year: 2011
---

## Explicação

Uma empresa tem a faixa 192.168.10.0/24 e quer separar desenvolvimento, suporte, administração e a ligação entre dois roteadores. Quantos computadores cabem em cada parte? O 192.168.10.77 fica em qual delas? E como um roteador decide para onde mandar um pacote sem conhecer cada máquina do mundo? As três respostas saem da mesma ideia: um endereço IP tem uma parte que identifica a **rede** e outra que identifica a **máquina**.

### Prefixo e máscara

Um endereço IPv4 tem 32 bits, escritos como quatro números de 0 a 255. A notação `/n`, chamada **CIDR**, diz que os primeiros $$n$$ bits são o **prefixo**, comum a toda a rede. Os $$32 - n$$ restantes numeram as máquinas.

A **máscara** escreve a mesma informação como endereço: bits 1 no prefixo e 0 no resto. Um /26 tem 26 bits 1:

```text
11111111.11111111.11111111.11000000  =  255.255.255.192
```

Em uma sub-rede comum, dois endereços são reservados: o primeiro, com todos os bits de máquina em 0, é o **endereço da rede**; o último, com todos em 1, é o de **difusão** (_broadcast_). Portanto:

$$
\text{máquinas} = 2^{32 - n} - 2
$$

| Prefixo | Máscara no último byte | Endereços | Máquinas |
| ------- | ---------------------- | --------- | -------- |
| /24     | 0                      | 256       | 254      |
| /25     | 128                    | 128       | 126      |
| /26     | 192                    | 64        | 62       |
| /27     | 224                    | 32        | 30       |
| /28     | 240                    | 16        | 14       |
| /30     | 252                    | 4         | 2        |

Ligações entre só dois roteadores também podem usar /31, com os dois endereços aproveitados, exceção definida na RFC 3021.

### Em que sub-rede está este endereço?

O computador faz um **E** bit a bit entre endereço e máscara. À mão, use o tamanho do bloco. Para 192.168.10.77/27:

1. O bloco tem $$2^{32-27} = 32$$ endereços.
2. Os blocos começam em 0, 32, 64, 96...
3. O 77 está entre 64 e 95. A rede é **192.168.10.64/27**, a difusão é 192.168.10.95, e as máquinas vão de .65 a .94.

O mesmo vale quando a divisão cai em outro byte. Para 172.16.45.200/21, sobram 11 bits, dos quais 3 estão no terceiro byte. O bloco nesse byte é de 8: 0, 8, ..., 40, 48. O 45 está entre 40 e 47. A rede é 172.16.40.0/21, e a difusão, 172.16.47.255.

### Dividir conforme a necessidade

Com sub-redes de tamanhos diferentes (**VLSM**), nada obriga a dar 62 endereços a quem precisa de 2. Atenda **da maior para a menor**, para que cada bloco comece em um múltiplo do próprio tamanho. Para a empresa do início, já contando o endereço do roteador em cada sub-rede:

| Uso              | Precisa | Prefixo | Rede              | Máquinas    | Difusão |
| ---------------- | ------- | ------- | ----------------- | ----------- | ------- |
| Desenvolvimento  | 61      | /26     | 192.168.10.0/26   | .1 a .62    | .63     |
| Suporte          | 29      | /27     | 192.168.10.64/27  | .65 a .94   | .95     |
| Administração    | 13      | /28     | 192.168.10.96/28  | .97 a .110  | .111    |
| Entre roteadores | 2       | /30     | 192.168.10.112/30 | .113 a .114 | .115    |

De .116 a .255 sobram endereços livres para crescer.

O módulo `ipaddress` do Python confere tudo isso:

```python
import ipaddress

interface = ipaddress.ip_interface("192.168.10.77/27")
rede = interface.network
print(rede)
print(rede.netmask)
print(rede.broadcast_address)
print(rede.num_addresses - 2)
```

```text
192.168.10.64/27
255.255.255.224
192.168.10.95
30
```

### Endereços com papel especial

| Faixa                                         | Uso                                      |
| --------------------------------------------- | ---------------------------------------- |
| 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16     | privados: não são roteados na Internet   |
| 127.0.0.0/8                                   | a própria máquina                        |
| 169.254.0.0/16                                | configuração automática local, sem DHCP  |
| 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 | reservados para exemplos em documentação |

Máquinas com endereço privado saem para a Internet por um equipamento com **NAT**, que troca o endereço e a porta de origem pelos seus e anota a troca para desfazê-la na resposta. Por isso, uma conexão que vem de fora não encontra uma máquina interna sem uma regra explícita.

No **IPv6**, os endereços têm 128 bits, escritos em hexadecimal, como `2001:db8:10::5`. A ideia de prefixo é a mesma, e uma sub-rede local usa normalmente /64.

### Como um pacote é encaminhado

Ao enviar, o computador compara o destino com a própria sub-rede. Se pertence a ela, entrega direto. Se não, manda ao **roteador padrão**.

O roteador consulta a **tabela de rotas**, que lista prefixos, e não máquinas:

| Destino       | Próximo salto |
| ------------- | ------------- |
| 10.0.0.0/8    | A             |
| 10.20.0.0/16  | B             |
| 10.20.16.0/20 | C             |
| 0.0.0.0/0     | D             |

Várias linhas podem servir. Vence o **prefixo mais longo**, que é o mais específico:

- 10.20.30.200 pertence a /8, /16 e /20 (que vai de 10.20.16.0 a 10.20.31.255). Vai para **C**.
- 10.20.40.1 está fora do /20. Vai para **B**.
- 10.99.1.1 só combina com /8. Vai para **A**.
- 203.0.113.9 só combina com 0.0.0.0/0, a **rota padrão**. Vai para **D**.

A ordem das linhas não importa.

### Agregar rotas

Prefixos vizinhos podem ser anunciados como um só. As redes 10.8.4.0/24, 10.8.5.0/24, 10.8.6.0/24 e 10.8.7.0/24 formam **10.8.4.0/22**, pois são quatro blocos seguidos e o primeiro começa em um múltiplo de 4. É assim que as tabelas da Internet não precisam de uma linha para cada rede.

### De onde vêm as rotas

- **Estáticas**: alguém configura. Servem para redes pequenas.
- **Dinâmicas**: os roteadores trocam informações e se adaptam a falhas.

Dentro de uma organização, protocolos como o **OSPF** usam a técnica de **estado de enlace**: todos conhecem o mapa e calculam o menor caminho. Na técnica de **vetor de distância**, usada pelo RIP, cada roteador conhece só as distâncias que os vizinhos informam. Entre organizações, o **BGP** anuncia prefixos junto com a lista de redes atravessadas e escolhe rotas também por critérios comerciais, e não só pela distância.

## Erros comuns

### Esquecer o roteador na contagem

Com 30 máquinas, um /27 parece perfeito. Mas o roteador precisa de um endereço, e já são 31. Use /26.

### Começar uma sub-rede em qualquer número

Não existe 192.168.10.16/27. O bloco de 32 começa em 0, 32, 64... O endereço .16 pertence à rede .0/27.

### Escolher a primeira rota que combina

A tabela não é lida como uma sequência de `if`. O roteador procura o prefixo mais longo, mesmo que a rota padrão apareça antes.

### Usar a máscara errada em uma máquina

Se um computador está configurado com /24 em uma rede /26, ele acha que endereços de outras sub-redes são vizinhos e tenta alcançá-los por ARP, sem passar pelo roteador. O sintoma é estranho: alguns destinos funcionam, e outros não.

## No dia a dia das empresas

**Rede na nuvem.** Ao criar um ambiente, a equipe escolhe a faixa da rede e divide em sub-redes públicas e privadas. Provedores reservam alguns endereços além dos dois clássicos, então vale consultar a documentação antes de usar blocos muito pequenos.

**Faixas que se sobrepõem.** Duas empresas ligam suas redes por VPN, e as duas usam 192.168.0.0/24. O computador acha que o destino é local e nunca manda o pacote pelo túnel. Planejar faixas diferentes desde o início evita uma renumeração.
