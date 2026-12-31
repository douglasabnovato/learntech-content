# O caderno da papelaria

A Dona Nair anota cada venda num caderno há doze anos. O Caio, filho dela, passou três meses para uma planilha e somou: 4.180 reais numa terça-feira parada. "Que dia bom", disse ele. A mãe olhou e riu. Alguém tinha escrito 4.000 no lugar de 4,00.

**Para quem é.** Quem tem uma lista de números e nunca fez uma conta séria com ela.

## A ideia central: antes da conta, a pergunta e a faxina
Análise de dados não começa na fórmula. Começa em três perguntas:

1. **O que eu quero decidir?** "Quantos cadernos compro para fevereiro?" é uma pergunta. "Ver os dados" não é.
2. **O que é uma linha?** Uma venda? Um item da venda? Um dia? Misturar dá conta errada sem aviso.
3. **De onde veio cada número, e o que ficou de fora?** O caderno não anota quem entrou e **não** comprou.

## Que tipo de dado é esse?
O tipo diz que conta faz sentido:

| Tipo | Exemplo na papelaria | O que faz sentido | O que não faz |
|---|---|---|---|
| **categoria** | forma de pagamento, produto | contar, ver a mais comum | média |
| **categoria com ordem** | tamanho P, M, G; nota de 1 a 5 | contar, ordenar, ver a do meio | somar sem pensar |
| **contagem** | cadernos vendidos | somar, média | meio caderno numa venda |
| **medida** | preço, peso, tempo | somar, média, subtrair | tratar como exata |

Nem todo número é quantidade. O código 1020 de um lápis e o CEP são **nomes** feitos de algarismos. A média dos códigos não significa nada.

## Exemplo completo: a faxina
Sete linhas, como vieram do caderno:

```js
const caderno = [
  '03/02;caderno;2;31,80;pix',
  '03/02;Caderno ;1;15,90;PIX',
  '03/02;lápis;10;12,00;dinheiro',
  '04/02;caneta;3;;cartão',
  '04/02;borracha;1;4000;dinheiro',
  '04/02;lápis;10;12,00;dinheiro',
  '04/02;lápis;10;12,00;dinheiro',
];
const limpas = [], duvidas = [];
const vistas = new Set();
caderno.forEach((linha, i) => {
  const partes = linha.split(';').map((c) => c.trim().toLowerCase());
  const [dia, produto, qtd, valor = '', pago] = partes;
  const venda = { dia, produto, qtd: Number(qtd), valor: valor === '' ? null : Number(valor.replace(',', '.')), pago };
  const motivos = [];
  if (partes.length !== 5) motivos.push('faltam ou sobram colunas');
  else if (venda.valor === null) motivos.push('sem valor');
  else if (!Number.isFinite(venda.valor / venda.qtd)) motivos.push('número que não consegui ler');
  else if (venda.valor / venda.qtd > 200) motivos.push('preço por peça acima de 200');
  const chave = [dia, produto, qtd, valor, pago].join(';');
  if (vistas.has(chave)) motivos.push('igual a outra linha');
  vistas.add(chave);
  (motivos.length ? duvidas : limpas).push({ linha: i + 1, ...venda, motivos });
});
const soma = (l) => l.reduce((s, v) => s + (v.valor ?? 0), 0);
console.log('limpas:', limpas.length, '| soma:', soma(limpas).toFixed(2));
for (const d of duvidas) console.log(`linha ${d.linha}: ${d.motivos.join(', ')}`);
console.log('produtos:', [...new Set(limpas.map((v) => v.produto))]);
console.log('soma sem faxina:', (soma(limpas) + soma(duvidas)).toFixed(2));
```
```tela
limpas: 4 | soma: 71.70
linha 4: sem valor
linha 5: preço por peça acima de 200
linha 7: igual a outra linha
produtos: [ 'caderno', 'lápis' ]
soma sem faxina: 4083.70
```

Quatro escolhas para copiar:

- **O original não muda.** A faxina gera outra lista. Se eu errar, volto ao caderno.
- **Dúvida não é lixo.** As três linhas foram para uma lista à parte, com o motivo. Quem decide é a Dona Nair.
- **Vazio não é zero.** A caneta sem valor não custou nada? Custou; só não foi anotado. Trocar vazio por zero puxa a média para baixo.
- **Igual não é repetido.** Duas pessoas podem ter comprado dez lápis no mesmo dia. O programa aponta; não apaga.

`Caderno ` e `caderno` viraram o mesmo produto porque tiramos o espaço e as maiúsculas. Sem isso, a contagem por produto teria dois cadernos diferentes.

## O valor que falta conta uma história
Por que falta? Se o Jonas esquece de anotar quando a loja está cheia, faltam justamente os dias **bons**. Jogar fora as linhas vazias faz a loja parecer menor. Antes de apagar ou preencher, procure o padrão da falta.

## Passo a passo: receber uma planilha
1. Guarde uma cópia intocada.
2. Escreva a pergunta e o que é uma linha.
3. Conte as linhas. Bate com o que quem mandou disse?
4. Para cada coluna: tipo, unidade, menor, maior e vazios.
5. Junte nomes escritos de jeitos diferentes.
6. Separe as dúvidas, com motivo, e pergunte a quem anotou.
7. Anote cada decisão. Outra pessoa precisa conseguir refazer.

## Para fazer hoje
- [ ] Pegue uma planilha sua e escreva, em uma frase, o que é uma linha dela.
