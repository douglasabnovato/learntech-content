# Olhar por uma janelinha

A câmera fica em cima da esteira. Téo ligou cada pixel da foto a cada neurônio e treinou. Funcionou com a garrafa no meio. Quando ela passou dois dedos para a direita, a rede não reconheceu mais. "Ué", diz Ivone, "a garrafa é a mesma."

**Para quem é.** Quem entendeu a [rede de camadas](/disciplinas/inteligencia-artificial-para-devs/varios-neuronios).

## A ideia central: o mesmo olho em todos os lugares
Em vez de um peso para cada pixel, use uma **janelinha** de 3 por 3, com nove pesos, e passe-a pela foto inteira. Em cada parada, multiplique, some e anote. O resultado é outra tabela, o **mapa de características**: ele diz **onde** a janela achou o que procura.

Essa operação se chama, no meio de IA, **convolução**, e a janelinha, **filtro**. A rede que usa isso é a **rede convolucional** (CNN). Dois ganhos:

- **menos números:** nove pesos servem para a foto toda;
- **o lugar importa menos:** a borda é achada em qualquer canto.

## Exemplo completo: achar a borda de uma garrafa
A foto tem 8 por 8 pixels, com 9 onde é claro. O filtro tira a coluna da esquerda da coluna da direita:

```js
const foto = ['00000000', '00099000', '00099000', '00999900', '00999900', '00999900', '00999900', '00000000']
  .map((linha) => [...linha].map(Number));
const borda = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
function passar(imagem, filtro) {
  const lado = imagem.length - filtro.length + 1;
  return Array.from({ length: lado }, (_, l) => Array.from({ length: lado }, (_, c) =>
    filtro.reduce((s, linha, i) => s + linha.reduce((t, peso, j) => t + peso * imagem[l + i][c + j], 0), 0)));
}
const mostrar = (tabela) => console.log(tabela.map((l) => l.map((v) => String(v).padStart(4)).join('')).join('\n'));
mostrar(passar(foto, borda));
```
```tela
   0  18  18 -18 -18   0
   9  27  18 -18 -27  -9
  18  27   9  -9 -27 -18
  27  27   0   0 -27 -27
  27  27   0   0 -27 -27
  18  18   0   0 -18 -18
```

À esquerda da garrafa, números **positivos**: ali o escuro vira claro. À direita, **negativos**. No meio do corpo, onde os vizinhos dos dois lados são iguais, zero. O filtro acha bordas em pé.

Aqui fomos nós que escrevemos os nove pesos. **Numa rede, eles são aprendidos**, com a retropropagação, e há dezenas de filtros por camada.

## Resumir: o maior de cada quadro
Depois do filtro, costuma vir a ReLU, que zera os negativos, e a **redução** (*pooling*): de cada quadro de 2 por 2, fica só o maior.

```js
const relu = (tabela) => tabela.map((l) => l.map((v) => Math.max(0, v)));
function maiorDeCada(tabela) {
  const meio = tabela.length / 2;
  return Array.from({ length: meio }, (_, l) => Array.from({ length: meio }, (_, c) =>
    Math.max(tabela[2 * l][2 * c], tabela[2 * l][2 * c + 1], tabela[2 * l + 1][2 * c], tabela[2 * l + 1][2 * c + 1])));
}
const andou = foto.map((linha) => [0, ...linha.slice(0, -1)]);
mostrar(maiorDeCada(relu(passar(foto, borda))));
console.log('a mesma garrafa, um pixel à direita:');
mostrar(maiorDeCada(relu(passar(andou, borda))));
```
```tela
  27  18   0
  27   9   0
  27   0   0
a mesma garrafa, um pixel à direita:
   9  27   0
  27  27   0
  27  27   0
```

De 36 números para 9. E veja com honestidade: as duas tabelas são **parecidas**, com a borda no mesmo lado, mas não iguais. A redução dá **alguma** folga, e não imunidade. Por isso se treina também com fotos deslocadas, giradas e mais escuras. Isso se chama **aumento de dados**.

Um filtro acha bordas. A camada seguinte passa filtros sobre o mapa de bordas e acha cantos; a outra, gargalos. No fim, uma camada comum junta os achados e dá o nome.

## Que pergunta você está fazendo à imagem?
| Tarefa | Resposta | Na esteira |
|---|---|---|
| **classificação** | um nome para a foto | "vidro" |
| **marcação** | vários nomes | "vidro, verde, quebrado" |
| **detecção** | caixas com nomes | três garrafas, e onde |
| **segmentação** | um nome por pixel | o contorno exato |

Quanto mais fina a resposta, mais caro o rótulo: desenhar o contorno demora muito mais do que dizer o nome.

Na detecção, como saber se a caixa está certa? Divida a área em comum pela área total coberta pelas duas. É a **interseção sobre união**:

```js
function sobreposicao(a, b) {
  const largura = Math.max(0, Math.min(a.x + a.l, b.x + b.l) - Math.max(a.x, b.x));
  const altura = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const comum = largura * altura;
  return comum / (a.l * a.h + b.l * b.h - comum);
}
const certa = { x: 10, y: 10, l: 20, h: 40 };
console.log(sobreposicao(certa, { x: 15, y: 10, l: 20, h: 40 }), sobreposicao(certa, { x: 60, y: 10, l: 20, h: 40 }));
```
```tela
0.6 0
```

Um costume é aceitar a caixa a partir de 0,5.

## Duas redes que trabalham em par
- **Autoencoder:** uma parte espreme a imagem em poucos números, e a outra tenta refazê-la. Serve para resumir, tirar ruído e notar o estranho: o que ela refaz mal é diferente do que viu.
- **Rede adversária** (GAN): uma inventa imagens, e a outra tenta descobrir quais são falsas. Uma melhora a outra. É de [2014](https://en.wikipedia.org/wiki/Generative_adversarial_network).

## Passo a passo: um projeto com imagens
1. Qual das quatro perguntas é a sua? Escolha a mais simples que resolve.
2. Fotografe **no lugar de uso**: mesma luz, mesma câmera, mesma sujeira.
3. Reduza a foto e olhe: você ainda reconhece?
4. Separe treino e teste por **dia** ou por **objeto**, e não por foto.
5. Comece por uma rede já treinada em muitas imagens e ajuste só o fim.
6. Olhe os erros, um por um. O que eles têm em comum?

## Para fazer hoje
- [ ] Desenhe um L numa grade de 6 × 6, passe o filtro de borda à mão e pinte onde deu positivo.
