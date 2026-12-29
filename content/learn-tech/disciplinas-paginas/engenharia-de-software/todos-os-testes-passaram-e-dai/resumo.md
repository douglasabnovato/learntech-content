# Todos os testes passaram. E daí?

Troque de propósito um sinal no código e rode os testes. Todos continuam verdes? Se o defeito que **você** pôs não foi notado, os que ninguém pôs também não serão. Este capítulo ensina a escolher casos e a testar os testes.

**Antes de começar:** a beirada e o caso comum, em [Testar para achar o erro](/disciplinas/engenharia-de-software-ads/testar-para-achar-o-erro).

## A ideia central: poucos casos, bem escolhidos
Não dá para tentar tudo. Três perguntas ajudam:

1. Que valores o programa trata **do mesmo jeito**? Basta um de cada grupo.
2. Onde um grupo vira outro? Teste os dois lados.
3. Que **combinações** podem brigar?

## Exemplo completo: a multa da ferramenta
A regra: até 2 dias, nada. Depois, 2 reais por dia, até o teto de 20. Associado paga metade.

```js
(dias, socio) => {
  if (dias <= 2) return 0;
  let valor = dias * 2;
  if (dias > 10) valor = 20;
  return socio ? valor / 2 : valor;
}
```

Três testes parecem bons: 0 dias → 0; 5 dias → 10; 20 dias, associado → 10. Todas as linhas são executadas.

Agora o programa estraga o código, uma troca por vez, e roda os testes. Cada versão estragada é um **mutante**.

| Troca | Os três testes percebem? |
|---|---|
| `<= 2` → `< 2` | **não** |
| `* 2` → `* 3` | sim |
| `> 10` → `>= 10` | **não** |
| `= 20` → `= 21` | sim |
| `/ 2` → `/ 1` | sim |

Dois passaram. Acrescente as beiradas: 2 dias → 0, 3 → 6, 11 → 20. O primeiro é pego.

O outro continua vivo, e nenhum teste o pegará. Com 10 dias, 10 × 2 já é 20: as duas versões dão sempre o mesmo. É um mutante **equivalente**. Ele ainda ensina: o `if` podia ser um `Math.min`.

Repare: passar por todas as linhas não garantiu nada. Há [ferramentas](https://stryker-mutator.io/docs/) que fazem essas trocas sozinhas.

A [demonstração](/laboratorio/todos-os-testes-passaram-e-dai) estraga a multa cinco vezes, mostra que caso percebe cada troca e monta nove casos que cobrem todos os pares.

## Quando são muitas combinações
Três navegadores, três sistemas, três idiomas: 27 casos. Mas muitos defeitos aparecem com **duas** opções juntas. Então basta que cada par apareça em algum caso.

| Situação | Todas | Em pares |
|---|---|---|
| 3 opções de 3 valores | 27 | 10 |
| 4 opções de 3 valores | 81 | **9** |

O nosso programa escolhe um caso por vez, sempre o que cobre mais pares novos. Não garante o mínimo: para 3 opções de 3 valores, 9 bastariam. O [NIST](https://csrc.nist.gov/projects/automated-combinatorial-testing-for-software) estuda o assunto e registra falhas que dependem de 1 a 6 opções. Pares são um começo, e não uma garantia.

## Passo a passo: montar os casos
1. Escreva a regra numa tabela: condição e resultado.
2. Um caso por linha da tabela.
3. As beiradas: o valor, um a menos, um a mais.
4. O estranho: vazio, negativo, texto no lugar de número.
5. Muitas opções? Em pares, e à mão os que você sabe que importam.
6. Estrague o código em três lugares. Os testes reclamam?

## Para fazer hoje
Troque um `<` por `<=` no seu projeto e rode os testes. Ficou verde? Você achou o próximo teste a escrever.
