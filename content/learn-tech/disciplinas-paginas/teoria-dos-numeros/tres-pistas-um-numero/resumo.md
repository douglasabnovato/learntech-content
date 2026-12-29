# Três pistas, um número

Conte os soldados. De três em três, sobram 2. De cinco em cinco, sobram 3. De sete em sete, sobram 2. Quantos são? O problema está em um livro chinês muito antigo. A resposta é 23, ou 128, ou 233. E, com menos de 105 soldados, é 23, com certeza.

**Antes de começar:** congruências, do [capítulo 7](/disciplinas/teoria-dos-numeros/a-conta-do-relogio), e diofantinas, do [capítulo 6](/disciplinas/teoria-dos-numeros/troco-exato).

## Primeiro, uma só
Uma **congruência linear** é a·x ≡ b (mod m). É a diofantina a·x − m·y = b, com outra roupa. Seja d = mdc(a, m):

- d não divide b: **nenhuma** solução;
- d | b: exatamente **d** soluções, módulo m.

**3x ≡ 4 (mod 7).** O inverso de 3 é 5. Multiplique: x ≡ 20 ≡ **6**. Confira: `3 * 6 ≡ 4 (mod 7)`.

**6x ≡ 9 (mod 15).** d = 3. Divida **tudo**, até o módulo: 2x ≡ 3 (mod 5), x ≡ 4 (mod 5). Módulo 15, são três: **4, 9 e 14**.

**E no sentido contrário:** 3x + 5y = 14 vira 3x ≡ 4 (mod 5). O inverso de 3 é 2: x ≡ 8 ≡ 3. Com x = 3, y = 1. São os ingressos do [capítulo 6](/disciplinas/teoria-dos-numeros/troco-exato).

## A ideia central: o teorema do resto chinês
Se os módulos são primos entre si, dois a dois, o sistema

> x ≡ a₁ (mod m₁), x ≡ a₂ (mod m₂), …

tem solução, e ela é **uma só** módulo o produto deles.

## A tabela mostra por quê
Módulos 3 e 7. Em cada casa, o número de 0 a 20 com aqueles restos:

| \ | 0 (mod 7) | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| **0 (mod 3)** | 0 | 15 | 9 | 3 | 18 | 12 | 6 |
| **1** | 7 | 1 | 16 | 10 | 4 | 19 | 13 |
| **2** | 14 | 8 | 2 | 17 | 11 | 5 | 20 |

Vinte e um números, vinte e uma casas, e nenhuma repetida: dois números na mesma casa teriam diferença múltipla de 3 e de 7, portanto de 21. Se nenhuma se repete, nenhuma fica vazia. Ande na diagonal, 0, 1, 2, 3…, e a tabela se preenche sozinha.

**A mesma tabela prova a conta de φ.** Um número é primo com 21 se, e só se, é primo com 3 **e** com 7. Isso só depende da linha e da coluna. Servem φ(3) = 2 linhas e φ(7) = 6 colunas: φ(21) = 2 × 6 = **12**. Com a e b primos entre si, no lugar de 3 e 7, a conta é igual: φ(a·b) = φ(a) × φ(b).

Com 4 e 6 não dá certo: há 24 casas, e os números voltam a cada 12.

## Exemplo completo: os soldados
x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7). O produto é 105.

Para cada pista, construa um número que vale 1 nela e **0 nas outras**:

| Pista | Produto das outras | Inverso | Número |
|---|---|---|---|
| 3 | 35 | 2 | 70 |
| 5 | 21 | 1 | 21 |
| 7 | 15 | 1 | 15 |

`70 ≡ 1 (mod 3)`, e ele é múltiplo de 5 e de 7. Agora, misture:

> `2 * 70 + 3 * 21 + 2 * 15` = `233`

> `233 ≡ 23 (mod 105)`

**23.**

A [demonstração](/laboratorio/tres-pistas-um-numero) acha os soldados pista por pista, monta a resposta com três números e mostra pistas que brigam.

## Substituir também serve
x = 2 + 3t. Na segunda: 2 + 3t ≡ 3 (mod 5), 3t ≡ 1, t ≡ 2. Então x = 8 + 15s. Na terceira: 8 + 15s ≡ 2 (mod 7), 1 + s ≡ 2, s ≡ 1. x = **23**. Este jeito funciona mesmo com módulos que não são primos entre si: ele avisa quando não há solução.

## Passo a passo: um sistema
1. Há número na frente do x? Resolva cada uma antes.
2. Os módulos são primos entre si? Então há resposta, única módulo o produto.
3. Não são? Substitua. Pode não haver.
4. Para cada pista: produto das outras, inverso, multiplicação.
5. Some, com os restos na frente. Reduza.
6. Confira em **todas** as pistas.

## Para fazer hoje
Pense num número até 104. Diga a alguém só os restos por 3, 5 e 7. Descubram o número.
