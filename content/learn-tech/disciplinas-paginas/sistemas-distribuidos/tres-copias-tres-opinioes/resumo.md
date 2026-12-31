# Três cópias, três opiniões

Para não perder os dados, você guarda três cópias. Agora elas discordam. Qual é a certa? Guardar mais cópias resolveu um problema e criou outro. A saída é uma conta de somar.

**Antes de começar:** por que só a maioria pode ter chefe, no [capítulo 4](/disciplinas/sistemas-distribuidos/quem-manda-quando-o-chefe-some).

## A ideia central: os grupos precisam se cruzar
Não é preciso falar com todas as cópias. Basta que o grupo de quem **lê** tenha sempre alguém do grupo de quem **gravou**.

**gravações + leituras > cópias**

Com 3 cópias, grave em 2 e leia de 2: 2 + 2 > 3. Não há como escolher dois grupos de dois, entre três, sem repetir alguém. Quem lê compara as **versões** e fica com a mais nova.

## Exemplo completo: contar todas as escolhas

| Cópias | Grava em | Lê de | Escolhas possíveis | Leem o velho |
|---|---|---|---|---|
| 3 | 1 | 1 | 9 | **6** |
| 3 | 2 | 1 | 9 | 3 |
| 3 | 2 | 2 | 9 | **0** |
| 3 | 3 | 1 | 3 | 0 |
| 5 | 2 | 3 | 100 | 10 |
| 5 | 3 | 3 | 100 | 0 |

Na primeira linha, você grava e, ao recarregar a página, vê o antigo em 6 de 9 escolhas. "Salvei e não apareceu."

A quarta linha lê rápido, de uma só. Mas, se **uma** cópia cair, ninguém grava.

Para gravar, o cruzamento entre leitura e gravação não basta. Duas gravações ao mesmo tempo também precisam se cruzar. Por isso se grava na **maioria**. E a conta supõe que a gravação terminou: uma que parou no meio pode aparecer numa leitura e sumir na seguinte. Bancos de verdade tratam esse caso.

A [demonstração](/laboratorio/tres-copias-tres-opinioes) deixa você mudar de quantas cópias se lê e quantas máquinas existem.

## Mais cópias, mais firme?
Cada máquina fica no ar 99% do tempo, e as falhas são independentes.

| Precisa de | No ar |
|---|---|
| 1 de 1 | 99% |
| 2 de 2 | **98,01%** |
| 2 de 3 | 99,97% |
| 3 de 4 | 99,94% |
| 3 de 5 | 99,999% |

Com duas cópias, precisando das duas, ficou **pior** que com uma. E quatro é pior que três. Daí o número ímpar.

## Quando a rede se parte
A ligação caiu, e chega um pedido ao lado pequeno. Só há duas respostas:

- **recusar:** ninguém vê dado errado, e alguém fica sem serviço;
- **aceitar:** todos são atendidos, e será preciso conciliar depois.

Não existe a terceira. É o que o **teorema CAP** diz, sem mistério. O C, de consistência, quer dizer que toda leitura vê a última gravação. Sem rede partida, essa escolha nem aparece. E a escolha é por **dado**: o saldo recusa; o carrinho de compras aceita.

## Eventualmente iguais
Muitos sistemas gravam numa cópia e espalham depois. Se ninguém mais mudar, todas ficam iguais. Enquanto isso, a pessoa precisa ao menos **ver o que ela mesma gravou**. Truque comum: por alguns segundos, leia da cópia em que gravou.

O que cada pessoa pode ver enquanto as cópias não se igualam tem nome e contrato: é o [capítulo 11](/disciplinas/sistemas-distribuidos/o-que-se-pode-ver).

## Passo a passo: escolher para cada dado
1. O que acontece se alguém vir o valor de um minuto atrás?
2. O que acontece se ninguém puder gravar por dez minutos?
3. O primeiro é pior? Use a maioria. O segundo? Aceite e concilie.
4. Escreva a regra de conciliar **antes**.
5. Mostre na tela quando o dado pode estar velho.
6. Teste com uma cópia atrasada de propósito.

## Para fazer hoje
Escolha três dados do seu projeto. Para cada um: ver velho ou não poder gravar, o que é pior?
