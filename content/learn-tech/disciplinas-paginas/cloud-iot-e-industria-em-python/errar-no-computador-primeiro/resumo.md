# Errar no computador primeiro

A Dona Celeste queria pôr o dobro de queijos na câmara para o Natal. O Ravi não sabia se o motor aguentava. Testar de verdade custaria oitenta queijos.

— Faz de conta no computador — disse ela.
— E como eu sei que o faz de conta está certo?
— Ué. Você não mede a câmara toda noite?

**Para quem é.** Para quem quer testar uma mudança cara, lenta ou perigosa sem fazê-la. **Para ir mais fundo:** [Uma reta entre os pontos](/disciplinas/analise-de-dados/uma-reta-entre-os-pontos), sobre ajustar um modelo a medidas.

## A ideia central: um modelo só vale depois de conferido
**Simular** é escrever as regras de um pedaço do mundo e deixar o tempo correr no computador. Serve para perguntas do tipo "e se?". Três nomes parecidos aparecem no assunto:

| Nome | O que é |
|---|---|
| **simulação** | as regras correm com dados que você escolhe |
| **gêmeo digital** | um modelo que recebe, o tempo todo, os dados da coisa de verdade |
| **emulador** | um programa que imita o aparelho, para testar o seu código sem a placa |

A definição mais estrita de [gêmeo digital](https://en.wikipedia.org/wiki/Digital_twin) está na ligação contínua. Sem dados chegando, é uma simulação com nome bonito.

Todo modelo esquece coisas. A pergunta não é se ele é igual ao mundo, e sim se ele acerta **o bastante para esta decisão**. Só há um jeito de saber: comparar com medidas que não foram usadas para montá-lo.

## Exemplo completo: o dobro de queijos
A câmara perde frio pelas paredes, o motor tira calor, e cada queijo guarda calor. Vamos supor quanto calor cada queijo guarda. Faltam duas quantidades: quanto a parede deixa passar e quanto o motor consegue tirar. Vamos achá-las com as medidas de uma noite. Aqui o motor não desliga, para ver até onde ele vai.

```js
const simular = ({ parede, motor, queijos, inicio, horas, fora = 28 }) => {
  const inercia = 10 + queijos * 0.25;          // o ar e as paredes, mais os queijos
  let graus = inicio;
  const curva = [graus];
  for (let minuto = 1; minuto <= horas * 60; minuto++) {
    graus += (parede * (fora - graus) - motor) / inercia / 60;
    if (minuto % 60 === 0) curva.push(graus);
  }
  return curva;
};

// medidas de duas noites, com 40 queijos, uma por hora (inventadas)
const noite1 = [18, 16.6, 15.4, 14.4, 13.4, 12.7, 12.0];
const noite2 = [15, 13.9, 13.1, 12.4, 11.7, 11.2, 10.8];

const erro = (medida, p) => {
  const c = simular({ ...p, queijos: 40, inicio: medida[0], horas: medida.length - 1 });
  return Math.sqrt(medida.reduce((s, g, i) => s + (g - c[i]) ** 2, 0) / medida.length);
};
let melhor = { erro: Infinity };
for (let parede = 1; parede <= 5; parede += 0.1) for (let motor = 30; motor <= 110; motor++) {
  const e = erro(noite1, { parede, motor });
  if (e < melhor.erro) melhor = { parede: +parede.toFixed(1), motor, erro: +e.toFixed(2) };
}
console.log('ajuste na noite 1:', melhor);
console.log('erro na noite 2, que ele não viu:', erro(noite2, melhor).toFixed(2), 'grau');
```
```tela
ajuste na noite 1: { parede: 2.9, motor: 59, erro: 0.03 }
erro na noite 2, que ele não viu: 0.06 grau
```

O erro na segunda noite, que não entrou no ajuste, é o que dá confiança. Agora, a pergunta da Dona Celeste:

```js
for (const queijos of [40, 80]) {
  const c = simular({ ...melhor, queijos, inicio: 18, horas: 24 });
  const chegou = c.findIndex((g) => g <= 12);
  console.log(`${queijos} queijos: chega a 12 graus em ${chegou} h; depois de 24 h, ${c[24].toFixed(1)}`);
}
const quente = simular({ ...melhor, queijos: 80, inicio: 18, horas: 48, fora: 36 });
console.log('80 queijos, 36 graus lá fora: em 48 h,', quente[48].toFixed(1));
```
```tela
40 queijos: chega a 12 graus em 6 h; depois de 24 h, 8.0
80 queijos: chega a 12 graus em 9 h; depois de 24 h, 8.7
80 queijos, 36 graus lá fora: em 48 h, 15.7
```

No modelo, o dobro de queijos chega quase à mesma temperatura, só que demora mais. Cuidado: isso saiu de duas escolhas nossas. Supusemos que o queijo só guarda calor, sem produzir nenhum. E supusemos quanto ele guarda, o 0,25 da primeira linha. As duas noites tinham 40 queijos e não conferem essa parte: com outra divisão entre queijos e paredes, o erro seria o mesmo, e as 9 horas poderiam virar 7 ou 12.

Outro perigo é o **dia quente**: o modelo foi conferido com 28 graus lá fora, e não com 36. A decisão sensata é testar com 55 queijos numa semana comum, medir e ajustar de novo.

### Quando ninguém sabe o valor certo
Muita coisa varia: a porta abre mais, o dia esquenta. Em vez de uma resposta, roda-se o modelo muitas vezes, com valores sorteados, e conta-se quantas vezes deu errado. O nome disso é **Monte Carlo**.

```js
let semente = 3;
const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const risco = (queijos) => {
  let ruins = 0;
  for (let i = 0; i < 1000; i++) {
    const fora = 24 + sorteio() * 14, motor = melhor.motor * (0.85 + sorteio() * 0.15);
    const c = simular({ ...melhor, motor, queijos, inicio: 18, horas: 24, fora });
    if (c[24] > 13) ruins++;
  }
  return `${(ruins / 10).toFixed(0)}%`;
};
console.log('passa de 13 graus depois de 24 h: 40 queijos', risco(40), '| 80 queijos', risco(80));
```
```tela
passa de 13 graus depois de 24 h: 40 queijos 45% | 80 queijos 46%
```

Quase metade das vezes, com 40 ou com 80 queijos. A quantidade muda pouco porque, no nosso modelo, ela só atrasa o resfriamento, e um dia inteiro basta para compensar. Quem pesa é o calor de fora. Se o modelo estiver certo, esse problema a câmara **já tem hoje**, e vale medir num dia quente.

Leia o número com cuidado. Ele é a chance **dentro do modelo**, com os sorteios que nós escolhemos. Serve para comparar opções e achar o que pesa, e não como previsão do Natal.

### O teste que também precisa de cadeado
Ambiente de teste costuma nascer sem proteção: senha fraca, cópia dos dados verdadeiros, e, pior, uma ligação com a máquina real que ninguém lembrou de cortar. Três regras: dados inventados; endereço diferente do de produção; e a certeza de que o comando do teste **não consegue** chegar ao motor de verdade.

## Passo a passo: simular com os pés no chão
1. Escreva a decisão e o erro que ela aguenta.
2. Ponha no modelo só o que muda a resposta.
3. Ajuste com uma parte das medidas.
4. Confira com outra parte. Se errar demais, volte ao passo 2.
5. Anote as condições em que ele foi conferido e avise quando sair delas.
6. Sorteie o que é incerto e compare opções.
7. Faça um teste pequeno no mundo real antes do grande.

## Para fazer hoje
- [ ] Mude o exemplo: com o motor 20% mais fraco, em quantas horas a câmara com 40 queijos chega a 12 graus?
