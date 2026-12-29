# Contar e deslocar

Dentro de um relógio de pulso, um cristal treme 32.768 vezes por segundo. Número estranho? É 2 multiplicado por si mesmo 15 vezes. Quinze peças iguais, uma atrás da outra, e o tremor vira um tique por segundo.

**Antes de começar:** o flip-flop que vira, no [capítulo 5](/disciplinas/circuitos-digitais/na-hora-certa).

## A ideia central: quem vira pela metade divide por dois
Um flip-flop que vira a cada subida repete o ciclo na **metade** do ritmo. Ligue outro na saída dele: um quarto. Olhando todos juntos, os bits formam um número que cresce. Dividir e contar são o mesmo circuito.

O cristal do relógio treme a [32.768 Hz](https://en.wikipedia.org/wiki/Quartz_clock) por isso: 2¹⁵. Com 15 divisões, sobra 1 por segundo.

## Exemplo completo: 7 mais 1, de dois jeitos
**Em fila** (ondulante): cada bit vira quando o anterior **cai**. De 7 para 8, os quatro bits mudam, um depois do outro. Quem olha no meio vê:

`7 6 4 0 8`

**Juntos** (síncrono): o mesmo relógio chega a todos. Cada bit decide antes: "viro se todos os de baixo estão em 1". Na subida, viram ao mesmo tempo: `7 8`.

| \ | Em fila | Juntos |
|---|---|---|
| peças a mais | nenhuma | uma porta E por bit |
| números falsos no meio | sim | não, para quem lê na subida |
| ritmo | cai com o número de bits | cai pouco |

Para dividir o tremor de um cristal, em fila serve. Para comparar com um número, não.

A [demonstração](/laboratorio/contar-e-deslocar) mostra os números falsos do contador em fila, a contagem para baixo e uma letra viajando por um fio.

## Contar até dez
Quatro bits vão até 15. Para parar em 9 há dois caminhos:

- **zerar ao ver o 10:** o 10 aparece por um instante, e a piscada pode acionar algo;
- **ao ver o 9, preparar o zero:** na próxima subida, vai de 9 a 0. Sem piscada.

Prefira o segundo.

## Para baixo, e a partir de onde quiser
**Para baixo, em fila:** cada bit vira quando o anterior **sobe**. Basta ligar na outra saída do flip-flop. De 8 para 7:

`8 9 11 15 7`

**Nos dois sentidos, juntos:** um fio de sentido escolhe a pergunta de cada bit: "todos os de baixo estão em 1?", para subir, ou "em 0?", para descer.

**Com carga:** um fio a mais manda copiar um número de fora. Ao ver o último, carregue o primeiro. De 3 a 7:

`3 4 5 6 7 3 4`

São 5 números, e o circuito divide por 5. Troque o número carregado, e a divisão muda sem mexer em fio nenhum.

## Deslocar
Em um **registrador de deslocamento**, cada flip-flop passa o seu bit ao vizinho. Entrando `1`, `0`, `1`, `1`, um por subida, depois de quatro subidas os quatro bits estão lado a lado: `1011`. Entrou em um fio e saiu em quatro. Na outra ponta, faz-se o contrário. É como um cabo fino leva um byte. Para carregar os quatro de uma vez e mandar em fila, há um mux na entrada de cada flip-flop: ou o dado de fora, ou o vizinho.

**Como o outro lado sabe onde começa?** No formato serial mais comum, o fio [descansa em 1](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter). Um **0** avisa que vem coisa, seguem os 8 bits, do menor para o maior, e um **1** fecha. A letra A, 65, vai assim:

`0100000101`

São 10 bits por byte. A 9.600 bits por segundo, `9600/10` dá 960 letras. Os dois lados precisam combinar o ritmo antes, porque o relógio não vai no fio. Um bit de paridade, do [capítulo 2](/disciplinas/circuitos-digitais/o-bit-que-denuncia), pode ir antes do fim.

Deslocar para a esquerda também **multiplica por dois**.

E, se o que entra for uma mistura dos próprios bits, sai uma sequência que parece sorteio. Com quatro bits, entrando o "ou exclusivo" dos dois mais altos:

`1 2 4 9 3 6 13 10 5 11 7 15 14 12 8`

São 15 números diferentes, e recomeça. O zero fica de fora: de zero, ele nunca sai. Isso se chama [LFSR](https://en.wikipedia.org/wiki/Linear-feedback_shift_register). Serve para testar circuitos. **Não** serve para senha: quem vê um pedaço calcula o resto.

## Passo a passo: um contador
1. Até quanto? Ache os bits: 2ⁿ tem de ser maior que o maior número.
2. Quem vai ler o número no meio? Se alguém, faça síncrono.
3. Prepare a volta ao zero com um passo de antecedência.
4. Diga o que fazer nos números que sobram, se um dia aparecerem.
5. Diga em que valor começa.
6. Teste a virada, e não só o meio.

## Para fazer hoje
Conte em binário nos dedos até 31, com uma mão. Que dedo se mexe mais?
