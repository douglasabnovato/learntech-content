# O preço de pagar depois

A tuba da banda furou. Uma nova custa 6.000 reais à vista, ou 10 parcelas de 690.

— Dez por cento de 6.000 é 600 — disse o maestro Odilon. — Só 90 a mais por mês. É pouquinho.

A Duda multiplicou: 6.900.

— São 15%, maestro.

— Quinze por cento ao ano? É ótimo!

— É o que eu quero saber.

**Para quem é.** Para quem compra parcelado e quer saber quanto custa. É uma aula de conta, e não conselho sobre onde pôr ou tomar dinheiro. **Para ir mais fundo:** guardar para uma meta, reserva e título público, em [Finanças pessoais](/biblioteca/financas-pessoais).

## A ideia central: juros sobre o quê?

Juro é o aluguel do dinheiro. Há dois jeitos de cobrar:

| \ | Simples | Compostos |
|---|---|---|
| a taxa incide sobre | o valor **inicial**, sempre | o que se deve **agora**, com os juros já somados |
| 1.000 a 5% ao mês, em 2 meses | 1.000 + 50 + 50 = 1.100 | 1.000 → 1.050 → 1.102,50 |
| conta | valor × (1 + taxa × meses) | valor × (1 + taxa)^meses |

A diferença no segundo mês são 2,50: o juro **do juro**. Parece nada. Espere.

```js
const simples = (v, taxa, n) => v * (1 + taxa * n);
const compostos = (v, taxa, n) => v * (1 + taxa) ** n;
for (const meses of [1, 2, 12, 24, 48])
  console.log(`${meses} ${meses === 1 ? 'mês' : 'meses'}: simples ${simples(1000, 0.05, meses).toFixed(2)}, compostos ${compostos(1000, 0.05, meses).toFixed(2)}`);
```
```tela
1 mês: simples 1050.00, compostos 1050.00
2 meses: simples 1100.00, compostos 1102.50
12 meses: simples 1600.00, compostos 1795.86
24 meses: simples 2200.00, compostos 3225.10
48 meses: simples 3400.00, compostos 10401.27
```

Dívidas e aplicações, em geral, usam compostos. Por isso, dívida que não se paga cresce cada vez mais depressa.

**De cabeça:** divida 72 pela taxa, e terá mais ou menos em quantos períodos o valor **dobra**. É a [regra dos 72](https://en.wikipedia.org/wiki/Rule_of_72). A 6% ao mês, 12 meses.

### 12 vezes 1% não é 12%

Um por cento ao mês, com juros compostos, dá 1,01¹² = 1,1268: **12,68%** ao ano. Para ir do mês ao ano, eleve; não multiplique.

## Exemplo completo: a taxa escondida na tuba

O preço à vista é 6.000. Esse é o valor que se deixa de pagar hoje. Suponha que a primeira parcela vença daqui a um mês. A cada mês, a dívida cresce pela taxa e diminui 690. Qual taxa faz a dívida terminar em **zero** na décima parcela?

Não há fórmula direta. Tenta-se: se a dívida termina negativa, a taxa era baixa demais; se sobra, era alta demais. Corte o intervalo ao meio e repita.

```js
function sobraNoFim(valor, parcela, n, taxa) {
  let divida = valor;
  for (let i = 0; i < n; i++) divida = divida * (1 + taxa) - parcela;
  return divida;
}
function taxaDe(valor, parcela, n) {
  let baixa = 0, alta = 1;
  for (let i = 0; i < 60; i++) {
    const meio = (baixa + alta) / 2;
    if (sobraNoFim(valor, parcela, n, meio) > 0) alta = meio; else baixa = meio;
  }
  return baixa;
}
const mes = taxaDe(6000, 690, 10);
console.log(`total: ${690 * 10}, ${(100 * (6900 / 6000 - 1)).toFixed(1)}% a mais`);
console.log(`taxa: ${(100 * mes).toFixed(2)}% ao mês, ${(100 * ((1 + mes) ** 12 - 1)).toFixed(1)}% ao ano`);
```
```tela
total: 6900, 15.0% a mais
taxa: 2.63% ao mês, 36.5% ao ano
```

Quinze por cento a mais no total viraram **mais de 36% ao ano**. Há dois motivos. Primeiro, a banda não deve 6.000 por dez meses: depois da quinta parcela, já deve pouco mais da metade. Na média, deve uns 3.430, e paga 90 de juros por mês sobre isso: perto de 2,6%. Segundo, os 15% são de dez meses, e o ano tem doze.

E se a primeira parcela fosse paga **hoje**? As mesmas 10 × 690 custariam 3,25% ao mês, porque o empréstimo seria menor.

### "Sem juros"

Outra loja vende a tuba em 10 vezes de 660, "sem juros", ou por 6.000 à vista. Se há desconto à vista, os juros estão **no preço**. A pergunta certa é sempre: quanto custa **hoje**?

```js
for (const parcela of [600, 660, 690]) console.log(`10 × ${parcela}: ${(100 * taxaDe(6000, parcela, 10)).toFixed(2)}% ao mês`);
```
```tela
10 × 600: 0.00% ao mês
10 × 660: 1.77% ao mês
10 × 690: 2.63% ao mês
```

Só a primeira é mesmo sem juros.

## Passo a passo: antes de parcelar

1. Peça o preço à vista, com o desconto.
2. Multiplique a parcela pela quantidade, e some a entrada e as taxas.
3. Ache a taxa por mês. A calculadora da loja, ou o programa acima, resolve. Se há entrada, tire-a antes do preço à vista: só o resto é dívida.
4. Passe para o ano: some 1 à taxa em decimal, eleve a 12 e tire 1. Com 2,63%: 1,0263¹² − 1, perto de 36,5%.
5. Compare com outras formas de pagar o **mesmo** valor.
6. Cabe no mês, com folga, junto das outras parcelas?
7. Pergunte quanto cai se você adiantar.

## Para fazer hoje

- [ ] Pegue uma oferta parcelada, ache o preço à vista e calcule quanto custa pagar depois.
