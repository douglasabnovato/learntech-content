# Quem é o próximo, e quem nunca é

Em 1997, uma sonda em Marte começou a reiniciar sozinha. Ela tinha um bom sistema de prioridades. O defeito estava justamente nelas: uma tarefa importante esperava por uma sem importância, que nunca conseguia rodar. [Um resumo da história](https://www.cs.cornell.edu/courses/cs614/1999sp/papers/pathfinder.html) mostra como foi achado e consertado.

**Primeira leitura:** [Quem passa na frente](/disciplinas/sistemas-operacionais-ads/quem-passa-na-frente). Aqui há um simulador, o envelhecimento em números e o sorteio.

**Antes de começar:** o revezamento por fatias, em [Sistemas Operacionais do IF](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas).

## A ideia central: prioridade resolve um problema e cria outro
Revezar trata todos por igual. Mas o clique do mouse não é igual à cópia de segurança. Então cada processo ganha uma **prioridade**: de 0 a 7, e 7 é a maior.

A regra: roda quem tiver a maior. Entre iguais, reveza. O problema: quem está embaixo pode **nunca** rodar. Chama-se **inanição**.

## Exemplo completo: quatro processos, fatias de 2

| Processo | Chega em | Precisa de | Prioridade |
|---|---|---|---|
| A | 0 | 6 | 3 |
| B | 0 | 6 | 3 |
| C | 0 | 4 | 1 |
| D | 4 | 4 | 6 |

Um simulador nosso dá esta ordem, uma letra por instante:

```text
AABBDDDDAABBAABBCCCC
```

- **Até 4:** A e B revezam. O C está pronto, e não roda.
- **Em 4** chega o D, com 6. Toma o processador até acabar, em 8.
- **De 8 a 16:** A e B terminam. **Só então** o C começa.

O D esperou 0. O C esperou **16**. Se chegasse sempre alguém com mais de 1, o C esperaria para sempre.

## O conserto: envelhecer
A cada tanto de espera, a prioridade sobe um. Quem roda volta à sua. Com um ponto a cada duas vezes em que foi deixado de lado:

```text
AABBDDDDAABBCCAABBCC
```

O C começa em 12, e não em 16. Ninguém perdeu a prioridade: ela só deixou de ser uma sentença.

Num caso mais duro, dois processos longos de prioridade 5 e um curtinho de prioridade 0, o curto termina em **82** sem envelhecer, e em **22** envelhecendo.

A [demonstração](/laboratorio/quem-e-o-proximo-e-quem-nunca-e) roda a fila com e sem envelhecimento, sorteia bilhetes e repete o caso de Marte com e sem o conserto.

## Outra ideia: sorteio
Dê **bilhetes** a cada processo e sorteie quem roda. A com 50, B com 30 e C com 20:

| Sorteios | A | B | C |
|---|---|---|---|
| 10 | 5 | 1 | 4 |
| 100 | 52 | 29 | 19 |
| 1.000 | 519 | 280 | 201 |
| 100.000 | 50.122 | 30.040 | 19.838 |

Quem tem um bilhete tem chance em todo sorteio: a inanição praticamente some. Em troca, no começo a divisão é irregular. Veja a primeira linha: o C, com menos bilhetes, rodou quatro vezes mais que o B.

O Linux de hoje não sorteia. Ele calcula quanto cada um tem a receber e [escolhe pelo prazo](https://docs.kernel.org/scheduler/sched-eevdf.html).

## O caso de Marte
Três tarefas: uma importante, uma média e uma sem importância. A sem importância pega uma **tranca**. A importante precisa da mesma tranca, e espera. Até aqui, normal. Aí a média entra: ela não quer a tranca, e tem mais prioridade que a dona dela. A dona não roda, não solta, e a importante fica presa.

A importante acabou esperando pela **média**. Por isso o nome: **inversão de prioridade**.

O conserto foi ligar uma opção: quem segura a tranca **herda** a prioridade de quem espera por ela. Assim termina logo e solta.

## Passo a passo: desenhar uma fila com prioridade
1. Use poucos níveis. Se tudo é urgente, nada é.
2. Diga o que acontece entre iguais.
3. Escreva quanto tempo o último pode esperar, no máximo.
4. Ponha o envelhecimento, ou uma parte reservada para os de baixo.
5. Veja se alguém importante depende de alguém sem importância.
6. Meça a espera do **pior** caso, e não só a média.

## Para fazer hoje
Olhe a sua lista de tarefas. Qual é a mais antiga? Que regra a teria feito subir?
