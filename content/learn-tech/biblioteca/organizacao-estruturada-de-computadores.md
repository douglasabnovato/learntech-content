# Organização Estruturada de Computadores, de Tanenbaum e Austin: o computador em andares

**O que é.** Um livro de faculdade, na 6ª edição, que sobe camada por camada: portas lógicas, microarquitetura, instruções, sistema operacional, linguagem de montagem e paralelismo.

**Para quem.** Quem quer ver como um "ligado ou desligado" vira um programa.

**O que foi lido para esta página.** A 1.1 (os níveis), a 3.1.1 (portas), a parte de somadores e da ULA na 3.2.3, e as seções A.4 e A.5 do apêndice (números negativos e soma binária). O resto não é avaliado aqui. A maquininha é nossa e foi executada.

## A ideia central: cada andar finge ser um computador
Quem escreve em JavaScript não pensa em transistor. Cada andar oferece ao de cima uma máquina mais cômoda e esconde o de baixo. Há dois jeitos de ligar os andares: **traduzir** tudo antes, ou **interpretar**, uma instrução por vez.

| Andar | O que se vê ali |
|---|---|
| 5 | linguagens como C, Java e Python |
| 4 | linguagem de montagem: nomes no lugar de números |
| 3 | o que o sistema operacional acrescenta |
| 2 | as instruções do processador |
| 1 | registradores e a unidade que faz contas |
| 0 | portas lógicas |

## Exemplo completo: da porta ao programa
Vamos subir do andar 0 a um pequeno interpretador, com números de 8 bits.

**Andar 0: uma porta só.** A NAND dá 0 apenas quando as duas entradas são 1. Dela saem as outras:

```js
const nand = (a, b) => 1 - (a & b);
const nao = (a) => nand(a, a);
const e = (a, b) => nao(nand(a, b));
const ou = (a, b) => nand(nao(a), nao(b));
const xou = (a, b) => e(ou(a, b), nand(a, b));
```

**Somar um bit** dá duas saídas: o resultado e o "vai um".

```js
function somador(a, b, vem) {
  const meio = xou(a, b);
  return { soma: xou(meio, vem), vai: ou(e(a, b), e(meio, vem)) };
}
```

**Andar 1: a conta inteira.** São oito somadores em fila, cada um passando o "vai um" ao vizinho.

```js
function somar(x, y, vem = 0) {
  let total = 0;
  for (let i = 0; i < 8; i++) {
    const r = somador((x >> i) & 1, (y >> i) & 1, vem);
    total |= r.soma << i;
    vem = r.vai;
  }
  return { total, sobrou: vem };
}
const subtrair = (x, y) => somar(x, y ^ 255, 1).total;
const comSinal = (n) => (n > 127 ? n - 256 : n);
```
A subtração usa a **mesma** fila: inverte os bits de `y` e entra com 1.

**Andar 2: instruções.** Um acumulador, uma memória e sete ordens:

```js
function rodar(programa, memoria) {
  let ac = 0;
  let proxima = 0;
  for (let passos = 1; passos <= 1000; passos++) {
    const [ordem, n] = programa[proxima++];
    if (ordem === 'CARREGA') ac = memoria[n];
    if (ordem === 'GUARDA') memoria[n] = ac;
    if (ordem === 'SOMA') ac = somar(ac, memoria[n]).total;
    if (ordem === 'TIRA') ac = subtrair(ac, memoria[n]);
    if (ordem === 'VAI') proxima = n;
    if (ordem === 'SE_ZERO' && ac === 0) proxima = n;
    if (ordem === 'PARA') return { memoria, passos };
  }
  throw new Error('O programa não parou em 1.000 passos');
}
```

**Um programa.** A máquina não sabe multiplicar. Ensinamos com soma repetida:

```js
const vezes = [
  ['CARREGA', 1], ['SE_ZERO', 8],
  ['TIRA', 3], ['GUARDA', 1],
  ['CARREGA', 2], ['SOMA', 0], ['GUARDA', 2],
  ['VAI', 0],
  ['PARA'],
];
```
Na memória: a parcela, quantas vezes, o total e o número 1. `rodar(vezes, [7, 6, 0, 1])` deixa **42** no total, em 51 passos. Cada soma passou pelas NANDs.

## Passo a passo
1. Faça uma soma binária à mão, anotando os "vai um".
2. Confira com `somar`.
3. Leia o programa `vezes` com lápis: uma coluna para o acumulador, outra para cada posição da memória.
4. Mude os números e preveja o resultado antes de rodar.
5. Leia a 1.1 do livro e diga em que andar está cada peça.

## Exercícios resolvidos
### 1. De decimal para binário
Escreva 45.

<details>
<summary>Resposta do exercício 1</summary>

45 = 32 + 8 + 4 + 1, ou seja, `101101`.

</details>

### 2. Os "vai um"
Some 6 e 7 em binário.

<details>
<summary>Resposta do exercício 2</summary>

`0110` + `0111`. Da direita: 0 + 1 = 1. 1 + 1 = 0 e vai 1. 1 + 1 + 1 = 1 e vai 1. 0 + 0 + 1 = 1. Dá `1101`, que é **13**.

</details>

### 3. O número negativo
Guarde −5 em 8 bits.

<details>
<summary>Resposta do exercício 3</summary>

5 é `00000101`. Inverta: `11111010`. Some 1: `11111011`, que lido sem sinal é **251**. Confira: 5 + 251 = 256, que não cabe, e fica 0.

</details>

### 4. Subtrair somando
Faça 5 − 3.

<details>
<summary>Resposta do exercício 4</summary>

−3 é 253. 5 + 253 = 258, menos 256 = **2**. O "vai um" que sobra na ponta é descartado.

</details>

### 5. A conta que virou negativa
Em 8 bits com sinal, quanto dá 100 + 50?

<details>
<summary>Resposta do exercício 5</summary>

150 não cabe: o maior é 127. O resultado é 150 − 256 = **−106**. O sinal de alerta: somar dois positivos e receber um negativo. Com sinais opostos, isso nunca acontece.

</details>

### 6. O preço da porta
No modelo simples do livro, a NAND usa 2 transistores, e a OU, 3. Quanto custa a nossa OU?

<details>
<summary>Resposta do exercício 6</summary>

Ela usa três NANDs: 3 × 2 = **6**. Construir tudo com uma peça só é mais simples de entender, e aqui custa o dobro.

</details>

### 7. A fila anda devagar
Num somador de 64 bits em fila, o "vai um" pode atravessar 64 posições. Como acelerar?

<details>
<summary>Resposta do exercício 7</summary>

Parta em duas metades de 32. Para a de cima, faça duas contas ao mesmo tempo, uma supondo que vem 0 e outra que vem 1. Quando a de baixo termina, escolha a certa. São 32 posições de espera, mais a escolha, com 3 × 32 = **96** somadores no lugar de 64. É o truque que o livro mostra com 32 bits: paga-se em peças para ganhar tempo.

</details>

### 8. Um a mais
Por que 8 bits com sinal vão de −128 a 127?

<details>
<summary>Resposta do exercício 8</summary>

São 256 combinações. O zero ocupa uma, e sobram 255: um número ímpar não se divide igualmente. O negativo fica com a sobra. Em 16 bits, de −32.768 a 32.767.

</details>

### 9. Mesma conta, outro custo
`rodar(vezes, [6, 7, 0, 1])` também dá 42. Em quantos passos?

<details>
<summary>Resposta do exercício 9</summary>

Cada volta gasta 8 ordens, e a saída, 3. Com 6 voltas, 6 × 8 + 3 = 51. Com 7, 7 × 8 + 3 = **59**. Ponha o número menor na contagem. E `[7, 40, 0, 1]` dá **24**, e não 280: passou de 255.

</details>

## Como ler
Comece pelo capítulo 1 e pelo apêndice de números binários. Depois, o 3, com papel ao lado.

## Onde encontrar
Andrew S. Tanenbaum e Todd Austin, Pearson Prentice Hall. Lemos a 6ª edição brasileira, de 2013, ISBN 978-85-4301-379-4. A obra original está na [página da Pearson](https://www.pearson.com/en-us/subject-catalog/p/structured-computer-organization/P200000003183), em inglês.

## Para fazer hoje
- [ ] Fiz 6 + 7 em binário, à mão, com os "vai um".
