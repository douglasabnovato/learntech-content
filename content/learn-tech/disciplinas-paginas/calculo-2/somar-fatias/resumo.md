# Somar fatias

O marcador de distância quebrou, e o de velocidade funciona. Quanto você andou? Anote a velocidade a cada dez minutos, suponha que ela não mudou nesse tempo e some os pedaços. Fica quase certo. Anote a cada minuto, e fica melhor. A integral é o fim dessa história.

**Antes de começar:** limite e derivada, em [Cálculo I](/disciplinas/calculo-1).

## A ideia central: o total é a soma de fatias finas
Corte o trecho em fatias. Em cada uma, trate o que varia como se fosse constante. Some. Afine as fatias. O valor para onde a soma vai é a **integral definida**.

Nas contas desta disciplina, `raiz(x)` é a raiz quadrada, `ln(x)` é o logaritmo natural, `exp(x)` é o número e elevado a x, e os ângulos são em radianos.

No desenho, cada fatia é um retângulo, e a integral é a **área** sob a curva. Na vida, é o total: velocidade vezes tempo dá distância; vazão vezes tempo, volume.

## Exemplo completo: a área sob x² + x, de 0 a 1
Com a altura tirada da esquerda de cada fatia, falta um pouco. Com a da direita, sobra:

| Fatias | Pela esquerda | Pela direita |
|---|---|---|
| 10 | 0,7350 | 0,9350 |
| 100 | 0,8234 | 0,8434 |
| 1.000 | 0,8323 | 0,8343 |

Como x² + x só cresce nesse trecho, o valor certo está sempre entre os dois, e eles se apertam. A integral de `x² + x` de 0 a 1 é `5/6`, perto de 0,8333.

A diferença entre as colunas é exatamente a última fatia menos a primeira. Para ter um erro dez vezes menor, este jeito pede dez vezes mais fatias. Há jeitos melhores, e são assunto de [Cálculo Numérico](/disciplinas/calculo-numerico/a-area-por-amostras). O programa:

```js
function area(f, a, b, n) {
  const largura = (b - a) / n;
  let esquerda = 0, direita = 0;
  for (let i = 0; i < n; i++) {
    esquerda += f(a + i * largura) * largura;
    direita += f(a + (i + 1) * largura) * largura;
  }
  return [esquerda, direita];
}
const [menos, mais] = area((x) => x * x + x, 0, 1, 1000);
console.log(menos.toFixed(4), mais.toFixed(4)); // 0.8323 0.8343
```

## Área com sinal
Abaixo do eixo, a área conta **negativa**. Faz sentido: velocidade negativa é voltar. A integral de `sen(x)` de 0 a `2π` é `0`: o que subiu, desceu.

Quer o **chão percorrido**, e não o deslocamento? Integre o módulo, por pedaços.

## Quatro propriedades que bastam
- a integral da soma é a soma das integrais;
- um número multiplicando sai para fora;
- de a até b, mais de b até c, é de a até c;
- quem é maior o tempo todo tem integral maior.

A **média** de uma função no trecho é a integral dividida pelo tamanho dele.

A [demonstração](/laboratorio/somar-fatias) corta a área em fatias cada vez mais finas, soma o que sobe e o que desce, junta dois trechos de uma viagem e acha a média de uma curva.

## Passo a passo: montar uma integral
1. O que se quer somar? Qual é a unidade?
2. Corte em fatias. O que é quase constante em uma delas?
3. Escreva o valor de **uma** fatia: altura × largura.
4. De onde até onde?
5. Confira a unidade: a da altura vezes a da largura.
6. Estime por cima e por baixo antes de calcular.

## Para fazer hoje
Num trajeto, anote a velocidade a cada 5 minutos. Some as fatias e compare com o mapa.
