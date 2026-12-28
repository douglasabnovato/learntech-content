# Quanto custa a viagem?

A Banda Lira do Vale foi convidada para tocar em outra cidade. O maestro Odilon tem 3.900 reais em caixa. O ônibus custa 1.800. Cada músico que viaja almoça, e o almoço sai por 35.

— Quantos vão? — perguntou a Duda, do trompete.

— Uns cinquenta — disse ele, olhando para o teto.

— O senhor contou ou sentiu?

**Para quem é.** Para quem sabe somar e dividir, e trava quando aparece um *x*.

## A ideia central: a balança

Uma **equação** diz que dois lados valem o mesmo. O *x* é só o número que ainda não sabemos. Para achá-lo, faça a mesma coisa **dos dois lados**, até ele ficar sozinho. Como numa balança: tirou de um prato, tire do outro.

| Quero desfazer | Faço dos dois lados |
|---|---|
| + 1.800 | tiro 1.800 |
| − 50 | somo 50 |
| × 35 | divido por 35 |
| ÷ 4 | multiplico por 4 |

"Passa para o outro lado trocando o sinal" é um atalho para isso. Quem decora só o atalho esquece quando ele vale.

## Exemplo completo: da frase ao número

**1. Escreva em palavras.** Ônibus mais almoços é igual ao dinheiro.

**2. Dê nome ao que falta.** *x* é a quantidade de músicos.

**3. Escreva a igualdade.** 1.800 + 35x = 3.900.

**4. Desfaça, do lado de fora para dentro.**

- tiro 1.800 dos dois lados: 35x = 2.100;
- divido os dois por 35: *x* = 60.

**5. Volte à história.** 1.800 + 35 × 60 = 3.900. Confere. Vão **60**.

O maestro tinha sentido 50. Dez pessoas ficariam em casa à toa.

### E se não der conta exata?

Com 4.000 reais, a conta dá 62,86. Não se leva 0,86 de um músico. O dinheiro paga **62**, e sobra um pouco. O arredondamento depende da **pergunta**, e não da casa depois da vírgula.

```js
for (const caixa of [3900, 4000]) {
  const x = (caixa - 1800) / 35;
  const vao = Math.floor(x);
  console.log(`caixa ${caixa}: x = ${x.toFixed(2)}, vão ${vao}, sobram ${caixa - 1800 - 35 * vao}`);
}
```
```tela
caixa 3900: x = 60.00, vão 60, sobram 0
caixa 4000: x = 62.86, vão 62, sobram 30
```

## O *x* dos dois lados

Há duas empresas de ônibus:

| Empresa | Saída | Por quilômetro |
|---|---|---|
| Serra Azul | 900 | 6 |
| Boa Estrada | 300 | 8 |

Qual é a mais barata? Depende da distância. Ache onde elas **empatam**: 900 + 6x = 300 + 8x.

- tiro 6x dos dois lados: 900 = 300 + 2x;
- tiro 300: 600 = 2x;
- divido por 2: *x* = 300.

```js
const azul = (km) => 900 + 6 * km;
const boa = (km) => 300 + 8 * km;
for (const km of [100, 300, 500]) console.log(`${km} km: Serra Azul ${azul(km)}, Boa Estrada ${boa(km)}`);
```
```tela
100 km: Serra Azul 1500, Boa Estrada 1100
300 km: Serra Azul 2700, Boa Estrada 2700
500 km: Serra Azul 3900, Boa Estrada 4300
```

Até 300 quilômetros, a Boa Estrada. Acima, a Serra Azul. Quem cobra menos na saída costuma cobrar mais no caminho.

## Passo a passo: do problema à resposta

1. Leia a **pergunta** antes dos números.
2. Chame de *x* o que ela pede, com a unidade: "músicos", "reais".
3. Separe o que é fixo do que se repete.
4. Escreva a igualdade em palavras e, depois, em números.
5. Desfaça as contas, sempre dos dois lados.
6. Ponha o resultado na história e confira.
7. Pense: pode ser quebrado? Pode ser negativo?

## Para fazer hoje

- [ ] Pegue uma conta que tem parte fixa e parte variável e descubra quanto você poderia usar com 100 reais.
