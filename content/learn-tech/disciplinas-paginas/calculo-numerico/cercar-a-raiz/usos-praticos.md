# Cercar a raiz: usos práticos

A fonte foi lida em 29/12/2026.

## 1. "Devagar, mas certeira"
O SciPy tem a bisseção pronta, e o manual a descreve como lenta e certeira. Ela exige que a função tenha sinais opostos nas duas pontas do trecho. Sem isso, não há o que cortar. O limite padrão é de 100 passos, e passar dele sem chegar é erro.

Cem bastam? A tolerância padrão é 2 × 10⁻¹². A nossa conta: num trecho de tamanho 1, são **39** cortes.

**Fonte:** manual do SciPy, [bisect](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.bisect.html), em inglês.

## 2. Que juro está escondido na parcela?
**Exemplo nosso.** Um celular custa 1.000 reais à vista, ou 12 parcelas de 100, a primeira daqui a um mês. Que juro é esse? Não há fórmula que isole a taxa. Mas dá para cercar.

A 2% ao mês, as parcelas valem hoje 1.057,53. A 3%, 995,40. O certo é 1.000: a taxa está no meio. A 2,5%, dá 1.025,78: fica entre 2,5% e 3%. Continuando, chega-se a **2,92%** ao mês.

## 3. Quantos acessos o site aguenta?
**Exemplo nosso.** Com 100 acessos por segundo, o site responde. Com 900, cai. Testar de 10 em 10 levaria o dia inteiro.

Corte ao meio: 500 passa, 700 cai, 600 passa, 650 cai. Em quatro testes, o limite está entre 600 e 650. É bisseção, com "passa" e "cai" no lugar dos sinais. Só vale se, acima do limite, ele cai **sempre**. Se cai às vezes, repita cada teste.

