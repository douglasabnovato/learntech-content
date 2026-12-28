# O caminho de um pacote

"A internet caiu." Quase nunca foi ela. Pode ser o cabo, o Wi-Fi, o endereço, o nome do site ou o próprio site. Quem sabe por onde o pacote passa descobre qual em poucos minutos.

**Antes de começar:** IP, MAC e DNS estão em [Sistemas e aplicações](/fundamentos-da-web/sistemas-e-aplicacoes). Binário está em [O mesmo número com outra roupa](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa). Depois daqui, siga para [Sete andares para um recado](/disciplinas/comunicacao-entre-aplicacoes/sete-andares-para-um-recado), para achar o defeito, e [A pousada em quatro pedaços](/disciplinas/comunicacao-entre-aplicacoes/a-pousada-em-quatro-pedacos), para dividir a rede.

## A ideia central: um envelope dentro do outro
Para mandar uma foto, o computador faz como quem manda uma carta por uma empresa. A carta vai num envelope. O envelope vai num malote. O malote vai num caminhão. Cada um olha **só a etiqueta que lhe interessa**.

| Camada | Cuida de | A etiqueta diz | Exemplos |
|---|---|---|---|
| Aplicação | o que se quer dizer | o pedido | HTTP, SMTP |
| Transporte | entregar tudo, em ordem, ao programa certo | a porta | TCP, UDP |
| Internet | achar o computador do outro lado | o endereço IP | IP |
| Enlace | chegar ao próximo aparelho | o endereço MAC | Ethernet, Wi-Fi |

Na ida, cada camada **põe** a sua etiqueta. Na chegada, cada uma **tira** a sua, na ordem contrária.

## Exemplo completo: uma foto de 100.000 bytes
**1. Quanto cabe em cada pacote?** Numa rede comum, o pacote IP tem no máximo 1.500 bytes. A etiqueta do IP usa 20, e a do TCP, outros 20. Sobram **1.460** para a foto.

**2. Quantos pacotes?** 100.000 ÷ 1.460 = 68,49. São **69**. O último leva só 720 bytes.

**3. O embrulho de um pacote cheio:**

| Depois da camada | Bytes |
|---|---|
| Dados | 1.460 |
| TCP | 1.480 |
| IP | 1.500 |
| Ethernet | 1.518 |

**4. O total na rede.** Cada pacote leva 58 bytes de etiquetas. 69 × 58 = 4.002. Passam **104.002** bytes para entregar 100.000.

**5. No caminho.** A cada roteador, a etiqueta de MAC é **trocada**: ela só vale até o próximo aparelho. O endereço IP do destino continua o mesmo até o fim. Na sua casa há uma exceção: o roteador troca o seu IP de origem, que é interno, pelo da rua.

**6. Na chegada.** Os pacotes podem chegar fora de ordem, e um pode se perder. O TCP numera tudo, pede de novo o que faltou e monta a foto.

> **TCP ou UDP?** O TCP garante e espera. O UDP manda e segue. Num arquivo, um pedaço perdido estraga tudo: TCP. Numa chamada de voz, repetir um som de dois segundos atrás não ajuda: UDP.

## Quem está na mesma rede?
Antes de enviar, o computador pergunta: **o destino está aqui ou lá fora?** Se está aqui, entrega direto. Se não, entrega ao roteador.

A resposta vem da **máscara**. Em `192.168.0.10/24`, o `/24` diz que os 24 primeiros bits são o nome da rede. Restam 8 bits para os aparelhos.

| `192.168.0.10/24` | Valor |
|---|---|
| Máscara | 255.255.255.0 |
| Rede | 192.168.0.0 |
| Aparelhos | de 192.168.0.1 a 192.168.0.254 |
| Aviso a todos | 192.168.0.255 |
| Quantos cabem | 254 |

São 256 combinações, menos duas: a primeira é o nome da rede, e a última fala com todos.

Alguns endereços são **internos** e podem se repetir em cada casa: os que começam com `10.`, os de `172.16.` a `172.31.` e os que começam com `192.168.`

## Passo a passo: "não abre"
Vá de baixo para cima e pare no primeiro que falhar.

1. **Enlace.** O cabo está ligado? O Wi-Fi está conectado?
2. **Endereço.** O aparelho tem um IP da sua rede? Um que começa com `169.254.` quer dizer que ele pediu e ninguém respondeu.
3. **Roteador.** Ele responde ao `ping`?
4. **Internet.** Um endereço de fora responde ao `ping`?
5. **Nome.** O nome do site vira um número? Se o passo 4 deu certo e este não, o problema é o DNS.
6. **Aplicação.** O site responde, mas com erro? O problema está lá, e não aí.

Alguns aparelhos ignoram o `ping` de propósito. Uma falha sozinha não prova nada: compare com outro destino.

## Para fazer hoje
Descubra o IP do seu computador e a máscara. Diga quantos aparelhos cabem na sua rede.
