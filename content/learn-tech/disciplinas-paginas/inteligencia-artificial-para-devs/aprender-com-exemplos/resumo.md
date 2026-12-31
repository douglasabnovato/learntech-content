# Aprender com exemplos

Um pote chega à esteira: 18 gramas, bem transparente. Téo não tem regra para potes. Mas tem um caderno com nove itens que Ivone já separou. "Com quais ele mais se parece?", ela pergunta. É uma boa pergunta. É até um método.

**Para quem é.** Quem sabe usar listas e entendeu [regra e exemplo](/disciplinas/inteligencia-artificial-para-devs/regra-escrita-ou-exemplo-mostrado).

## A ideia central: tarefa, experiência e medida
Um programa **aprende** quando melhora numa tarefa, segundo uma medida, conforme ganha experiência. É a definição de Tom Mitchell, e ela serve de lista de conferência:

- **Tarefa:** dizer o material do item.
- **Experiência:** os nove itens do caderno.
- **Medida:** quantos itens novos ele acerta.

O que o programa olha são as **características** (peso, transparência). A resposta certa que vem junto é o **rótulo**. Quando os exemplos têm rótulo, o aprendizado é **supervisionado**. E a resposta pode ser de dois tipos:

- um **nome** numa lista fechada: é **classificação**;
- um **número**: é **regressão**.

## Exemplo completo: os três mais parecidos
```js
const caderno = [
  { peso: 24, transp: 9, material: 'plástico' }, { peso: 31, transp: 8, material: 'plástico' },
  { peso: 45, transp: 9, material: 'plástico' }, { peso: 13, transp: 0, material: 'alumínio' },
  { peso: 15, transp: 0, material: 'alumínio' }, { peso: 17, transp: 1, material: 'alumínio' },
  { peso: 190, transp: 8, material: 'vidro' }, { peso: 230, transp: 7, material: 'vidro' },
  { peso: 410, transp: 9, material: 'vidro' },
];
function vizinhos(novo, quantos, regua) {
  const distancia = (e) => Math.hypot((e.peso - novo.peso) / regua.peso, (e.transp - novo.transp) / regua.transp);
  return [...caderno].sort((a, b) => distancia(a) - distancia(b)).slice(0, quantos).map((e) => e.material);
}
const pote = { peso: 18, transp: 9 };
console.log(vizinhos(pote, 3, { peso: 1, transp: 1 }));
```
```tela
[ 'plástico', 'alumínio', 'alumínio' ]
```

Dois votos para alumínio. Um pote **transparente**! O que deu errado? O peso vai de 13 a 410; a transparência, anotada numa escala de 0 a 10, vai só até 9. Na conta da distância, os gramas engolem o resto. É preciso pôr as duas na mesma escala:

```js
console.log(vizinhos(pote, 3, { peso: 100, transp: 2 }));
```
```tela
[ 'plástico', 'plástico', 'plástico' ]
```

Agora são três votos para plástico. O método se chama **k vizinhos mais próximos**, e aqui k é 3. Repare que a escala não veio dos dados: Téo a escolheu. Um número que a pessoa escolhe antes, como o k e a régua, é um **hiperparâmetro**. O [próximo capítulo](/disciplinas/inteligencia-artificial-para-devs/decorou-ou-aprendeu) mostra como escolher sem se enganar.

## Quando a resposta é um número
Quantos quilos vêm num caminhão com 35 sacos? Há cinco viagens anotadas. A ideia é passar uma **reta** perto dos pontos: quilos = a × sacos + b. "Perto" quer dizer: a soma dos erros ao quadrado é a menor possível. Para uma reta, há fórmula pronta:

```js
const sacos = [10, 20, 30, 40, 50];
const quilos = [62, 101, 163, 198, 251];
const media = (lista) => lista.reduce((soma, v) => soma + v, 0) / lista.length;
const mx = media(sacos), my = media(quilos);
const a = sacos.reduce((s, x, i) => s + (x - mx) * (quilos[i] - my), 0) / sacos.reduce((s, x) => s + (x - mx) ** 2, 0);
const b = my - a * mx;
console.log('a =', a, 'b =', b);
console.log('35 sacos:', a * 35 + b);
console.log('erros:', sacos.map((x, i) => quilos[i] - (a * x + b)).join(' | '));
```
```tela
a = 4.75 b = 12.5
35 sacos: 178.75
erros: 2 | -6.5 | 8 | -4.5 | 1
```

O **a** diz que cada saco traz uns 4,75 kg. E o **b**? Zero saco daria 12,5 kg, o que não existe. A reta só vale onde houve exemplo, de 10 a 50 sacos. Fora daí, é chute.

## As outras famílias
| Família | O que recebe | Exemplo na cooperativa |
|---|---|---|
| supervisionado | exemplos com resposta | item → material |
| não supervisionado | exemplos sem resposta | juntar ruas parecidas ([capítulo 4](/disciplinas/inteligencia-artificial-para-devs/juntar-sem-ninguem-dizer-o-nome)) |
| semissupervisionado | poucos com resposta, muitos sem | 50 fotos rotuladas e 5 mil sem rótulo |
| por reforço | um prêmio depois de agir | escolher o melhor horário ([capítulo 5](/disciplinas/inteligencia-artificial-para-devs/tentar-errar-e-ajustar)) |

Nenhuma é "a melhor". Quem decide é o que você tem na mão.

## Passo a passo: do problema aos exemplos
1. Escreva tarefa, experiência e medida, uma linha cada.
2. A resposta é nome ou número?
3. Quem deu os rótulos? Duas pessoas concordariam?
4. Olhe vinte exemplos com os próprios olhos.
5. Ponha as características na mesma escala.
6. Comece pelo método mais simples e anote o resultado.

## Para fazer hoje
- [ ] Anote dez objetos da cozinha com peso aproximado e transparência. Peça a alguém um décimo primeiro e ache os três vizinhos.
