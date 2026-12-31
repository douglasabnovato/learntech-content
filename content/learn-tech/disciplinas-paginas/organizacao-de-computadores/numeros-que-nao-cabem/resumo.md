# Números que não cabem

Em 1996, um foguete se destruiu pouco depois de decolar. Um número com casas decimais foi convertido para um inteiro de 16 bits, e [não coube](https://www-users.cse.umn.edu/~arnold/disasters/ariane5rep.html). O programa estava certo para o foguete anterior, mais lento. Este capítulo é sobre o tamanho das gavetas.

**Antes de começar:** o complemento de 2 e o estouro na soma, em [Somar até dar a volta](/disciplinas/logica-computacional/somar-ate-dar-a-volta). Aqui entra o que vem depois: multiplicar, mudar de tamanho e guardar a vírgula.

## A ideia central: o tamanho é fixo, e a conta não sabe

| Tamanho, com sinal | Vai de | até |
|---|---|---|
| 8 bits | −128 | 127 |
| 16 bits | −32.768 | 32.767 |
| 32 bits | −2.147.483.648 | 2.147.483.647 |

Passar de uma gaveta pequena para uma grande é seguro: repete-se o primeiro bit, o do sinal. De uma grande para uma pequena, **os bits de cima são jogados fora**. Se eles diziam alguma coisa, o número vira outro.

O 40.000 em 32 bits, cortado para 16, vira **−25.536**. Os 16 bits de baixo são os mesmos. Quem lê é que passou a entender o primeiro como sinal.

O que acontece no estouro depende da linguagem. Umas dão a volta em silêncio, outras avisam, e em C, com sinal, o resultado não é definido. O `add` do MIPS para o programa.

## Exemplo completo: 23 × 13 só com somas
O circuito multiplica como no papel. Em binário é até mais fácil: cada algarismo é 0 ou 1, então cada parcela é nada ou o próprio número, andando uma casa. O 13 é `1101`:

| Bit do 13 | Vale | Parcela |
|---|---|---|
| 1 | 1 | 23 |
| 0 | 2 | nada |
| 1 | 4 | 92 |
| 1 | 8 | 184 |
| **soma** | 13 | **299** |

```js
export function multiplicar(a, b) {            // a e b sem sinal
  let total = 0;
  while (b > 0) {
    if (b & 1) total += a;                     // o último bit de b decide
    a <<= 1;                                   // uma casa para a esquerda: dobra
    b >>>= 1;
  }
  return total;
}
```

São no máximo tantas voltas quantos bits, e não 13 somas. Repare no tamanho: dois números de 32 bits podem dar um de **64**. Por isso o MIPS guarda o resultado em duas gavetas, `hi` e `lo`. Quem lê só a `lo` pode perder metade.

## Dividir é tentar tirar
A divisão também é a do papel: baixe um algarismo, veja se cabe, tire. Em binário, só há "cabe" ou "não cabe". 100 ÷ 7, e o 100 é `1100100`:

| Baixa | Fica | Cabe 7? | Sobra |
|---|---|---|---|
| 1 | 1 | não | 1 |
| 1 | 3 | não | 3 |
| 0 | 6 | não | 6 |
| 0 | 12 | sim | 5 |
| 1 | 11 | sim | 4 |
| 0 | 8 | sim | 1 |
| 0 | 2 | não | 2 |

Leia os "sim" como 1: `0001110` é **14**. A última sobra é o resto, **2**.

```js
export function dividir(a, b, bits = 8) {       // a e b sem sinal
  let resto = 0, quociente = 0;
  for (let i = bits - 1; i >= 0; i--) {
    resto = resto * 2 + ((a >> i) & 1);        // baixa o próximo algarismo
    const cabe = resto >= b;
    if (cabe) resto -= b;
    quociente = quociente * 2 + (cabe ? 1 : 0);
  }
  return { quociente, resto };
}
```

Cada volta depende da anterior: é preciso saber se coube. Na multiplicação, as parcelas podem ser somadas ao mesmo tempo. Por isso a divisão costuma ser a conta mais **lenta** do processador. No MIPS, o quociente vai para `lo`, e o resto, para `hi`. Dividir por zero não dá erro sozinho: o programa precisa conferir antes.

A [demonstração](/laboratorio/numeros-que-nao-cabem) multiplica e divide bit a bit, corta números grandes demais e mostra o que sobra de 0,1 + 0,2.

## O estouro com data marcada
Há um caso conhecido: relógios que contam segundos em 32 bits com sinal [estouram em 2038](https://www.kernel.org/doc/html/latest/core-api/timekeeping.html).

## Vírgula que anda
Para números muito grandes e muito pequenos, a máquina usa a ideia da notação científica: um sinal, um expoente e as primeiras casas. Em 32 bits, são 1, 8 e 23.

O −6,5 é −1,101 × 2², em binário:

| Sinal | Expoente | Casas |
|---|---|---|
| `1` | `10000001` (129; tira-se 127: 2) | `10100000000000000000000` |

O 1 antes da vírgula não é guardado, porque é sempre 1. Os [números do JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) usam 64 bits, com a mesma ideia.

## Por que 0,1 + 0,2 não dá 0,3
Em decimal, 1/3 é 0,333…, sem fim. Em binário, quem não tem fim é [0,1](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON). A máquina guarda o vizinho mais próximo. Em 32 bits, é 0,10000000149…

A soma dá `0.30000000000000004`. Ninguém errou a conta: os números é que já entraram arredondados.

Outra surpresa: em 32 bits, 16.777.217 é guardado como 16.777.**216**. Acima de 2²⁴, os inteiros começam a pular.

## Passo a passo: escolher o tipo
1. Conta coisas? Inteiro. Escreva o maior valor possível, com folga de anos.
2. É dinheiro? Inteiro, em centavos, ou um tipo decimal.
3. É medida? Número com vírgula. Compare com tolerância, e nunca com `===`.
4. Veio de fora? Confira o intervalo **antes** de converter.
5. Teste o maior, o menor, o zero e o maior mais um.

## Para fazer hoje
Procure no seu projeto um preço guardado em número com vírgula. Some-o cem vezes e compare com a multiplicação.
