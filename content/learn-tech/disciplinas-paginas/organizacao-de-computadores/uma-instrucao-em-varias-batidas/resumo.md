# Uma instrução em várias batidas

No processador do capítulo 4, todas as instruções esperam pela mais lenta. É como um ônibus que para em todos os pontos, mesmo vazio. Este capítulo parte a instrução em etapas, e cada uma usa só as de que precisa. Depois, faz a pergunta que faltava: e quando **algo dá errado** no meio?

**Antes de começar:** o caminho dos dados, do [capítulo 4](/disciplinas/organizacao-de-computadores/um-processador-em-cem-linhas), e as etapas, do [capítulo 5](/disciplinas/organizacao-de-computadores/a-linha-e-os-seus-engasgos).

## A ideia central: a batida cabe na etapa, e não na instrução
São cinco etapas, uma por batida do relógio. Nem todas as instruções passam por todas:

| Instrução | 1 | 2 | 3 | 4 | 5 | Batidas |
|---|---|---|---|---|---|---|
| `lw` | buscar | entender | conta | memória | gravar | **5** |
| `sw` | buscar | entender | conta | memória | - | **4** |
| `add` | buscar | entender | conta | gravar | - | **4** |
| `beq` | buscar | entender | conta | - | - | **3** |
| `j` | buscar | entender | conta | - | - | **3** |

O `j` não calcula nada: na terceira batida, só põe o destino no PC.

Entre uma batida e outra, os valores precisam de um lugar. Entram **registradores internos**, que o programa não vê: um guarda a instrução, dois guardam o que foi lido, um guarda a conta e um, o dado da memória.

E as peças podem ser **reusadas**. Uma memória só serve à instrução e ao dado, porque são batidas diferentes. Uma unidade de conta só soma o PC, calcula o endereço e faz a conta do programa.

## O controle agora tem memória
No capítulo 4, o controle era uma tabela: instrução entra, fios saem. Agora, os fios dependem também **da etapa**. O controle virou uma **máquina de estados**, como a de [Circuitos Digitais, capítulo 7](/disciplinas/circuitos-digitais/um-botao-so):

1. buscar → entender, sempre;
2. de entender, um caminho para cada tipo de instrução;
3. do fim de cada caminho, volta a buscar;
4. de **entender** (instrução desconhecida), da **conta** (estouro) ou da **memória** (endereço inválido), vai para um estado a mais, o da **exceção**. Ele guarda o endereço da culpada e o motivo, põe no PC o endereço do tratador, e volta a buscar.

Há dois jeitos de construí-la. Com portas, é rápida e difícil de mudar. Com uma pequena memória, em que cada linha diz os fios e a próxima linha, é o **microprograma**: mais lento, e corrigir é trocar a tabela.

## Exemplo completo: ficou mais rápido?
O programa que soma de 5 até 1 tem 18 instruções. Um simulador nosso, em etapas, conta as batidas. Os tempos são os do capítulo 4: etapas de 250, 150, 200, 300 e 100 picossegundos.

| Na soma | Batidas | Cada uma, em ps | Total, em ps |
|---|---|---|---|
| um ciclo por instrução | 18 | 1.000 | **18.000** |
| várias batidas | 67 | 300 | **20.100** |
| linha de montagem | 30 | 300 | **9.000** |

**Ficou mais lento.** A batida é a da etapa mais longa, 300, e as outras quatro sobram: 50, 150, 100 e 200 picossegundos à toa. A média é de 67 ÷ 18 = 3,72 batidas por instrução. Vezes 300, são **1.117**, contra 1.000. Só empataria com uma batida de uns **269**. Com as cinco etapas iguais, de 200, o total de uma instrução continua 1.000, e as 67 batidas dariam **13.400**: aí, sim, ganha. O ganho depende de **repartir bem**.

Então, para que serve? Olhe a multiplicação. Ela soma uma vez por bit: 32 contas. Num processador de um ciclo, **toda** instrução teria de caber nesse tempo: 250 + 150 + 32 × 200 + 100 = 6.900. Veja a pirâmide de 5 camadas de laranjas, do [capítulo 2](/disciplinas/organizacao-de-computadores/a-lingua-da-maquina), com 73 instruções:

| Na pirâmide | Batidas | Cada uma, em ps | Total, em ps |
|---|---|---|---|
| um ciclo por instrução | 73 | 6.900 | **503.700** |
| várias batidas | 433 | 300 | **129.900** |

Quando as instruções são **muito diferentes**, cada uma levar o seu tempo vale muito. E o circuito é menor.

A [demonstração](/laboratorio/uma-instrucao-em-varias-batidas) percorre as etapas de cinco instruções, compara três processadores, estoura uma conta e procura a batida em que se ganha.

## Quando algo dá errado
```asm
        addi $t0, $zero, 1
        sll  $t0, $t0, 30       # t0 = 1.073.741.824
        add  $t0, $t0, $t0      # não cabe em 32 bits com sinal
        addi $t1, $zero, 7
```

O `add` estoura. O processador não pode gravar um número errado e seguir calado. Ele faz quatro coisas:

1. **não grava** o resultado: `$t0` continua com o valor antigo;
2. guarda no **EPC** o endereço da culpada: 8;
3. guarda a **causa**, um número, no registrador *Cause*;
4. põe no PC o endereço do **tratador**, que é do sistema operacional. No MIPS de Patterson e Hennessy, é sempre `0x80000180`.

Cuidado com o passo 2: a esta altura o PC já andou 4. O endereço certo é o PC **menos 4**.

| Causa | O que foi | Em que etapa se descobre |
|---|---|---|
| 4 | endereço inválido ao ler | memória |
| 5 | endereço inválido ao gravar | memória |
| 10 | instrução desconhecida | entender |
| 12 | a conta não coube | conta |

O tratador decide. Pode encerrar o programa, ou consertar e **voltar** ao EPC. A falta de página é o melhor exemplo: o sistema traz a página do disco e repete a **mesma** instrução, que agora funciona. O programa nem soube.

**Exceção e interrupção** usam o mesmo caminho. A diferença é a origem. A exceção vem **de dentro**, da própria instrução, e se repete se você rodar de novo e nada tiver mudado. A interrupção, do [capítulo 7](/disciplinas/organizacao-de-computadores/falar-com-o-mundo-de-fora), vem **de fora**, a qualquer hora. Ela pode esperar a instrução atual terminar.

## Na linha de montagem, é mais difícil
Quando o `add` estoura, já há duas instruções atrás dele. Elas não podem deixar rastro. E as da frente precisam terminar. Quando isso é garantido, a exceção é **precisa**: tudo antes da culpada foi feito, e nada depois dela.

Duas podem falhar na mesma batida, em etapas diferentes. Atende-se primeiro a mais **antiga** no programa, e não a que apareceu antes.

## Passo a passo: acrescentar uma instrução
1. Escreva o que ela faz, em frases curtas: "lê dois, soma, grava".
2. Reparta: cada frase usa cada peça uma vez só?
3. Que valor passa de uma etapa a outra? Onde ele fica guardado?
4. Acrescente os estados ao controle. Reuse os que já existem.
5. O que pode dar errado, e em que etapa? Antes ou depois de gravar?
6. Compare com o simulador simples: mesmos registradores e mesma memória no fim.

## Para fazer hoje
Na pirâmide de 5 camadas há cinco multiplicações, e com 32 contas em cada uma são 433 batidas. Calcule as batidas com 8 contas e com 1. Para conferir: 313 e 278.
