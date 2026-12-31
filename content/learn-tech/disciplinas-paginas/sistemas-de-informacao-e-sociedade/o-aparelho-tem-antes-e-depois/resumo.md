# O aparelho tem antes e depois

Uma empresa ofereceu à rede vinte celulares novos. Os antigos ainda serviam para o aviso. "É de graça", disse o Caio. A Nair abriu a gaveta da associação: três baterias inchadas, um modem, sete carregadores que não encaixam em nada. "De graça para quem?"

Ela não mexeu nas baterias. Se achar uma inchada, faça o mesmo: não use, e pergunte ao fabricante ou ao ponto de coleta como levar.

**Para quem é.** Quem compra, programa ou descarta aparelhos, ou seja, todo mundo. Leia antes [O rio também faz parte](/disciplinas/sistemas-de-informacao-e-sociedade/o-rio-tambem-faz-parte). **Para ir mais fundo:** fazer um aparelho antigo durar, em [Quando o aparelho envelhece antes da hora](/disciplinas/sistemas-operacionais-if/quando-o-aparelho-envelhece-antes-da-hora).

## A ideia central: conte a vida inteira
Um aparelho gasta em quatro momentos: tirar o minério, fabricar, usar, descartar. Na mesa, só vemos o terceiro. Olhar os quatro se chama [avaliação do ciclo de vida](https://en.wikipedia.org/wiki/Life-cycle_assessment).

**Sustentável** é o que dá para continuar fazendo. Um relatório das Nações Unidas de 1987 deixou a frase mais citada: atender às necessidades de hoje [sem impedir que as próximas gerações atendam às delas](https://en.wikipedia.org/wiki/Our_Common_Future). São três lados ao mesmo tempo:

| Lado | Pergunta | Na oferta dos celulares |
|---|---|---|
| **ambiental** | o que se gasta e o que sobra? | vinte aparelhos a mais |
| **social** | quem ganha e quem fica com o custo? | quem desmonta lixo eletrônico sem proteção |
| **econômico** | se sustenta sem doação? | quem paga a troca daqui a três anos? |

## Exemplo completo: trocar ou ficar
Os números são inventados; o jeito de pensar, não.

```js
const porAno = ({ fabricar, usarPorAno, anos }) => fabricar / anos + usarPorAno;
for (const anos of [2, 5]) console.log(`celular usado por ${anos} anos:`, porAno({ fabricar: 60, usarPorAno: 5, anos }), 'kg de CO₂ por ano');
```
```tela
celular usado por 2 anos: 35 kg de CO₂ por ano
celular usado por 5 anos: 17 kg de CO₂ por ano
```

Neste exemplo, a maior parte está na fabricação. (Para simplificar, o minério está dentro de "fabricar", e o descarte ficou de fora.) **Durar** é a melhor economia. Mas a resposta não é sempre "fique com o velho":

```js
const velho = { kWhPorAno: 900 }, novo = { kWhPorAno: 300, fabricar: 300 };
const KG_POR_KWH = 0.1; // muda com a fonte da energia
const poupaPorAno = (velho.kWhPorAno - novo.kWhPorAno) * KG_POR_KWH;
console.log('trocar o servidor compensa o CO₂ de fabricar em', novo.fabricar / poupaPorAno, 'anos');
```
```tela
trocar o servidor compensa o CO₂ de fabricar em 5 anos
```

Uma máquina ligada dia e noite pode valer a troca, se a nova ficar bem mais que esses anos. Com energia mais suja, o prazo cai. Em dinheiro, a conta é outra. E, se a nova gastar mais que a velha, ela nunca compensa: o resultado sai negativo. Quem decide é a conta, e a conta precisa do **tempo de uso**.

## O programa também gasta
O sensor do rio consome 5 watts. Ele precisa mesmo ficar acordado?

```js
const kWhPorAno = (watts, fracaoLigado) => (watts * 24 * 365 * fracaoLigado) / 1000;
console.log('sempre ligado        :', kWhPorAno(5, 1).toFixed(1), 'kWh');
console.log('1 minuto a cada 15   :', kWhPorAno(5, 1 / 15).toFixed(1), 'kWh');
```
```tela
sempre ligado        : 43.8 kWh
1 minuto a cada 15   : 2.9 kWh
```

A conta supõe que, dormindo, ele não gasta nada; na vida real, gasta um pouco. Ainda assim, com esse gasto menor, uma placa solar pequena pode bastar, e o sensor continua vivo quando a luz cai. O cuidado com o ambiente e o de [O que precisa estar de pé](/disciplinas/sistemas-de-informacao-e-sociedade/o-que-precisa-estar-de-pe) deram na mesma escolha.

Um programa pesado também **aposenta aparelhos**. Se o aplicativo novo não roda no celular de cinco anos, você jogou fora o celular dos outros.

## Do lixo ao começo
A lei brasileira de resíduos põe [uma ordem](https://www2.camara.leg.br/legin/fed/lei/2010/lei-12305-2-agosto-2010-607598-publicacaooriginal-128609-pl.html): não gerar, reduzir, reutilizar, reciclar, tratar e, por último, dispor bem o que sobrou. Reciclar é o **quarto** passo.

A mesma lei obriga fabricantes, importadores, distribuidores e comerciantes de eletrônicos, pilhas e baterias a organizar a volta desses produtos depois do uso. Chama-se **logística reversa**. Quem usou também tem parte: devolver. O modem da gaveta tem para onde ir.

Antes de entregar, apague os dados. A lista das casas está no celular velho.

## Os acordos do mundo
Na Rio-92, os países aprovaram a [Agenda 21](https://en.wikipedia.org/wiki/Agenda_21), um plano de ação, e não uma lei. O Brasil escreveu a sua. Em 2015, vieram a [Agenda 2030](https://sdgs.un.org/2030agenda) e os seus 17 Objetivos de Desenvolvimento Sustentável, com 169 metas. São os quadradinhos coloridos que aparecem em relatórios de empresa. Também é compromisso, e não lei. Um quadradinho sem número e sem data é enfeite.

## Passo a passo: antes de aceitar ou comprar
1. O que temos resolve? O que falta de verdade?
2. Dá para consertar, limpar, trocar uma peça?
3. Quantos anos vai durar? Tem peça e atualização?
4. Faça a conta da vida inteira, por ano.
5. Quem recebe de volta no fim?
6. Apague os dados e guarde o comprovante da entrega.

## Para fazer hoje
- [ ] Olhe a sua gaveta de aparelhos, sem mexer em bateria inchada. Conte, separe o que ainda serve e ache um ponto de coleta para o resto.
