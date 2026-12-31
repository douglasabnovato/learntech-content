# Quem manda quando o chefe some

O computador que coordenava parou de responder. Alguém precisa assumir. Sem reunião, sem ninguém de fora, e com cuidado: pior que não ter chefe é ter **dois**.

**Antes de começar:** o silêncio que não se explica, do [capítulo 2](/disciplinas/sistemas-distribuidos/um-bit-contra-a-repeticao).

## A ideia central: uma regra que todos conhecem antes
Cada computador tem um número. O combinado: manda o **maior** que estiver vivo. O método chama-se **valentão**, e são três mensagens:

- **eleição:** "alguém maior que eu está vivo?"
- **resposta:** "estou. Deixa comigo";
- **aviso:** "agora sou eu".

Quem pergunta e não recebe resposta de ninguém maior ganhou. Quem já está numa eleição não começa outra.

## Exemplo completo: cinco computadores, o 5 caiu
O **1** percebe primeiro.

1. O 1 pergunta a 2, 3, 4 e 5. Respondem 2, 3 e 4. O 1 sai.
2. O 2 pergunta a 3, 4 e 5. Respondem dois. O 3 pergunta a 4 e 5. Responde um.
3. O 4 pergunta ao 5. Silêncio. O 4 venceu.
4. O 4 avisa 1, 2 e 3.

| Quem percebe | Eleição | Resposta | Aviso | Total |
|---|---|---|---|---|
| 1 | 10 | 6 | 3 | **19** |
| 2 | 6 | 3 | 3 | 12 |
| 3 | 3 | 1 | 3 | 7 |
| 4 | 1 | 0 | 3 | **4** |

O mesmo resultado, de 4 a 19 mensagens. Quanto menor quem percebe, mais conversa.

## Outro jeito: a volta da lista
Em **roda**, cada um só fala com o seguinte. Quem percebe a falta manda uma lista com o seu número. Cada um acrescenta o seu e passa adiante, pulando quem não responde. Quando a lista volta a quem começou, o maior dela é o chefe. Outra volta avisa todos.

Com os mesmos quatro vivos, são **8** mensagens, seja quem for que perceba: duas voltas de 4. No valentão, eram de 4 a 19. A roda é previsível, e mais lenta: uma mensagem espera a outra.

## Dois chefes
O cabo entre as salas se rompe. De um lado, 1 e 2. Do outro, 3, 4 e 5. Ninguém caiu, mas cada lado vê silêncio no outro.

- O 1 faz a eleição: ganha o **2**.
- Do outro lado, o **5** continua chefe.

Dois chefes, cada um dando ordens. Quando o cabo voltar, haverá duas versões da verdade. É o **cérebro dividido**.

O conserto: só pode mandar quem tiver a **maioria de todos**, e não dos que respondem. São 5, a maioria é 3.

| Lado | Quantos | Pode ter chefe? |
|---|---|---|
| 1 e 2 | 2 de 5 | não: espera |
| 3, 4 e 5 | 3 de 5 | **sim** |

Dois grupos com maioria é impossível: teriam alguém em comum. O lado pequeno fica parado, e isso é de propósito. Métodos como o [Raft](https://raft.github.io/) usam essa regra.

A [demonstração](/laboratorio/quem-manda-quando-o-chefe-some) faz a eleição passo a passo, a roda e o cabo cortado, com e sem maioria.

## O chefe que voltou
O 5 estava lento, e não morto. Volta dando ordens. Cada eleição ganha um **número de mandato**. Ordem de mandato antigo é recusada, e quem a deu descobre que perdeu o lugar.

## E se um deles mentir?
Até aqui, quem falhava ficava **calado**. As falhas têm graus:

| Falha | O que se vê |
|---|---|
| **parada** | silêncio, para sempre |
| **omissão** | às vezes não responde |
| **de tempo** | responde tarde demais |
| **de resposta** | responde errado |
| **arbitrária** | diz uma coisa a um e outra a outro |

A última é a **bizantina**. Pode ser um defeito raro ou uma invasão.

Um chefe manda "ir" ou "ficar". Os outros contam entre si o que ouviram, e cada um segue a maioria. No empate, fica. Um deles é traidor. Queremos duas coisas:

1. os honestos decidem **igual**;
2. se o chefe é honesto, eles seguem a **ordem dele**.

O nosso programa experimenta **todas** as mentiras possíveis:

| Participantes | Quem mente | Casos | Falhou |
|---|---|---|---|
| 3 | um dos que ouvem | 4 | **1** |
| 4 | um dos que ouvem | 8 | 0 |
| 4 | o chefe | 8 | 0 |

Com três, o que falhou foi a segunda condição: o chefe mandou ir, e o honesto ficou. Quem ouve "ir" do chefe e "ele me disse ficar" do colega não sabe **quem** mentiu. Outra regra de desempate só mudaria o caso que falha. Para aguentar um mentiroso, são precisos quatro; para dois, sete. Em geral, [mais de dois terços honestos](https://lamport.azurewebsites.net/pubs/byz.pdf). E, para aguentar *f* mentirosos, são precisas *f* + 1 rodadas de conversa. Com assinaturas que não se falsificam, a conta melhora: a mentira fica provada, e bastam *f* + 2 participantes.

Quantas cópias, então? Contra **paradas**, uma a mais que o número de quedas, se basta alguém responder. Contra **mentira**, vote: com 3 cópias, a resposta dada por 2 vale. Em geral, 2*f* + 1 cópias para *f* mentirosas. E para **combinar** algo entre elas, a conta dos quatro.

Um grupo pode ser **plano**, com todos iguais, ou ter **hierarquia**, com um que reparte o trabalho. No plano, ninguém é ponto único de falha, e toda decisão é uma votação. Na hierarquia, decide-se depressa, e a queda do chefe exige eleição.

Há um limite mais fundo. Se a rede pode demorar **qualquer** tempo, nenhum método **determinístico**, sem sorteio, garante sempre chegar a um acordo, mesmo com uma só queda. Foi [provado em 1985](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf). Por isso todos usam prazos, e às vezes erram o palpite.

## Passo a passo: precisa de chefe?
1. Dá para viver sem? Cópias iguais, com o banco decidindo, são mais simples.
2. Precisa? Use algo pronto e testado.
3. Número **ímpar** de participantes.
4. Ponha-os em lugares que não caem juntos.
5. Escolha a espera: curta troca de chefe à toa; longa deixa parado.
6. Teste cortando a rede, e não só desligando máquina.

## Para fazer hoje
Pergunte: se o computador principal do seu projeto parar às 3h, quem decide, e como se evita que ele volte mandando?
