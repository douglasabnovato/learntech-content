# Finanças pessoais: do sonho ao plano, com as contas feitas

**O que é.** Um guia nosso, a partir do material gratuito do educador financeiro Gustavo Cerbasi.

**Para quem.** Quem quer se organizar. **Isto é educação, e não recomendação de investimento.**

**O que foi lido.** O livreto *Transformando sonhos em projetos viáveis* e a lista *Os 5 livros que mais influenciaram minhas escolhas*, inteiros. A cartilha sobre títulos públicos, de 2017 e 2018, quase até o fim: usamos só como os títulos funcionam. Taxas, limites e impostos de lá envelheceram e ficaram de fora.

## A ideia central: quatro degraus
O livreto descreve uma escada, e cada degrau acrescenta uma coisa:

| Degrau | O que se acrescenta | Exemplo nosso |
|---|---|---|
| Sonho | nada ainda | "quero fazer um curso" |
| Ideia | os passos | escolher a escola, juntar, inscrever |
| Plano | prazo, valor e **limite** | 4.800 até dezembro, no máximo 250 por mês |
| Sucesso | a execução | o curso feito |

A maioria para no primeiro. E a contribuição mais interessante vem depois: **o plano é uma trilha, não um trilho.** Seguir à risca o que foi escrito no primeiro dia aumenta a chance de dar errado, porque você sabia menos naquele dia do que sabe hoje.

Daí saem quatro cuidados:

1. **Tempo troca de lugar com dinheiro.** Quem pesquisa, combina e faz por conta própria paga menos. Quem tem pressa paga pela conveniência.
2. **Imprevisto se prevê.** Não se sabe qual, mas se sabe que vem. Ponha uma folga no plano.
3. **Tenha um plano B que valha a pena**, e não um prêmio de consolação.
4. **Misture prazos.** Uma alegria pequena a cada três meses sustenta a disciplina do plano de dez anos.

## Exemplo completo: o curso de Bia
Bia é inventada. Ela quer um curso de 4.800 reais e pensa em pagar em 12 meses.

**1. A conta crua.** 4.800 ÷ 12 = 400 por mês.

**2. O limite.** Ela anota os gastos por 30 dias. Sobram 250. O plano de 400 morreria no segundo mês, e ela se culparia. O problema não é disciplina: é aritmética.

**3. As três saídas.**
- Mais prazo: 4.800 ÷ 250 = 19,2, ou **20 meses**.
- Menos preço: ela escreve à escola e consegue bolsa de 40%. 2.880 ÷ 250 = 11,5, ou **12 meses**.
- Mais entrada: aulas particulares aos sábados, 150 por mês. 4.800 ÷ 400 = **12 meses**.

A segunda custou três e-mails. É o tempo trocado por dinheiro.

**4. O imprevisto.** Ela supõe um conserto de 300 no caminho. (2.880 + 300) ÷ 250 = 12,7: **13 meses**. Marca a matrícula para o 13º mês, e não para o 12º. Se nada quebrar, sobra.

**5. O plano B.** Se a bolsa cair, faz agora um curso gratuito do mesmo assunto e guarda para a turma seguinte. Não é desistir: ela chega sabendo mais.

**6. O plano, numa linha:** "Curso com bolsa, 2.880 mais 300 de folga, 250 por mês, matrícula no 13º mês. Reviso todo dia 5."

## Os juros trabalham para alguém
Guardar 300 no fim de cada mês, com 0,5% de rendimento ao mês:

```js
const guardar = (mensal, taxa, meses) => {
  let total = 0;
  for (let i = 0; i < meses; i++) total = total * (1 + taxa) + mensal;
  return total;
};
const quantoPorMes = (meta, taxa, meses) => meta / guardar(1, taxa, meses);
```

- Em 12 meses: **3.700,67**. São 3.600 seus e 100,67 de rendimento. No primeiro ano, **o hábito pesa mais que a taxa**.
- Em 20 anos: 72.000 guardados viram **138.612**. Aqui a taxa pesa quase tanto quanto você.

Na dívida, a mesma força corre contra. Mil reais no cartão, a 12% ao mês, viram **3.895,98** em um ano: 290% de juros, e não 144%, porque há juros sobre juros. Por isso a ordem costuma ser: quitar a dívida cara, montar a reserva e só então investir.

## Três jeitos de emprestar ao governo
Título público é um empréstimo que você faz ao governo. A diferença entre os tipos é **quando você sabe a taxa**:

| Tipo | O que promete | Risco principal |
|---|---|---|
| Pós-fixado (Selic) | acompanhar o juro básico | render menos se o juro cair |
| Prefixado | uma taxa combinada hoje | vender antes da hora com perda |
| Ligado à inflação (IPCA+) | a inflação mais uma taxa | também oscila antes do vencimento |

**Por que um título "seguro" pode cair?** Um prefixado paga 1.000 daqui a 3 anos, a 10% ao ano. Hoje custa 1.000 ÷ 1,10³ = **751,31**. Um ano depois:

- Se o juro do mercado subiu para 14%, ele vale 1.000 ÷ 1,14² = **769,47**. Subiu só 2,4%, e não os 10% esperados.
- Se caiu para 7%, vale 1.000 ÷ 1,07² = **873,44**. Subiu 16,3%.
- Quem espera os 3 anos recebe os 1.000 nos dois casos.

A lição não é "qual comprar". É: **combine o prazo do título com a data em que você vai precisar do dinheiro.** Reserva de emergência não tem data, então não combina com preço que balança.

## Desconfie de receita pronta
Na lista de cinco livros, o autor faz algo raro: recomenda e critica. De um campeão de vendas, elogia a filosofia e avisa que o exemplo com imóveis só funcionou num período curto, de juros baixos e preços em alta. De outro, diz que ensina atalhos nada éticos e que deve ser lido com filtro.

Copie a atitude. Diante de qualquer conselho sobre dinheiro, pergunte:

1. **Em que condições isso é verdade?** Que juros, que país, que ano?
2. **Quem ganha se eu seguir?**
3. **O que acontece no pior caso?** Consigo aguentar?

## Passo a passo
1. Anote tudo o que gastar por 30 dias, sem julgar.
2. Some e descubra a sobra real. Esse é o seu limite.
3. Escreva um sonho com prazo, valor e limite.
4. Divida. Se não couber, mude o prazo, o preço ou a entrada, nessa ordem de facilidade.
5. Some a folga para imprevistos.
6. Escreva o plano B.
7. Marque um dia por mês para revisar.

## Exercícios resolvidos
### 1. Sonho, ideia ou plano: "quero trocar de computador e vou pesquisar preços toda sexta"

<details>
<summary>Resposta do exercício 1</summary>

**Ideia.** Tem passos, mas falta prazo, valor e limite.

</details>

### 2. Quanto guardar por mês para ter 6.000 em 24 meses, a 0,5% ao mês?

<details>
<summary>Resposta do exercício 2</summary>

`quantoPorMes(6000, 0.005, 24)` = **235,92**. Sem rendimento seriam 250.

</details>

### 3. O dinheiro rendeu 6% no ano, e os preços subiram 4%. Qual o ganho de verdade?

<details>
<summary>Resposta do exercício 3</summary>

1,06 ÷ 1,04 − 1 = **1,92%**, e não 2%.

</details>

### 4. Um título paga a inflação mais 5,25%. A inflação foi 6%. Quanto rendeu?

<details>
<summary>Resposta do exercício 4</summary>

Somar dá 11,25%, e é a conta que muito material faz. O certo é multiplicar: 1,06 × 1,0525 = 1,11565, ou **11,57%**.

</details>

### 5. O produto custa 950 à vista ou dez vezes de 100, a primeira em 30 dias. Meu dinheiro rende 0,5% ao mês. O que compensa?

<details>
<summary>Resposta do exercício 5</summary>

Para pagar as dez parcelas, eu precisaria ter hoje 973,04. À vista gasto 950. **À vista**, por 23,04. O "sem juros" tinha juros de 0,94% ao mês.

</details>

### 6. Guardo 200 por mês para uma viagem de 2.400. No 5º mês, um conserto levou 350. Quando viajo?

<details>
<summary>Resposta do exercício 6</summary>

(2.400 + 350) ÷ 200 = 13,75: **14º mês**. Dois meses de atraso, e não o fim do plano.

</details>

### 7. Gasto 2.100 por mês. Quero reserva para 4 meses e guardo 350. Quanto tempo?

<details>
<summary>Resposta do exercício 7</summary>

Meta de 8.400. 8.400 ÷ 350 = **24 meses**. Um primeiro alvo de um mês de gastos sai em 6 e já evita o cartão.

</details>

### 8. Devo 1.000 a 12% ao mês e tenho 1.000 rendendo 0,5%. O que faço?

<details>
<summary>Resposta do exercício 8</summary>

Quito. Em um mês, a dívida cresce 120, e o dinheiro rende 5. Ficar com os dois custa **115 por mês**.

</details>

### 9. "Quem comprou imóvel em tal ano dobrou o dinheiro. Compre também." O que falta perguntar?

<details>
<summary>Resposta do exercício 9</summary>

Que juros havia, quanto custaram as taxas e a manutenção, e quantas pessoas compraram e perderam. Quem perdeu não dá palestra.

</details>

## Onde encontrar
Gustavo Cerbasi, material gratuito do autor. Site oficial: [gustavocerbasi.com.br](https://www.gustavocerbasi.com.br/).

## Para fazer hoje
- [ ] Escrevi um sonho com prazo, valor e limite.
- [ ] Anotei os gastos de hoje, sem julgar.
