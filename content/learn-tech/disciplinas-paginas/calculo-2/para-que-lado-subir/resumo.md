# Para que lado subir

Está tudo coberto de neblina na montanha. Você só sente a inclinação do chão sob os pés. Dá para achar um topo: dê um passo para onde sobe mais, e repita. Um topo, e não necessariamente o mais alto. É assim que se treina um modelo de inteligência artificial, só que descendo.

**Antes de começar:** superfícies, do [capítulo 7](/disciplinas/calculo-2/o-mapa-das-altitudes), e [O melhor ponto](/disciplinas/calculo-1/o-melhor-ponto).

## A ideia central: uma inclinação para cada direção
**Derivada parcial:** mexa numa letra e trate a outra como número. Há uma para x e uma para y.

Juntas, elas formam uma seta: o **gradiente**. Ela tem dois talentos:

- aponta para onde a função **mais sobe**, e o tamanho diz quanto;
- é **perpendicular** à curva de nível.

Andando sobre a curva de nível, não se sobe nem se desce. Para o lado oposto ao da seta, desce-se o mais rápido possível.

## Exemplo completo: o morro
Altura = 100 − x² − 2y². Você está em (2, 1).

- parcial em x: −2x = **−4**;
- parcial em y: −4y = **−4**;
- gradiente (−4, −4), de tamanho **5,66**.

O topo fica em (0, 0), e a seta aponta na direção (−1, −1). O topo está na direção (−2, −1). **Não é a mesma.** O gradiente é o melhor passo **daqui**, e não o caminho até lá. Por isso se recalcula a cada passo:

```js
let x = 2, y = 1;
for (let passo = 1; passo <= 20; passo++) {
  const setaX = -2 * x, setaY = -4 * y; // o gradiente, daqui
  x += 0.1 * setaX;
  y += 0.1 * setaY;
}
const altura = 100 - x ** 2 - 2 * y ** 2;
console.log(altura.toFixed(4)); // 99.9995
```

E numa direção qualquer? Multiplique a seta pela direção, de tamanho 1, letra a letra, e some. É a **derivada direcional**. Para (3/5, 4/5): −4 × 0,6 − 4 × 0,8 = **−5,6**. Quase a pior descida.

## Topo, fundo ou sela
No topo e no fundo, o chão é plano: as **duas** parciais são zero. Mas há um terceiro caso, a **sela**: sobe para um lado e desce para o outro, como num passo entre duas montanhas.

Quem decide é a conta D, com as segundas derivadas: (em xx) × (em yy) − (em xy)².

| D | Segunda derivada em x | É |
|---|---|---|
| positivo | positiva | fundo |
| positivo | negativa | topo |
| **negativo** | tanto faz | **sela** |
| zero | – | a conta não decide |

**Exemplo completo.** x² + y² − 4x − 6y + 20. Parciais: 2x − 4 e 2y − 6. As duas são zero em (2, 3). D = 2 × 2 − 0 = 4, com 2 positivo: **fundo**, de valor **7**.

A [demonstração](/laboratorio/para-que-lado-subir) sobe o morro na neblina, compara quatro direções a partir do mesmo ponto, atravessa uma sela e mostra o passo grande demais.

## Passo a passo: achar o melhor com duas letras
1. Escreva a conta, e use o que prende as letras para ficar com duas.
2. Ache as duas parciais.
3. Iguale as **duas** a zero e resolva o par.
4. Em cada ponto, calcule D.
5. A região tem borda? O melhor pode estar nela.
6. Calcule o valor nos candidatos e compare.

## Para fazer hoje
Num mapa com curvas de nível, escolha um ponto e desenhe a seta. Ela corta a linha em ângulo reto?
