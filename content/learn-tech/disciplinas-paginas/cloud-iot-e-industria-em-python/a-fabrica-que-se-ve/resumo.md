# A fábrica que se vê

A queijaria cresceu. A prensa nova trouxe um folheto: "pronta para a Indústria 4.0". A Dona Celeste leu em voz alta e perguntou o que era aquilo.

— É a prensa contar o que está fazendo — disse o Ravi.
— Eu já sei o que ela faz. Ela prensa.
— A senhora sabe que ela está fazendo mais força que no mês passado?

Ela não sabia. O rolamento estava no fim, e a prensa parou na véspera da feira.

**Para quem é.** Para quem ouviu "Indústria 4.0" e quer saber o que muda no chão da fábrica.

## A ideia central: a máquina conta, e alguém decide melhor
Conta-se a história da indústria em quatro viradas: o vapor, a eletricidade, o computador e, agora, **máquinas que trocam dados**. O nome "Indústria 4.0" veio de [uma estratégia do governo alemão](https://en.wikipedia.org/wiki/Fourth_Industrial_Revolution). Ele virou também etiqueta de venda, e por isso convém perguntar o que há por trás.

Quatro princípios ajudam a separar uma coisa da outra:

| Princípio | A pergunta | Na queijaria |
|---|---|---|
| **conexão** | as máquinas trocam dados? | a prensa e a câmara publicam no mesmo lugar |
| **informação clara** | dá para ver o que acontece? | a força da prensa num gráfico, ao lado do normal |
| **ajuda a quem trabalha** | a pessoa decide melhor? | "troque o rolamento esta semana" |
| **decisão perto da máquina** | o simples se resolve ali? | a prensa para sozinha se a força passar do limite, para poupar a máquina |

Se a máquina só tem uma tela bonita, ela é uma máquina com tela.

## Exemplo completo: trocar antes de quebrar
Há três jeitos de cuidar de uma máquina. **Corretiva**: conserta quando quebra. **Preventiva**: troca por calendário. **Preditiva**: mede o estado e troca quando ele muda.

A força da prensa varia todo dia. O que interessa é se ela saiu do **costume**. O programa aprende o costume nos trinta primeiros dias e avisa quando a média da semana se afasta demais.

```js
let semente = 9;
const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const forca = Array.from({ length: 90 }, (_, dia) => 50 + (sorteio() - 0.5) * 6 + (dia > 55 ? (dia - 55) * 0.4 : 0));

const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const desvio = (v) => { const m = media(v); return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1)); };
const normal = forca.slice(0, 30), m = media(normal), d = desvio(normal);
console.log(`costume: ${m.toFixed(1)}, variação ${d.toFixed(1)}`);

const primeiroAviso = (janela, limite) => {
  for (let dia = 30; dia < 90; dia++) {
    const v = media(forca.slice(dia - janela + 1, dia + 1));
    if (v > m + limite) return dia;
  }
  return null;
};
console.log('um dia só, 1 variação:  dia', primeiroAviso(1, d));
console.log('um dia só, 3 variações: dia', primeiroAviso(1, 3 * d));
console.log('média de 7, 1,5 variação: dia', primeiroAviso(7, 1.5 * d));
```
```tela
costume: 49.7, variação 1.7
um dia só, 1 variação:  dia 33
um dia só, 3 variações: dia 62
média de 7, 1,5 variação: dia 63
```

O desgaste começa no dia 56. A primeira regra gritou antes disso: era só um dia ruim. As outras duas acertaram, cada uma no seu tempo. Olhar **vários dias juntos** permite um limite mais apertado sem alarme falso. Aqui, a média não ganhou tempo: ganhou sossego.

E a conta que convence quem paga, com custos inventados:

```js
const custos = { quebra: 9000, troca: 800, sensor: 600 };
const ano = {
  corretiva: 1.5 * custos.quebra,
  preventiva: 6 * custos.troca + 0.2 * custos.quebra,
  preditiva: 2 * custos.troca + 0.2 * custos.quebra + custos.sensor,
};
for (const [nome, v] of Object.entries(ano)) console.log(nome.padEnd(11), v.toFixed(0), 'reais por ano');
console.log('com quebra barata (900):', (1.5 * 900).toFixed(0), 'contra', (2 * 800 + 0.2 * 900 + 600).toFixed(0));
```
```tela
corretiva   13500 reais por ano
preventiva  6600 reais por ano
preditiva   4000 reais por ano
com quebra barata (900): 1350 contra 2380
```

A última linha é a que os folhetos esquecem. Se a quebra é barata **e não machuca ninguém**, esperar quebrar é a escolha certa. Ninguém põe sensor em lâmpada de corredor.

### Uma câmera que confere
**Visão de máquina** é usar imagens para [inspecionar e separar peças](https://en.wikipedia.org/wiki/Machine_vision) de forma automática. Antes de pensar em rede neural, veja quanto se resolve com luz boa e uma conta. Aqui, um queijo visto de cima, em que `#` é queijo e `.` é mesa:

```js
const queijos = {
  bom: ['..####..', '.######.', '.######.', '.######.', '..####..'],
  rachado: ['..####..', '.##.###.', '.##..##.', '.###.##.', '..####..'],
  torto: ['..###...', '.#####..', '.#####..', '..###...', '........'],
};
const medir = (img) => {
  let area = 0, buracos = 0;
  for (const linha of img) {
    const a = linha.indexOf('#'), b = linha.lastIndexOf('#');
    if (a < 0) continue;
    for (let x = a; x <= b; x++) linha[x] === '#' ? area++ : buracos++;
  }
  return { area, buracos, veredito: buracos > 1 ? 'separar: rachadura' : area < 22 ? 'separar: pequeno' : 'passa' };
};
for (const [nome, img] of Object.entries(queijos)) console.log(nome, medir(img));
```
```tela
bom { area: 26, buracos: 0, veredito: 'passa' }
rachado { area: 22, buracos: 4, veredito: 'separar: rachadura' }
torto { area: 16, buracos: 0, veredito: 'separar: pequeno' }
```

Contar pontos resolve quando a mesa, a luz e a câmera **não mudam**. Quando o defeito tem mil formas, entra o aprendizado de máquina, com muitas fotos marcadas por quem entende. Nos dois casos, vale a separação do curso de Big Data: [precisão e cobertura](/disciplinas/big-data-em-python/do-dado-ao-aviso).

### E as pessoas?
A máquina que mede também pode vigiar. O mesmo sensor que mostra a prensa cansada mostra quanto tempo a funcionária parou. Combine antes **para que** o dado serve, conte a quem trabalha ali e não use para outra coisa. E a proteção das mãos de quem trabalha usa um dispositivo próprio para isso, e nunca só um programa de IoT. Quem conhece a máquina pelo barulho é a melhor pessoa para dizer se o aviso faz sentido.

## Passo a passo: o primeiro passo numa fábrica pequena
1. Pergunte qual parada doeu mais no último ano.
2. Ache um sinal que muda antes dela: força, calor, barulho, corrente.
3. Meça por um mês sem avisar ninguém, só para aprender o costume.
4. Escolha a janela e o limite, e veja quantos alarmes falsos dariam.
5. Compare os custos: quebrar, trocar por calendário, medir.
6. Mostre o aviso a quem opera e anote se ele estava certo.

## Para fazer hoje
- [ ] Pense numa máquina que você usa e que já quebrou. Que sinal ela deu antes?
