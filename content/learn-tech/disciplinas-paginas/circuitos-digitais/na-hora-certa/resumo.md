# Na hora certa

Uma porta de banco com duas folhas: a segunda só abre depois que a primeira fecha. Parece exagero, até a fila inteira passar de uma vez. O bit também precisa das duas portas.

**Antes de começar:** a trava feita com duas portas, em [Portas que somam](/disciplinas/arquitetura-de-computadores/portas-que-somam), e as piscadas, do [capítulo 4](/disciplinas/circuitos-digitais/o-circuito-leva-tempo).

## A ideia central: aberto não é o mesmo que agora
Duas peças guardam um bit, e a diferença é **quando** elas olham:

- a **trava** (*latch*) deixa passar **enquanto** o relógio está em 1;
- o **flip-flop** olha só no **instante** em que o relógio sobe.

## Por dentro da trava
A trava mais simples é a **SR**, duas portas em círculo. Há duas versões, e elas falam ao contrário:

| Quero | Com NÃO OU: S, R | Com NÃO E: S', R' |
|---|---|---|
| guardar | 0, 0 | 1, 1 |
| ligar | 1, 0 | 0, 1 |
| apagar | 0, 1 | 1, 0 |
| **não faça** | 1, 1 | 0, 0 |

Na versão com NÃO E, as entradas valem em **0**. Na linha proibida, as duas saídas ficam iguais, 0 e 0 com NÃO OU, 1 e 1 com NÃO E, e a segunda deixa de ser o contrário da primeira. Se as entradas voltam a "guardar" juntas, ninguém sabe qual lado ganha.

Dois passos levam até a trava deste capítulo:

1. **SR com porteiro:** um E em cada entrada, com o relógio. Fechado, chega 0, 0: guarda;
2. **D transparente:** S recebe o dado, e R, o contrário dele. A linha proibida não acontece mais.

## Exemplo completo: o mesmo sinal, duas memórias

| Instante | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| relógio | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 |
| dado | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| **trava** | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| **flip-flop** | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |

O dado mudou no meio do relógio, nos instantes 2 e 6. A trava foi atrás. O flip-flop ficou com o que viu na subida, nos instantes 1 e 5.

Por dentro, um flip-flop comum são **duas travas**, com relógios opostos: uma fecha quando a outra abre. É a porta do banco.

## A corrida do JK
O tipo **JK** tem duas entradas: J liga, K desliga. Com as duas em 1, ele **vira**: o que era 0 fica 1.

| J | K | Próximo |
|---|---|---|
| 0 | 0 | fica como está |
| 1 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 1 | o contrário |

Agora faça um JK com uma trava simples e deixe o relógio aberto por cinco passos, com J = K = 1:

`0 1 0 1 0 1`

Ele vira a cada passo, porque a saída volta para a entrada com a porta ainda aberta. O resultado depende de o relógio ter durado cinco passos ou quatro. É a **corrida**. Com subida de relógio, vira uma vez só.

A [demonstração](/laboratorio/na-hora-certa) manda o mesmo sinal a uma trava e a um flip-flop, e deixa o JK correr.

## A que velocidade?
Entre um flip-flop e o próximo há portas. O relógio tem de caber:

> saída do flip-flop + caminho mais longo + tempo de o dado ficar quieto antes da subida

Com 2, 6 e 1 nanossegundos: 9 ns por volta. São **111 milhões** por segundo. Aqui está a utilidade de esperar: as piscadas do capítulo 4 acontecem **entre** as subidas, e ninguém olha.

E se o dado muda exatamente na subida? O flip-flop pode ficar indeciso por um tempo. É a [metaestabilidade](https://en.wikipedia.org/wiki/Metastability_%28electronics%29). Um botão, que não conhece o relógio, faz isso um dia. O costume é passar o sinal por **dois** flip-flops seguidos: o segundo só olha quando o primeiro já teve tempo de decidir. Não zera a chance, mas a deixa minúscula.

## Passo a passo: um bit bem guardado
1. Um relógio só, para todos.
2. Flip-flop, e não trava, salvo motivo escrito.
3. Sinal de fora passa por dois flip-flops.
4. Botão treme ao ser apertado: espere uns milissegundos antes de acreditar.
5. Some o caminho mais longo e confira se cabe.
6. Diga em que valor tudo começa ao ligar.

## Para fazer hoje
Num formulário seu, clique duas vezes bem rápido em "Enviar". Quantas vezes gravou?
