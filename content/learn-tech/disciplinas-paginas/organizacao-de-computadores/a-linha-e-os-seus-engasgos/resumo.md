# A linha de montagem e os seus engasgos

Montar, assar e embalar uma fornada de pães demora duas horas. Dez fornadas não demoram vinte. Enquanto a primeira assa, a segunda é montada. O processador faz isso com instruções, e quase todos os seus truques servem para uma coisa: **não deixar a linha parar**.

**Antes de começar:** as etapas do processador, no [capítulo 4](/disciplinas/organizacao-de-computadores/um-processador-em-cem-linhas).

## A ideia central: a fornada não fica mais rápida, a fila fica
São cinco etapas: **busca**, **leitura** dos registradores, **conta**, **memória** e **gravação**. Com tempos de 250, 150, 200, 300 e 100 picossegundos:

| \ | Um ciclo por instrução | Linha de montagem |
|---|---|---|
| tamanho do ciclo | 1.000 (a soma) | 300 (a maior etapa) |
| uma instrução | 1.000 | 1.500, um pouco **pior** |
| um milhão | 1.000 microssegundos | 300 microssegundos |

O ganho é de 3,3 vezes, e não de 5, porque as etapas não são iguais.

## O que trava a linha
**1. O dado não chegou.** A segunda instrução precisa do que a primeira ainda está calculando:

```asm
        add  $t1, $t1, $t0
        addi $t0, $t0, -1
        bne  $t0, $zero, volta
```

O `bne` lê o t0 que o `addi` acabou de calcular. Se esperar a gravação, a linha para dois ciclos.

A saída é o **atalho**: um fio leva o resultado direto da conta de uma para a conta da outra. A espera some.

**2. O atalho não basta depois de `lw`.** O valor só existe no fim da etapa de memória. Quem o usa logo em seguida espera **um** ciclo, sempre.

**3. O desvio.** Só depois da conta se sabe para onde ir. As duas instruções que já entraram são jogadas fora.

## Exemplo completo: a soma de 5 até 1
Um simulador nosso conta os ciclos:

| \ | Esperas | Perdidos em desvio | Ciclos |
|---|---|---|---|
| ideal | 0 | 0 | 22 |
| sem atalho | 12 | 8 | **42** |
| com atalho | 0 | 8 | **30** |

O ideal é 18 instruções mais 4, para a última atravessar a linha. Os 8 perdidos são 4 voltas do laço × 2.

Em tempo: um ciclo por instrução daria 18 × 1.000 = 18.000 picossegundos. Com linha e atalho, 30 × 300 = 9.000. **A metade.**

## Trocar a ordem, sem trocar o resultado
Somar dois números de um vetor:

```asm
        lw   $t0, 0($s0)
        add  $t1, $t1, $t0
        lw   $t2, 4($s0)
        add  $t1, $t1, $t2
        sw   $t1, 8($s0)
```

Cada `add` usa o que o `lw` anterior acabou de trazer: duas esperas, **11** ciclos. Suba o segundo `lw` uma linha, e cada valor ganha tempo para chegar: nenhuma espera, **9** ciclos. O compilador faz essa troca por você.

A [demonstração](/laboratorio/a-linha-e-os-seus-engasgos) mostra quatro instruções na linha, conta as esperas com e sem atalho, troca a ordem e aposta no desvio.

## Adivinhar o desvio
Se o laço volta quase sempre, aposte que vai voltar. Acertou: nada se perde. Errou: jogue fora o que entrou. Os processadores de hoje guardam o histórico e acertam muito.

Eles vão além, e executam adiante enquanto esperam. Em 2018, descobriu-se que o trabalho jogado fora deixava rastros na cache, e que dava para ler segredos por ali. São as falhas [Meltdown e Spectre](https://meltdownattack.com/).

## Estudo de caso: do R3000 aos de hoje
As cinco etapas deste capítulo não são só um desenho de livro. São as dos [primeiros processadores RISC](https://en.wikipedia.org/wiki/Classic_RISC_pipeline), como o MIPS R2000 e o R3000, dos anos 1980. Eles tinham também a instrução que roda depois do desvio, que o nosso simulador não faz ([capítulo 4](/disciplinas/organizacao-de-computadores/um-processador-em-cem-linhas)).

Depois, vieram três mudanças:

| \ | R3000 | O que veio depois |
|---|---|---|
| etapas | 5 | mais: o Pentium 4 chegou a [20](https://en.wikipedia.org/wiki/Instruction_pipelining) |
| instruções por batida | até 1 | várias, em linhas lado a lado |
| ordem | a do programa | [fora de ordem](https://en.wikipedia.org/wiki/Out-of-order_execution): quem está pronto passa na frente |

Mais etapas permitem uma batida mais curta. O preço está neste capítulo: errar o desvio joga fora mais trabalho. E fora de ordem não quer dizer bagunça: os resultados são confirmados **na** ordem do programa, para a exceção continuar precisa ([capítulo 8](/disciplinas/organizacao-de-computadores/uma-instrucao-em-varias-batidas)).

## Passo a passo: contar ciclos na mão
1. Escreva as instruções **executadas**, com o laço aberto.
2. Some 4 ao total.
3. Marque quem usa o valor da anterior. Com atalho, só conta depois de `lw`: 1 ciclo.
4. Marque cada desvio tomado: 2 ciclos.
5. Some. Divida pelas instruções: é a média do [capítulo 1](/disciplinas/organizacao-de-computadores/mais-rapido-quanto-e-em-que).

## Para fazer hoje
Pense num trabalho seu em etapas. Qual é a mais lenta? O que está parado esperando por ela agora?
