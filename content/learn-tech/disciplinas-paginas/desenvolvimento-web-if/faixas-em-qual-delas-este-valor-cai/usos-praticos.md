# Faixas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A data que o JavaScript consertou sozinho
Uma clínica marca consultas pela página. Alguém digita 31/02/2027, e a consulta aparece no dia 3 de março, sem nenhum aviso.

O `Date` do JavaScript não recusa um valor que passa do limite: ele leva a sobra para a frente. Em `new Date(2027, 1, 31)`, o mês 1 é fevereiro, que tem 28 dias, e os 3 que sobram caem em março. Para conferir, monte a data e pergunte de volta: se `getDate()` não der o dia digitado, o dia não existe.

**Fonte:** [MDN, o construtor de Date, em inglês](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date)

## 2. Achar o último sem virar a lista
Um mural guarda os avisos por ordem de data e quer mostrar o último que já foi conferido. Um jeito comum é inverter a lista inteira e procurar o primeiro.

O `findLast` começa pelo fim e para quando acha, sem copiar nem mudar a lista. É a mesma ferramenta das faixas: numa tabela em ordem, "a última que serve" é a resposta. Se nenhuma servir, ele devolve `undefined`, e a página precisa ter uma frase para isso.

**Fonte:** [MDN, findLast, em inglês](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast)

## 3. O frete que mudou no feriado
**Exemplo nosso.** Uma loja de tênis escreveu o frete em cinco `if`, repetidos na página do produto, no carrinho e no e-mail de confirmação. No feriado, o frete grátis passou de 200 para 150 reais. Mudaram dois lugares e esqueceram o e-mail, que cobrou 15 reais de quem não devia nada.

Com a tabela `[[0, 25], [100, 15], [150, 0]]` num lugar só, a mudança é um número. E o teste já sabe onde olhar: 149,99 e 150.
