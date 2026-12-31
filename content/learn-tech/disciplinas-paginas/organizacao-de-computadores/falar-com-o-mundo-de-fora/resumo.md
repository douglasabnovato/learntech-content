# Falar com o mundo de fora

O disco responde em milésimos de segundo. O processador conta em bilionésimos. Entre um pedido e a resposta cabem **milhões** de instruções. Este capítulo mostra como não desperdiçá-las, e o que fazer quando o disco quebra.

**Antes de começar:** a diferença entre acertar e faltar, do [capítulo 6](/disciplinas/organizacao-de-computadores/o-mesmo-laco-mais-faltas).

## A ideia central: chegar custa mais que carregar
Num disco que gira, ler tem três tempos:

| Parte | Num disco de 7.200 voltas por minuto |
|---|---|
| mover o braço | 8 ms (suposto) |
| esperar meia volta | 4,17 ms |
| transferir 4 KB, a 150 MB por segundo | 0,03 ms |
| **total** | **12,2 ms** |

O dado mesmo é a menor parte. Daí a conta que explica muita lentidão:

- **1.000 pedaços espalhados:** 1.000 × 12,2 ms = **12,2 segundos**;
- **1.000 pedaços seguidos:** 12,2 + 27,3 = **39,5 ms**.

Trezentas vezes. No disco sem partes móveis não há braço nem volta, e a diferença cai muito, mas não some.

## Exemplo completo: perguntar ou ser avisado?
Um processador de 2 GHz gasta 800 ciclos para perguntar a um aparelho "tem algo novo?".

| Aparelho | Perguntas por segundo | Ciclos | Parte do processador |
|---|---|---|---|
| sensor da porta | 5 | 4 mil | 0,0002% |
| rede rápida | 200 mil | 160 milhões | **8%** |

O sensor pode ser perguntado. Para a rede, há dois jeitos melhores:

- **Interrupção:** o aparelho avisa. O processador larga o que faz, atende e volta. Custa pouco quando os avisos são raros.
- **Acesso direto à memória:** o processador diz "ponha 4 KB aqui e me avise no fim". O aparelho faz a cópia sozinho, e chega **um** aviso, e não mil.

O mesmo dilema existe na web: a página pergunta de tempos em tempos, ou o servidor avisa?

## O caminho: barramento
Os aparelhos chegam à memória por um caminho dividido, o **barramento**. A ideia está em [Arquitetura de Computadores, capítulo 1](/disciplinas/arquitetura-de-computadores/o-que-ha-dentro-da-caixa), e os fios que se soltam, em [Circuitos Digitais, capítulo 9](/disciplinas/circuitos-digitais/pecas-que-ja-vem-prontas). Aqui interessa **quanto passa**.

Suponha 100 milhões de batidas por segundo, 8 bytes por batida, 1 batida para dizer o endereço e 5 de espera da memória:

| Pedido | Bytes | Batidas | Milhões de bytes por segundo |
|---|---|---|---|
| um número | 8 | 1 + 5 + 1 = 7 | 114 |
| um bloco de cache | 64 | 1 + 5 + 8 = 14 | 457 |

Oito vezes mais dados no dobro do tempo. É o disco outra vez: **chegar custa mais que carregar**.

- **Síncrono:** todos seguem o mesmo relógio. Rápido e curto, porque o relógio chega torto a quem está longe.
- **Assíncrono:** sem relógio, com um aperto de mão: "quero", "está aqui", "peguei", "pode soltar". Aceita aparelhos de velocidades diferentes.

Dois querem falar ao mesmo tempo? Um **árbitro** escolhe. Por prioridade, o de baixo pode esperar para sempre; em roda, todos têm vez. Hoje, muitos barramentos viraram ligações **ponto a ponto**, com uma peça no meio que distribui: ninguém divide o fio.

**O acesso direto (DMA), em números.** Trazer 4 KB de 4 em 4 bytes, com uma interrupção de 800 ciclos cada: 1.024 × 800 = 819.200 ciclos. Com o DMA, o processador gasta o tempo de dar a ordem e de receber **um** aviso. O aparelho e o processador passam a disputar a memória, e ela pode estar [velha ou nova demais](https://en.wikipedia.org/wiki/Direct_memory_access) em relação à cache: o sistema precisa mandar limpar a cache antes, ou o circuito confere sozinho.

**Duas medidas:** quantos **pedidos** por segundo e quantos **bytes** por segundo. Um banco de dados vive da primeira; um vídeo, da segunda. Um aparelho pode ser ótimo numa e ruim na outra.

A [demonstração](/laboratorio/falar-com-o-mundo-de-fora) soma os tempos do disco, compara perguntar com ser avisado, enche o barramento e recupera um disco perdido.

## Quando o disco quebra
Vários discos juntos formam um **RAID**. Com quatro discos de 2 TB:

| Tipo | Como guarda | Cabe | Quantos podem quebrar |
|---|---|---|---|
| 0 | reparte entre todos | 8 TB | **nenhum** |
| 1 + 0 | pares iguais | 4 TB | até um de cada par |
| 5 | reparte, com uma conta de reserva | 6 TB | um |

A conta de reserva do tipo 5 é o "ou exclusivo". Três dados: `1010`, `0110` e `1100`. A reserva é `0000`. Perdeu o segundo? `1010`, `1100` e `0000` dão `0110`: ele voltou.

O tipo 0 é mais rápido e **mais** frágil que um disco só. A documentação do Linux o chama de [pseudo-RAID, sem redundância](https://man7.org/linux/man-pages/man4/md.4.html).

**RAID não é cópia de segurança.** Se você apagar um arquivo, ele some de todos os discos ao mesmo tempo.

## Passo a passo: entrada e saída lenta
1. Meça o tempo de espera, e não só o de conta.
2. Conte **quantos** pedidos são feitos. O número costuma ser a surpresa.
3. Junte pedidos pequenos num grande.
4. Peça em sequência o que será lido em sequência.
5. Faça outra coisa enquanto espera.
6. Só então pense em trocar o aparelho.

## Para fazer hoje
Ache um laço no seu código que lê arquivo, rede ou banco. Conte quantas viagens ele faz com 10 itens e com 1.000.
