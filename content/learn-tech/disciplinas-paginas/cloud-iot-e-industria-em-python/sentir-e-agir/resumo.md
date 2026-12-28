# Sentir e agir

O Ravi comprou três termômetros baratos e pôs lado a lado, dentro da câmara. Um marcou 11,2. O outro, 11,3. O terceiro, 14,1.

— Joga fora o terceiro — disse a Dona Celeste.
— Espera. — Ele olhou de novo, dez minutos depois: 14,1. Mais dez: 14,2. — Ele erra sempre igual. Esse eu conserto na conta. O problema seria o que cada hora diz uma coisa.

Depois ele fez o programa ligar o ventilador acima de 12 graus e desligar abaixo. O ventilador ligou, desligou, ligou, desligou. Em uma hora, parecia uma máquina de costura.

**Para quem é.** Para quem vai ler um sensor ou acionar um motor pela primeira vez. **Para ir mais fundo:** [Quanto pode ser sorte](/disciplinas/analise-de-dados/quanto-pode-ser-sorte), sobre medidas que variam.

## A ideia central: o sensor não dá a verdade, dá uma medida
Um **sensor** transforma algo do mundo em número: temperatura, umidade, luz, porta aberta. Um **atuador** faz o caminho contrário: o programa manda, e o motor gira.

Todo sensor erra. Dois jeitos de errar [têm nomes diferentes](https://en.wikipedia.org/wiki/Accuracy_and_precision), e há um terceiro, o defeito:

| Erro | Como aparece | O que fazer |
|---|---|---|
| **desvio constante** | sempre 3 graus a mais | **calibrar**: comparar com um bom e descontar |
| **ruído** | cada leitura um pouco diferente | repetir e resumir, com média ou mediana |
| **leitura absurda** | −127 graus, de repente | descartar pelo limite do possível, e contar |

Um sensor **preciso** repete a mesma resposta. Um sensor **exato** acerta o valor. O terceiro termômetro do Ravi era preciso e não era exato.

Na outra ponta, há o cuidado com quem age. Um motor não gosta de ligar e desligar sem parar. A solução é uma **folga**: ligar num valor e desligar em outro. O nome técnico é [histerese](https://en.wikipedia.org/wiki/Hysteresis).

## Exemplo completo: do número cru à decisão
Primeiro, a leitura. O sensor tem três graus de desvio, um pouco de ruído e, às vezes, um valor sem sentido.

```js
let semente = 5;
const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const sensor = (real) => (sorteio() < 0.1 ? -127 : real + 3 + (sorteio() - 0.5) * 1.2);

const possivel = (g) => g > -20 && g < 60;
// com quantidade par, fica com a maior das duas do meio
const mediana = (v) => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)];
const ler = (real, desvio) => {
  const cruas = Array.from({ length: 9 }, () => sensor(real));
  const boas = cruas.filter(possivel);
  if (boas.length < 5) return { graus: null, descartadas: 9 - boas.length };
  return { graus: +(mediana(boas) - desvio).toFixed(1), descartadas: 9 - boas.length };
};

// calibrar: gelo com água fica perto de 0 grau
const noGelo = Array.from({ length: 50 }, () => sensor(0)).filter(possivel);
const desvio = noGelo.reduce((s, g) => s + g, 0) / noGelo.length;
console.log('desvio medido:', desvio.toFixed(2));
for (const real of [11, 12, 14]) console.log('real', real, '->', ler(real, desvio));
```
```tela
desvio medido: 3.00
real 11 -> { graus: 10.9, descartadas: 0 }
real 12 -> { graus: 12.2, descartadas: 1 }
real 14 -> { graus: 14.2, descartadas: 3 }
```

Agora, a decisão. O mesmo ventilador, por um dia, com folga e sem:

```js
const umDia = (liga, desliga) => {
  let graus = 11.5, ligado = false, partidas = 0, maior = 0;
  for (let minuto = 0; minuto < 1440; minuto++) {
    if (!ligado && graus > liga) { ligado = true; partidas++; }
    else if (ligado && graus < desliga) ligado = false;
    graus += ligado ? -0.06 : 0.03;
    maior = Math.max(maior, graus);
  }
  return `${partidas} partidas, chegou a ${maior.toFixed(1)} graus`;
};
console.log('liga e desliga em 12:    ', umDia(12, 12));
console.log('liga em 12, desliga em 11:', umDia(12, 11));
```
```tela
liga e desliga em 12:     475 partidas, chegou a 12.0 graus
liga em 12, desliga em 11: 28 partidas, chegou a 12.0 graus
```

A temperatura máxima é praticamente a mesma. O motor liga muito menos. O preço é a câmara variar um grau, e o queijo aceita. Se não aceitasse, a folga seria menor. **O tamanho da folga é uma escolha de quem conhece o queijo**, com um mínimo dado por quem conhece o motor.

### O que fazer quando não há leitura
Repare no `null`. Quando quase todas as leituras são absurdas, o programa diz que **não sabe**. Sensor solto não é zero grau. E o ventilador, faz o quê? Escolha antes, por escrito, a posição segura: aqui, ventilador **ligado**, porque frio demais por uma hora estraga menos que calor.

## Passo a passo: pôr um sensor para trabalhar
1. Leia vinte valores com a coisa parada e veja quanto variam.
2. Compare com um instrumento bom, em dois pontos diferentes.
3. Escreva a faixa do que é possível e descarte o resto, contando.
4. Resuma várias leituras numa só.
5. Escolha o valor de ligar e o de desligar, com folga.
6. Defina a posição segura para quando não houver leitura.

## Para fazer hoje
- [ ] Ponha dois termômetros, ou dois relógios, lado a lado e anote a diferença. É desvio ou ruído?
