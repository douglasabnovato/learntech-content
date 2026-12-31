# A barra que esperou para sempre

O desenho estava aprovado. Conferir a bicicleta de um lado, calcular o valor do outro, e depois pagar. No primeiro dia com uma bicicleta quebrada, o cliente ficou no balcão, e o pagamento nunca abriu. O desenho mandava esperar alguém que tinha ido embora.

**Antes de começar:** as duas barras do desenho de atividades, em [O sistema em movimento](/disciplinas/analise-de-sistemas-if/o-sistema-em-movimento).

## A ideia central: siga as fichas
Imagine uma ficha andando pelo desenho. Cada peça faz uma coisa com ela:

| Peça | O que faz com a ficha |
|---|---|
| ação | faz o trabalho e passa |
| **decisão** (losango que abre) | manda por **um** caminho |
| **encontro** (losango que fecha) | passa **qualquer** ficha que chegar |
| **divisão** (barra que abre) | copia: uma ficha para **cada** caminho |
| **junção**, ou espera (barra que fecha) | junta: só passa com uma de **cada** caminho |

Losango abre, losango fecha. Barra abre, barra fecha. Quase todo defeito é trocar os pares.

## Exemplo completo: a devolução, três vezes
Depois de "devolver", uma barra divide: **conferir** a bicicleta e **calcular** o valor. Depois, **pagar**.

**Versão 1: trava.** Depois de conferir há uma decisão. Sem defeito, vai para a espera. Com defeito, vai para "revisar" e **acaba ali**. A espera recebe a ficha do cálculo e aguarda a outra, que não vem.

**Versão 2: repete.** Alguém trocou a barra que fecha por um losango. Para ver só esse defeito, esta versão não tem a decisão nem o "revisar". O encontro passa qualquer ficha. Chegam duas, e **pagar acontece duas vezes**.

**Versão 3: certa.** Depois de "revisar", o caminho volta a se juntar num losango, **antes** da barra. Com defeito ou sem, sai uma ficha por ali.

Um programa nosso andou por todas as ordens possíveis:

| Versão | Situações visitadas | Finais travados | Vezes que se paga |
|---|---|---|---|
| 1 | 17 | **1** | 1 ou 0 |
| 2 | 24 | 0 | **2** |
| 3 | 22 | 0 | 1 |

As redes de fichas têm nome e matemática própria: [redes de Petri](https://en.wikipedia.org/wiki/Petri_net). Não é preciso saber a teoria para usar o dedo como ficha.

A [demonstração](/laboratorio/a-barra-que-esperou-para-sempre) anda com as fichas nas três versões, ficha por ficha, e depois soma os tempos do trecho paralelo.

## Dois jeitos de acabar
Na UML há dois finais. O **fim da atividade**, um círculo cheio dentro de outro, encerra tudo, com as fichas que ainda andam. O **fim do caminho**, um círculo com um X, só apaga aquela ficha. A versão 1 usou o segundo no lugar errado. O primeiro também engana: se um ramo chega a ele antes, o outro é cortado no meio do trabalho.

## As raias
Divida a folha em faixas, uma para cada responsável: balcão, oficina, caixa. Cada vez que uma seta **cruza** uma faixa, há uma entrega, e é nela que as coisas se perdem ou esperam. Conte os cruzamentos. Um processo de 6 passos com 5 cruzamentos passa mais tempo na mesa dos outros do que sendo feito.

## Passo a passo: conferir com o dedo
1. Ponha uma ficha no início.
2. Em cada barra que abre, ponha uma moeda em cada caminho.
3. Em cada decisão, teste **todas** as saídas, uma por vez.
4. Alguma moeda ficou presa numa espera? Trava.
5. Alguma ação recebeu duas? Repete.
6. No fim, sobrou moeda na mesa?
7. Só então some os tempos: no trecho paralelo, vale o mais demorado.

## Para fazer hoje
Desenhe um processo com aprovação. Ande com o dedo pelo caminho da recusa.
