# A conta que decide

A planilha do plano terminava num lucro de **R$ 9.511,21 por mês**. Refeita em código, a conta bate. Lidas uma a uma, as linhas mostram outra coisa: faltavam despesas que estavam na própria planilha, em outra aba.

**Antes de começar:** só as quatro operações. O programa está inteiro no fim da página, para copiar. Os exemplos são para aprender a conta, e não orientação para investir.

## A ideia central: dois tipos de gasto
| Tipo | O que é | No plano |
|---|---|---|
| **variável** | cresce junto com a venda | impostos (6%) e comissões (40%) |
| **fixo** | vem todo mês, com ou sem venda | equipe, aluguel, contador |

O que sobra de cada venda depois do variável se chama **margem de contribuição**. Ela tem um trabalho só: pagar os fixos. O lucro começa depois que ela termina.

## Exemplo completo: o mês do caderno digital

| \ | Conta | Valor |
|---|---|---|
| pacote premium | 6.000 × R$ 3,99 | R$ 23.940,00 |
| pacote personalizado | 1.800 × R$ 9,99 | R$ 17.982,00 |
| versão gratuita | 3.000 × R$ 0,50 | R$ 1.500,00 |
| **receita** | | **R$ 43.422,00** |
| variáveis | 46% da receita | − R$ 19.974,12 |
| **margem** | 54% da receita | **R$ 23.447,88** |
| fixos | soma das despesas do mês | − R$ 13.936,67 |
| **lucro** | | **R$ 9.511,21** |

Uma linha estranha pede explicação: a versão **gratuita** rende R$ 0,50 por download. Pode ser anúncio, mas a planilha não diz. Todo número de um plano precisa de um "porquê" ao lado.

## O ponto de equilíbrio
Quanto é preciso vender para não ganhar nem perder? De cada real vendido sobram 54 centavos, e eles têm de pagar R$ 13.936,67:

13.936,67 ÷ 0,54 = **R$ 25.808,65 por mês**

São 59% da receita prevista. Dito de outro jeito: as vendas podem ficar até 40% abaixo do plano antes de começar o prejuízo. Essa **folga** diz mais que o lucro.

## O que ficou de fora
| Achado | Efeito por mês |
|---|---|
| servidor, hospedagem e biblioteca digital estavam em "investimento", com a anotação "todo mês há esse custo" | + R$ 300,00 |
| o desgaste contava **um** computador, e foram comprados quatro | + R$ 208,33 |

Com os dois, os fixos sobem para R$ 14.445,00, o lucro cai para **R$ 9.002,88** e o equilíbrio sobe para R$ 26.750,00. O negócio continua de pé no papel. A lição é outra: os erros não estavam nas contas, e sim **nas linhas que não foram somadas**.

A função que faz isso é curta:

```js
export function resultado(plano) {
  const receita = somar(plano.vendas.map((v) => v.quantidade * v.preco));
  const variaveis = Math.round(receita * somar(Object.values(plano.sobreAVenda)));
  const margem = receita - variaveis;
  const fixos = somar(Object.values(plano.fixosPorMes));
  const indice = margem / receita;
  return { receita, variaveis, margem, indice, fixos, lucro: margem - fixos, equilibrio: Math.round(fixos / indice) };
}
```

Os valores estão em centavos inteiros, para o computador não errar nas casas decimais.

## O tempo para recuperar
O investimento total era de R$ 95.920,00. Dividido pelo lucro do plano, dá **10 meses**. Essa conta tem uma suposição enorme: que o primeiro mês já vende tudo. O [capítulo 4](/disciplinas/empreendedorismo/quantos-meses-o-dinheiro-aguenta) desmonta isso.

## Passo a passo
1. Liste as vendas, com quantidade, preço e o porquê de cada número.
2. Para cada gasto, pergunte: **se eu não vender nada, ele vem?** Se sim, é fixo.
3. Calcule margem, lucro e equilíbrio.
4. Divida o equilíbrio pela receita prevista. Está perto de 1? Não há folga.
5. Percorra um dia de trabalho e anote tudo o que se usa. Compare com a lista.
6. Peça a uma pessoa da contabilidade para conferir impostos e encargos. As regras mudam.

## O programa inteiro, para copiar
Roda no Node 22 ou mais novo, sem instalar nada. A função `caixa` é a do capítulo 4.

```js
// O plano de um caderno digital, de 2017, refeito em código. Dinheiro em centavos.
export const PLANO = {
  vendas: [
    { nome: 'pacote premium', quantidade: 6000, preco: 399 },
    { nome: 'pacote personalizado', quantidade: 1800, preco: 999 },
    { nome: 'versão gratuita', quantidade: 3000, preco: 50 },
  ],
  sobreAVenda: { impostos: 0.06, comissoes: 0.40 },
  fixosPorMes: {
    aluguel: 50000, condominio: 15000, contador: 45000, internet: 30000, celular: 20000,
    escritorio: 6000, limpeza: 6000, copa: 5000, socios: 300000, equipe: 814000,
    desgaste: 9667, banco: 3000, programas: 50000, divulgacao: 40000,
  },
  investimento: 9592000,
};
const somar = (lista) => lista.reduce((a, b) => a + b, 0);

export function resultado(plano) {
  const receita = somar(plano.vendas.map((v) => v.quantidade * v.preco));
  const variaveis = Math.round(receita * somar(Object.values(plano.sobreAVenda)));
  const margem = receita - variaveis;
  const fixos = somar(Object.values(plano.fixosPorMes));
  const indice = margem / receita;
  return { receita, variaveis, margem, indice, fixos, lucro: margem - fixos, equilibrio: Math.round(fixos / indice) };
}

// O mesmo plano, com o que ficou fora da conta do mês.
export const CORRIGIDO = {
  ...PLANO,
  fixosPorMes: { ...PLANO.fixosPorMes, servidores: 30000, desgasteDosOutros3Computadores: 20833 },
};

// Caixa mês a mês: as vendas sobem em linha reta até a meta. Desgaste não sai do caixa.
export function caixa({ plano, inicial, mesesSemVenda, mesesAteAMeta, parteDaMeta = 1, meses = 24 }) {
  const { margem, fixos } = resultado(plano);
  const f = plano.fixosPorMes;
  const saida = fixos - (f.desgaste ?? 0) - (f.desgasteDosOutros3Computadores ?? 0);
  const saldos = [];
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    const subida = Math.min(1, Math.max(0, mes - mesesSemVenda) / mesesAteAMeta);
    saldo += Math.round(margem * parteDaMeta * subida) - saida;
    saldos.push(saldo);
  }
  const pior = Math.min(...saldos);
  return { saldos, pior, mesDoPior: saldos.indexOf(pior) + 1, acabaNoMes: saldos.findIndex((s) => s < 0) + 1 || null };
}
```

Salve como `plano.mjs` e, na mesma pasta, num terminal do Linux, do Mac ou no Git Bash, veja o lucro em centavos:

```bash
node -e 'import("./plano.mjs").then((p) => console.log(p.resultado(p.CORRIGIDO).lucro))'
```

```tela
900288
```

## Para fazer hoje
Escolha algo que você poderia vender. Liste três gastos variáveis e três fixos, e ache o ponto de equilíbrio.
