# A promoção funcionou?

A Dona Nair pôs um expositor de canetas ao lado do caixa. Na primeira semana, as vendas de canetas subiram. "Funcionou!" Na segunda, caíram. "Parou de funcionar!" A Selma propôs: "E se a gente sorteasse em que dias ele fica?" Promoção, expositor ou preço novo: a dúvida é a mesma.

**Para quem é.** Quem mudou algo e quer saber se fez diferença. **Para ir mais fundo:** o teste que dá positivo por engano, em [O teste deu positivo](/disciplinas/probabilidade/o-teste-deu-positivo).

## A ideia central: imaginar que não fez nada
Para saber se algo funcionou, supõe-se o contrário: o expositor **não muda nada**, e a diferença que se vê é obra do acaso. É a **hipótese nula**. Aí se pergunta: num mundo assim, uma diferença deste tamanho seria comum ou rara?

- **Comum:** os dados não bastam para dizer que funcionou.
- **Rara:** ou aconteceu algo raro, ou a suposição está errada.

O **valor-p** é essa raridade: a chance de ver uma diferença igual ou maior, **se** nada tivesse efeito.

## Exemplo completo: embaralhar os dias
Em 24 dias, um sorteio escolheu 12 com o expositor e 12 sem. Se ele não faz nada, a etiqueta "com" ou "sem" é só um nome, e podemos **embaralhar** as etiquetas:

```js
function sorteador(semente) {
  return () => {
    semente = (semente + 0x6D2B79F5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const acaso = sorteador(7);
const com = [14, 18, 11, 20, 16, 13, 19, 15, 17, 12, 21, 16];
const sem = [12, 15, 10, 13, 17, 11, 14, 9, 13, 16, 12, 14];
const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const diferenca = (a, b) => media(a) - media(b);
function embaralhado(a, b, vezes = 10000) {
  const todos = [...a, ...b], vista = Math.abs(diferenca(a, b));
  let iguais = 0;
  for (let v = 0; v < vezes; v++) {
    for (let i = todos.length - 1; i > 0; i--) { const j = Math.floor(acaso() * (i + 1)); [todos[i], todos[j]] = [todos[j], todos[i]]; }
    if (Math.abs(diferenca(todos.slice(0, a.length), todos.slice(a.length))) >= vista - 1e-9) iguais++;
  }
  return (iguais + 1) / (vezes + 1);
}
console.log('com:', media(com), '| sem:', media(sem), '| diferença:', diferenca(com, sem));
console.log('valor-p:', embaralhado(com, sem).toFixed(3));
```
```tela
com: 16 | sem: 13 | diferença: 3
valor-p: 0.019
```

Num mundo em que o expositor não faz nada, uma diferença de 3 canetas por dia **ou mais**, para qualquer lado, aparece em perto de 2 a cada 100 vezes. É raro. A Dona Nair pode apostar que ele ajuda.

Este é o **teste de permutação**. Ele não pede fórmula nem curva do sino. O teste mais famoso para duas médias, o **teste t**, responde quase à mesma pergunta por uma conta.

## Quanto, e não só se
"Funciona" não basta. Funciona **quanto**? O intervalo da diferença responde:

```js
const variancia = (v) => { const m = media(v); return v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1); };
const ep = Math.sqrt(variancia(com) / com.length + variancia(sem) / sem.length);
const d = diferenca(com, sem);
console.log(`entre ${(d - 2.07 * ep).toFixed(1)} e ${(d + 2.07 * ep).toFixed(1)} canetas a mais por dia`);
```
```tela
entre 0.6 e 5.4 canetas a mais por dia
```

O 2,07 vem da tabela t, para dois grupos de 12 dias. Se cada caneta deixa 1 real, são de 60 centavos a uns 5 reais e 40 por dia. Paga o expositor? Essa é a conta que decide.

## O que o valor-p não é
- **Não é a chance de a hipótese nula ser verdadeira.** Ele é calculado **supondo** que ela é.
- **0,05 não é mágico.** É [uma convenção](https://en.wikipedia.org/wiki/Misuse_of_p-values). Entre 0,049 e 0,051 não há diferença que importe.
- **p grande não prova que não há efeito.** Pode ser pouca gente medida.
- **p pequeno não quer dizer efeito grande.** Com um milhão de visitas, uma diferença ridícula fica "significativa".

## Dois jeitos de errar
| \ | O expositor não faz nada | O expositor ajuda |
|---|---|---|
| **digo que ajuda** | alarme falso | acerto |
| **digo que não sei** | acerto | efeito perdido |

Exigir p menor reduz o alarme falso e aumenta o efeito perdido. Só **mais dados**, ou dados que balancem menos, reduzem os dois.

## Quem testa tudo sempre acha algo
Teste 20 mudanças que não fazem nada, independentes entre si, cada uma com 5% de alarme falso:

```js
for (const n of [1, 5, 20]) console.log(`${n} teste(s): ${(100 * (1 - 0.95 ** n)).toFixed(0)}% de chance de pelo menos um alarme falso`);
```
```tela
1 teste(s): 5% de chance de pelo menos um alarme falso
5 teste(s): 23% de chance de pelo menos um alarme falso
20 teste(s): 64% de chance de pelo menos um alarme falso
```

É o problema das [comparações múltiplas](https://en.wikipedia.org/wiki/Multiple_comparisons_problem). Por isso, escolha **antes** a pergunta, a medida e o número de dias. Se testar vinte, conte que testou vinte.

E não espie todo dia para parar quando "der certo". Quem para na hora boa transforma o acaso em resultado.

## Passo a passo: um experimento de balcão
1. Escreva a mudança e a **única** medida que decide.
2. Diga que diferença valeria a pena.
3. Escolha o número de dias antes de começar.
4. Sorteie os dias.
5. Não mude mais nada enquanto isso.
6. Calcule a diferença, o intervalo e o valor-p.
7. Decida pelo tamanho e pelo custo, e não só pelo p.
8. Guarde também o que não funcionou.

## Para fazer hoje
- [ ] Escolha uma mudança pequena no seu trabalho. Escreva a medida que decidiria se ela serviu.
