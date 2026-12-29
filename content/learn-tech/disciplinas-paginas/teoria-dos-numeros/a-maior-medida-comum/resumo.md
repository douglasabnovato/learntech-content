# A maior medida comum

Um salão de 252 por 198 centímetros vai receber ladrilhos quadrados, inteiros, do maior tamanho possível. Que tamanho? Dá para listar os divisores dos dois. Ou usar uma receita de mais de dois mil anos, que com números de cem algarismos ainda leva um piscar de olhos.

**Antes de começar:** divisão com resto, do [capítulo 2](/disciplinas/teoria-dos-numeros/o-que-sobra).

## A ideia central: troque o par por um menor
O **mdc** de dois inteiros, não os dois zero, é o maior inteiro que divide ambos. A receita de **Euclides** se apoia em uma frase:

> se a = b·q + r, então mdc(a, b) = mdc(b, r)

Por quê? Quem divide b e r divide b·q + r, que é a. Quem divide a e b divide a − b·q, que é r. Os divisores comuns dos dois pares são **os mesmos**.

## Exemplo completo: o ladrilho

| Divisão | Resto |
|---|---|
| 252 = 198 × 1 + 54 | 54 |
| 198 = 54 × 3 + 36 | 36 |
| 54 = 36 × 1 + 18 | 18 |
| 36 = 18 × 2 + 0 | **0** |

O último resto que não é zero: o mdc de 252 e 198 é 18. O ladrilho tem **18 cm**, e são 14 × 11 = 154 peças.

A cada duas divisões, o resto cai a menos da metade. Por isso é tão rápido.

A [demonstração](/laboratorio/a-maior-medida-comum) faz as divisões do ladrilho, sobe a conta de volta e mostra o par que mais demora.

## Bézout: o mdc é uma combinação
Existem inteiros x e y com a·x + b·y = mdc(a, b). Ache-os subindo a tabela:

- 18 = 54 − 36;
- 36 = 198 − 3 × 54, então 18 = 4 × 54 − 198;
- 54 = 252 − 198, então 18 = 4 × 252 − 5 × 198.

> `252 * 4 - 198 * 5` = `18`

**Por que sempre existem?** Olhe todos os números **positivos** da forma a·x + b·y. Há algum: a ou b, com o sinal certo. Pela boa ordenação, há um menor, d.

- **d divide a.** Divida: a = d·q + r. Então r = a − d·q também é da forma a·x + b·y. Se r fosse positivo, seria menor que d. Logo, r = 0. O mesmo vale para b.
- **É o maior.** Quem divide a e b divide a·x + b·y, que é d. Portanto não passa de d.

Então d é o mdc, e já veio escrito como combinação.

Isto parece um detalhe, e é a peça central do curso. Sai dele, por exemplo: **se a | b·c, e a e b são primos entre si** (mdc 1), **então a | c**. De a·x + b·y = 1, multiplique por c: a·c·x + b·c·y = c. O a divide os dois pedaços.

## O mmc
O **mínimo múltiplo comum** é o menor inteiro positivo que os dois dividem. Para positivos:

> mdc × mmc = a × b

> `252 * 198` = `18 * 2772`

Não se acha o mmc listando: ache o mdc e divida.

## Passo a passo: Euclides com volta
1. Divida o maior pelo menor.
2. Troque: o divisor vira o número, e o resto, o divisor.
3. Resto 0? O anterior é o mdc.
4. Quer x e y? Isole cada resto e suba, substituindo.
5. **Não faça as multiplicações** no caminho: junte os iguais.
6. Confira a combinação.


## Para fazer hoje
Meça um cômodo em centímetros. Qual é o maior ladrilho quadrado que cabe sem cortar?
