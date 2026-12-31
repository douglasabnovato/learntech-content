# Tentar, errar e ajustar

Qual é o melhor horário para passar numa rua? Ninguém sabe. Não há caderno com a resposta certa. Há só um jeito: passar de manhã, de tarde, de noite, e ver quanto veio. Mas cada teste num horário ruim é um caminhão meio vazio. "Então a gente testa até quando?", pergunta Ivone.

**Para quem é.** Quem tem uma decisão que se repete e um resultado para medir.

## A ideia central: aprender com o prêmio
No **aprendizado por reforço**, ninguém mostra a resposta. Há um **agente** que olha o **estado**, escolhe uma **ação** e recebe um **prêmio**, um número que pode ser negativo. O objetivo é juntar o maior prêmio ao longo do tempo.

E aparece um dilema que não havia antes:

- **aproveitar:** repetir o que deu certo até agora;
- **explorar:** tentar o que parece pior, porque talvez não seja.

## Exemplo completo: três horários
A média verdadeira é 20 sacos de manhã, 26 à tarde e 23 à noite, com muita variação. O programa não sabe disso. Ele testa cada horário uma vez e depois escolhe o de melhor média, mas, com certa **curiosidade**, sorteia:

```js
let semente = 7;
const sorteio = () => (semente = (semente * 48271) % 2147483647) / 2147483647;
const verdade = { manhã: 20, tarde: 26, noite: 23 };
const horarios = Object.keys(verdade);
function passar(curiosidade, viagens) {
  const soma = { manhã: 0, tarde: 0, noite: 0 }, vezes = { manhã: 0, tarde: 0, noite: 0 };
  let total = 0;
  for (let i = 0; i < viagens; i++) {
    let h;
    if (i < 3) h = horarios[i];
    else if (sorteio() < curiosidade) h = horarios[Math.floor(sorteio() * 3)];
    else h = horarios.reduce((a, b) => (soma[b] / vezes[b] > soma[a] / vezes[a] ? b : a));
    const veio = verdade[h] + (sorteio() - 0.5) * 20;
    soma[h] += veio; vezes[h]++; total += veio;
  }
  return { media: total / viagens, achou: vezes.tarde > vezes.manhã && vezes.tarde > vezes.noite };
}
for (const curiosidade of [0, 0.1, 0.5, 1]) {
  semente = 7;
  const mil = Array.from({ length: 1000 }, () => passar(curiosidade, 300));
  console.log(`curiosidade ${curiosidade}: ${(mil.reduce((s, r) => s + r.media, 0) / 1000).toFixed(1)} sacos, achou a tarde em ${mil.filter((r) => r.achou).length} de 1000`);
}
```
```tela
curiosidade 0: 25.1 sacos, achou a tarde em 756 de 1000
curiosidade 0.1: 25.4 sacos, achou a tarde em 939 de 1000
curiosidade 0.5: 24.4 sacos, achou a tarde em 994 de 1000
curiosidade 1: 23.0 sacos, achou a tarde em 328 de 1000
```

Leia de cima para baixo:

- **Sem curiosidade**, em cerca de um quarto das histórias ele se prende ao horário errado: a tarde teve azar no primeiro teste e nunca mais teve chance.
- **Com um pouco**, quase sempre acha, e perde pouco testando.
- **Com metade**, acha quase sempre, mas gasta metade das viagens sorteando.
- **Só curiosidade** não aproveita nada do que aprendeu.

Esse problema tem nome: **bandido de vários braços**, por causa das máquinas de cassino.

## Quando o prêmio demora
Às vezes, o prêmio só vem no fim. Um carrinho está na casa 0 de um corredor e precisa chegar à prensa, na casa 5. Cada passo custa 1, menos o que chega, que vale 10. Qual passo foi o bom, se só o último pagou?

A saída é guardar uma nota para cada par **estado e ação** e deixar o prêmio **escorrer para trás**: a nota de um passo é o que ele pagou, mais um pedaço da melhor nota do lugar aonde ele levou. É o **Q-learning**.

```js
semente = 7;
const nota = Array.from({ length: 6 }, () => [0, 0]);
const passos = [];
for (let volta = 0; volta < 30; volta++) {
  let casa = 0, dados = 0;
  while (casa !== 5) {
    const empate = nota[casa][0] === nota[casa][1];
    const acao = empate || sorteio() < 0.1 ? Math.floor(sorteio() * 2) : Number(nota[casa][1] > nota[casa][0]);
    const nova = Math.max(0, casa + (acao === 1 ? 1 : -1));
    const premio = nova === 5 ? 10 : -1;
    nota[casa][acao] += 0.5 * (premio + 0.9 * Math.max(...nota[nova]) - nota[casa][acao]);
    casa = nova; dados++;
  }
  passos.push(dados);
}
console.log('passos por volta:', passos.join(' '));
console.log('nota de ir à direita:', nota.slice(0, 5).map((n) => n[1].toFixed(1)).join(' | '));
```
```tela
passos por volta: 9 9 12 9 5 8 6 7 5 7 5 5 5 5 5 5 5 5 6 8 5 5 5 5 5 7 5 5 7 5
nota de ir à direita: 3.1 | 4.6 | 6.2 | 8.0 | 10.0
```

A terceira volta levou 12 passos, e a quarta ainda levou 9. Da décima primeira em diante, quase sempre 5, o mínimo. Os 6, 7 e 8 que sobram são a curiosidade. E as notas crescem perto da prensa: o prêmio escorreu.

## Prêmio negativo não é "reforço negativo"
Na psicologia, **reforço negativo** é tirar algo ruim, e também aumenta o comportamento. **Punição** é o que diminui. Em programação, só se fala em prêmio maior ou menor. Vale saber a diferença ao ler textos das duas áreas.

## Passo a passo: antes de deixar o programa tentar
1. O erro de teste é barato e tem volta? Se não, treine em simulação, ou não use.
2. Escreva o prêmio e pergunte: como alguém preguiçoso ganharia esse prêmio sem fazer o trabalho?
3. Comece com poucas ações.
4. Defina a curiosidade e o limite do que se pode testar.
5. Compare com uma escolha fixa.
6. O mundo muda? Mantenha um pouco de curiosidade para sempre.

## Para fazer hoje
- [ ] Escolha uma meta com número no seu trabalho e descubra um jeito de bater a meta sem fazer o que ela queria.
