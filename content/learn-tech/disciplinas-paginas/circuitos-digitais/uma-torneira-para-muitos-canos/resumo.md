# Uma torneira para muitos canos

Uma peça escolhe um fio entre quatro. Parece pouco. Mas, com ela e nada mais, dá para fazer **qualquer** conta lógica de duas letras. Basta escrever as respostas nos fios.

**Antes de começar:** a porta como torneira, em [Sim, não, e, ou](/disciplinas/arquitetura-de-computadores/sim-nao-e-ou).

## A ideia central: separar o caminho do conteúdo
Alguns fios dizem **o quê** (dados). Outros dizem **qual** (seleção). As peças de escolha juntam os dois:

| Peça | Entra | Sai |
|---|---|---|
| **decodificador** | um número de n bits | um só fio aceso, entre 2ⁿ |
| **multiplexador** (mux) | 2ⁿ dados e um número | o dado escolhido |
| **demultiplexador** | um dado e um número | o dado, no fio escolhido |
| **codificador com prioridade** | vários pedidos | o número do mais importante |

## Por dentro
O decodificador é uma porta E para cada número:

`fio0 = A'B'   fio1 = A'B   fio2 = AB'   fio3 = AB`

O mux é o decodificador com os dados ligados e um OU no fim:

`saída = A'B'·d0 + A'B·d1 + AB'·d2 + AB·d3`

## Exemplo completo: a maioria, sem simplificar
O alarme toca quando dois ou mais de três sensores, A, B e C, estão ligados.

**Com um mux de 8.** Ligue A, B e C na seleção. Nos dados, copie a coluna da tabela: `0 0 0 1 0 1 1 1`. Acabou. Sem mapa e sem conta.

**Com um mux de 4.** Use só A e B na seleção, e deixe C para os dados:

| A | B | Dois ou mais? | No fio de dados |
|---|---|---|---|
| 0 | 0 | nunca | 0 |
| 0 | 1 | se C | C |
| 1 | 0 | se C | C |
| 1 | 1 | sempre | 1 |

Metade da peça, e a mesma resposta. Mudou a regra para "exatamente dois"? Troque só os dados: 0, C, C, C'.

Guarde esta ideia: **uma tabela respondendo no lugar de portas**. O [capítulo 8](/disciplinas/circuitos-digitais/descrever-em-vez-de-desenhar) constrói chips inteiros com ela.

A [demonstração](/laboratorio/uma-torneira-para-muitos-canos) responde pela tabela, com oito e com quatro fios, e atende quem tem mais pressa.

## Quem fala primeiro
Quatro aparelhos pedem atenção: 3 é o mais urgente. Com os pedidos 1 e 2 ligados, o codificador com prioridade responde **2**.

Falta um detalhe que todos esquecem: e se ninguém pediu? A resposta 0 seria igual à de "o aparelho 0 pediu". Por isso existe mais um fio: **válido**.

## Passo a passo: usar um mux
1. Ponha na seleção as letras que mais dividem a tabela.
2. Agrupe as linhas pela seleção.
3. Em cada grupo, a saída só pode ser 0, 1, a letra que sobrou ou a negação dela.
4. Escreva isso nos dados.
5. Confira todas as linhas.

## Para fazer hoje
Ache uma sequência de `if` que só escolhe um valor. Escreva-a como tabela.
