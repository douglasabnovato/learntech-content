# O caminho que manda no prazo

O cartaz atrasou dois dias, e a coordenação passou a noite em claro. A autorização atrasou um, e ninguém ligou. A feira atrasou por causa da autorização. O cartaz não fez a menor diferença. Dava para saber antes.

**Antes de começar:** as tarefas do [capítulo 2](/disciplinas/gestao-de-projetos/partir-o-trabalho-ate-caber-na-mao).

## A ideia central: algumas tarefas têm folga, e outras não
Cada tarefa espera por outras. Ligadas, elas formam **caminhos** do começo ao fim. O mais **longo** é o prazo do projeto. Ele se chama [caminho crítico](https://en.wikipedia.org/wiki/Critical_path_method).

Atrasou um dia nele, atrasa um dia a entrega. Fora dele, há folga.

## Exemplo completo: a feira, tarefa por tarefa
| Tarefa | Dias | Espera por | Começa cedo | Acaba cedo | Começa tarde | Acaba tarde | Folga total | Folga livre |
|---|---|---|---|---|---|---|---|---|
| **A** regras | 2 | nada | 0 | 2 | 0 | 2 | 0 | 0 |
| **B** pátio | 5 | A | 2 | 7 | 2 | 7 | 0 | 0 |
| **C** expositores | 6 | A | 2 | 8 | 6 | 12 | 4 | 0 |
| **D** cartaz | 3 | A | 2 | 5 | 4 | 7 | 2 | 2 |
| **E** divulgar | 7 | B e D | 7 | 14 | 7 | 14 | 0 | 0 |
| **F** mapa | 2 | B e C | 8 | 10 | 12 | 14 | 4 | 4 |
| **G** o dia | 1 | E e F | 14 | 15 | 14 | 15 | 0 | 0 |

O número marca o **fim** de tantos dias: "acaba em 7" é o fim do sétimo dia.

**Na ida,** da esquerda para a direita: a tarefa começa quando acaba a **última** que ela espera. E espera B, que acaba em 7, e D, em 5. Começa em 7.

**Na volta,** do fim para o começo: o mais tarde que ela pode acabar sem atrasar a entrega. É o **menor** dos começos tardios de quem depende dela. B serve a E, que começa em 7, e a F, em 12. Fica 7.

**Folga total** é o tarde menos o cedo. Onde é **zero**, está o caminho: **A, B, E, G**, com 2 + 5 + 7 + 1 = 15 dias.

Os outros caminhos: A, D, E, G, com 2 + 3 + 7 + 1 = 13; A, C, F, G, com 2 + 6 + 2 + 1 = 11; e A, B, F, G, com 2 + 5 + 2 + 1 = 10.

## Duas folgas, e a diferença importa
- **Total:** quanto a tarefa pode atrasar sem atrasar a **entrega**.
- **Livre:** quanto ela pode atrasar sem mexer no **começo cedo da seguinte**.

C tem 4 de total e **zero** de livre. Se C atrasar 4, a feira sai no dia, mas F fica sem folga nenhuma: C gastou a folga dela. A folga é do **caminho**, e não de quem chega primeiro.

## Encurtar
Só adianta mexer no **caminho crítico**. Divulgar em 5 dias, e não em 7: o prazo cai para 13. Mas aí A, B, E, G tem 2 + 5 + 5 + 1 = 13, e os outros ficam com 11, 11 e 10. Continue: em 4 dias, o prazo é 12; em 3, é 11, e aí A, C, F, G **empata** e vira crítico também. Daí em diante, encurtar a divulgação não adianta. Confira **a cada corte**.

Dois jeitos: **pôr mais gente ou dinheiro** numa tarefa crítica, ou fazer **ao mesmo tempo** o que era em fila. O primeiro custa. O segundo arrisca refazer.

A [demonstração](/laboratorio/o-caminho-que-manda-no-prazo) faz a ida e a volta da rede da feira, atrasa uma tarefa por vez e corta a divulgação dia por dia.

## Quatro jeitos de uma tarefa esperar outra
| Ligação | O que diz | Exemplo |
|---|---|---|
| **TI**, término a início | B só começa quando A termina | pôr a mesa depois de limpar o pátio |
| **II**, início a início | B só começa quando A começa | fiscalizar a obra, quando ela começa |
| **TT**, término a término | B só termina quando A termina | a ata só fecha quando a reunião fecha |
| **IT**, início a término | B só termina quando A começa | a música de espera só para quando a apresentação começa |

Quase tudo é **TI**. A última é rara.

**Latência.** Uma espera entre as duas: a tinta seca. Pintar 2 dias, **TI + 1**, e os móveis entram no começo do dia 4. Negativa, é **antecedência**: TI − 1 começa um dia **antes** de a outra acabar.

Com pintar em 2 dias e mobiliar em 1: em TI, acaba em 3. Em TI + 1, em 4. Em TI − 1, em 2.

**Não ponha data fixa onde cabe uma ligação.** Com a ligação, uma tarefa atrasa, e o resto anda junto. Com a data fixa, o plano fica mentindo.

## O calendário
Os 15 dias são **úteis**. Começando na segunda-feira, 4 de janeiro de 2027, com sábado e domingo livres, o último é a sexta-feira, **22 de janeiro**. A data do termo cabe, e **sem sobra nenhuma**.

Se 15 de janeiro for folga, o fim passa para segunda, **25 de janeiro**. Marque feriados e férias **antes** de prometer.

Também se pode planejar **de trás para a frente**, da data de entrega. Toda tarefa fica no mais tarde possível, e nenhuma tem folga. É bom para descobrir quando começar. É ruim como plano.

## O gráfico de Gantt
Uma linha por tarefa, e uma barra por duração:

```text
A ##.............
B ..#####........
C ..######.......
D ..###..........
E .......#######.
F ........##.....
G ..............#
```

Lê-se de cima para baixo: B, C e D ao mesmo tempo, dos dias 3 a 5. A barra mostra **quando**. A rede mostra **por quê**. Os programas desenham as setas e pintam o crítico.

**Marco** é um ponto sem duração. Aparece como um losango. São eles que se contam a quem está de fora. Os da feira:

| Marco | Fim do dia | Depende de |
|---|---|---|
| autorização recebida | 7 | B |
| expositores confirmados | 8 | C |
| divulgação encerrada | 14 | E |
| feira feita | 15 | G |

**Subtarefas** ficam recuadas sob um título. A barra do título vai do começo da primeira ao fim da última. "Divulgação", com D e E, vai do dia 3 ao 14, e **não** dura 3 + 7 = 10 dias: há uma espera no meio.

## Passo a passo
1. Tarefas e durações.
2. De cada uma: **o que precisa estar pronto antes?**
3. Ida: começos e fins cedo.
4. Volta: começos e fins tarde.
5. Folga zero: o crítico.
6. Calendário, com feriados.
7. Marcos.
8. A folga menor que 3 dias? Vigie também: está quase crítica.

## Para fazer hoje
Escreva as tarefas do seu almoço de domingo, com o que espera pelo quê. Qual é a crítica?
