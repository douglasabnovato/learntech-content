# O circuito leva tempo

A tabela diz que a saída é 1 antes e 1 depois. Mesmo assim, por um instante, ela foi 0. A tabela não mente: ela só não fala do caminho. E um instante basta para disparar um alarme.

**Antes de começar:** o somador de cinco portas, em [Portas que somam](/disciplinas/arquitetura-de-computadores/portas-que-somam), e o grupo que sobrou, no [capítulo 1](/disciplinas/circuitos-digitais/quando-o-desenho-engana).

## A ideia central: a resposta certa chega depois
Toda porta demora. Aqui, para poder contar, cada uma demora **1 passo**. Enquanto o sinal atravessa, a saída mostra respostas que não são de pergunta nenhuma.

Duas contas saem daí: **quanto esperar** (o caminho mais comprido) e **o que aparece no meio** (a resposta falsa, ou *hazard*).

## Exemplo completo: a piscada
A saída é `AB + A'C`. Com B e C em 1, ela vale 1 com A em 1 **e** com A em 0. Agora A cai de 1 para 0:

| Passo | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| A | 0 | 0 | 0 | 0 | 0 |
| A' | 0 | 1 | 1 | 1 | 1 |
| AB | 1 | 0 | 0 | 0 | 0 |
| A'C | 0 | 0 | 1 | 1 | 1 |
| **saída** | 1 | 1 | **0** | 1 | 1 |

`AB` desliga antes de `A'C` ligar, porque o "não" custa um passo. No passo 2, a saída vê os dois em zero.

**O conserto** é acrescentar `BC`. Ele não muda a tabela: é o grupo que **sobra**. Mas fica em 1 durante a troca e segura a saída. O que a economia jogou fora, o tempo pediu de volta.

Nem sempre vale a pena. Se quem lê a saída espera ela assentar, como no [capítulo 5](/disciplinas/circuitos-digitais/na-hora-certa), a piscada não faz mal.

## O "vai um" adiantado
No somador em fila, cada casa espera a anterior. Partindo de 15 + 0 já pronto e pedindo 15 + 1, a saída mostra, passo a passo:

`15 15 14 12 12 8 8 0 16`

Sete respostas que ninguém pediu, até o 16.

Dá para calcular todos os "vai um" direto das entradas. Um "vai um" sai da casa 1 se ela o **gera** (os dois bits são 1), ou se ela o **passa** adiante e a casa 0 gerou. E assim por diante. Custa mais portas, e com mais entradas cada:

| Bits | Em fila: passos | portas | Adiantado: passos | portas |
|---|---|---|---|---|
| 4 | 8 | 20 | 4 | 30 |
| 8 | 16 | 40 | 4 | 76 |
| 32 | 64 | 160 | 4 | 688 |

São portas do modelo, que podem ter qualquer número de entradas. Só por isso o adiantado fica em 4. Na prática, portas de 33 entradas não existem, e se dividem em grupos. Mas a troca é essa: **gastar portas para ganhar tempo**.

A [demonstração](/laboratorio/o-circuito-leva-tempo) mostra a piscada passo a passo, o conserto e a soma que passa por respostas que ninguém pediu.

## O pior caso é raro
Testamos todas as trocas de um par de números de 4 bits, já assentado, para outro: 256 × 256 = 65.536. Só 3.072 levam os 8 passos: menos de 5%. O relógio, porém, tem de esperar por elas, sempre. Quem escolhe o ritmo é o pior caso.

## O que é "1", em volts?
A porta não vê 0 e 1: vê tensão. Cada família combina faixas. Com 5 volts:

| Família | Entrega como 0 | Aceita como 0 | Aceita como 1 | Entrega como 1 |
|---|---|---|---|---|
| **TTL** | até 0,4 | até 0,8 | desde 2,0 | desde 2,4 |
| **CMOS** | perto de 0 | até 1,5 | desde 3,5 | perto de 5 |

As faixas de [entrada](https://en.wikipedia.org/wiki/Logic_level) são mais largas que as de saída. A diferença é a **folga contra ruído**: na TTL, `2.4 - 2.0` dá 0,4 volt no 1, e `0.8 - 0.4` dá 0,4 no 0. Na CMOS, os limites acompanham a alimentação: 30% e 70% dela. Entre as faixas, ninguém promete nada.

**Misturar famílias.** Uma TTL entrega 2,4 e jura que é 1. A CMOS quer 3,5. Pode funcionar na bancada e falhar no calor. Há peças CMOS com entrada no padrão TTL, feitas para isso.

**Quantas portas uma alimenta?** É o **leque de saída**. Na TTL comum, cerca de 10: cada entrada puxa corrente. Na CMOS a entrada quase não puxa, mas cada uma é um balde a encher: mais portas, mais **demora**.

**E a conta de luz?** A CMOS gasta principalmente quando muda; nos chips de hoje, com transistores minúsculos, há também um vazamento que não para. O gasto cresce com a frequência e com o **quadrado** da tensão. De 5 para 3,3 volts, `(3.3/5)**2` dá 0,44: menos da metade. É um bom motivo para a tensão dos chips ter caído tanto.

**Duas saídas no mesmo fio.** Com saídas comuns, dá curto. Há um tipo que só sabe **puxar para 0**, o *coletor aberto*: quem puxa para 1 é um resistor. Várias no mesmo fio fazem um E: basta uma puxar, e o fio vai a 0. É mais lento que os três estados do [capítulo 9](/disciplinas/circuitos-digitais/pecas-que-ja-vem-prontas), e nunca dá curto.

## Passo a passo: conferir o tempo
1. Ache o caminho com mais portas entre uma entrada e uma saída.
2. Some os atrasos. É a sua espera.
3. A saída aciona algo na hora? Procure piscadas.
4. Dois grupos vizinhos sem nada em comum são suspeitos.
5. Cubra com o grupo que sobra, ou só leia depois de assentar.
6. Encurte primeiro o caminho mais comprido. Os outros não mudam nada.

## Para fazer hoje
Num programa seu, ache dois passos que deveriam acontecer juntos. O que se vê entre um e outro?
