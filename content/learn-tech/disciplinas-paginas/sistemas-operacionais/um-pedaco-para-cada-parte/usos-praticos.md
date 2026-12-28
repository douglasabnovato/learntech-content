# Um pedaço para cada parte: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O celular não usa o disco como lugar de troca
No Android, quando a memória aperta, uma parte da própria memória serve de lugar de troca: as páginas vão para lá **apertadas**, ocupando menos. Chama-se zRAM. Se nem assim cabe, um vigia **encerra** aplicativos.

Por isso um aplicativo que ficou para trás pode voltar do começo. A página conta também o outro lado: com memória de sobra, o sistema mantém nela aplicativos que você já fechou.

**Fonte:** [Android, como a memória é cuidada](https://developer.android.com/topic/performance/memory-management), em inglês

## 2. O estacionamento de vans
**Exemplo nosso.** Um pátio de 60 metros recebia vans e carros, em fila. Ao fim da manhã, havia 14 metros livres, em cinco vãos, e uma van de 6 não entrava. Pintaram vagas iguais, de 6 metros. Sobra espaço atrás dos carros, e a van sempre cabe se houver uma vaga.

## 3. O jogo que perdia a fase
**Exemplo nosso.** Quem atendia uma ligação no meio do jogo voltava à tela inicial. O celular tinha encerrado o jogo. Ele agora grava a fase ao sair da tela, e não ao fechar. Ninguém avisa a hora de ser encerrado.
