# O que acontece quando dobra

O depósito vai receber as doações de mais um bairro. "É o dobro de caixas. O programa vai demorar o dobro?", pergunta Dalva. Renan ia dizer que sim. Rodou os três relatórios: um demorou o mesmo, outro o dobro, e o terceiro, quatro vezes mais.

**Para quem é.** Quem ouviu falar em "O de n ao quadrado" e quer saber o que isso promete. **Para ir mais fundo:** a tabela das ordens e a leitura de laços, em [Análise de complexidade](/disciplinas/estrutura-de-dados-1/introducao-e-complexidade); e [Escolher pela conta, e não pela fama](/biblioteca/algoritmos-parte-1).

## A ideia central: a forma do crescimento
Se um programa gasta 3n² + 50n + 200 passos, com n = 10 as três partes contam. Com n = 10.000, o 3n² é quase tudo. Quando a entrada cresce, **só o termo que cresce mais importa**, e o número que o multiplica não muda a forma.

Por isso se diz "é da ordem de n²". E a pergunta mais útil é: *o que acontece quando n dobra?*

## Exemplo completo: dobrar e olhar
```js
const formas = {
  'log n': (n) => Math.log2(n),
  'n': (n) => n,
  'n log n': (n) => n * Math.log2(n),
  'n²': (n) => n ** 2,
  'n³': (n) => n ** 3,
};
for (const [nome, f] of Object.entries(formas)) {
  const antes = f(1024), depois = f(2048);
  console.log(`${nome}: de ${antes.toLocaleString('pt-BR')} para ${depois.toLocaleString('pt-BR')} (${(depois / antes).toFixed(1)} vezes)`);
}
```
```tela
log n: de 10 para 11 (1.1 vezes)
n: de 1.024 para 2.048 (2.0 vezes)
n log n: de 10.240 para 22.528 (2.2 vezes)
n²: de 1.048.576 para 4.194.304 (4.0 vezes)
n³: de 1.073.741.824 para 8.589.934.592 (8.0 vezes)
```

Isso funciona ao contrário também, sem ler o código. Meça com n e com 2n:

| O tempo ficou | Provável forma |
|---|---|
| quase igual | log n, ou constante |
| perto de 2 vezes | n, ou n log n |
| perto de 4 vezes | n² |
| perto de 8 vezes | n³ |

"Provável", porque a medida tem ruído. Use entradas grandes e repita.

## O, Ω e Θ: teto, chão e os dois
- **O(n²)** é um **teto**: a partir de algum tamanho, não passa de um múltiplo de n².
- **Ω(n)** é um **chão**: a partir de algum tamanho, não fica abaixo de um múltiplo de n.
- **Θ(n²)** é teto e chão da mesma forma: cresce como n².

O teto tem uma conta por trás. Dizer que 3n² + 50n + 200 é O(n²) é achar um múltiplo e um ponto de partida:

```js
const gasto = (n) => 3 * n ** 2 + 50 * n + 200;
const cabe = (c, n) => gasto(n) <= c * n ** 2;
let partida = 1;
while (!cabe(4, partida)) partida++;
console.log(partida, cabe(4, partida - 1), cabe(4, partida), cabe(4, 1_000_000));
```
```tela
54 false true true
```

Com 4n² como teto, a promessa vale de 54 em diante. Antes disso, ela falha, e não faz mal: O fala do que acontece quando cresce.

> **A confusão mais comum: "O é o pior caso".** São duas perguntas diferentes. *Que caso?* O melhor, o pior ou o médio. *Que limite?* Teto, chão ou os dois. Procurar um nome numa lista é Θ(1) no melhor caso e Θ(n) no pior. Dá para dar teto e chão a qualquer um deles.

Outra: um teto pode ser folgado. Um programa que gasta n passos **também** é O(n²), do mesmo modo que quem tem 30 anos tem menos de 100. É verdade, e ajuda pouco. Dê o teto mais justo que souber.

## Ler no código
1. Uma conta simples: **1**.
2. Um bloco depois do outro: **soma**, e fica o maior.
3. Um laço dentro do outro: **multiplica**.
4. Um `if`: conte o ramo **mais caro**.
5. Uma chamada: conte o que há **dentro** dela. `includes`, `indexOf` e `sort` têm laços escondidos.
6. O contador dobra ou cai pela metade a cada volta: **log n**.

## Uma máquina dez vezes mais rápida
Compraram um computador dez vezes mais rápido. No mesmo tempo, quanto a mais dá para resolver?

```js
const maior = (f, passos) => { let n = 1; while (f(n + 1) <= passos) n++; return n; };
for (const [nome, f] of [['n²', (n) => n ** 2], ['n³', (n) => n ** 3], ['2ⁿ', (n) => 2 ** n]]) {
  console.log(nome, maior(f, 1e6), '->', maior(f, 1e7));
}
```
```tela
n² 1000 -> 3162
n³ 100 -> 215
2ⁿ 19 -> 23
```

Quem gasta n passos resolve dez vezes mais. Quem gasta 2ⁿ ganha só três ou quatro itens. A máquina não salva uma forma ruim.

É daí que vem a divisão entre crescimento **polinomial** (n, n², n³) e **exponencial** (2ⁿ, n!). Para alguns problemas famosos, ninguém conhece um método polinomial, e ninguém provou que ele não existe. É a pergunta "P é igual a NP?", ainda aberta.

## Passo a passo: descobrir a forma
1. Diga o que é n: caixas, pessoas, letras?
2. Leia o código pelas seis regras.
3. Diga de que caso está falando.
4. Meça com n, 2n e 4n, e olhe as divisões.
5. As duas respostas discordam? Procure o laço escondido.
6. Faça a conta para o tamanho que você espera daqui a dois anos.

## Para fazer hoje
- [ ] Rode um programa seu com o dobro da entrada. O tempo dobrou, ou quadruplicou?
