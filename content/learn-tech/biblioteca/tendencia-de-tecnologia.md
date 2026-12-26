# Tendência de tecnologia: como testar uma previsão antes de gastar com ela

**O que é.** Um método nosso, a partir de uma página de anotações de uma palestra gratuita de 2010 para pequenos negócios.

**Para quem.** Quem ouve "o futuro é isso" toda semana e precisa decidir se gasta.

**O que foi lido.** A página inteira. São tópicos soltos, e não a palestra: por isso separamos o que está anotado do que é nosso.

## O que está anotado
- Exemplos: nota fiscal eletrônica, e-mail, hospedagem de sites, rede social e loja pela internet.
- Vence quem **se adapta mais depressa**, e não o mais forte nem o mais inteligente.
- Não dá para mudar o vento, mas dá para ajustar a vela.
- O ambiente de fora e o de perto mexem com o negócio.
- Há quem empreenda por necessidade.
- E três perguntas para quem abre uma empresa: **que problema ela resolve? Sou capaz de resolver, ou preciso contratar? Como ele será resolvido?**

Repare: a lista de ferramentas envelhece. As três perguntas, não.

## A ideia central: tendência é hipótese
"Se adaptar depressa" costuma ser lido como "comprar depressa". É o contrário. Quem se adapta bem **testa barato, mede e muda**. Quem compra primeiro fica preso ao que comprou.

Para testar, a frase precisa poder dar errado. Compare:

- "A inteligência artificial vai mudar tudo." Nunca será falsa. Não serve para decidir.
- "Até 30 de junho, 20% dos nossos pedidos chegarão por mensagem automática. Confiança: 60%." Pode falhar, tem data e número.

**Uma previsão útil tem quatro partes:** o quê, quanto, até quando e **com que confiança**.

## Vento e vela
Separe o que você não controla do que controla.

| De fora (o vento) | De perto (meio a meio) | De dentro (a vela) |
|---|---|---|
| lei nova, juros, tecnologia, hábito das pessoas | clientes, fornecedores, concorrentes | preço, horário, atendimento, o que você oferece |

Uma nota fiscal obrigatória é vento: não se discute, se prepara. Um aplicativo próprio é vela: só se iça se ajudar. **Confundir os dois é caro:** trata-se escolha como obrigação.

## Quatro perguntas antes de gastar
| Pergunta | Sinal bom | Sinal ruim |
|---|---|---|
| Quem já paga por isso? | há clientes comuns | só há investidores |
| O que deixa de ser feito? | uma tarefa chata some | "vai mudar tudo" |
| E se eu esperar um ano? | perco clientes | nada muda |
| Dá para testar barato? | um mês, um cliente | contrato longo |

## Exemplo completo: a papelaria e o aplicativo
Uma papelaria de bairro recebe a proposta de um aplicativo próprio: 6.000 para fazer, 150 por mês. Cada pedido deixa 9 de lucro.

**1. Que problema resolve?** O dono diz "ficar moderno". Isso não é problema de cliente. Ele pergunta a dez pessoas no balcão, e sete contam a mesma coisa: a lista de material da escola toma uma tarde. **Achou o problema.**

**2. Consigo resolver, ou contrato?** Receber a lista e separar os itens, ele consegue hoje, com o telefone.

**3. As quatro perguntas.** Quem paga? Ninguém pediu um aplicativo. O que some? A tarde perdida, mas a lista por mensagem também a elimina. Se esperar? Os clientes já escrevem. Dá para testar barato? Sim.

**4. A hipótese.** "Em 30 dias, chegarão pelo menos 20 listas por semana por mensagem. Confiança: 50%." O dono escreve também **o que fará em cada caso**, antes de ver o resultado:

| Resultado | Decisão |
|---|---|
| 20 ou mais por semana | pede três orçamentos de sistema |
| de 8 a 19 | mantém por mensagem, com um modelo de lista |
| menos de 8 | encerra e volta ao balcão |

**5. O teste.** Um cartaz com o número e um modelo de resposta. Custo: 30 reais.

**6. O resultado.** Vieram 48 listas em 4 semanas: 12 por semana. Pela tabela, **mantém por mensagem**. O lucro foi 48 × 9 − 30 = **402**.

**7. E se tivesse comprado o aplicativo?** Com os mesmos 48 pedidos por mês, sobrariam 48 × 9 − 150 = 282. 6.000 ÷ 282 = 21,3, ou **22 meses** para empatar, supondo que todos fossem pedidos novos. O teste de 30 reais evitou essa aposta.

Escrever a decisão **antes** é o que protege. Depois de ver "12", é fácil dizer que 12 já é ótimo.

## Aprenda com os próprios erros: a nota de previsão
Anote cada previsão com a confiança de 0 a 1. Quando o prazo vencer, marque 1 se aconteceu e 0 se não. A nota é a média de (confiança − resultado)². **Quanto menor, melhor.**

```js
function notaDePrevisao(lista) {
  if (lista.length === 0) throw new Error('Sem previsões');
  const soma = lista.reduce((s, { confianca, aconteceu }) => s + (confianca - (aconteceu ? 1 : 0)) ** 2, 0);
  return Math.round(soma / lista.length * 1000) / 1000;
}
```

Quem responde 0,5 em tudo tira sempre **0,25**. É a nota de quem não sabe nada, e admite. Passar disso significa que a sua certeza está atrapalhando.

## Passo a passo
1. Escreva o problema com a frase de um cliente.
2. Diga se é vento ou vela.
3. Responda às quatro perguntas, uma linha cada.
4. Escreva a hipótese: o quê, quanto, até quando, confiança.
5. Escreva o que fará em cada resultado.
6. Teste com o menor gasto possível.
7. Compare, decida pela tabela e guarde a nota.

## Exercícios resolvidos
### 1. Reescreva: "o futuro das vendas é o vídeo"

<details>
<summary>Resposta do exercício 1</summary>

"Até 31 de março, produtos com vídeo venderão 15% mais que os mesmos sem vídeo na nossa loja. Confiança: 0,6."

</details>

### 2. Vento, vela ou de perto: alta dos juros; abrir aos sábados; o concorrente baixou o preço

<details>
<summary>Resposta do exercício 2</summary>

Vento; vela; de perto. Só a segunda depende de você.

</details>

### 3. O aplicativo da papelaria, pago em um ano. Quantos pedidos novos por mês?

<details>
<summary>Resposta do exercício 3</summary>

6.000 + 12 × 150 = 7.800. 7.800 ÷ 9 = 866,67, ou 867 no ano. 867 ÷ 12 = 72,25, ou **73 por mês**.

</details>

### 4. Rosa previu três coisas com 0,9 de confiança e acertou duas. Davi disse 0,6, 0,3 e 0,7 para as mesmas. Aconteceram a primeira e a terceira. Quem previu melhor?

<details>
<summary>Resposta do exercício 4</summary>

Rosa: (0,01 + 0,81 + 0,01) ÷ 3 = 0,277. Davi: (0,16 + 0,09 + 0,09) ÷ 3 = **0,113**. Davi. Um erro com muita certeza custou mais que três dúvidas honestas.

</details>

### 5. Vale esperar três meses para o sistema cair de 6.000 para 5.000, se ele deixaria 210 por mês?

<details>
<summary>Resposta do exercício 5</summary>

Esperar custa 3 × 210 = 630 e poupa 1.000. Vale: **370 a mais**. Se deixasse 400 por mês, não valeria: 1.200 perdidos.

</details>

### 6. Um teste com 5 clientes deu 3 "gostei". Compro?

<details>
<summary>Resposta do exercício 6</summary>

Ainda não. "Gostei" não é compra, e cinco pessoas são poucas. Peça um compromisso, como um pedido pago, e repita com mais gente.

</details>

### 7. Quem abre um negócio por necessidade tem 9.000 guardados, gasta 2.000 por mês em casa, e o negócio deixa 500. Quanto tempo tem?

<details>
<summary>Resposta do exercício 7</summary>

Faltam 1.500 por mês. 9.000 ÷ 1.500 = **6 meses**. A data de revisão deve ficar no terceiro ou quarto mês, e não no sexto.

</details>

### 8. A escola vai exigir lista digital no ano que vem. Isso é tendência?

<details>
<summary>Resposta do exercício 8</summary>

Não: é vento com data marcada. Aqui não se pergunta "vale a pena?", e sim "qual o jeito mais barato de cumprir no prazo?".

</details>

## Para fazer hoje
- [ ] Escolhi uma tendência e escrevi a hipótese com as quatro partes.
- [ ] Escrevi, antes do teste, o que farei em cada resultado.
