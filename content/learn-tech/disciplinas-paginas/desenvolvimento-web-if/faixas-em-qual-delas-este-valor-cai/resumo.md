# Faixas: em qual delas este valor cai?

**Antes de começar:** `if`, comparação e listas estão em [JavaScript](/fundamentos-da-web/javascript). O passo a passo de um programa está em [Linguagens de programação e algoritmos](/fundamentos-da-web/linguagens-e-algoritmos).

## O capítulo em cinco linhas
- Muita regra do dia a dia é uma faixa: idade, frete, imposto, nota, prazo.
- Uma fila de `if` funciona, mas esconde buracos entre uma faixa e outra.
- Uma tabela de "a partir de" não deixa buraco e muda sem mexer no código.
- Os erros moram na fronteira: teste o começo de cada faixa e o vizinho de baixo.
- Data tem regra própria: nem todo mês tem 30 dias.

## O ponto de partida
Três exercícios da época: a categoria de uma pessoa pela idade, a quinzena de uma data e a troca de dois valores. O primeiro tinha seis blocos de `if`. Aqui, o mesmo jeito de escrever, com os grupos de uma colônia de férias inventada:

```js
if (idade >= 4 && idade <= 6) { document.write("Grupo Broto"); }
if (idade >= 7 && idade <= 9) { document.write("Grupo Folha"); }
```

Para idades inteiras, está certo. Agora procure os limites: 6 aparece aqui, 7 ali. São **dois números para dizer uma fronteira só**. Se alguém mudar um e esquecer o outro, abre um buraco, e o programa não escreve nada. E com números quebrados o buraco já existe: 6,5 não é "até 6" nem "a partir de 7". O programa da época escapava porque o `parseInt` corta a parte decimal.

## A tabela de "a partir de"
Cada faixa diz só onde **começa**. Ela termina onde a próxima começa, e então não há buraco possível:

| A partir de | Grupo |
|---|---|
| 4 | Broto |
| 7 | Folha |
| 10 | Galho |
| 13 | Tronco |
| 16 | Copa |

```js
const GRUPOS = [[4, "Broto"], [7, "Folha"], [10, "Galho"], [13, "Tronco"], [16, "Copa"]];

function faixa(tabela, valor) {
  if (!Number.isFinite(valor)) return null;
  return tabela.findLast(([inicio]) => valor >= inicio)?.[1] ?? null;
}
```

[`findLast`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast) procura de trás para a frente e para na primeira que servir. **Acompanhe com 11:** 11 ≥ 16? Não. 11 ≥ 13? Não. 11 ≥ 10? Sim: Galho.

E com 3? Nenhuma serve, e o resultado é `null`. Isso não é erro da função: é a resposta "não há faixa". Quem chamou decide a mensagem.

A função não sabe nada de colônia de férias. A mesma serve para frete:

```js
const FRETE = [[0, 25], [100, 15], [200, 0]];
faixa(FRETE, 199.99); // 15
faixa(FRETE, 200);    // 0
```

**Um cuidado:** a tabela precisa estar em ordem. Se ela vem de um cadastro, ordene antes.

## Exemplo completo: a quinzena
O programa recebe dia e mês e responde "Segunda quinzena de agosto". O da época aceitava dias de 1 a 30.

**1. Procure o que ele erra.**

| Entrada | O da época | O certo |
|---|---|---|
| 31 de janeiro | "Dia inválido" | segunda quinzena de janeiro |
| 30 de fevereiro | "Segunda quinzena de fevereiro" | esse dia não existe |
| 15 de março | primeira | primeira |
| 16 de março | segunda | segunda |

Recusar um dia que existe e aceitar um que não existe: os dois lados do mesmo engano, "todo mês tem 30 dias".

**2. Quantos dias tem o mês?** Depende do ano, por causa de fevereiro:

```js
const bissexto = (ano) => (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
const diasNoMes = (mes, ano) => (mes === 2 ? (bissexto(ano) ? 29 : 28) : [4, 6, 9, 11].includes(mes) ? 30 : 31);
```

2028 é bissexto. 2100 não: divide por 100. 2000 foi: divide por 400.

**3. Os doze `if` do mês viram uma lista.** O mês 3 está na posição 2, porque a lista começa em 0:

```js
const MESES = "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" ");
MESES[mes - 1];
```

**4. A função inteira.** Primeiro as recusas, cada uma com a sua frase. A resposta fica no fim, sem `if` dentro de `if`:

```js
function quinzena(dia, mes, ano) {
  if (![dia, mes, ano].every(Number.isInteger)) return "Escreva dia, mês e ano com números.";
  if (mes < 1 || mes > 12) return "O mês vai de 1 a 12.";
  const ultimo = diasNoMes(mes, ano);
  if (dia < 1 || dia > ultimo) return `Em ${MESES[mes - 1]} de ${ano}, o dia vai de 1 a ${ultimo}.`;
  return `${dia <= 15 ? "Primeira" : "Segunda"} quinzena de ${MESES[mes - 1]}`;
}
```

A mensagem diz **o que vale**, e não só "inválido".

## Testar a fronteira
Testar 5, 8 e 11 anos passa em quase qualquer programa errado. O erro está no número onde a resposta muda. Para cada começo de faixa, teste ele e o anterior:

```js
const fronteiras = (tabela) => tabela.flatMap(([inicio]) => [inicio - 1, inicio]);
fronteiras(GRUPOS); // 3, 4, 6, 7, 9, 10, 12, 13, 15, 16
```

Dez testes, e nenhum erro de `>` no lugar de `>=` escapa. Junte os esquisitos: vazio, texto, negativo e 200.

## A troca
O terceiro exercício trocava dois valores com uma variável de apoio. É como trocar o conteúdo de dois copos: precisa de um terceiro.

```js
let apoio = a;
a = b;
b = apoio;
```

Sem o apoio, `a = b; b = a` deixa os dois iguais: o valor de `a` se perdeu na primeira linha. Hoje se escreve `[a, b] = [b, a]`, que monta a lista **antes** de guardar.

## Onde isso aparece no trabalho
- **Loja:** frete por valor, desconto por quantidade.
- **Escola:** conceito pela nota, situação pela frequência.
- **Pessoal e fiscal:** faixas de desconto que mudam todo ano. Numa tabela com data, muda-se o dado, e não o programa.
- **Relatórios:** agrupar por idade ou por quinzena de pagamento.

## O programa inteiro, para copiar
Funciona numa página e também no Node. As funções ficam em `Faixas`: `Faixas.quinzena(31, 1, 2027)`, por exemplo.

### faixas.js
```js
// Uma faixa é "a partir de". A tabela fica em ordem, e a última que couber ganha.
globalThis.Faixas = (() => {
  function faixa(tabela, valor) {
    if (!Number.isFinite(valor)) return null;
    return tabela.findLast(([inicio]) => valor >= inicio)?.[1] ?? null;
  }

  const GRUPOS = [[4, "Broto"], [7, "Folha"], [10, "Galho"], [13, "Tronco"], [16, "Copa"]];
  function grupo(idade) {
    if (!Number.isInteger(idade) || idade < 0 || idade > 120) return "Idade inválida";
    return faixa(GRUPOS, idade) ?? "Sem grupo: a partir de 4 anos";
  }

  const MESES = "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" ");
  const bissexto = (ano) => (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
  const diasNoMes = (mes, ano) => (mes === 2 ? (bissexto(ano) ? 29 : 28) : [4, 6, 9, 11].includes(mes) ? 30 : 31);

  function quinzena(dia, mes, ano) {
    if (![dia, mes, ano].every(Number.isInteger)) return "Escreva dia, mês e ano com números.";
    if (mes < 1 || mes > 12) return "O mês vai de 1 a 12.";
    const ultimo = diasNoMes(mes, ano);
    if (dia < 1 || dia > ultimo) return `Em ${MESES[mes - 1]} de ${ano}, o dia vai de 1 a ${ultimo}.`;
    return `${dia <= 15 ? "Primeira" : "Segunda"} quinzena de ${MESES[mes - 1]}`;
  }

  // Os valores que mais acham erro: o começo de cada faixa e o vizinho de baixo.
  const fronteiras = (tabela) => tabela.flatMap(([inicio]) => [inicio - 1, inicio]);

  return { faixa, GRUPOS, grupo, bissexto, diasNoMes, quinzena, fronteiras };
})();
```

## Para conferir se entendeu
- [ ] Sei por que a tabela só guarda o começo.
- [ ] Testei os dois lados de cada fronteira.
- [ ] Meu programa aceita 31 de janeiro e recusa 30 de fevereiro.
