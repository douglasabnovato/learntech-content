# Quem está em cada lista: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O UNION que tira linhas sem avisar
No banco PostgreSQL, `UNION` junta o resultado de duas consultas e tira as linhas repetidas. Com `UNION ALL`, elas ficam. O mesmo vale para a interseção e para a diferença.

**O que fazer:** antes de somar valores de duas consultas, decida se uma linha igual é repetição ou é outra venda. Com `UNION`, uma de duas vendas iguais desaparece; para somar valores, use `UNION ALL`.

**Fonte:** [PostgreSQL, juntar consultas (em inglês)](https://www.postgresql.org/docs/current/queries-union.html)
## 2. Os círculos já vêm na linguagem
O `Set` do JavaScript guarda cada valor uma vez só. A página da MDN mostra seus métodos ao lado do símbolo da matemática: `union` é ∪, `intersection` é ∩.

**O que fazer:** para comparar duas listas de códigos, transforme cada uma em `Set` e peça a diferença. Confira antes se o ambiente que você usa já tem esses métodos.

**Fonte:** [MDN, Set (em inglês)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
## 3. O convite em dobro
**Exemplo nosso, inventado:** a lista da escola e a da igreja foram coladas numa planilha. Quem estava nas duas recebeu duas mensagens, e muita gente reclamou. Faltou a união.

**O que fazer:** escolha o que identifica a pessoa, como o telefone só com números, e tire as repetições antes de mandar.
