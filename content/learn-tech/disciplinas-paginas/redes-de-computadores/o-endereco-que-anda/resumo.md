# O endereço que anda

Você fala ao telefone num ônibus. Em meia hora, passou por muitas antenas, e a conversa não caiu. Em casa, sai do Wi-Fi para a rede do celular, e a chamada de vídeo congela. As duas coisas são "andar". Por que uma é tão mais difícil?

**Antes de começar:** o Wi-Fi, no [capítulo 5](/disciplinas/redes-de-computadores/falar-um-de-cada-vez-e-perceber-o-ruido), e o que é uma rede, no [capítulo 4](/disciplinas/redes-de-computadores/ninguem-tem-o-mapa-inteiro). Os números são de papel: nada aqui foi testado em celular ou antena de verdade.

## A ideia central: o endereço diz duas coisas
Um IP diz **quem** você é e **onde** está. Os roteadores usam o começo dele para achar a rede. Se você muda de rede e leva o endereço, os pacotes vão para a rede antiga. Se troca de endereço, quem falava com você já não o reconhece: a conversa TCP é marcada por IP e porta dos dois lados.

Todo jeito de andar **separa** as duas coisas.

## No ar, tudo piora
Num fio, o sinal chega quase inteiro. No ar:

- **enfraquece** com a distância e com paredes;
- **mistura-se** com o de outros aparelhos;
- **chega repetido**, porque bate em prédios e vem por vários caminhos.

O aparelho responde trocando de velocidade: longe da antena, manda menos bits de cada vez, para errar menos. É por isso que a rede fica lenta antes de cair.

## A cidade dividida em células
Um canal de rádio não serve para duas conversas no mesmo lugar. Mas serve de novo **longe dali**. Por isso a cidade é dividida em **células**, cada uma com a sua antena. Mais gente num bairro? Células menores.

É o [**reuso de frequência**](https://en.wikipedia.org/wiki/Cellular_network). Uma operadora tem 280 canais e reparte em grupos de 7 células vizinhas, sem repetir dentro do grupo: 40 canais por célula. Com 70 células, a cidade tem 70 × 40 = **2.800** conversas ao mesmo tempo, e não 280. Grupos de 4 dariam 70 por célula, com vizinhas repetidas mais perto e mais ruído.

Dentro de uma célula, há três maneiras de repartir:

| Repartir | Como numa sala |
|---|---|
| a frequência | cada par num canto |
| o tempo | cada um fala um segundo |
| o **código** | todos falam juntos, cada par numa língua |

A última parece impossível. Eis a conta.

## Exemplo completo: dois falando ao mesmo tempo
Cada pessoa tem um código de quatro sinais. Para mandar **1**, transmite o código. Para mandar **0**, o código com os sinais trocados. Ana manda 1, e Beto manda 0, no mesmo instante:

| \ | 1º | 2º | 3º | 4º |
|---|---|---|---|---|
| código da Ana | 1 | −1 | 1 | −1 |
| código do Beto | 1 | 1 | −1 | −1 |
| no ar | 0 | −2 | 2 | 0 |

Quem quer ouvir a **Ana** multiplica o que há no ar pelo código dela, soma e divide por 4: (0 + 2 + 2 + 0) / 4 = **1**. Ela mandou 1.

Quem quer ouvir o **Beto**: (0 − 2 − 2 + 0) / 4 = **−1**. Ele mandou 0.

Funciona porque os dois códigos, multiplicados e somados, dão **zero**: 1 − 1 − 1 + 1. Um não aparece na conta do outro. Conferimos com um teste as quatro combinações de bits. Na vida real, as antenas ainda precisam ajustar a força de cada um: quem está perto gritaria mais que todos.

Foi muito usado na terceira geração. A quarta e a quinta repartem o canal em muitas frequências estreitas e em fatias de tempo, e dão pedaços a cada um conforme o sinal do momento.

## Trocar de antena sem cair
O aparelho mede o tempo todo as antenas que ouve. Quando outra fica melhor, a rede prepara o lugar lá, manda trocar, e redireciona a conversa. Isso é a **troca de célula** (*handover*).

Trocar assim que a outra passar na frente parece óbvio. Veja a força do sinal em dez medidas, com números inventados:

| Medida | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| antena A | 9 | 8 | 7 | 6 | 5 | 6 | 4 | 5 | 3 | 2 |
| antena B | 3 | 4 | 6 | 7 | 6 | 5 | 6 | 4 | 7 | 8 |
| sem margem | A | A | A | B | B | A | B | A | B | B |
| margem de 2 | A | A | A | A | A | A | A | A | B | B |

Sem margem, são **5** trocas para andar um quarteirão. Exigindo que a outra seja melhor por **mais de 2**, é uma só. O preço está nas medidas 4, 5 e 7: ficou na antena pior por um tempo. É o mesmo remédio do termostato, que só liga de novo quando a diferença é clara. As duas marcas estão em [Um botão só](/disciplinas/circuitos-digitais/um-botao-so).

Há [duas maneiras de trocar](https://en.wikipedia.org/wiki/Handover):

- **dura:** solta uma antena e pega a outra. Usa um canal só, com um corte curtíssimo;
- **suave:** fala com as duas por um tempo, e só então solta a primeira. Falha menos, e ocupa dois canais.

A suave combina com a repartição por código, em que as vizinhas podem usar a mesma frequência.

A [demonstração](/laboratorio/o-endereco-que-anda) soma os sinais de duas pessoas, troca de antena com e sem margem e segue um pacote pelo túnel.

## De geração em geração
| Geração | O que mudou |
|---|---|
| 1ª | voz, em sinal analógico |
| 2ª | voz digital e mensagens de texto |
| 3ª | internet no aparelho; repartição por código |
| 4ª | tudo vira pacote IP, até a voz |
| 5ª | mais velocidade, menos espera e muito mais aparelhos por área |

É um resumo: [cada geração](https://en.wikipedia.org/wiki/List_of_mobile_phone_generations) teve etapas no meio, e várias convivem na mesma cidade.

## Quem sabe onde você está?
Alguém liga para você. Em que antena tocar? A operadora guarda uma ficha: o seu número, o que você contratou, e **em que região** foi visto por último. É o [registro de casa](https://en.wikipedia.org/wiki/Network_switching_subsystem) (HLR). A região onde você está guarda uma cópia, enquanto você está lá: o **registro de visita** (VLR). Os nomes são da segunda geração; as novas trocaram os nomes, e a ideia ficou. Sem chamada em curso, o aparelho não avisa cada antena por onde passa: avisa quando muda de região. Quando há chamada, todas as antenas da região chamam por ele.

É uma balança. Região grande: poucos avisos, muita procura. Região pequena: o contrário.

## IP móvel: a casa que reencaminha
O [IP móvel](https://www.rfc-editor.org/rfc/rfc5944.html) faz com endereços o que o correio faz com quem se muda.

1. Você tem um endereço **de casa**, fixo: `203.0.113.20`.
2. Na rede visitada, recebe outro, **de visita**: `198.51.100.7`. A norma o chama de *care-of address*, endereço de cuidado.
3. Avisa um roteador da sua rede, o **agente de casa**.
4. Bia manda um pacote ao endereço de casa. Ela não sabe que você saiu.
5. O agente o põe **dentro de outro pacote** e manda ao de visita. É um **túnel**.
6. Você abre o de fora e acha o original, intacto. Em algumas redes, quem abre é um roteador dali, o **agente externo**, e lhe entrega o de dentro.

A sua resposta pode ir direto a Bia. O caminho vira um **triângulo**. Se de Bia a casa são 80 milésimos, e de casa a você, 90, a mensagem dela leva 80 + 90 = **170**, mesmo que vocês dois estejam na mesma sala.

Dá para cortar o triângulo: você avisa **a própria Bia** do endereço de visita, e ela passa a mandar direto. É a [otimização de rota](https://www.rfc-editor.org/rfc/rfc6275.html), do IP móvel para IPv6. O preço: Bia precisa entender o aviso, e conferir que ele é seu mesmo.

E há um problema na volta: você responde com o endereço de casa, estando em outra rede. Muitos roteadores barram pacote com remetente que não é dali, por parecer falso. O remédio é mandar também a resposta pelo túnel.

O aviso do passo 3 precisa de prova de quem avisa. Sem ela, qualquer um diria "mudei", e receberia a sua correspondência.

## O que se faz hoje
O IP móvel quase não se vê nos aparelhos comuns. A ideia dele, sim:

- **Dentro da operadora**, o seu endereço fica preso a um ponto fixo da rede, e túneis o levam até a antena da vez. Você anda, e o IP não muda.
- **Entre redes**, resolve-se mais em cima. O [QUIC](https://www.rfc-editor.org/rfc/rfc9000.html), usado pelo HTTP/3, marca a conversa com um **número próprio**, e não com IP e porta. Muda a rede, o número segue o mesmo, e a conversa também.
- **No programa:** a chamada cai, e ele reconecta e retoma de onde parou.

## O que muda para os programas
O TCP lê perda como **congestionamento**, e diminui a janela ([capítulo 3](/disciplinas/redes-de-computadores/a-estrada-e-de-todos)). No ar, a perda pode ser só ruído: diminuir não ajuda. Por isso o Wi-Fi e a rede celular repetem o quadro perdido **ali mesmo**, antes de o TCP notar. Ele vê atraso no lugar de perda. E o atraso variável atrapalha quem calcula a espera ([capítulo 1](/disciplinas/redes-de-computadores/quanto-tempo-esperar-por-uma-resposta)).

## Passo a passo: um aplicativo para quem anda
1. Conte com a queda. Ela é o caso normal.
2. Guarde no aparelho o que a pessoa fez, e envie depois.
3. Ponha em cada pedido um número único, para repetir sem fazer duas vezes.
4. Baixe em pedaços, e retome do último.
5. Não identifique a pessoa pelo IP. Ele muda.
6. Teste andando: Wi-Fi, celular, elevador, modo avião.

## Para fazer hoje
No celular, comece a baixar um arquivo grande e desligue o Wi-Fi no meio. O programa retoma, recomeça ou desiste?
