# Quanto cabe no fio

Depois da cabra, o Seu Anselmo quis um cabo só para o chalé 4, direto da recepção. Puxou-o pessoalmente: 140 metros, bem esticados.

A internet funcionava. Às vezes. De manhã, melhor; na chuva, não.

— O cabo é bom — garantiu ele. — Custou caro.

— O cabo é ótimo, Seu Anselmo. Ele só é comprido demais.

**Para quem é.** Para quem quer entender por que a rede fica lenta sem ninguém ter mexido nela. **Para ir mais fundo:** perceber o erro na chegada, em [Falar um de cada vez, e perceber o ruído](/disciplinas/redes-de-computadores/falar-um-de-cada-vez-e-perceber-o-ruido); o rádio em movimento, em [O endereço que anda](/disciplinas/redes-de-computadores/o-endereco-que-anda).

## A ideia central: o sinal chega menor e mais sujo

Um bit não viaja. O que viaja é um **sinal**: tensão no cobre, luz na fibra, onda no ar. Quem recebe olha o sinal e decide: isso é 0 ou 1? Três coisas atrapalham:

| Inimigo | O que faz | Exemplo |
|---|---|---|
| **atenuação** | o sinal enfraquece no caminho | cabo longo, parede grossa |
| **ruído** | outra coisa se mistura a ele | motor, raio, cabo vizinho |
| **distorção** | partes do sinal chegam em tempos diferentes | o fim de um bit invade o próximo |

Duas palavras que se confundem:

- **largura de banda**, em hertz: a faixa de frequências que o meio deixa passar;
- **taxa**, em bits por segundo: quanto se transmite de fato.

Na conversa do dia a dia, "banda" virou "taxa". Aqui, separe as duas: a primeira ajuda a decidir a segunda.

## Exemplo completo: o limite que ninguém fura

Com pouco ruído, dá para usar **mais níveis** de sinal. Com dois níveis, cada um vale 1 bit. Com quatro, vale 2. Mas níveis próximos se confundem quando há ruído. O teorema de [Shannon e Hartley](https://en.wikipedia.org/wiki/Shannon%E2%80%93Hartley_theorem) diz o máximo:

> taxa máxima = largura de banda × log₂(1 + sinal ÷ ruído)

```js
const limite = (hertz, sinalPorRuido) => hertz * Math.log2(1 + sinalPorRuido);
for (const [caso, hz, sr] of [
  ['telefone antigo', 4000, 100],
  ['dobro da faixa', 8000, 100],
  ['dobro da força', 4000, 200],
  ['ruído dez vezes maior', 4000, 10],
]) console.log(`${caso}: ${(limite(hz, sr) / 1000).toFixed(1)} mil bits por segundo`);
```
```tela
telefone antigo: 26.6 mil bits por segundo
dobro da faixa: 53.3 mil bits por segundo
dobro da força: 30.6 mil bits por segundo
ruído dez vezes maior: 13.8 mil bits por segundo
```

Dobrar a **faixa**, com a mesma proporção entre sinal e ruído, dobrou o limite. Na prática ganha-se um pouco menos, porque a faixa maior também recolhe mais ruído. Dobrar a **força** deu só quase um bit a mais por hertz, uns 15% neste caso. Gritar ajuda pouco. É por isso que as redes novas procuram faixas maiores de frequência.

A conta dá o **teto**, para um tipo ideal de ruído. Os aparelhos de verdade ficam abaixo.

### Decibéis, sem susto

Perdas se medem em **decibéis** (dB), porque eles se **somam**. A cada 3 dB, a potência cai mais ou menos à metade. A cada 10 dB, a um décimo.

```js
const sobra = (db) => 10 ** (-db / 10);
for (const db of [3, 10, 20, 23]) console.log(`perdeu ${db} dB: sobra ${(sobra(db) * 100).toFixed(1)}% da potência`);
```
```tela
perdeu 3 dB: sobra 50.1% da potência
perdeu 10 dB: sobra 10.0% da potência
perdeu 20 dB: sobra 1.0% da potência
perdeu 23 dB: sobra 0.5% da potência
```

Uma parede tira 10 e a distância tira 13? São 23 ao todo: sobra meio por cento. E o rádio ainda pode funcionar, porque o receptor é muito sensível.

## Três caminhos para o mesmo bit

| Meio | Bom | Ruim | Na pousada |
|---|---|---|---|
| **par trançado** (cobre) | barato, fácil, leva energia junto | uns 100 metros por trecho; leva raio | dentro da recepção e da cozinha |
| **fibra óptica** (luz) | quilômetros; o vidro não sente motor nem raio | emenda pede ferramenta; não leva energia | da recepção aos chalés |
| **rádio** (ar) | sem cabo | dividido com todos; parede atrapalha | dentro de cada chalé |

O par é **trançado** de propósito. O ruído atinge os dois fios quase igual, e quem recebe olha a **diferença** entre eles. O que é igual nos dois some.

Os 100 metros são o limite dos [padrões de rede local em par trançado](https://en.wikipedia.org/wiki/Ethernet_over_twisted_pair). Passar um pouco pode funcionar, e é o pior caso: falha só em certos dias, e ninguém desconfia do cabo.

## Passo a passo: a rede lenta sem motivo

1. Teste com um cabo **curto**, perto do comutador. Melhorou? O problema é o caminho.
2. Veja a velocidade combinada pela placa. Um cabo com defeito pode derrubar de 1.000 para 100.
3. Olhe o contador de erros da porta. Ele sobe?
4. Meça o comprimento: passou de 100 metros, com os rabichos das pontas?
5. Procure motor, lâmpada e cabo de energia ao lado.
6. Troque **o conector** antes de trocar o cabo.
7. Entre prédios, use fibra, em cabo **sem partes de metal**: assim ele não leva raio de um para o outro.

## Para fazer hoje

- [ ] Veja a que velocidade a sua placa de rede está ligada e compare com a do seu contrato.
