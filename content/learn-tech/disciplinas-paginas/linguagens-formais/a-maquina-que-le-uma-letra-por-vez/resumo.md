# A máquina que lê uma letra por vez

Você digita `3.` num campo de preço, e ele fica vermelho. Digita o `5`, e fica verde. Quem decide isso não precisa guardar o que você já escreveu. Precisa só saber **em que ponto está**. Este capítulo constrói essa máquina.

**Antes de começar:** a repetição e a tabela, de [Algoritmos, capítulo 3](/disciplinas/algoritmos/decidir-e-repetir) e [capítulo 6](/disciplinas/algoritmos/matrizes).

## A ideia central: estado é o resumo do passado
Um **autômato finito** tem cinco partes:

| Parte | No campo de preço |
|---|---|
| **alfabeto**: o que ele sabe ler | dígito (`D`) e ponto (`P`) |
| **estados**: os pontos em que pode estar | início, inteiro, ponto, decimal, erro |
| **estado inicial** | início |
| **estados finais**: onde pode terminar bem | inteiro e decimal |
| **passos**: de onde, com que letra, para onde | a tabela abaixo |

Ele lê uma letra, muda de estado e esquece a letra. No fim, uma pergunta só: parou num estado final?

Uma sequência de letras é uma **palavra**, mesmo que não queira dizer nada. A palavra sem letra nenhuma também conta: é a **vazia**. O conjunto de tudo o que ele aceita se chama **linguagem**. Ela pode ser infinita, e a tabela que a descreve é finita. Aqui, a linguagem é "números com casas decimais opcionais".

## Contas com palavras e com linguagens
A palavra vazia se escreve **ε**. Alguns livros usam λ. O **comprimento** é a quantidade de letras: |casa| = 4, e |ε| = 0.

**Concatenar** é pôr uma palavra depois da outra: `ab` com `c` dá `abc`. A ordem importa. E ε não muda nada: ε com `ab` dá `ab`.

O alfabeto se chama Σ, e **Σ\*** são **todas** as palavras que se escrevem com ele, inclusive ε. Uma linguagem é uma parte de Σ\*. Como é um conjunto, vale unir, cruzar e tirar. Com L = {a, ab} e M = {b, ε}:

| Conta | O que faz | Resultado |
|---|---|---|
| L ∪ M | está em uma ou na outra | {a, ab, b, ε} |
| L · M | uma de L e, em seguida, uma de M | {a, ab, abb} |
| M · M | duas de M | {ε, b, bb} |
| M\* | zero ou mais de M | {ε, b, bb, bbb, ...} |

O segundo resultado tem 3 palavras, e não 4: `ab` sai de dois jeitos.

**Não confunda.** ∅ é a linguagem **sem nenhuma** palavra. {ε} tem **uma**, a vazia. A diferença aparece nas contas:

- L · ∅ = ∅, porque não há com quem juntar;
- L · {ε} = L, porque juntar nada não muda;
- ∅\* = {ε}, porque repetir zero vezes sempre dá.

É como 0 e 1 na multiplicação. Conjunto vazio e conjunto que contém o vazio estão em [Matemática e Lógica, capítulo 1](/disciplinas/matematica-e-logica/quem-esta-em-cada-lista).

## Exemplo completo: 12.5, 3. e .5

| Estou em | leio dígito | leio ponto |
|---|---|---|
| início | inteiro | erro |
| **inteiro** (final) | inteiro | ponto |
| ponto | decimal | erro |
| **decimal** (final) | decimal | erro |
| erro | erro | erro |

- **`12.5`:** início → inteiro → inteiro → ponto → **decimal**. Aceita.
- **`3.`:** início → inteiro → **ponto**. Não é final: recusa. Mas ainda há saída, e um campo gentil espera antes de reclamar.
- **`.5`:** início → erro → **erro**. Do erro ninguém sai: pode avisar na hora.

A diferença entre "ainda não" e "nunca mais" está na tabela. Nenhum `if` a mais.

O código só percorre a tabela. Troque a tabela, e ele serve para outra máquina:

```js
const passos = {
  'início': { D: 'inteiro', P: 'erro' },
  inteiro: { D: 'inteiro', P: 'ponto' },
  ponto: { D: 'decimal', P: 'erro' },
  decimal: { D: 'decimal', P: 'erro' },
  erro: { D: 'erro', P: 'erro' },
};
const finais = ['inteiro', 'decimal'];
function percorre(texto) {               // só dígitos e pontos
  let agora = 'início';
  for (const c of texto) agora = passos[agora][c === '.' ? 'P' : 'D'];
  return agora;
}
const aceita = (texto) => finais.includes(percorre(texto));
console.log(['12.5', '3.', '.5'].map(aceita)); // [ true, false, false ]
```

## Fazer contas com máquinas
**O contrário.** Troque os finais: quem era vira não final, e vice-versa. A máquina passa a aceitar exatamente o que recusava. É o que a teoria chama de **complemento**. Isso só vale se **toda** letra tiver destino em **todo** estado.

**As duas ao mesmo tempo.** Uma máquina aceita textos de `0` e `1` com quantidade par de zeros. Outra aceita os que terminam em `1`. Para exigir as duas coisas, ande com um dedo em cada tabela. O estado da máquina nova é o **par** de estados:

| Estou em | leio 0 | leio 1 |
|---|---|---|
| par, não | ímpar, não | par, sim |
| ímpar, não | par, não | ímpar, sim |
| **par, sim** (final) | ímpar, não | par, sim |
| ímpar, sim | par, não | ímpar, sim |

Se bastar uma das duas, a tabela é a mesma. Só mudam os finais.

A [demonstração](/laboratorio/a-maquina-que-le-uma-letra-por-vez) lê um preço letra por letra, mostra onde ainda há saída, anda em duas máquinas de uma vez e troca os finais.

## Passo a passo
1. Escreva três textos que devem passar e três que não devem. Inclua o texto vazio.
2. Pergunte: o que preciso lembrar do que já li? Cada resposta diferente é um estado.
3. Marque o inicial e os finais.
4. Preencha a tabela inteira. Casa vazia é decisão adiada.
5. Percorra os seis textos com o dedo.
6. Só então escreva código.

## Para fazer hoje
Desenhe a tabela de algo com botões: micro-ondas, elevador ou tocador de música. Procure a casa que você não sabe preencher.
