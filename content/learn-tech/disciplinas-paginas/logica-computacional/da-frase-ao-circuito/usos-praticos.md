# Da frase ao circuito: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A regra de desconto sem parênteses
"Desconto para cliente antigo ou compra acima de 200, desde que não seja promoção." Alguém escreveu assim:

```js
if (antigo || total > 200 && !promocao) darDesconto();
```

Em JavaScript, o `&&` tem precedência sobre o `||`, como a multiplicação sobre a soma. Então o "desde que" ficou preso só à compra acima de 200. As duas regras se separam em duas linhas:

| Antigo | Acima de 200 | Promoção | Sem parênteses | O que se queria |
|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

O cliente antigo leva desconto em cima da promoção. Com `(antigo || total > 200) && !promocao`, a regra fica como a frase pedia. A tabela mostra essas linhas antes de a loja perder dinheiro.

**Fonte:** [MDN, precedência de operadores, em inglês](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)

## 2. Cada linha é um teste
**Exemplo nosso.** O alarme tem três perguntas, e a tabela, oito linhas. São oito testes prontos: a entrada está nas três primeiras colunas, e a resposta esperada, na última.

Quem testa sem a tabela costuma lembrar de três ou quatro casos, quase sempre os que funcionam. O da porta fechada, com o sistema desligado e o botão apertado, fica de fora. É o que alguém vai descobrir numa emergência.

## 3. A busca que não acha nada
**Exemplo nosso.** Na loja, a pessoa marca "azul" e "preto" no filtro de cor. O sistema procura camisetas que sejam azuis **e** pretas, e não acha nenhuma.

Na fala, "quero ver as azuis e as pretas" quer dizer que serve uma **ou** outra. Já entre filtros diferentes, cor e tamanho, a pessoa quer os dois ao mesmo tempo. A regra que costuma dar certo é: OU dentro do mesmo filtro, E entre um filtro e outro.
