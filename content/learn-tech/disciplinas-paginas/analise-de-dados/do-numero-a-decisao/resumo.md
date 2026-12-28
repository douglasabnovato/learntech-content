# Do número à decisão

O Caio entregou quatorze páginas à mãe. Tinha média, mediana, quartis e sete gráficos. A Dona Nair virou a última e perguntou: "Então compro quantos cadernos?" Não estava escrito.

**Para quem é.** Quem termina a análise e precisa que ela sirva para alguém. **Para ir mais fundo:** guardar cada versão do trabalho, em [Guardar cada versão](/disciplinas/engenharia-de-software-ads/guardar-cada-versao).

## A ideia central: comece pela resposta
Quem decide lê a primeira linha. Ponha ali o que você recomenda, quanto confia e o que faria mudar de ideia. O resto da página serve para quem quiser conferir.

| Parte | Tamanho | Responde |
|---|---|---|
| **recomendação** | uma frase | o que fazer? |
| **por quê** | três linhas e um gráfico | em que se apoia? |
| **incerteza** | uma ou duas frases | quanto pode errar? |
| **limites** | uma lista | o que os dados não dizem? |
| **como refazer** | um link ou anexo | de onde saiu cada número? |

## Exemplo completo: quantos cadernos comprar?
A média das vendas de janeiro ajuda, mas não decide. Faltar caderno custa uma venda. Sobrar custa dinheiro parado. Os dois custos são **diferentes**. Os números abaixo são de **procura**: as vendas mais os pedidos que a Dona Nair anotou quando o caderno acabou. Só com as vendas, os anos em que faltou pareceriam menores do que foram.

```js
const janeiros = [84, 61, 75, 92, 70, 88, 66, 79];     // cadernos procurados, por ano
const compra = 9, venda = 16, sobra = 5;                // reais: a sobra é vendida com desconto
const lucro = (pedido, procura) => Math.min(pedido, procura) * venda + Math.max(0, pedido - procura) * sobra - pedido * compra;
const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const opcoes = [60, 70, 80, 90, 100].map((pedido) => {
  const anos = janeiros.map((p) => lucro(pedido, p));
  return { pedido, medio: Math.round(media(anos)), pior: Math.min(...anos), faltou: janeiros.filter((p) => p > pedido).length };
});
console.log('procura média:', media(janeiros).toFixed(1));
for (const o of opcoes) console.log(`pedir ${o.pedido}: lucro médio ${o.medio}, pior ano ${o.pior}, faltou em ${o.faltou} de ${janeiros.length}`);
console.log('melhor em média:', opcoes.reduce((a, b) => (b.medio > a.medio ? b : a)).pedido);
```
```tela
procura média: 76.9
pedir 60: lucro médio 420, pior ano 420, faltou em 8 de 8
pedir 70: lucro médio 472, pior ano 391, faltou em 5 de 8
pedir 80: lucro médio 493, pior ano 351, faltou em 3 de 8
pedir 90: lucro médio 483, pior ano 311, faltou em 1 de 8
pedir 100: lucro médio 446, pior ano 271, faltou em 0 de 8
melhor em média: 80
```

Repare: entre as cinco opções, a melhor é 80, um pouco acima da média, 77. De um em um, seria 84, com só 50 centavos a mais: perto do melhor, quase não muda. Cada caderno que falta deixa de render 7 reais, e cada um que sobra perde 4. Quando **faltar custa mais**, vale pedir um pouco acima.

A diferença entre 80 e 90 é pequena, e são só oito anos. A Dona Nair pode escolher pelo **pior ano** ou pela raiva de dizer "acabou". Os números mostram o preço de cada escolha; não escolhem por ela.

## A página que ela leu
> **Peça 80 cadernos.** Entre 60 e 100, de dez em dez, este pedido daria o maior lucro médio nos últimos oito janeiros: uns 490 reais.
> **Por quê:** a procura ficou entre 61 e 92. Faltar custa 7 reais por caderno; sobrar, 4.
> **Incerteza:** pedir 90 renderia quase o mesmo. Em três dos oito anos, 80 não bastariam.
> **Limites:** a escola nova da rua não aparece nestes anos. Se ela pedir lista, refaça a conta. Quem desistiu sem pedir não foi anotado.
> **Refazer:** planilha `janeiros`, aba `original`; conta no arquivo `pedido.js`.

Cinco linhas. As quatorze páginas viraram anexo.

## Que outra pessoa possa refazer
Em 2010, dois economistas publicaram um [estudo influente](https://en.wikipedia.org/wiki/Growth_in_a_Time_of_Debt) sobre dívida pública e crescimento. Em 2013, três pesquisadores receberam a planilha original e apontaram erros de conta, dados deixados de fora e pesos incomuns. Refeita a conta, o crescimento médio dos países muito endividados passou de −0,1% para 2,2% ao ano. O erro só apareceu porque alguém **pôde refazer**.

O mínimo: o dado original intocado, os passos escritos em código ou em lista e a data.

## Pessoas atrás das linhas
A lista de vendas tem nomes, telefones e hábitos. Use só o que a pergunta exige. Tire nomes antes de mandar a planilha a alguém. E cuidado com grupos pequenos: "a professora da escola tal que comprou às 7h" é uma pessoa, mesmo sem nome.

## Ensinar a loja a ler os próprios números
A disciplina traz um projeto de extensão: ajudar pequenos negócios a entender os seus dados. Um roteiro nosso, em quatro encontros de uma hora:

1. **A pergunta.** Cada pessoa traz uma decisão que toma no palpite.
2. **O caderno.** Que colunas anotar, começando amanhã. Cinco bastam.
3. **O desenho.** Um histograma em papel quadriculado, com os dados delas.
4. **A decisão.** Uma página, como a de cima, e a data de conferir se deu certo.

Meça pelo que **mudou**: quantas pessoas ainda anotam dois meses depois, e que decisão tomaram com isso. Nota de satisfação na saída mede simpatia. Antes de usar foto, nome ou número de alguém, peça autorização por escrito.

## Passo a passo: entregar uma análise
1. Volte à pergunta do começo. Você a respondeu?
2. Escreva a recomendação em uma frase.
3. Escolha **um** gráfico.
4. Escreva a incerteza em palavras comuns.
5. Liste o que ficou de fora.
6. Tire nomes e dados que não precisam estar ali.
7. Peça a alguém que refaça uma conta com o que você deixou escrito.
8. Marque o dia de conferir se a decisão deu certo.

## Para fazer hoje
- [ ] Pegue um relatório seu e escreva, em cima de tudo, a frase que diz o que fazer.
