# Sem tirar o lápis

No sábado, você sobe a serra, das 8h às 14h. No domingo, desce pela mesma trilha, das 8h às 14h, no ritmo que quiser. Existe um ponto da trilha em que você passou **na mesma hora** nos dois dias. Sempre. Dá para garantir sem saber nada dos ritmos.

**Antes de começar:** limite, do [capítulo 2](/disciplinas/calculo-1/perto-nao-e-igual).

## A ideia central: a vizinhança e o ponto concordam
Uma função é **contínua** num ponto quando três coisas valem: ela existe ali, o limite existe ali, e os dois são **iguais**.

Três jeitos comuns de quebrar:

| Quebra | O que se vê | Tem conserto? |
|---|---|---|
| **buraco** | falta o ponto, ou ele está fora do lugar | sim: basta pôr o valor do limite |
| **salto** | cada lado vai para um valor | não |
| **fuga** | cresce sem parar | não |

Há um quarto, mais raro: **oscilar** sem parar, como sen(1/x) perto de 0. Também não tem conserto.

Polinômios, seno, cosseno e exponencial são contínuos em toda parte. Divisões, raízes e logaritmos, onde existem.

## A serra e o teorema do valor intermediário
Se uma função é contínua de a até b, e vale um número em cada ponta, ela passa por **todos** os valores entre eles. É o [teorema do valor intermediário](https://en.wikipedia.org/wiki/Intermediate_value_theorem).

Na serra: imagine as duas caminhadas no **mesmo** dia, uma pessoa subindo e outra descendo. A diferença entre as alturas, de quem sobe menos quem desce, começa negativa e termina positiva. Em algum momento foi zero: elas se cruzaram.

## Exemplo completo: caçar um zero pela metade
Quanto vale x em `x³ + x − 5`, para dar zero? Não há conta simples de cabeça. Mas em 1 dá −3, e em 2 dá 5. É contínua. Então há um zero no meio. Corte o trecho ao meio, veja o sinal e fique com a metade em que ele troca:

| Passo | De | Até |
|---|---|---|
| 1 | 1,5 | 2 |
| 2 | 1,5 | 1,75 |
| 3 | 1,5 | 1,625 |
| 4 | 1,5 | 1,5625 |

Com 20 passos, chega-se a **1,51598**. Cada passo corta o erro pela metade: com 10, ele é menor que um milésimo. O nome é **bisseção**. O programa cabe em poucas linhas:

```js
const f = (x) => x ** 3 + x - 5;
let a = 1, b = 2;                    // aqui f troca de sinal
for (let passo = 1; passo <= 20; passo++) {
  const meio = (a + b) / 2;
  if (f(a) * f(meio) <= 0) b = meio; // o zero está na primeira metade
  else a = meio;
}
console.log(a.toFixed(5)); // 1.51598
```

O método não é rápido. Mas, se a função é contínua e os sinais das pontas são diferentes, ele **não falha**.

## O que ele não garante
- Sinais iguais nas pontas não dizem que **não** há zero. `x² − 1`, de −2 a 2, tem dois.
- Achar um zero não diz que é o **único**.
- Sem continuidade, nada vale. `1/x` vai de −1 a 1 e nunca passa por zero. A bisseção ali corre feliz para um lugar onde não há resposta.

A [demonstração](/laboratorio/sem-tirar-o-lapis) corta um trecho ao meio até achar o zero, cruza as duas caminhadas, compara dois impostos e mostra a caça que dá errado.

## Passo a passo: conferir continuidade
1. Procure os suspeitos: divisão por zero, emendas, pontas do domínio.
2. Em cada um, ache o limite pelos dois lados.
3. Compare com o valor no ponto.
4. Classifique: buraco, salto, fuga ou oscilação.
5. Quer garantir um zero? Mostre a continuidade **e** a troca de sinal.

## Para fazer hoje
Procure uma tabela de preços ou de imposto por faixa. Há salto na fronteira?
