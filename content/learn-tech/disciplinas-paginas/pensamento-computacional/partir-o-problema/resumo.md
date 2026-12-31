# Partir o problema e escolher o que importa

"Organizar a festa" assusta. "Contar quantas cadeiras temos" não. Os dois primeiros pilares do pensamento computacional servem para sair do primeiro e chegar ao segundo.

**Para quem é.** Quem tem um problema grande na mão e não sabe por onde começar. Leia antes [Rápido e sem juízo](/disciplinas/pensamento-computacional/rapido-e-sem-juizo).

## A ideia central: menor e mais simples

| \ | Decomposição | Abstração |
|---|---|---|
| Faz o quê | parte um problema em outros menores | deixa de fora o que não muda a resposta |
| Pergunta | isto dá para dividir? | se eu ignorar isto, a resposta muda? |
| Pare quando | cada parte couber na cabeça | só sobrar o que importa **para esta pergunta** |
| Erro comum | partes que dependem todas umas das outras | jogar fora algo que importava |

A pesquisadora Jeannette Wing, num [artigo de 2006](https://www.cs.cmu.edu/~15110-s13/Wing06-ct.pdf), diz que essa forma de pensar é para todos, e não só para quem é da computação.

## Exemplo completo: o mutirão da praça
Vinte vizinhos querem limpar a praça no sábado. Alguém disse "é muita coisa".

**Decompor.** Primeiro corte, e depois o corte de um dos pedaços:

| Parte | Precisa esperar outra? | Pronta quando |
|---|---|---|
| 1. Recolher o lixo | não | nenhum saco solto no chão |
| 2. Pintar os bancos | sim, a 1 | seis bancos com duas demãos |
| 3. Podar as plantas baixas | não | caminho livre |
| 4. Lanche | não | 20 porções às 10h |

"Pintar os bancos" ainda é grande. Então: lixar, primeira demão, esperar secar, segunda demão. **Esperar** também é uma parte, e quem a esquece se atrasa.

**Abstrair.** Quantas latas de tinta comprar?

| O que se sabe dos bancos | Muda a resposta? |
|---|---|
| são 6 | sim |
| cada um tem 1,5 m² para pintar | sim |
| levam 2 demãos | sim |
| foram doados em 1998 | não |
| um deles tem um coração riscado | não |

6 × 1,5 × 2 = 18 m². Se a lata cobre 10 m², são 1,8 lata. Compram-se **2**.

O coração riscado não importa para a tinta. Para a festa de 30 anos da praça, talvez seja o que mais importa. **A abstração depende da pergunta.**

## Passo a passo
1. Escreva o problema em uma frase, com o resultado que se quer.
2. Divida em três a cinco partes. Menos que isso não ajudou; mais que isso confunde.
3. Em cada parte, escreva "pronta quando…".
4. Marque quem espera quem. O que não espera pode ser feito ao mesmo tempo.
5. Divida de novo só o que ainda assusta.
6. Para cada conta ou decisão, liste o que se sabe e risque o que não muda a resposta.
7. Guarde o que foi riscado: outra pergunta pode precisar.

## Para fazer hoje
- [ ] Dividi uma coisa que estou adiando e fiz a menor das partes.
