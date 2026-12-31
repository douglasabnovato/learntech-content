# Esfriar, lembrar e seguir o rastro

O metal quente esfria devagar e se arruma por dentro. Você anota por onde já passou, para não andar em círculo. As formigas seguem o cheiro umas das outras. Três ideias bonitas viraram três métodos. Cuidado: a história é bonita, e o que conta é a medida.

**Antes de começar:** ficar preso, do [capítulo 4](/disciplinas/inteligencia-computacional/preso-no-morro-errado).

## Esfriar: aceitar piorar, cada vez menos
Na **têmpera simulada**, ou recozimento simulado (em inglês, *simulated annealing*), sorteia-se um vizinho. Melhor? Aceite. Pior? Aceite **às vezes**. A chance depende da piora e do **calor**:

> chance = e^(−piora ÷ calor)

| Piora | Calor | Chance de aceitar |
|---|---|---|
| 5 | 10 | 61% |
| 20 | 10 | 14% |
| 20 | 30 | 51% |
| 5 | 1 | 0,7% |

Quente, o método passeia. Frio, só melhora. Ele começa quente e esfria aos poucos.

Este programa continua os dos capítulos [1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos) e [2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro):

```js
function tempera(d, passos, s, quente = 30, frio = 0.1) {
  let r = maisPerto(d);
  let melhor = r;
  const ponto = () => 1 + Math.floor(s() * (r.length - 1));
  for (let k = 0; k < passos; k++) {
    const calor = quente * (frio / quente) ** (k / passos);
    const [i, j] = [ponto(), ponto()].sort((x, y) => x - y);
    const nova = [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)];
    const piora = tamanho(nova, d) - tamanho(r, d);
    if (piora <= 0 || s() < Math.exp(-piora / calor)) r = nova;
    if (tamanho(r, d) < tamanho(melhor, d)) melhor = r;
  }
  return melhor;
}
console.log(tamanho(tempera(d, 20000, sorteador(1)), d).toFixed(1)); // 373.5
```

O calor está na **unidade da nota**. Trocou quilômetros por metros? Multiplique o calor por mil, ou o método nasce congelado.

## Lembrar: a lista do que não pode
A **busca tabu** vai ao melhor vizinho, **mesmo que piore**. Sem mais nada, no passo seguinte ela voltaria. Por isso guarda uma lista do que visitou há pouco e não repete.

Nas oito alturas do capítulo 4, saindo de 0: sobe até 5, desce para 4, desce para 2, sobe para 6 e chega a **9**. Atravessou o vale.

Na comparação abaixo, a lista guarda rotas inteiras. Os de verdade guardam só a **troca** feita, que ocupa menos e proíbe mais. E abrem exceção: se a troca proibida der a melhor de todas, vale.

## Seguir o rastro: as formigas
Várias formigas constroem rotas com sorteio. Escolhem mais as ligações curtas e com mais **cheiro**. No fim da rodada, cada uma deixa cheiro no caminho, e a de rota menor deixa mais. O cheiro antigo evapora. Aos poucos, todas repetem os bons pedaços.

É o sorteio do [capítulo 3](/disciplinas/inteligencia-computacional/um-pouco-de-sorte-de-proposito) com memória.

## Exemplo completo: os três no mapa de 15 pontos
O melhor possível é 373,5.

| Método | Resultado |
|---|---|
| têmpera, 20 mil passos | chega nele em **20** de 20 sementes |
| tabu, 100 passos | chega nele (não usa sorteio) |
| formigas, 30 rodadas de 10 | em **0** de 20; em média, 6,8% acima |

As formigas são ruins? **Não dá para dizer.** É um mapa só: nos mapas 1, 3 e 5, elas acertaram 3, 18 e 6 de 20. O gasto é bem diferente: a têmpera examinou 20 mil rotas, a tabu, umas 9 mil, e as formigas, 300. E as nossas não consertam a rota no fim, e quase toda versão séria conserta. A evaporação também não foi ajustada. A tabela compara versões simples, num mapa pequeno. Dizer mais que isso seria propaganda.

## Desconfie da história
Há dezenas de métodos com nome de bicho. Tire o bicho e pergunte:

- como sai de um ponto preso?
- o que lembra?
- o que equilibra explorar e aproveitar?

Alguns são quase iguais por dentro.

A [demonstração](/laboratorio/esfriar-lembrar-e-seguir-o-rastro) aceita e recusa pioras com três calores, atravessa o vale com a lista tabu, esfria aos poucos e segue o cheiro em dois caminhos.

## Passo a passo: a têmpera, sem mistério
1. Meça a piora típica de uma troca: umas cem ao acaso.
2. Calor inicial: que aceite metade delas ou mais.
3. Calor final: que não aceite quase nada.
4. Esfrie multiplicando por um número pouco menor que 1.
5. Guarde a melhor de todas, e não só a última.
6. Mais tempo? Esfrie mais devagar.

## Para fazer hoje
Calcule o calor que aceitaria metade das pioras no seu problema.
