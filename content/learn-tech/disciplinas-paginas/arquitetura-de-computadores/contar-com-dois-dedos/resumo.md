# Contar com dois dedos

Faltam 754 segundos de jogo. No placar, ninguém lê 754: aparece `12:34`. Você acabou de trocar de base sem perceber. O relógio conta de 60 em 60. O computador conta de 2 em 2. A conta é **a mesma**.

**Para quem é.** Quem já viu [O mesmo número, com outra roupa](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa), com binário, hexadecimal, cores e permissões. Aqui vêm qualquer base, a soma com "vai um" e a base 64. **Para ir mais fundo:** [Números que não cabem](/disciplinas/organizacao-de-computadores/numeros-que-nao-cabem).

## A ideia central: encheu, passa um para o lado
Conte nos dedos, mas com cada dedo valendo o **dobro** do anterior: 1, 2, 4, 8, 16… Dedo em pé soma, dedo dobrado não. Com uma mão você chega a 31. Com as duas, a 1.023.

Em qualquer base **b** valem três regras:

1. há **b** algarismos, de 0 a b − 1;
2. passou do último, volta a 0 e vai 1 para a esquerda;
3. cada casa vale **b vezes** a da direita.

Base 60, base 10, base 2: só muda o b.

## Exemplo completo: um programa para todas as bases
Para **sair** do decimal: divida pela base e guarde os restos, de trás para a frente. Para **voltar**: multiplique pela base e some o próximo.

```js
const ALGARISMOS = '0123456789ABCDEF';
function paraBase(numero, base) {
  const casas = [];
  do { casas.unshift(numero % base); numero = Math.floor(numero / base); } while (numero > 0);
  return casas;
}
const escrever = (casas) => casas.map((c) => ALGARISMOS[c]).join('');
const deBase = (casas, base) => casas.reduce((total, c) => total * base + c, 0);

console.log(paraBase(754, 60).join(':'));
for (const base of [2, 8, 16]) console.log(base, escrever(paraBase(754, base)));
console.log(deBase([12, 34], 60), deBase([2, 15, 2], 16));
```
```tela
12:34
2 1011110010
8 1362
16 2F2
754 754
```

A mesma função fez o relógio e o hexadecimal. Repare no `total * base + c`: não foi preciso calcular potência nenhuma.

## Somar em qualquer base
Some a coluna. Passou do último algarismo? Tire uma base inteira e vai 1.

```js
function somar(a, b, base) {
  const saida = []; let vai = 0;
  for (let i = 1; i <= Math.max(a.length, b.length) || vai; i++) {
    const coluna = (a.at(-i) ?? 0) + (b.at(-i) ?? 0) + vai;
    saida.unshift(coluna % base);
    vai = Math.floor(coluna / base);
  }
  return saida;
}
console.log(somar([12, 34], [2, 45], 60).join(':'));
console.log(escrever(somar([2, 15, 2], [1, 14], 16)));
console.log(escrever(somar([1, 0, 1, 1], [1, 1, 0], 2)));
```
```tela
15:19
310
10001
```

- **12:34 + 2:45:** 34 + 45 = 79. Passou de 59: fica 19 e vai 1 minuto.
- **2F2 + 1E:** 2 + E são 16. Fica 0 e vai 1. F + 1 + 1 = 17: fica 1 e vai 1.
- **1011 + 110:** 11 + 6 = 17, que é `10001`.

Na subtração, o contrário: falta? Peça **uma base inteira** à casa da esquerda. No relógio, 1 minuto vale 60 segundos; em hexadecimal, vale 16.

## O atalho, e quando ele não existe
De binário para hexadecimal, agrupa-se de 4 em 4. Isso funciona porque 16 é 2 × 2 × 2 × 2: cada grupo cabe certinho num algarismo. Não basta ser múltiplo de 2. De binário para base 6 **não** há atalho, porque nenhum número de bits dá exatamente 6 combinações.

De octal para hexadecimal, passe pelo binário e reagrupe: `1362` → `001 011 110 010` → `0010 1111 0010` → `2F2`.

## Base 64: bytes que viajam como texto
Alguns lugares só aceitam texto, como o corpo de um e-mail ou um endereço de página. E se for preciso mandar uma imagem? Junte **3 bytes** (24 bits) e corte em **4 grupos de 6**. Cada grupo vai de 0 a 63 e vira um caractere de uma lista de 64. É a [Base64](https://www.rfc-editor.org/rfc/rfc4648.txt).

```js
const LISTA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function tresBytes(a, b, c) {
  const juntos = a * 65536 + b * 256 + c;
  return [18, 12, 6, 0].map((n) => LISTA[(juntos >> n) & 63]).join('');
}
console.log(tresBytes(71, 79, 76)); // as letras G, O, L
console.log(`100 kB viram ${(100 * 4 / 3).toFixed(1)} kB`);
```
```tela
R09M
100 kB viram 133.3 kB
```

O texto fica **um terço maior**. E atenção: isso **não esconde nada**. Qualquer pessoa desfaz.

## Passo a passo: converter sem se perder
1. Escreva a base de origem e a de destino.
2. As duas são potências de 2? Passe pelo binário e agrupe pela **direita**.
3. Senão, vá até o decimal multiplicando e volte dividindo.
4. Confira voltando ao começo.
5. Estime: em base maior, o número fica com menos algarismos.

## Para fazer hoje
- [ ] Conte de 0 a 31 numa mão só, com cada dedo valendo o dobro do anterior. Quais números pedem três dedos?
