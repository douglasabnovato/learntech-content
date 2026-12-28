# Caixa dentro de caixa

Chegou uma doação grande: uma caixa com latas e mais duas caixas, e dentro de uma delas, outra. "Quanto pesa a comida?" Renan começou a escrever um laço para a caixa, outro para as caixas de dentro… e parou. Quantos laços? Ninguém sabe quantas caixas vêm dentro.

**Para quem é.** Quem acha estranho uma função chamar a si mesma. **Para ir mais fundo:** a pilha de chamadas e mais exemplos, em [Recursividade](/disciplinas/estrutura-de-dados-1/recursividade).

## A ideia central: o mesmo problema, menor
Para pesar uma caixa: some as latas que estão nela e, para cada caixa de dentro, **faça a mesma coisa**. A caixa de dentro é o mesmo problema, só que menor. Uma hora, chega-se a uma caixa que só tem latas.

Isso se chama **recursão**. Três leis:

1. Há um caso que se responde **na hora**: o caso base.
2. Cada chamada chega **mais perto** dele.
3. A função chama **a si mesma**, com o problema menor.

## Exemplo completo: o peso da doação
```js
const doacao = {
  latas: [2, 3],
  caixas: [
    { latas: [5], caixas: [{ latas: [1, 1], caixas: [] }] },
    { latas: [4], caixas: [] },
  ],
};
function peso(caixa) {
  let total = 0;
  for (const kg of caixa.latas) total += kg;
  for (const dentro of caixa.caixas) total += peso(dentro);
  return total;
}
console.log(peso(doacao));
```
```tela
16
```

Onde está o caso base? Não há um `if`, mas ele existe: a caixa sem caixas dentro. O segundo laço dá zero voltas, e a função responde.

Não siga cada chamada na cabeça. **Confie que `peso(dentro)` responde certo** e confira só o seu nível: somei as latas daqui e o peso de cada caixa daqui? Então está certo. É o mesmo raciocínio da indução.

## O que o computador faz: empilha
Enquanto a caixa de dentro não responde, a de fora **espera**, com o total parcial guardado. As que esperam formam uma pilha. Vamos vê-la:

```js
function mostrar(caixa, nivel = 1) {
  console.log(`${'  '.repeat(nivel - 1)}abre, nível ${nivel}`);
  let fundo = nivel;
  for (const dentro of caixa.caixas) fundo = Math.max(fundo, mostrar(dentro, nivel + 1));
  return fundo;
}
console.log('mais fundo:', mostrar(doacao));
```
```tela
abre, nível 1
  abre, nível 2
    abre, nível 3
  abre, nível 2
mais fundo: 3
```

São quatro caixas, mas a pilha nunca passou de três. **O tempo depende do total de chamadas. A memória, da profundidade.**

E a pilha tem fim:

```js
const contar = (n) => (n === 0 ? 0 : 1 + contar(n - 1));
console.log(contar(1000));
try { contar(1_000_000); } catch (erro) { console.log(erro.name); }
```
```tela
1000
RangeError
```

## Trocar por um laço
Toda recursão pode virar laço, com uma pilha feita por você:

```js
function pesoComLaco(caixa) {
  const abrir = [caixa];
  let total = 0;
  while (abrir.length > 0) {
    const atual = abrir.pop();
    for (const kg of atual.latas) total += kg;
    abrir.push(...atual.caixas);
  }
  return total;
}
console.log(pesoComLaco(doacao));
```
```tela
16
```

A pilha agora é uma lista comum, que cresce até a memória acabar.

**E a chamada no fim?** Quando a última coisa que a função faz é chamar a si mesma, sem conta nenhuma depois, a chamada é **de cauda**. Algumas linguagens reaproveitam o espaço, e a pilha não cresce. O Node.js e o Python **não** fazem isso: neles, escreva o laço.

## Duas chamadas de uma vez
Mover uma pilha de caixas de um canto para outro, uma por vez, usando um terceiro canto e sem pôr a maior sobre a menor, é o jogo da **Torre de Hanói**:

```js
function mover(n, de, para, apoio) {
  if (n === 0) return 0;
  return mover(n - 1, de, apoio, para) + 1 + mover(n - 1, apoio, para, de);
}
console.log([1, 2, 3, 10, 20].map((n) => mover(n, 'A', 'C', 'B')));
```
```tela
[ 1, 3, 7, 1023, 1048575 ]
```

São 2ⁿ − 1 movimentos. Aqui não há desperdício: é o mínimo possível. Já em outros casos, duas chamadas **repetem contas**, e o remédio é [guardar as respostas](/biblioteca/algoritmos-parte-2).

A chamada também pode ser **indireta**: A chama B, e B chama A. E pode ser **aninhada**, quando o argumento é outra chamada. A função de Ackermann é o exemplo clássico, e cresce mais do que qualquer torre de potências de altura fixa.

## Passo a passo: escrever uma recursão
1. Diga em uma frase o que a função devolve.
2. Qual entrada se responde na hora?
3. O que fica menor a cada chamada? Pode **pular** o caso base?
4. Suponha que a chamada menor está certa. Como usar a resposta dela?
5. Teste o caso base, o seguinte e um de dois níveis.
6. Qual é a maior profundidade possível? Passou de alguns milhares, use laço.
7. As chamadas se repetem com os mesmos valores? Guarde.

## Para fazer hoje
- [ ] Ache algo que tenha partes iguais ao todo: pastas, comentários com respostas, uma receita dentro de outra.
