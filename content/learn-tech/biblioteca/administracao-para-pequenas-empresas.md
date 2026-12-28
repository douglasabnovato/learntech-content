# Administração para pequenas empresas: por que uma loja com lucro fica sem dinheiro

**O que é.** As contas de um curso de férias de 2010 sobre gestão de pequenas empresas, refeitas com uma loja inventada.

**Para quem.** Quem tem, quer abrir ou programa sistemas para um negócio pequeno.

**O que foi lido.** O caderno de aula e o estudo de caso, por inteiro: 14 páginas. Os números daqui são nossos.

## A ideia central: lucro e caixa são duas perguntas
- **"O negócio vale a pena?"** Responde o **resultado do mês**: tudo o que foi vendido menos tudo o que custou, mesmo que ninguém tenha pago ainda. É o regime de **competência**.
- **"Consigo pagar o boleto de sexta?"** Responde o **caixa**: só o que entrou e saiu da conta. É o regime de **caixa**.

As duas respostas podem ser opostas no mesmo mês. A loja vende a prazo, então o lucro existe no papel e o dinheiro está com o cliente. Ou compra estoque para três meses, e o dinheiro virou caixa de papelão. O nome do dinheiro preso no meio do caminho é **capital de giro**, e as anotações do curso o apontam como o principal motivo de falência.

## O vocabulário, em uma tabela
| Sigla | Pergunta | Conta |
|---|---|---|
| CMV | quanto custou o que vendi? | estoque inicial + compras − estoque final |
| PMR | em quantos dias o cliente me paga? | média dos prazos, com o peso de cada venda |
| PMP | em quantos dias eu pago o fornecedor? | a mesma média, nas compras |
| PME | quantos dias o produto fica parado? | estoque médio ÷ CMV × 30 |
| Ciclo de caixa | por quantos dias eu banco a operação? | PMR + PME − PMP |
| NCG | quanto dinheiro isso pede? | a receber + estoque − a pagar |
| MC | quanto cada venda deixa para pagar o fixo? | preço − custo − comissão |

O curso escreve CPV, "custo dos produtos vendidos", e soma as despesas do mês na NCG, como folga. Aqui a NCG vai sem elas, e a folga aparece à parte.

## Exemplo completo: a loja Pedal, em um mês de 30 dias
A Pedal vende peças de bicicleta. Os dados:

- **Vendas:** 24.000. Metade à vista, 30% em 30 dias, 20% em 60 dias.
- **Compras:** 15.000. 40% à vista, 60% em 30 dias.
- **Estoque:** começou em 18.000, terminou em 18.600.
- **Gastos fixos:** 7.200. **Comissão:** 5% da venda. **Um anúncio avulso:** 500.

### Passo 1: o resultado
| Linha | Conta | Valor |
|---|---|---|
| Vendas | | 24.000 |
| − Comissão | 5% | 1.200 |
| − CMV | 18.000 + 15.000 − 18.600 | 14.400 |
| **= Lucro bruto** | | **8.400** |
| − Gastos fixos | | 7.200 |
| − Anúncio | | 500 |
| **= Lucro** | 2,9% da venda | **700** |

O erro comum é descontar as **compras** (15.000), e não o CMV. O que foi comprado e continua na prateleira não é gasto: é estoque.

### Passo 2: os prazos
- PMR = 50% × 0 + 30% × 30 + 20% × 60 = **21 dias**.
- PMP = 40% × 0 + 60% × 30 = **18 dias**.
- Estoque médio = (18.000 + 18.600) ÷ 2 = 18.300. PME = 18.300 ÷ 14.400 × 30 = **38 dias**.
- **Ciclo de caixa** = 21 + 38 − 18 = **41 dias**.

Do dia em que paga a peça até o dia em que recebe por ela, a Pedal espera 41 dias. Alguém precisa bancar esse intervalo.

### Passo 3: quanto dinheiro fica preso
- Com clientes: 24.000 ÷ 30 × 21 = 16.800.
- Em estoque: 18.300.
- Emprestado pelo fornecedor: 15.000 ÷ 30 × 18 = 9.000.
- **NCG** = 16.800 + 18.300 − 9.000 = **26.100**.

O lucro do mês é 700. O dinheiro preso é 26.100, **37 vezes** maior. Por isso o dono olha o resultado, vê azul, olha a conta e vê vermelho.

### Passo 4: o caixa do mesmo mês
Entraram 12.000 à vista e 6.500 de vendas antigas: 18.500. Saíram 6.000 de compras à vista, 5.500 de boletos antigos, 7.200 de fixos, 1.200 de comissão e 500 do anúncio: 20.400. **O caixa caiu 1.900 num mês com lucro de 700.** Nenhuma das contas está errada.

### Passo 5: o que mexer primeiro
| Mudança | Dinheiro liberado |
|---|---|
| Baixar o estoque de 38 para 30 dias | 18.300 − 14.400 = **3.900** |
| Receber em 15 dias, e não em 21 | 24.000 ÷ 30 × 6 = **4.800** |
| Pagar em 25 dias, e não em 18 | 15.000 ÷ 30 × 7 = **3.500** |

Nenhuma das três exige vender mais. O estudo de caso do curso chega a algo parecido: comprar mais vezes, em lotes menores, diminui o estoque e os dias de caixa negativo. Antes de buscar empréstimo, procure o dinheiro que já é seu.

## Preço: margem não é acréscimo
Uma peça custa 40. Você quer **margem** de 30% sobre a venda.

- Errado: 40 × 1,30 = 52. O ganho é 12, e 12 ÷ 52 = **23%**.
- Certo: 40 ÷ (1 − 0,30) = **57,14**. O ganho é 17,14, que são 30% de 57,14.

O acréscimo sobre o custo (*markup*) pode passar de 100%. A margem, não: ela é um pedaço do preço.

```js
const precoPorMargem = (custo, margem) => {
  if (!(custo > 0) || !(margem >= 0 && margem < 1)) throw new Error('Valor inválido');
  return Math.round(custo / (1 - margem) * 100) / 100;
};
```

**Entre qual piso e qual teto?** O piso é o custo da unidade: abaixo dele, cada venda aumenta o prejuízo. O teto é o que o cliente aceita pagar, olhando a concorrência e o valor que ele vê. O gasto fixo não define o preço: define **quantas** vendas são necessárias.

## A armadilha do rateio
A loja tem dois produtos e 3.600 de gasto fixo.

| \ | Camisa | Boné |
|---|---|---|
| Preço | 50 | 20 |
| Custo | 30 | 12 |
| Vendas no mês | 100 | 300 |
| Deixa por unidade | 20 | 8 |
| Deixa no mês | 2.000 | 2.400 |

O lucro é 2.000 + 2.400 − 3.600 = **800**. Alguém divide o fixo pelas 400 unidades, 9 para cada, e conclui: "o boné custa 12 + 9 = 21 e é vendido a 20. Dá prejuízo. Corta". Sem o boné, sobram 2.000 − 3.600 = **−1.600**. O aluguel não foi embora com ele.

**A regra:** para manter ou cortar um produto, olhe o que ele **deixa**, e não o custo com o fixo dentro.

## Passo a passo para o seu negócio
1. Anote 30 dias de vendas, com o prazo de cada uma.
2. Faça o mesmo com as compras.
3. Conte o estoque no primeiro e no último dia, pelo preço de custo.
4. Monte o resultado e o caixa em duas folhas separadas.
5. Calcule PMR, PME, PMP e o ciclo.
6. Calcule a NCG e compare com o que há na conta.
7. Escolha **um** prazo para mexer e meça no mês seguinte.

## Exercícios resolvidos
### 1. Uma peça custa 84, e você quer margem de 40%. Qual o preço? E o markup?

<details>
<summary>Resposta do exercício 1</summary>

84 ÷ 0,60 = **140**. O ganho é 56, e 56 ÷ 84 = **66,7%** de markup.

</details>

### 2. Um vendedor diz "ponho 100% em cima". Qual é a margem?

<details>
<summary>Resposta do exercício 2</summary>

Custa 100, vende a 200, ganha 100. 100 ÷ 200 = **50%**.

</details>

### 3. Uma barraca vende caldo a 12, com custo de 5. O fixo é 2.100. Quantos caldos pagam o mês?

<details>
<summary>Resposta do exercício 3</summary>

Cada um deixa 7. 2.100 ÷ 7 = **300**. São 15 por dia, em 20 dias.

</details>

### 4. E com 10% de desconto?

<details>
<summary>Resposta do exercício 4</summary>

O preço vai a 10,80, e cada caldo deixa 5,80. 2.100 ÷ 5,80 = 362,07, ou seja, **363**: 21% mais vendas para empatar. Arredonde para cima, porque 362 ainda dão prejuízo de 40 centavos.

</details>

### 5. Quanto a Pedal precisa vender para o lucro ser zero?

<details>
<summary>Resposta do exercício 5</summary>

De cada real, 5 centavos são comissão e 60 são CMV (14.400 ÷ 24.000). Sobram 35. O que há para pagar é 7.200 + 500. 7.700 ÷ 0,35 = **22.000**. Ela vende 24.000, então a folga é de só 8%.

</details>

### 6. Estoque inicial 5.000, compras 9.000, estoque final 6.000. Qual o CMV e em quantos dias o estoque gira?

<details>
<summary>Resposta do exercício 6</summary>

CMV = **8.000**. Estoque médio 5.500. 5.500 ÷ 8.000 × 30 = **20,6 dias**.

</details>

### 7. A Pedal cresce 30% com os mesmos prazos. Isso alivia o caixa?

<details>
<summary>Resposta do exercício 7</summary>

Não. A NCG acompanha: 26.100 × 1,30 = 33.930. São **7.830 a mais** presos, antes de o lucro novo aparecer. Crescer depressa sem capital também quebra.

</details>

### 8. Um clube oferece 15 por boné, em 200 unidades. Aceita?

<details>
<summary>Resposta do exercício 8</summary>

O boné custa 12 e deixa 3. São **600 a mais**, se houver tempo para fazer e se quem paga 20 não passar a pedir 15. Pelo rateio ("custa 21"), a venda boa seria recusada.

</details>

### 9. Você programa por conta própria. Quer tirar 6.000, gasta 900 fixos, consegue cobrar 80 horas e paga 10% de imposto sobre a nota. Quanto custa a hora?

<details>
<summary>Resposta do exercício 9</summary>

(6.000 + 900) ÷ (80 × 0,90) = **95,83**. Quem divide 6.000 por 160 horas chega a 37,50 e trabalha o mês inteiro para não fechar a conta.

A alíquota é exemplo. Imposto muda por negócio: fale com uma pessoa da contabilidade.

</details>

## Para fazer hoje
- [ ] Separei o resultado e o caixa do último mês em duas folhas.
- [ ] Calculei o ciclo de caixa de um negócio que conheço.
