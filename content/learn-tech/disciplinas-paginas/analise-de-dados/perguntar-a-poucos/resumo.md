# Perguntar a poucos

"Fiz uma pesquisa", contou o Caio. "Oito em cada dez clientes querem comprar pela internet." Ele perguntou na página da loja, na internet. A Dona Nair perguntou às vinte primeiras pessoas do balcão. Quatro queriam. As duas pesquisas erraram, e a menor errou menos.

**Para quem é.** Quem vai fazer uma pesquisa, ou decidir com base numa. **Para ir mais fundo:** por que a proporção se aproxima do valor certo, em [Somando muitos](/disciplinas/probabilidade/somando-muitos).

## A ideia central: quem entra importa mais que quantos
Queremos saber algo de **todos** os clientes, a **população**. Perguntamos a alguns, a **amostra**. Há dois erros, muito diferentes:

| Erro | De onde vem | Mais respostas resolvem? |
|---|---|---|
| **acaso** | calhou de vir esta gente, e não aquela | sim |
| **viés** | o jeito de escolher favorece um tipo de gente | **não**: só dá mais certeza do número errado |

A cura do viés **de escolha** é o **sorteio**: cada pessoa da população tem uma chance conhecida, e maior que zero, de entrar. Ele não conserta lista incompleta, recusa nem pergunta torta. E não é "perguntar a quem aparecer".

## Exemplo completo: a pesquisa grande e a pequena
Cinco mil clientes inventados, de uma loja bem maior que a da Dona Nair. Sabemos a resposta certa, porque nós os criamos:

```js
function sorteador(semente) {                // sempre a mesma sequência, para você conferir
  return () => {
    semente = (semente + 0x6D2B79F5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const acaso = sorteador(2025);
const clientes = Array.from({ length: 5000 }, () => {
  const segueNaInternet = acaso() < 0.25;
  return { segueNaInternet, querOnline: acaso() < (segueNaInternet ? 0.8 : 0.2) };
});
const pct = (n) => `${(100 * n).toFixed(1)}%`;
const parte = (l) => l.filter((c) => c.querOnline).length / l.length;
function sortear(lista, n) {
  const copia = [...lista];
  for (let i = 0; i < n; i++) { const j = i + Math.floor(acaso() * (copia.length - i)); [copia[i], copia[j]] = [copia[j], copia[i]]; }
  return copia.slice(0, n);
}
const naPagina = clientes.filter((c) => c.segueNaInternet);
console.log('todos os clientes    :', pct(parte(clientes)));
console.log(`na página, ${naPagina.length} pessoas:`, pct(parte(naPagina)));
console.log('sorteio de 100       :', pct(parte(sortear(clientes, 100))));
```
```tela
todos os clientes    : 35.9%
na página, 1319 pessoas: 80.8%
sorteio de 100       : 33.0%
```

Mais de mil respostas erraram feio. Cem, sorteadas, chegaram perto. Perguntar a mais gente na mesma página só repetiria o erro.

Mas o sorteio de 100 teve sorte? Repita para ver:

```js
for (const n of [20, 100, 400]) {
  const vezes = Array.from({ length: 1000 }, () => parte(sortear(clientes, n))).sort((a, b) => a - b);
  console.log(`amostras de ${n}: 95% delas deram entre ${pct(vezes[25])} e ${pct(vezes[974])}`);
}
```
```tela
amostras de 20: 95% delas deram entre 15.0% e 55.0%
amostras de 100: 95% delas deram entre 27.0% e 45.0%
amostras de 400: 95% delas deram entre 31.3% e 40.5%
```

Para cortar o erro do acaso pela **metade**, é preciso **quadruplicar** a amostra: de 100 para 400. É por isso que pesquisas param em alguns milhares.

## Dez milhões de cartas
Em 1936, a revista americana *Literary Digest* mandou [dez milhões de questionários](https://en.wikipedia.org/wiki/The_Literary_Digest) e recebeu 2,38 milhões de volta. Anunciou a vitória de Landon. Roosevelt venceu com folga. A revista tinha escrito aos seus leitores e a listas de donos de carro e de telefone, gente com mais dinheiro que a média. E responder era voluntário: [estudos posteriores](https://en.wikipedia.org/wiki/1936_United_States_presidential_election) apontam que quem **respondeu** também era diferente de quem não respondeu. No mesmo ano, George Gallup acertou o vencedor com 50.000 pessoas, escolhidas por **cotas** (tantas de cada tipo), e não por sorteio.

## Outros jeitos de a amostra mentir
- **Só quem ficou.** Pergunta-se aos clientes de hoje por que gostam da loja. Quem não gostou foi embora.
- **Só quem quer falar.** Avaliações vêm de quem amou e de quem odiou.
- **A pergunta que empurra.** "Você não acha que a loja precisa de um site?" leva ao sim.
- **A hora.** Às dez da manhã, quem trabalha não está ali.

## Como sortear de verdade
Precisa de uma lista. Sem lista de clientes, sorteie **horas**: marque ao acaso vinte horários na semana e pergunte à primeira pessoa que entrar depois de cada um. Isso sorteia **visitas**, e não clientes: quem vem sempre tem mais chance de cair. Pergunte quantas vezes a pessoa vem por mês, e diga esse limite. Anote também quem **não** quis responder. Se há públicos muito diferentes, sorteie dentro de cada um.

## Passo a passo: uma pesquisa pequena e honesta
1. Escreva quem é a população.
2. Ache a lista, ou os horários.
3. Sorteie. Não escolha.
4. Escreva a pergunta e teste com três pessoas.
5. Anote as recusas.
6. Diga o tamanho, o jeito de escolher e a data, junto do resultado.
7. Pergunte: quem não teve chance de entrar?

## Para fazer hoje
- [ ] Ache uma pesquisa numa notícia. Procure quantas pessoas, como foram escolhidas e quando. Achou os três?
