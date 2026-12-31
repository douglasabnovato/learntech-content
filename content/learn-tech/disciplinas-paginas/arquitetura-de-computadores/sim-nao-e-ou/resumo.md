# Sim, não, e, ou

O placar tem oito luzes de aviso: tempo pedido, falta técnica, bola do time A, prorrogação… Davi criou oito variáveis. Lia usou **um byte**, com uma luz por bit, e muda qualquer uma com uma conta só. São as mesmas perguntas de sim ou não, feitas oito de cada vez.

**Para quem é.** Quem já conhece o E, o OU e o NÃO e a tabela com todos os casos, em [Da frase ao circuito](/disciplinas/logica-computacional/da-frase-ao-circuito). **Para ir mais fundo:** as portas dentro do processador, em [Um processador em cem linhas](/disciplinas/organizacao-de-computadores/um-processador-em-cem-linhas).

## A ideia central: a mesma pergunta, bit a bit
Uma **porta** recebe sins e nãos, 1 e 0, e responde com um só. Na prática são tensões: alta e baixa. As sete que têm nome:

| A | B | E (AND) | OU (OR) | NÃO E (NAND) | NÃO OU (NOR) | OU exclusivo (XOR) | iguais (XNOR) |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

A sétima é o NÃO, com uma entrada só. Duas valem decorar: **XOR** responde "são diferentes?", e **XNOR**, "são iguais?".

O processador não usa uma porta por vez. Ele põe uma ao lado da outra e compara o byte inteiro, coluna por coluna.

## Exemplo completo: oito luzes num byte
Cada luz ganha um bit. O número com só aquele bit ligado chama-se **máscara**.

| O que fazer | Conta | Por que funciona |
|---|---|---|
| ligar | `luzes OU máscara` | OU com 1 dá 1; OU com 0 não muda |
| desligar | `luzes E NÃO máscara` | E com 0 dá 0; E com 1 não muda |
| trocar | `luzes XOR máscara` | XOR com 1 inverte |
| perguntar | `luzes E máscara` | sobra só o bit que interessa |

```js
const TEMPO = 1, FALTA = 2, BOLA_A = 4, EXTRA = 8;
const ver = (n) => n.toString(2).padStart(8, '0');
let luzes = 0;
luzes |= TEMPO | BOLA_A;   console.log(ver(luzes), 'ligou tempo e bola do A');
luzes |= TEMPO;            console.log(ver(luzes), 'ligou de novo: nada muda');
luzes &= ~TEMPO;           console.log(ver(luzes), 'desligou o tempo');
luzes ^= BOLA_A;           console.log(ver(luzes), 'trocou a bola');
luzes ^= BOLA_A;           console.log(ver(luzes), 'trocou outra vez: voltou');
console.log((luzes & BOLA_A) !== 0, (luzes & FALTA) !== 0);
```
```tela
00000101 ligou tempo e bola do A
00000101 ligou de novo: nada muda
00000100 desligou o tempo
00000000 trocou a bola
00000100 trocou outra vez: voltou
true false
```

"Ligar de novo não muda" e "trocar duas vezes volta" são propriedades úteis. A primeira protege contra o botão apertado duas vezes. A segunda é um perigo: quem usa "trocar" no lugar de "ligar" depende de quantas vezes o aviso chegou.

> **Cuidado com a ordem.** Em JavaScript e em C, `luzes & 4 === 4` faz a comparação **antes**. Use parênteses: `(luzes & 4) === 4`.

## Uma porta que faz todas
Com NÃO E dá para construir as outras. Confira em todos os casos:

```js
const nand = (a, b) => (a && b ? 0 : 1);
const nao = (a) => nand(a, a);
const e = (a, b) => nao(nand(a, b));
const ou = (a, b) => nand(nao(a), nao(b));
const xor = (a, b) => { const m = nand(a, b); return nand(nand(a, m), nand(b, m)); };
let certos = 0;
for (const a of [0, 1]) for (const b of [0, 1]) {
  if (e(a, b) === (a & b) && ou(a, b) === (a | b) && xor(a, b) === (a ^ b)) certos++;
}
console.log(`${certos} de 4 casos certos`);
```
```tela
4 de 4 casos certos
```

Para uma fábrica, isso vale ouro: uma peça só, repetida. Com a NÃO OU também funciona.

## A porta como torneira
Ligue num E um sinal que pisca e uma chave. Chave em 1: o pisca passa. Chave em 0: não passa nada. A porta virou uma **torneira**.

O circuito do laboratório junta duas. O pisca (o relógio) e a chave A entram num NÃO E. O resultado e a chave B entram num NÃO OU. Quando a luz pisca?

```js
const nor = (a, b) => (a || b ? 0 : 1);
for (const A of [0, 1]) for (const B of [0, 1]) {
  const luz = [0, 1, 0, 1].map((relogio) => nor(nand(A, relogio), B)).join('');
  console.log(`A=${A} B=${B}  luz: ${luz}`);
}
```
```tela
A=0 B=0  luz: 0000
A=0 B=1  luz: 0000
A=1 B=0  luz: 0101
A=1 B=1  luz: 0000
```

Só com A ligada **e** B desligada. A é a torneira. B é o "cala a boca": ligada, apaga tudo. É assim que um pedaço do computador é posto para dormir.

## Passo a passo: guardar vários sins e nãos num número
1. Dê a cada pergunta uma potência de 2 e um **nome** no código.
2. Escreva as quatro contas em funções: ligar, desligar, trocar, perguntar.
3. Prefira ligar e desligar. Use trocar só quando o clique é a informação.
4. Nunca mude o valor de um bit que já está gravado em algum lugar.
5. São poucas perguntas, e o espaço não importa? Use campos com nome. É mais fácil de ler.

## Para fazer hoje
- [ ] Ache um "ligar e desligar" num aplicativo seu. Clique duas vezes rápido. Ele terminou como você esperava?
