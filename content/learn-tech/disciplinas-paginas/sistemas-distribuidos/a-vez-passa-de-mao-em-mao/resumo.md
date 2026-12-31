# A vez passa de mão em mão

Numa roda de conversa, só fala quem está com o bastão. Ninguém precisa mandar. Funciona muito bem, até alguém sair da sala com o bastão no bolso. Computadores fazem igual, e têm o mesmo problema.

**Antes de começar:** a ideia de tranca dentro de um programa só, em [Threads](/disciplinas/orientacao-a-objetos/threads).

## A ideia central: uma tranca sem memória comum
Dentro de um computador, a [tranca](/disciplinas/sistemas-operacionais/um-mais-um-deu-um) é um lugar da memória que todos veem. Entre computadores não há esse lugar. Só há mensagens, que demoram e se perdem. Duas saídas:

| \ | Como | Fraqueza |
|---|---|---|
| **central** | um guarda a tranca; os outros pedem a ele | se ele cai, para tudo |
| **anel** | uma ficha circula; só usa quem a tem | se a ficha some, para tudo |

## Exemplo completo: cinco computadores em anel
A ficha anda 0 → 1 → 2 → 3 → 4 → 0. Os computadores 1 e 3 querem usar a impressora.

1. A ficha está no 0. Ele não quer: passa.
2. Chega ao 1. Ele imprime e **depois** passa.
3. O 2 passa. O 3 imprime. O 4 passa.

Uma volta custou **5** mensagens, com dois usos. Na versão central, cada uso custa 3: pedir, receber, devolver. São **6**.

| Quantos querem | Anel, uma volta | Central |
|---|---|---|
| 0 | 5 | 0 |
| 2 | 5 | 6 |
| 5 | 5 | 15 |

O anel é ótimo com todos querendo. Parado, gasta à toa: a ficha roda a noite inteira.

E é justo: ninguém usa duas vezes antes de os outros terem a chance.

A [demonstração](/laboratorio/a-vez-passa-de-mao-em-mao) roda a ficha, pede a vez a todos e mostra o dono que dormiu com ela na mão.

## Sem central e sem ficha: pedir a todos
Há uma terceira saída. Quem quer usar pede a **todos**, com um número do relógio lógico do [capítulo 5](/disciplinas/sistemas-distribuidos/que-horas-sao-depende). Quem recebe decide:

- não quer usar: responde "pode" na hora;
- também quer, e o pedido dele é mais **novo**: responde "pode";
- também quer, e o dele é mais **antigo**: guarda a resposta e só a manda depois de usar.

Com todos os "pode" na mão, use. No empate de números, vale o menor nome.

São cinco computadores. O 1 pede com número 7, e o 3, com número 5. O 3 usa primeiro, e depois o 1. Foram **16** mensagens: 4 pedidos e 4 respostas para cada uso. Em geral, 2 × (n − 1) por uso. É o método de Ricart e Agrawala.

Ninguém manda, e ninguém passa fome. Mas o preço é alto: agora são **cinco** os que não podem cair. Um que se cale parece "ainda estou usando". A central, tão simples, continua sendo a escolha comum, com cópia reserva.

## A ficha sumiu
Quem a tinha caiu. Como saber? O silêncio, de novo, não diz: pode ser que alguém esteja imprimindo um livro.

- Criar outra ficha cedo demais: **duas** fichas, e dois usando ao mesmo tempo.
- Criar tarde demais: todos parados.

O caminho é combinar um tempo máximo de uso, a **validade**. Passou, a ficha morre, e alguém, escolhido por [eleição](/disciplinas/sistemas-distribuidos/quem-manda-quando-o-chefe-some), cria outra.

Falta um caso ruim. O dono antigo só estava **lento**. Ele acorda, acha que ainda tem a vez e grava. A defesa fica em quem guarda o dado: cada ficha nova tem um **número maior**, e o armazenamento recusa qualquer número menor que o último visto.

## Passo a passo: "só um pode fazer"
1. Precisa mesmo? Dar a cada um a sua parte evita a tranca.
2. Dá para o banco garantir? Uma linha com chave única é uma boa tranca.
3. Se não, use um serviço pronto, com validade.
4. Escolha a validade maior que o trabalho normal, e renove durante.
5. Leve o número da ficha até a gravação, e recuse os antigos.
6. Teste matando o dono no meio.

## Para fazer hoje
Liste as tarefas automáticas do seu projeto. O que acontece se duas cópias rodarem juntas?
