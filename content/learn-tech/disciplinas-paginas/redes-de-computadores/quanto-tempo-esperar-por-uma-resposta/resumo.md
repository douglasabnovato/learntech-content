# Quanto tempo esperar por uma resposta

Você mandou uma mensagem e nada voltou. Ela se perdeu, ou a resposta está a caminho? Quem desiste cedo manda tudo duas vezes. Quem espera demais fica parado. O TCP resolve isso milhares de vezes por segundo, com uma conta que cabe em três linhas.

**Antes de começar:** o que é um pacote, em [O caminho de um pacote](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote).

## A ideia central: a média não basta
A internet **perde pacotes**, e não avisa. Quem envia liga um relógio. Se a confirmação não chega a tempo, manda de novo.

O tempo de ida e volta (**RTT**) muda o tempo todo. A conta guarda duas coisas:

- a **média**, em que cada medida nova pesa um oitavo;
- o **desvio**: quanto as medidas costumam fugir da média. A nova pesa um quarto.

> espera = média + 4 × desvio

Rede estável, espera curta. Rede nervosa, espera folgada. É a [RFC 6298](https://www.rfc-editor.org/rfc/rfc6298.html).

## Exemplo completo: cinco medidas
Na primeira, a média é a própria medida, e o desvio é metade dela.

| Medida (ms) | Média | Desvio | Espera |
|---|---|---|---|
| 100 | 100,0 | 50,0 | 300,0 |
| 120 | 102,5 | 42,5 | 272,5 |
| 80 | 99,7 | 37,5 | 249,7 |
| 300 | 124,7 | 78,2 | 437,5 |
| 110 | 122,9 | 62,3 | 372,2 |

Confira a segunda linha: desvio = 0,75 × 50 + 0,25 × 20 = 42,5. Média = 0,875 × 100 + 0,125 × 120 = 102,5.

Agora a quarta. Quando aquele pacote saiu, a conta dava 249,7, e a resposta levou **300**. Se a espera fosse essa, o relógio tocaria à toa, e o pacote seria repetido sem necessidade.

É por isso que a norma pede um **mínimo de 1 segundo**. Com ele, o relógio não tocou, o pacote não foi repetido, e a medida de 300 entra na conta: a espera calculada sobe para 437,5. Sistemas de hoje costumam usar um mínimo menor, por conta própria.

## De que é feito esse tempo
A rede tem uma **borda**, onde estão os celulares e os servidores, e um **núcleo**, de roteadores ligados entre si. A cada parada, o pacote gasta tempo de quatro jeitos. As distâncias e velocidades são inventadas:

| Atraso | O que é | Exemplo |
|---|---|---|
| processamento | o roteador lê e decide | quase nada |
| **fila** | esperar a vez de sair | de zero a muito |
| transmissão | pôr todos os bits no fio | 12.000 bits a 10 milhões por segundo: 1,2 ms |
| propagação | o sinal viajar | 2.000 km a 200 mil km por segundo: 10 ms |

Internet mais rápida diminui a **transmissão**. A propagação continua: ninguém encurta a distância. E o que varia de uma medida para outra é quase sempre a **fila**. É ela que o desvio está medindo.

## Quando o relógio toca
1. Mande de novo.
2. **Dobre** a espera: de 372 para 744, e depois para 1.489. Com o mínimo da norma, de 1 segundo para 2, e depois para 4. Se a rede está cheia, insistir piora.
3. Não use a medida de um pacote repetido. Quando a resposta chega, não dá para saber a qual dos dois envios ela responde. É a regra de **Karn**.

A [demonstração](/laboratorio/quanto-tempo-esperar-por-uma-resposta) mostra a espera subir e descer conforme as respostas chegam.

## Duas maneiras de estimar
Uma regra mais simples seria "espere o dobro da média". Compare depois de vinte medidas de 100:

| \ | Espera | Uma medida de 300 depois |
|---|---|---|
| dobro da média | 200 | 250 |
| média e desvio | **101** | **325,6** |

Na calma, a segunda percebe a perda na metade do tempo. No susto, reage mais. Só que 101 é apertado demais: qualquer atraso a dispara. Lá está, de novo, o motivo do mínimo.

## Passo a passo: tempo máximo no seu programa
1. Todo pedido pela rede tem tempo máximo. Sem exceção.
2. Meça o normal: a mediana e o que 99 em 100 pedidos não passam.
3. Ponha o limite acima desse segundo número, com folga.
4. Repita poucas vezes, dobrando a espera e somando um tempo **sorteado**.
5. Só repita o que pode ser feito duas vezes sem estrago.
6. Se quem chama você espera 5 segundos, a soma das suas tentativas tem de caber em 5.

## Para fazer hoje
Procure no seu projeto uma chamada pela rede sem tempo máximo. Ponha um.
