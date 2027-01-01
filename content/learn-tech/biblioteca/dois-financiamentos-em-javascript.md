# Dois financiamentos em JavaScript

**O que é.** Um projeto pequeno, do problema ao código: comparar duas formas de pagar a mesma dívida.

**Para quem.** Quem terminou um curso com muitos módulos e quer fechar um projeto sozinho.

**O que foi lido.** A lista de módulos, a ementa e os slides de duas aulas de um bootcamp de 2022, do "o que é programar" ao SQL. Na lista de projetos havia um sistema de financiamento em aberto, só com o nome. A solução é nossa.

## A ideia central: mapa inteiro não é domínio
Um curso que cobre tudo mostra onde as peças se encaixam. Depois dele, escolha **um** projeto que ficou para trás e termine.

E estude do jeito que foi testado: numa [revisão de dez técnicas](https://scholars.duke.edu/publication/954654), publicada em 2013, as duas com a avaliação mais alta foram **testar a memória** e **espaçar as revisões**. Terminar um projeto antigo faz as duas coisas: você precisa lembrar, e já passou um tempo.

## O problema
Uma pessoa pega R$ 12.000 para pagar em 12 meses, com juros de 1% ao mês. O exemplo é inventado, sem taxas nem seguros. É um exercício de programação, e não uma orientação financeira.

- **Parcela fixa (Price):** o mesmo valor todo mês.
- **Amortização constante (SAC):** o mesmo pedaço da dívida todo mês, mais os juros do que ainda falta. A parcela começa maior e cai.

## Exemplo completo: duas classes e o que elas têm em comum
```js
class Financiamento {
  constructor(valor, taxa, meses) {
    if (!(valor > 0) || !(taxa >= 0) || !Number.isInteger(meses) || meses < 1) throw new Error('Dados inválidos');
    Object.assign(this, { valor, taxa, meses });
  }
  get total() {
    return this.parcelas().reduce((a, b) => a + b, 0);
  }
  get juros() {
    return this.total - this.valor;
  }
}

class Price extends Financiamento {
  parcelas() {
    const { valor, taxa, meses } = this;
    const parcela = taxa === 0 ? valor / meses : (valor * taxa) / (1 - (1 + taxa) ** -meses);
    return Array(meses).fill(parcela);
  }
}

class Sac extends Financiamento {
  parcelas() {
    const pedaco = this.valor / this.meses;
    return Array.from({ length: this.meses }, (_, i) => pedaco + (this.valor - pedaco * i) * this.taxa);
  }
}
```

| | Price | SAC |
|---|---|---|
| Primeira parcela | 1.066,19 | 1.120,00 |
| Última parcela | 1.066,19 | 1.010,00 |
| Total de juros | 794,23 | 780,00 |

**1. Por que o SAC cobra menos juros, se a taxa é a mesma?** Porque a dívida cai mais rápido no começo, e o juro incide sobre o que falta.

**2. Por que duas classes?** O total e os juros se calculam igual; só `parcelas()` muda. Se houvesse uma forma só, uma função bastaria.

**3. Por que tratar a taxa zero?** Na fórmula da Price, ela viraria zero dividido por zero.

## Exercícios resolvidos
### 1. Quanto é a segunda parcela do SAC?

<details>
<summary>Resposta do exercício 1</summary>

O pedaço é 12.000 ÷ 12 = 1.000. Depois do primeiro mês, faltam 11.000, e 1% disso é 110. A parcela é **1.110,00**.

</details>

### 2. Depois de 6 parcelas, quanto falta pagar da dívida em cada um?

<details>
<summary>Resposta do exercício 2</summary>

No SAC, **6.000,00**: metade dos pedaços. Na Price, **6.179,05**: as primeiras parcelas levam mais juros e menos dívida. Para a Price, refaça mês a mês:

```js
function falta(financiamento, pagas) {
  let divida = financiamento.valor;
  for (const p of financiamento.parcelas().slice(0, pagas)) divida = divida * (1 + financiamento.taxa) - p;
  return divida;
}
```

A mesma função serve para os dois. E, no fim dos 12 meses, tem de dar zero, até o centavo: é um ótimo teste.

</details>

### 3. Em 24 meses, quanto custam os juros?

<details>
<summary>Resposta do exercício 3</summary>

Price: **1.557,16**. SAC: **1.500,00**. A diferença, que era de 14,23, passa para 57,16. Dobrar o prazo quase dobrou os juros e quadruplicou a diferença.

</details>

### 4. 1% ao mês é 12% ao ano?

<details>
<summary>Resposta do exercício 4</summary>

Um pouco mais: **12,68%**. O juro de um mês também rende juro no seguinte: 1,01 multiplicado por ele mesmo 12 vezes dá 1,1268.

</details>

### 5. Alguém digitou a taxa como 1, e não 0,01. O código reclama?

<details>
<summary>Resposta do exercício 5</summary>

**Não.** Para ele, 1 é 100% ao mês, e a parcela da Price vira 12.002,93. Peça a taxa em porcentagem na tela, divida por 100 num lugar só e mostre de volta: "1% ao mês, confere?".

</details>

### 6. Os centavos fecham?

<details>
<summary>Resposta do exercício 6</summary>

Não sozinhos. O total da Price é 12.794,23, e 12 parcelas de 1.066,19 dão 12.794,28. Uma saída é acertar na última: 11 de 1.066,19 e uma de **1.066,14**. Num sistema de verdade, a regra vem do contrato.

</details>

### 7. O que faz `new Financiamento(12000, 0.01, 12).total`?

<details>
<summary>Resposta do exercício 7</summary>

Dá erro: `this.parcelas is not a function`. A classe de cima só guarda o que é comum, e cada filha traz as suas parcelas. Um aviso mais claro ajuda quem vier depois:

```js
class ComAviso extends Financiamento {
  parcelas() {
    throw new Error('Cada tipo de financiamento define as suas parcelas');
  }
}
```

</details>

### 8. Acrescente um terceiro tipo: só os juros todo mês, e a dívida inteira no fim

<details>
<summary>Resposta do exercício 8</summary>

```js
class SoJuros extends Financiamento {
  parcelas() {
    const juros = this.valor * this.taxa;
    return Array.from({ length: this.meses }, (_, i) => (i === this.meses - 1 ? juros + this.valor : juros));
  }
}
```

São 11 parcelas de 120 e uma de 12.120. Juros: **1.440,00**, quase o dobro, porque a dívida nunca diminui. O total e os juros saíram sem escrever mais nada.

</details>

### 9. A pessoa pode pagar até R$ 1.080 por mês. Qual dos dois cabe?

<details>
<summary>Resposta do exercício 9</summary>

Só a **Price**. O SAC custa menos no total, mas as quatro primeiras parcelas passam do limite: 1.120, 1.110, 1.100 e 1.090. "Mais barato" e "cabe no mês" são perguntas diferentes.

</details>

### 10. Quais testes você escreveria primeiro?

<details>
<summary>Resposta do exercício 10</summary>

1. Taxa zero: R$ 1.200 em 12 meses dão 12 parcelas de 100, nos dois tipos.
2. Um mês só: os dois cobram o mesmo.
3. Valor negativo e meses quebrados: erro.
4. Depois da última parcela, não falta nada.

O quarto pega muitos erros de fórmula.

**Não compare com `===`.** O computador arredonda as frações: no fim da Price, sobra algo como 0,00000000002, e não zero. Aceite uma diferença menor que meio centavo:

```js
const iguais = (a, b) => Math.abs(a - b) < 0.005;
```

Em ferramentas de teste, `toBeCloseTo` faz esse papel.

</details>

## Para fazer hoje
- [ ] Escolhi um projeto que ficou para trás e escrevi em três linhas o que falta.
- [ ] Rodei as duas classes com um valor e um prazo meus.
- [ ] Marquei no calendário o dia de voltar a ele.
