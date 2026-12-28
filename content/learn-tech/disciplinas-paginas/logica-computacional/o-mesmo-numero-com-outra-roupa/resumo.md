# O mesmo número, com outra roupa

A cor `#FF8800` numa página, a permissão `755` num servidor e o endereço `192.168.0.1` são números. Cada um está escrito de um jeito que facilita a vida de alguém. Este capítulo mostra como passar de um para o outro na mão, e quando isso serve.

**Antes de começar:** só as quatro operações.

## A ideia central: cada casa vale um tanto
No número 305, o 3 vale 300 por causa do **lugar**. Cada casa vale 10 vezes a da direita, porque usamos dez algarismos.

Com dois algarismos, 0 e 1, cada casa vale **2 vezes** a da direita. É só isso.

| Casa | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| 13 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |

8 + 4 + 1 = 13. Em binário, 13 é `1101`.

O computador usa dois porque é fácil distinguir "com corrente" de "sem corrente". Cada 0 ou 1 é um **bit**, e oito deles formam um **byte**.

| Base | Algarismos | Onde aparece |
|---|---|---|
| 2, binário | 0 e 1 | memória, rede, chaves de liga e desliga |
| 8, octal | 0 a 7 | permissões de arquivos no Linux |
| 10, decimal | 0 a 9 | o dia a dia |
| 16, hexadecimal | 0 a 9 e A a F | cores, endereços de memória, códigos |

Em hexadecimal, A vale 10, B vale 11, até F, que vale 15.

## Exemplo completo: 200 em três bases
**1. Para binário: divida por 2 e guarde os restos.**

| Conta | Resultado | Resto |
|---|---|---|
| 200 ÷ 2 | 100 | 0 |
| 100 ÷ 2 | 50 | 0 |
| 50 ÷ 2 | 25 | 0 |
| 25 ÷ 2 | 12 | 1 |
| 12 ÷ 2 | 6 | 0 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

Leia os restos **de baixo para cima**: `11001000`. O último resto é o algarismo da frente.

**2. Confira.** 128 + 64 + 8 = 200. Certo.

**3. Para hexadecimal: junte de quatro em quatro.** 16 é 2 × 2 × 2 × 2, então cada algarismo hexadecimal vale exatamente quatro bits.

`1100 1000` → 12 e 8 → `C8`

Confira: 12 × 16 + 8 = 200.

**4. Para octal: de três em três, a partir da direita.**

`11 001 000` → 3, 1 e 0 → `310`

Confira: 3 × 64 + 1 × 8 = 200.

> Para juntar os bits, comece **sempre pela direita**. Se faltar na esquerda, complete com zeros.

## A cor por dentro
`#FF8800` são três números de dois algarismos: vermelho, verde e azul.

| Parte | Conta | Valor |
|---|---|---|
| `FF` | 15 × 16 + 15 | 255, o máximo |
| `88` | 8 × 16 + 8 | 136 |
| `00` | 0 | 0 |

Muito vermelho, metade de verde e nada de azul: laranja. Cada parte cabe em um byte, que vai de 0 a 255.

## A permissão por dentro
No Linux, `755` são três algarismos octais: quem é dono, o grupo e os outros. Cada um guarda três respostas: pode ler (4), escrever (2), executar (1)?

- 7 = 4 + 2 + 1: pode tudo.
- 5 = 4 + 1: lê e executa, mas não altera.

Por isso octal: três perguntas de sim ou não cabem certinho num algarismo.

## Passo a passo
1. De decimal para outra base: divida pela base até chegar a zero, e leia os restos de baixo para cima.
2. De outra base para decimal: multiplique cada algarismo pelo valor da casa, e some.
3. Entre binário e hexadecimal: grupos de quatro. Entre binário e octal: grupos de três.
4. Entre octal e hexadecimal: passe pelo binário.
5. Confira voltando.

## Para fazer hoje
Escreva a sua idade em binário e em hexadecimal. Depois confira voltando.
