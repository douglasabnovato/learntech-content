# Jogar metade fora

As caixas do depósito ficam numa prateleira comprida, da que vence primeiro à que vence por último. "Onde começam as que vencem depois de março?" Renan vai da primeira em diante. Dalva abre no meio, olha a data e já sabe que lado ignorar.

**Para quem é.** Quem procura muitas vezes na mesma lista. **Para ir mais fundo:** a busca pelo valor exato e o erro do `<`, em [Escolher pela conta](/biblioteca/algoritmos-parte-1); e o começo de [Árvores](/disciplinas/estrutura-de-dados-1/arvores), que compara as duas pesquisas.

## A ideia central: uma pergunta que elimina metade
Se a prateleira está **em ordem**, uma olhada no meio diz em que metade está a resposta. A outra metade sai de cena inteira, sem ser vista. De mil caixas, restam 500, 250, 125… Dez olhadas bastam.

Sem ordem, a olhada do meio não diz nada sobre os vizinhos. A ordem é o que se paga antes para procurar barato depois.

## Exemplo completo: a primeira que serve
Procurar um valor exato é só um dos usos. No trabalho, a pergunta mais comum é outra: **onde fica a fronteira?** A primeira caixa que vence no dia 90 ou depois, por exemplo. Os números são dias até vencer:

```js
const prateleira = [3, 10, 10, 25, 60, 88, 91, 91, 120, 200];
function primeiraQueServe(quantas, serve) {
  let ini = 0, fim = quantas, olhadas = 0;
  while (ini < fim) {
    const meio = Math.floor((ini + fim) / 2);
    olhadas++;
    if (serve(meio)) fim = meio;
    else ini = meio + 1;
  }
  return { posicao: ini, olhadas };
}
console.log(primeiraQueServe(10, (i) => prateleira[i] >= 90));
console.log(primeiraQueServe(10, (i) => prateleira[i] >= 500));
```
```tela
{ posicao: 6, olhadas: 4 }
{ posicao: 10, olhadas: 3 }
```

A posição 6 é o primeiro 91, e não o segundo. E, quando nenhuma serve, a resposta é 10, uma casa **depois** da última. Isso é útil: é também o lugar onde uma caixa nova entraria.

**Por que está certo?** Uma frase vale em toda volta: *tudo antes de `ini` não serve; de `fim` em diante, tudo serve*. No começo, as duas partes estão vazias. Cada olhada aumenta uma delas. Quando `ini` encontra `fim`, a fronteira apareceu.

A função nem recebe a lista. Ela só precisa de uma pergunta que responda "não, não, não, sim, sim, sim". Dá para achar a fronteira em qualquer coisa assim: versões de um programa, preços, tamanhos de fonte.

## Quantas olhadas?
```js
for (const n of [10, 1000, 1_000_000, 1_000_000_000]) {
  let pior = 0;
  for (const alvo of [0, 1, Math.floor(n / 3), n - 1, n]) {
    pior = Math.max(pior, primeiraQueServe(n, (i) => i >= alvo).olhadas);
  }
  console.log(n.toLocaleString('pt-BR'), pior);
}
```
```tela
10 4
1.000 10
1.000.000 20
1.000.000.000 30
```

Mil vezes mais caixas, dez olhadas a mais. É o crescimento log n.

## Dividir não basta: é preciso jogar fora
Esta versão também corta ao meio. O que ela tem de errado?

```js
let visitas = 0;
function procurarNosDois(lista, alvo, ini, fim) {
  visitas++;
  if (ini === fim) return lista[ini] === alvo;
  const meio = Math.floor((ini + fim) / 2);
  return procurarNosDois(lista, alvo, ini, meio) || procurarNosDois(lista, alvo, meio + 1, fim);
}
const mil = Array.from({ length: 1000 }, (_, i) => i);
console.log(procurarNosDois(mil, -1, 0, 999), visitas);
```
```tela
false 1999
```

Ela nunca compara com o valor do meio e, por isso, precisa olhar **os dois lados**. São 1.999 chamadas para mil itens: pior do que ir da primeira em diante. Nem usa o fato de a lista estar em ordem.

## Quanto custa uma recursão
Desenhe os níveis. Cada nível tem as chamadas do mesmo tamanho:

| A função faz | Chamadas por nível | Total |
|---|---|---|
| 1 passo e chama **uma** metade | 1, 1, 1, … | log n |
| 1 passo e chama **as duas** | 1, 2, 4, …, n | cerca de 2n |
| **n** passos e chama as duas | cada nível soma n, em log n níveis | n log n |
| **n** passos e chama uma | n + n/2 + n/4 + … | menos de 2n |

A primeira linha é a busca. A segunda, a versão errada. A terceira aparece no [capítulo 6](/disciplinas/algoritmos-e-complexidade/por-em-ordem-em-pedacos), para ordenar. Existe um teorema, chamado de **mestre**, que dá esses resultados por fórmula. O desenho dos níveis explica de onde eles vêm.

## Passo a passo: usar a busca da fronteira
1. A lista está em ordem pelo **mesmo** campo que você procura?
2. Escreva a pergunta que responde "não" no começo e "sim" no fim.
3. Diga o que devolver quando nenhum serve.
4. Use `ini < fim`, com `fim` uma casa depois do último.
5. Para cada lado, a parte que sobra diminui? Senão, o laço não acaba.
6. Teste: vazia, um item, todos servem, nenhum serve, repetidos.
7. Compare com a busca da primeira em diante, em muitos casos.

## Para fazer hoje
- [ ] Peça a alguém um número de 1 a 100 e ache em até 7 perguntas.
