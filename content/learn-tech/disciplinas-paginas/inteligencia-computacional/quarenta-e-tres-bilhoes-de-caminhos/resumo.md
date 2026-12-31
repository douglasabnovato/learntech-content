# Quarenta e três bilhões de caminhos

Catorze entregas e o depósito: quinze pontos, uma moto. Em que ordem? Há 43.589.145.600 rotas possíveis. Com vinte pontos, um computador que testasse um bilhão por segundo levaria quase dois anos. A moto sai às 8h.

**Antes de começar:** a força bruta e o crescimento, em [Linguagens Formais, capítulo 6](/disciplinas/linguagens-formais/o-mapa-do-que-da-e-do-que-nao-da).

## A ideia central: bom, a tempo
Com o depósito fixo e *n* pontos ao todo, as rotas são (n − 1)! ÷ 2, porque ida e volta são a mesma.

| Pontos | Rotas | A um bilhão por segundo |
|---|---|---|
| 5 | 12 | nada |
| 10 | 181.440 | nada |
| 15 | 43.589.145.600 | 44 segundos |
| 20 | 60.822.550.204.416.000 | 1,9 ano |

Um computador mil vezes mais rápido compra só alguns pontos a mais.

Então se troca a pergunta. Em vez de "qual é a melhor?", "qual é uma **boa**, em um minuto?". O método que responde isso sem garantir a melhor chama-se **heurística**.

## Exemplo completo: as quatro peças
Todo problema deste curso se descreve com quatro peças. Para as entregas:

| Peça | Aqui |
|---|---|
| **solução** | uma ordem: `0, 3, 1, 2` |
| **regra** | cada ponto uma vez, e volta ao 0 |
| **nota** | os quilômetros: quanto menos, melhor |
| **espaço** | todas as ordens possíveis |

Trocando as peças, o mesmo método serve para turnos de hospital, aulas em salas ou cortes numa chapa.

A **nota** merece a maior parte do seu tempo. Se ela só conta quilômetros, o método entrega de noite na rua sem saída, feliz. Ele faz o que você pediu, e não o que você queria.

## Existe o meio-termo
Há métodos exatos muito mais espertos que testar tudo. O programa abaixo cria um mapa sorteado de 15 pontos e acha a melhor rota em cerca de um segundo. Ele não refaz contas: se já sabe a melhor forma de terminar a partir do ponto 7, com os mesmos pontos já visitados, usa o que guardou.

```js
function sorteador(semente) {            // a mesma semente dá sempre os mesmos números
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function mapa(n, semente) {              // as distâncias entre n pontos sorteados
  const s = sorteador(semente);
  const p = Array.from({ length: n }, () => [Math.floor(s() * 100), Math.floor(s() * 100)]);
  return p.map((a) => p.map((b) => Math.hypot(a[0] - b[0], a[1] - b[1])));
}
const tamanho = (rota, d) => rota.reduce((soma, x, i) => soma + d[x][rota[(i + 1) % rota.length]], 0);
function melhorRota(d) {
  const guardado = new Map();
  function falta(visitados, onde) {      // o menor caminho daqui até o fim
    if (visitados === 2 ** d.length - 1) return d[onde][0];
    const chave = visitados * d.length + onde;
    if (!guardado.has(chave)) {
      let menor = Infinity;
      for (let i = 1; i < d.length; i++)
        if (!(visitados & (1 << i))) menor = Math.min(menor, d[onde][i] + falta(visitados | (1 << i), i));
      guardado.set(chave, menor);
    }
    return guardado.get(chave);
  }
  return falta(1, 0);
}
const d = mapa(15, 4);
console.log(melhorRota(d).toFixed(1)); // 373.5
```

Esse mapa volta nos próximos capítulos, e 373,5 é a marca a bater. Guarde o programa: os outros continuam dele. O programa Concorde já resolveu, com garantia, um caso de [85.900 pontos](https://www.math.uwaterloo.ca/tsp/concorde.html).

Então "é difícil" não quer dizer "desista". Procure um método exato pronto antes de escrever uma heurística. Ela entra quando o caso é grande demais, muda a toda hora ou tem regras que o método pronto não aceita.

A [demonstração](/laboratorio/quarenta-e-tres-bilhoes-de-caminhos) conta as rotas, testa todas num mapa pequeno, separa as quatro peças e mostra o que se ganha ao não refazer contas.

## Passo a passo: antes de escolher um método
1. Escreva as quatro peças.
2. Conte o espaço. Cabe testar tudo? Teste tudo e acabou.
3. Procure um programa pronto.
4. Meça o que se faz hoje. É com isso que você compara.
5. Combine o tempo: um segundo, um minuto ou uma noite?
6. Mostre três soluções a quem trabalha com aquilo. A regra que faltou aparece aí.

## Para fazer hoje
Ache uma decisão que alguém toma "no olho" toda semana. Escreva as quatro peças.
