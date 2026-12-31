# Vários neurônios

Um neurônio traça uma reta. Dois traçam duas. E um terceiro, que olha só para a resposta dos dois, pode dizer: "entre as duas retas, sim". O alarme do "só um", impossível no capítulo anterior, cabe em três neurônios. O difícil é outra coisa: quando a resposta final sai errada, de quem é a culpa?

**Para quem é.** Quem fez o [perceptron](/disciplinas/inteligencia-artificial-para-devs/um-neuronio) falhar.

## A ideia central: a culpa volta pelo caminho
Uma rede tem **camadas**: a entrada, uma ou mais **ocultas** e a saída. A conta vai da entrada para a saída. Depois, compara-se o que saiu com o certo, e isso dá um número, o **erro**.

Para cada peso, a pergunta é: se eu aumentar este peso um tiquinho, o erro sobe ou desce, e quanto? Para um peso só, essa resposta se chama **derivada**, e é assunto de [Cálculo I](/disciplinas/calculo-1/a-velocidade-de-agora). A lista de todas elas é o **gradiente**. Com ele:

- todo peso dá um passo pequeno **contra** o gradiente: é a **descida do gradiente**;
- para calcular o gradiente de todos de uma vez, começa-se pela saída e volta-se, camada por camada, repartindo a culpa: é a **retropropagação** (*backpropagation*).

A ativação do meio não pode ser linear. Soma de somas é só outra soma: mil camadas lineares valem uma.

## Exemplo completo: o "só um", com três neurônios
```js
const casos = [[[0, 0], 0], [[0, 1], 1], [[1, 0], 1], [[1, 1], 0]];
const sigmoide = (z) => 1 / (1 + Math.exp(-z));
function nova(semente) {
  let s = semente;
  const sorteio = () => (s = (s * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 5; i++) sorteio();
  const um = () => [0, 0, 0].map(() => sorteio() * 2 - 1);
  return { meio: [um(), um()], saida: um() };
}
function ida(rede, x) {
  const h = rede.meio.map((p) => Math.tanh(p[0] * x[0] + p[1] * x[1] + p[2]));
  return { h, y: sigmoide(rede.saida[0] * h[0] + rede.saida[1] * h[1] + rede.saida[2]) };
}
function erro(rede) {
  return casos.reduce((s, [x, certo]) => s - Math.log(certo ? ida(rede, x).y : 1 - ida(rede, x).y), 0) / 4;
}
```

O erro escolhido, a **entropia cruzada**, castiga muito quem erra com certeza: dizer 0,01 quando era 1 custa bem mais do que dizer 0,4. Agora, a volta:

```js
function volta(rede) {
  const g = { meio: [[0, 0, 0], [0, 0, 0]], saida: [0, 0, 0] };
  for (const [x, certo] of casos) {
    const { h, y } = ida(rede, x);
    const culpa = (y - certo) / 4;
    [h[0], h[1], 1].forEach((v, i) => { g.saida[i] += culpa * v; });
    h.forEach((v, n) => {
      const parte = culpa * rede.saida[n] * (1 - v * v);
      [x[0], x[1], 1].forEach((e, i) => { g.meio[n][i] += parte * e; });
    });
  }
  return g;
}
function treinar(rede, vezes, passo) {
  for (let i = 0; i < vezes; i++) {
    const g = volta(rede);
    rede.saida = rede.saida.map((p, k) => p - passo * g.saida[k]);
    rede.meio = rede.meio.map((n, j) => n.map((p, k) => p - passo * g.meio[j][k]));
  }
  return rede;
}
const rede = nova(1);
console.log('antes:', erro(rede).toFixed(3));
for (const vezes of [100, 400, 1500]) console.log('mais', vezes, 'passos:', erro(treinar(rede, vezes, 0.5)).toFixed(3));
console.log(casos.map(([x]) => `${x.join(' e ')}: ${ida(rede, x).y.toFixed(2)}`).join(' | '));
```
```tela
antes: 0.717
mais 100 passos: 0.533
mais 400 passos: 0.018
mais 1500 passos: 0.003
0 e 0: 0.00 | 0 e 1: 1.00 | 1 e 0: 1.00 | 1 e 1: 0.00
```

Resolvido. A linha da `culpa` é a saída menos o certo, dividida por 4, porque o erro é a média dos quatro casos. A `parte` é o quanto dela cabe a cada neurônio do meio: quem tem peso maior na saída leva mais.

## Confira a derivada antes de confiar
Um sinal trocado na volta não dá mensagem de erro. A rede só aprende mal. O teste é barato: mexa um peso de verdade, veja quanto o erro mudou e compare.

```js
const outra = nova(3);
const contaDaVolta = volta(outra).meio[0][1];
const d = 0.0001;
outra.meio[0][1] += d; const acima = erro(outra);
outra.meio[0][1] -= 2 * d; const abaixo = erro(outra);
console.log(contaDaVolta.toFixed(6), ((acima - abaixo) / (2 * d)).toFixed(6));
```
```tela
-0.016387 -0.016387
```

## Mesmo treino, outro começo
```js
for (const semente of [1, 2, 3, 4, 5, 6]) {
  const r = treinar(nova(semente), 2000, 0.5);
  console.log(`começo ${semente}: erro ${erro(r).toFixed(3)}, acertos ${casos.filter(([x, c]) => (ida(r, x).y > 0.5 ? 1 : 0) === c).length} de 4`);
}
```
```tela
começo 1: erro 0.003, acertos 4 de 4
começo 2: erro 0.004, acertos 4 de 4
começo 3: erro 0.003, acertos 4 de 4
começo 4: erro 0.003, acertos 4 de 4
começo 5: erro 0.348, acertos 2 de 4
começo 6: erro 0.003, acertos 4 de 4
```

Um dos seis ficou preso: os passos pequenos quase não melhoram mais nada. Não é defeito do código. É a paisagem do erro, que pode ter mais de um vale e tem planaltos, onde a descida quase para. Trocar o começo, ou pôr mais neurônios, costuma resolver.

## Mais de duas respostas: softmax
Para plástico, vidro ou alumínio, a saída tem **três** neurônios. A **softmax** transforma as três notas em números positivos que somam 1:

```js
function softmax(notas) {
  const e = notas.map((n) => Math.exp(n - Math.max(...notas)));
  const soma = e.reduce((a, b) => a + b, 0);
  return e.map((v) => (v / soma).toFixed(3)).join(' ');
}
console.log(softmax([2, 1, 0]), '|', softmax([4, 2, 0]), '|', softmax([102, 101, 100]));
```
```tela
0.665 0.245 0.090 | 0.867 0.117 0.016 | 0.665 0.245 0.090
```

Só a **diferença** entre as notas conta: 2, 1, 0 e 102, 101, 100 dão o mesmo.

## Quantas camadas?
Uma camada oculta, com neurônios bastantes, já consegue imitar funções contínuas numa faixa limitada. O que mais camadas trazem é economia: as primeiras acham pedaços, e as seguintes juntam. É o **aprendizado profundo**. Mas mais camadas não querem dizer mais acerto. Elas pedem mais dados e decoram com mais facilidade, como no [capítulo 3](/disciplinas/inteligencia-artificial-para-devs/decorou-ou-aprendeu).

## Passo a passo: treinar uma rede pequena
1. Ponha as entradas numa escala parecida, com a **mesma** conta no treino e no teste.
2. Comece com uma camada oculta e poucos neurônios.
3. Pesos sorteados, e nunca todos iguais.
4. Confira a derivada, se a conta for sua.
5. Tente **decorar** quatro exemplos. Se nem isso ela consegue, há defeito.
6. O erro sobe ou explode? Diminua o passo.
7. Pare quando a validação parar de melhorar.

## Para fazer hoje
- [ ] Rode o exemplo com as sementes de 7 a 12 e conte quantas ficam presas, pelo erro. São duas, a 8 e a 10, com erro 0,348.
