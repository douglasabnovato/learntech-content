# Você primeiro. Não, você primeiro

Dois carros se encontram numa ponte estreita. Cada um precisa que o outro saia. Ninguém está quebrado, ninguém errou o caminho, e ninguém passa. Em programas é igual: tudo parado, processador em zero e nenhuma mensagem. Este capítulo mostra como reconhecer e, melhor, como tornar impossível.

**Primeira leitura:** [Todos esperando todos](/disciplinas/sistemas-operacionais-ads/todos-esperando-todos). Aqui todas as ordens são testadas, e o banqueiro faz a conta inteira.

**Antes de começar:** as trancas do [capítulo 3](/disciplinas/sistemas-operacionais/um-mais-um-deu-um).

## A ideia central: quatro condições, e basta tirar uma
O **impasse** (*deadlock*) só acontece quando as quatro valem juntas. A primeira leitura explica cada uma; aqui, em resumo:

| Condição | Na ponte | Como tirar |
|---|---|---|
| o recurso é de um por vez | cabe um carro | dar cópias, ou só ler |
| quem espera segura o que tem | ninguém dá ré | pedir tudo de uma vez |
| ninguém pode tomar à força | não há guincho | desistir depois de um tempo e recomeçar |
| a espera fecha um círculo | um espera o outro | **combinar uma ordem** |

A última é a mais barata, e quase sempre serve.

## Exemplo completo: duas contas
Transferir dinheiro pede a tranca das duas contas. A linha 1 vai de X para Y; a 2, de Y para X. Cada uma pega primeiro a de onde sai.

Tentando todas as ordens, como no capítulo 3:

| \ | Ordens que terminam | Que travam |
|---|---|---|
| cada uma na sua ordem | 4 | **2** |
| as duas pegam X primeiro | 2 | **0** |

A regra: **pegue sempre a conta de menor número primeiro**, não importa a direção da transferência. O círculo não consegue se formar: quem tem a maior já passou pela menor.

## Achar um impasse
Desenhe quem espera por quem. Se as setas fecham um **círculo**, há impasse. Isso é certo quando há **uma** unidade de cada recurso, como uma tranca. Com várias iguais, o círculo é só suspeita: alguém de fora dele pode devolver uma. A conta certa vem logo abaixo.

- A espera B, B espera C, C espera A: **impasse**.
- A espera B, B espera C, e D espera A: só uma fila. O C vai terminar.

Bancos de dados fazem isso sozinhos. O PostgreSQL [acha o círculo](https://www.postgresql.org/docs/current/explicit-locking.html) e cancela uma das transações. O seu programa precisa estar pronto para **tentar de novo**.

A [demonstração](/laboratorio/voce-primeiro-nao-voce-primeiro) anda pelas duas contas em ordem trocada e na ordem combinada, escolhe quem encerrar e faz a conta do banqueiro.

## Com várias unidades
Um estúdio tem 2 câmeras e 2 tripés, todos emprestados:

| Processo | Tem (câmeras, tripés) | Pede agora |
|---|---|---|
| A | 1, 0 | 0, 1 |
| B | 0, 1 | 1, 0 |
| C | 1, 1 | nada |

A espera B, e B espera A: um círculo. Há impasse? Faça a conta: quem pode ser atendido com o que está livre? O C não pede nada. Termina e devolve 1 e 1. Agora cabe A, e depois B. **Não há.**

Se C pedisse mais uma câmera, ninguém seria atendido: **os três** estão presos. O método é o do banqueiro, logo adiante, com uma diferença: ele usa o que cada um pede **agora**, e não o máximo que poderia pedir.

## Sair do impasse
Achado o círculo, alguém paga. Três jeitos:

- **tomar o recurso** e devolver depois. Serve para memória, e não para uma impressão pela metade;
- **voltar** um processo a um ponto salvo, e soltar o que ele pegou desde então;
- **encerrar** um processo. É o mais usado.

Quem? O mais barato: o que fez menos, segura menos ou pode recomeçar sem estrago. Mas veja este caso, com dois círculos que passam por C:

| Processo | Espera por | Custo de encerrar |
|---|---|---|
| A | B | 5 |
| B | C | 2 |
| C | A, D | 4 |
| D | C | 3 |

Tirando o mais barato de **cada** círculo, saem B e D: `2 + 3` dá 5. Tirando só o C, os dois círculos se abrem: **4**. Olhe todos os círculos antes de escolher.

E conte quantas vezes cada um já foi escolhido. Senão, o mais barato paga sempre, e nunca termina.

Há ainda a resposta mais comum de todas: **não fazer nada**. Se acontece uma vez por ano, e reiniciar resolve, procurar círculos a cada pedido custa mais que o problema. É uma escolha, desde que alguém a tenha feito.

## Evitar: o banqueiro
Outra saída é só emprestar quando ainda há um final feliz. Há 4 unidades livres:

| Processo | Tem | Pode pedir até |
|---|---|---|
| P | 3 | 9 |
| Q | 2 | 5 |
| R | 4 | 11 |

Existe uma ordem em que todos terminam? Q precisa de mais 3: recebe, termina e devolve. Agora há 6. P precisa de 6: termina, e há 9. R precisa de 7. **Q, P, R:** a situação é segura.

Agora R pede 1, e sobram 3. Q termina, e há 5. P precisa de 6, e R, também. Ninguém consegue. **Insegura:** o banqueiro manda R esperar.

Insegura não é o mesmo que travada. Talvez ninguém peça o máximo. O banqueiro não quer contar com a sorte. Na prática ele é raro, porque quase nunca se sabe o máximo de antemão.

## Parados, mas ocupados
Dois que desistem e recomeçam no mesmo ritmo não travam, e também não passam. É o *livelock*, que está na [primeira leitura](/disciplinas/sistemas-operacionais-ads/todos-esperando-todos) com a saída: esperar um tempo **sorteado**. Repare que ele nasce do conserto "desistir depois de um tempo".

## Passo a passo: o programa parou
1. Processador em zero e nada anda? Suspeite de impasse. Em 100%, é outra coisa: um laço.
2. Peça a lista do que cada linha está esperando.
3. Desenhe as setas e procure o círculo.
4. Ache os dois lugares do código que pegam as mesmas trancas em ordem trocada.
5. Combine a ordem, escreva-a num lugar só e mude o código.
6. Ponha um tempo máximo de espera, com mensagem.

## Para fazer hoje
Procure no seu projeto uma transação que mexe em mais de uma linha. Em que ordem ela mexe? E a outra que mexe nas mesmas?
