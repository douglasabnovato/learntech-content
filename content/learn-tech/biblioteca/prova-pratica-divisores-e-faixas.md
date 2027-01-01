# Prova prática: divisores e faixas

**O que é.** Dois problemas pequenos que cabem numa prova de programação, com os erros que eles escondem.

**Para quem.** Quem vai fazer uma prova prática de entrada, ou quer treinar com pouco tempo.

**O que foi lido.** Os enunciados das duas provas práticas de um minicurso de 2022, que também selecionava bolsistas, e o começo de uma apostila. Nada foi copiado: os dois problemas e os exercícios são nossos e treinam os mesmos raciocínios.

## A ideia central: o caso fácil engana
Quase todo programa acerta o exemplo do enunciado. O que separa as respostas são os limites: o 1, o quadrado perfeito, o valor bem na fronteira, a entrada vazia. Escreva esses casos **antes** da função.

## Exemplo completo: os azulejos
**Quantos retângulos diferentes dá para montar com 36 azulejos, sem sobrar nenhum?** É o mesmo que achar os pares de números que, multiplicados, dão 36.

```js
function pares(n) {
  if (!Number.isInteger(n) || n < 1) return [];
  const saida = [];
  for (let a = 1; a * a <= n; a++) {
    if (n % a === 0) saida.push([a, n / a]);
  }
  return saida;
}
```

`pares(36)` dá 1×36, 2×18, 3×12, 4×9 e 6×6: **5 formas**.

**Por que parar em `a * a`?** Depois do 6, os pares voltam ao contrário: 9×4, 12×3. Quem vai até 36 conta quase tudo duas vezes.

**E os primos?** Um número é primo quando só tem o par 1 × ele mesmo, e não é o 1:

```js
const primo = (n) => n > 1 && pares(n).length === 1;
```

Para 1.000.003, o laço dá **1.000** voltas, e não um milhão.

## Segundo exemplo: o frete
Um frete cobra por peso: até 5 kg, R$ 12; mais de 5 e até 10, R$ 20; acima disso, R$ 35. Uma tradução apressada:

```js
function freteErrado(kg) {
  if (kg <= 5) return 12;
  if (kg >= 5.1 && kg <= 10) return 20;
  if (kg >= 10.1) return 35;
}
```

Uma caixa de **5,05 kg** não cai em nenhuma faixa, e a função devolve `undefined`. Use só o limite de cima, em ordem:

```js
function frete(kg) {
  if (typeof kg !== 'number' || !(kg > 0)) return null;
  if (kg <= 5) return 12;
  if (kg <= 10) return 20;
  return 35;
}
```

Sete testes contam a história toda:

| Peso | Resposta |
|---|---|
| 5 | 12 |
| 5,05 | 20 |
| 10 | 20 |
| 10,01 | 35 |
| 0 | `null` |
| −1 | `null` |
| texto vazio | `null` |

Para trocar os `if` por uma tabela, veja [Faixas: em qual delas este valor cai?](/disciplinas/desenvolvimento-web-if/faixas-em-qual-delas-este-valor-cai).

## Na hora da prova
1. **Leia o exemplo de saída letra por letra.** Para um corretor automático, "não é" e "nao é" são respostas diferentes.
2. **Faça o caso fácil funcionar.** Depois, os limites.
3. **Guarde dez minutos para reler.** É quando aparece o `>` que devia ser `>=`.

## Exercícios resolvidos
### 1. Quantas formas há com 49 azulejos?

<details>
<summary>Resposta do exercício 1</summary>

**2 formas**: 1×49 e 7×7. O 7×7 só aparece porque o laço usa `<=`. Com `<`, ele se perde.

</details>

### 2. 51 é primo?

<details>
<summary>Resposta do exercício 2</summary>

**Não**: 3 × 17 = 51. Parece primo porque não está na tabuada que decoramos. O laço acha o 3 na terceira volta.

</details>

### 3. Alguém testou divisores até a metade do número. Quantas voltas para 1.000.003?

<details>
<summary>Resposta do exercício 3</summary>

**500.001**, contra 1.000 até a raiz: quinhentas vezes mais. A resposta sai igual, e o tempo, não.

</details>

### 4. Some os divisores de 28, sem contar o próprio 28

<details>
<summary>Resposta do exercício 4</summary>

1 + 2 + 4 + 7 + 14 = **28**. Um número igual a essa soma se chama perfeito. Com `pares`:

```js
const somaDivisores = (n) => [...new Set(pares(n).flat())].reduce((s, d) => s + d, 0) - n;
```

O `Set` evita contar duas vezes o 6 de 6×6, quando `n` é 36.

</details>

### 5. O que `freteErrado(10.05)` devolve?

<details>
<summary>Resposta do exercício 5</summary>

`undefined`. É o segundo buraco, entre 10 e 10,1. Achar um e consertar só ele é outro erro comum de prova: procure o irmão.

</details>

### 6. O que acontece se `kg <= 10` vier antes de `kg <= 5`?

<details>
<summary>Resposta do exercício 6</summary>

Uma caixa de 3 kg paga **R$ 20**. O primeiro `if` que serve responde, e o de 5 nunca é alcançado. Com "até", vá do menor limite para o maior.

</details>

### 7. Por que `!(kg > 0)` em vez de `kg <= 0`?

<details>
<summary>Resposta do exercício 7</summary>

Por causa do `NaN`, que é do tipo `number` e aparece quando uma conversão falha. `NaN <= 0` é falso, e ele passaria: a função responderia 35. `NaN > 0` também é falso, e o `!` o barra.

</details>

### 8. A regra mudou: "**menos** de 5 kg, R$ 12". O que muda?

<details>
<summary>Resposta do exercício 8</summary>

`kg <= 5` vira `kg < 5`, e a caixa de exatos 5 kg passa a pagar R$ 20. Dos sete testes, só o primeiro muda de resposta. É para isso que ele está lá.

</details>

### 9. A prova pede "5 formas" e "1 forma". Escreva a frase

<details>
<summary>Resposta do exercício 9</summary>

```js
const frase = (n) => (n === 1 ? '1 forma' : `${n} formas`);
```

Com zero, sai "0 formas". Se o enunciado não disser como fica o zero, pergunte ou procure nos exemplos.

</details>

### 10. Faltam dez minutos, e o segundo problema ainda não funciona. O que fazer?

<details>
<summary>Resposta do exercício 10</summary>

Se a prova corrige por casos, entregue o que acerta alguns: o caso fácil e as entradas inválidas. Depois, releia o primeiro problema: um limite consertado ali vale tanto quanto, e custa menos. Leia antes como a prova dá os pontos.

</details>

## Para fazer hoje
- [ ] Escrevi os sete testes antes de escrever a função.
- [ ] Rodei `pares` com 1, 36 e 49.
- [ ] Fiz um problema com relógio e parei dez minutos antes do fim.
