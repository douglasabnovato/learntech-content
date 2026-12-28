# Letras também são números

O placar mostra o nome dos times em 12 lugares. "Leões da Vila 🦁" coube no computador de Davi e saiu cortado no telão. O programa contou uma coisa, e as pessoas, outra. Este capítulo mostra o que está sendo contado: letras, cores e tamanhos.

**Para quem é.** Quem sabe o que é um byte.

## A ideia central: um número e um combinado
Dentro da memória só há números. O byte `65` pode ser a letra A, um tom de cinza ou a idade de alguém. Quem diz é o **combinado**: o tipo do dado.

Um combinado antigo e ainda em uso para letras é o **ASCII**: 7 bits, 128 lugares. Ele foi arrumado com cuidado:

| Caractere | Número | Em binário |
|---|---|---|
| `A` | 65 | `1000001` |
| `a` | 97 | `1100001` |
| `0` | 48 | `0110000` |
| `7` | 55 | `0110111` |

Entre a maiúscula e a minúscula muda **um bit**, o que vale 32. E, nos algarismos, os quatro últimos bits são o próprio valor. Repare: o caractere `7` é o número 55, e não 7.

```js
const trocarCaixa = (letra) => String.fromCharCode(letra.charCodeAt(0) ^ 32);
console.log([...'GOL'].map(trocarCaixa).join(''), '7'.charCodeAt(0), '7'.charCodeAt(0) - 48);
console.log(['10', '9', '2'].sort().join(' '), '|', [10, 9, 2].sort((a, b) => a - b).join(' '));
```
```tela
gol 55 7
10 2 9 | 2 9 10
```

A segunda linha é um defeito famoso: como **texto**, "10" vem antes de "2", porque `1` vem antes de `2`.

## Exemplo completo: montar o ã
128 lugares não bastam para o mundo. O **Unicode** deu um número a cada caractere, até 1.114.111 (`10FFFF`). Há textos que dizem que ele tem 16 bits: foi assim [só até 1996](https://www.unicode.org/faq/utf_bom.html).

O **UTF-8** transforma esse número em [1 a 4 bytes](https://www.rfc-editor.org/rfc/rfc3629.txt). O começo do primeiro byte diz quantos são:

| Número até | Bytes | Forma |
|---|---|---|
| 127 | 1 | `0xxxxxxx` |
| 2.047 | 2 | `110xxxxx 10xxxxxx` |
| 65.535 | 3 | `1110xxxx 10xxxxxx 10xxxxxx` |
| 1.114.111 | 4 | `11110xxx 10xxxxxx 10xxxxxx 10xxxxxx` |

O **ã** é o 227. Em binário, `11100011`. São 8 bits, e a segunda forma tem 11 lugares:

1. complete à esquerda: `00011100011`;
2. corte em 5 e 6: `00011` e `100011`;
3. encaixe os começos: `110 00011` e `10 100011`;
4. em hexadecimal: `C3 A3`.

O programa faz o mesmo para todos os tamanhos:

```js
function utf8(caractere) {
  let n = caractere.codePointAt(0);
  if (n < 128) return [n];
  const quantos = n < 2048 ? 2 : n < 65536 ? 3 : 4;
  const bytes = [];
  for (let i = 1; i < quantos; i++) { bytes.unshift(128 | (n & 63)); n >>= 6; }
  return [((0xF00 >> quantos) & 0xFF) | n, ...bytes];
}
const hex = (bytes) => bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
for (const c of ['A', 'ã', '€', '🦁']) console.log(c, hex(utf8(c)), encodeURIComponent(c));
```
```tela
A 41 A
ã C3 A3 %C3%A3
€ E2 82 AC %E2%82%AC
🦁 F0 9F A6 81 %F0%9F%A6%81
```

A última coluna é a resposta do próprio JavaScript, para conferir. É também o que aparece num endereço de página com acento.

## Quantos lugares ocupa?
"Leões da Vila 🦁" tem três tamanhos:

```js
const nome = 'Leões da Vila 🦁';
console.log('unidades do JavaScript:', nome.length);
console.log('caracteres:', [...nome].length);
console.log('bytes em UTF-8:', [...nome].flatMap(utf8).length);
```
```tela
unidades do JavaScript: 16
caracteres: 15
bytes em UTF-8: 19
```

Nenhum está errado. O `length` conta pedaços de 16 bits, e o leão ocupa dois. Na hora de escrever "no máximo 20", diga **20 o quê**, e use a mesma medida na tela, no programa e no banco.

Há ainda desenhos feitos de vários caracteres juntos, como bandeiras e famílias. Para contar o que a pessoa **vê**, existe o [`Intl.Segmenter`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter).

## Cor também é número
Cada ponto do telão tem três luzes: vermelha, verde e azul. Com um byte para cada, são 256 × 256 × 256 = 16.777.216 cores.

Um telão de 64 por 32 pontos pede 64 × 32 × 3 = **6.144 bytes** por imagem. A 30 imagens por segundo, 184.320 bytes por segundo. A plaquinha do [capítulo 1](/disciplinas/arquitetura-de-computadores/o-que-ha-dentro-da-caixa), com 2 kB de memória, não guarda nem uma imagem inteira.

## Mil ou 1.024?
Há dois "quilos" na computação, e a diferença cresce:

| Nome | Vale | Nome | Vale |
|---|---|---|---|
| kB | 1.000 bytes | KiB | 1.024 bytes |
| MB | 1.000.000 | MiB | 1.048.576 |
| GB | 1.000.000.000 | GiB | 1.073.741.824 |

Os nomes com "i" [existem para acabar com a dúvida](https://physics.nist.gov/cuu/Units/binary.html). Nem todo programa os usa.

```js
const GB = 1e9, GiB = 2 ** 30;
console.log(`pen drive de 64 GB: ${(64 * GB / GiB).toFixed(1)} GiB`);
console.log(`internet de 300 Mb/s: ${300 / 8} MB/s`);
```
```tela
pen drive de 64 GB: 59.6 GiB
internet de 300 Mb/s: 37.5 MB/s
```

Na segunda linha, a outra confusão: **b** minúsculo é bit, **B** maiúsculo é byte. São 8 vezes de diferença.

## Passo a passo: um campo de texto sem surpresa
1. Decida a unidade do limite: caracteres, bytes ou o que se vê.
2. Use UTF-8 do começo ao fim.
3. Teste com `ã`, `€`, um emoji e um nome comprido.
4. Corte entre caracteres, nunca entre bytes.
5. Número que se soma ou se ordena não se guarda como texto.

## Para fazer hoje
- [ ] Escolha um campo de texto que você usa e cole nele um nome com acento e um emoji. Ele avisa o limite? Conta certo?
