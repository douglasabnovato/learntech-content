# Quem tem escolha

O serviço de mensagens cobrava R$ 100 por mês. No terceiro ano, passou para R$ 180. O Caio foi procurar outro e descobriu que a lista das casas só saía do sistema em papel. O aumento não foi ousadia. O fornecedor sabia quanto custava ir embora.

**Para quem é.** Quem contrata, vende ou constrói serviços. Leia antes [O caderno, o rádio e o computador](/disciplinas/sistemas-de-informacao-e-sociedade/o-caderno-o-radio-e-o-computador). **Para ir mais fundo:** somar o custo de cada saída, em [Comprar, adaptar ou fazer](/disciplinas/introducao-a-analise-de-sistemas/comprar-adaptar-ou-fazer).

## A ideia central: a força de cada um está nas saídas que ele tem
Michael Porter publicou em 1979 um jeito de olhar um mercado: [cinco forças](https://en.wikipedia.org/wiki/Porter%27s_five_forces_analysis) que apertam quem vende. No mercado de mensagens para bairros:

| Força | Pergunta | No caso |
|---|---|---|
| **rivalidade** | quantos disputam a mesma venda? | três serviços parecidos |
| **quem pode entrar** | é fácil abrir um concorrente? | fácil: um programa e um contrato com a operadora |
| **substitutos** | dá para resolver de outro jeito? | rádio, sirene, bater na porta |
| **quem compra** | o cliente consegue apertar? | bairro sozinho, pouco; vinte bairros juntos, muito |
| **quem fornece** | de quem o serviço depende? | das operadoras de telefone, que são poucas |

O sistema de informação mexe nas cinco. Ele pode baratear, criar algo diferente, juntar compradores, ou **prender** o cliente. A última é a mais rápida, e a que envelhece pior.

Uma vantagem que qualquer um copia numa semana não é vantagem. Dura o que é difícil de copiar: a confiança, o jeito de trabalhar, os dados que só você cuidou bem.

## Exemplo completo: até quanto podem aumentar?
Sair tem um preço de uma vez: redigitar a lista, imprimir, avisar todos. Enquanto o aumento custar menos que isso, a pessoa fica.

```js
// Preço mensal até o qual ficar ainda empata com sair, no prazo dado
const preçoQueEmpata = ({ outro, sair, meses }) => outro + sair / meses;
const prazo = 12;
console.log('lista só em papel  :', preçoQueEmpata({ outro: 100, sair: 960, meses: prazo }));
console.log('lista num arquivo  :', preçoQueEmpata({ outro: 100, sair: 120, meses: prazo }));
```
```tela
lista só em papel  : 180
lista num arquivo  : 110
```

Olhando um ano à frente, com a lista presa, o fornecedor pode ir a R$ 180 e o bairro empata. Com a lista num arquivo, só até R$ 110. A diferença de R$ 70 por mês é o preço de **não ter perguntado** como se sai. Os valores são inventados. O prazo muda a conta: olhando dois anos, o primeiro caso cai para 140.

Quem compra pode mexer nisso antes de assinar: pedir a saída dos dados num formato aberto, por escrito, e testá-la uma vez por ano.

## Quem não paga também é parte
As cinco forças falam de lucro. Elas não mostram quem é **afetado** e não compra. O morador não escolheu o serviço, não assinou e pode ficar sem aviso. Por isso, ao lado da tabela de Porter, faça outra: quem perde se isto falhar, e que saída essa pessoa tem? Se a resposta for "nenhuma", o cuidado precisa ser maior. [Direitos antes do cadastro](/disciplinas/sistemas-de-informacao-e-sociedade/direitos-antes-do-cadastro) e [Quando o sistema erra com alguém](/disciplinas/sistemas-de-informacao-e-sociedade/quando-o-sistema-erra-com-alguem) partem daí.

A internet aproxima lugares distantes e não trata todos igual. O geógrafo Milton Santos estudou essa [face desigual da globalização](https://pt.wikipedia.org/wiki/Milton_Santos). O serviço de mensagens fica do outro lado do mundo; a água fica aqui.

## Passo a passo: olhar um serviço antes de assinar
1. Escreva as cinco forças, uma linha cada.
2. Marque qual delas aperta **você**.
3. Calcule quanto custa sair hoje, em dinheiro e em dias.
4. Peça a exportação dos dados e abra o arquivo em outro programa.
5. Procure compradores parecidos para negociar juntos.
6. Liste quem é afetado e não assina.

## Para fazer hoje
- [ ] Escolha um serviço que você usa e procure o botão de exportar os dados. Achou? O arquivo abre em outro programa?
