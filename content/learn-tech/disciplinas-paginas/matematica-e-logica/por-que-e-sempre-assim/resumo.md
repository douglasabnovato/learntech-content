# Por que é sempre assim?

A fórmula n² + n + 41 dá um número primo para n = 1, 2, 3… Testaram 39 valores, e todos deram certo. Pode confiar?

```js
const menorDivisor = (x) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return x; };
let n = 1;
while (menorDivisor(n * n + n + 41) === n * n + n + 41) n++;
console.log(n, n * n + n + 41, menorDivisor(n * n + n + 41));
```
```tela
40 1681 41
```

No quadragésimo, falhou: 1.681 = 41 × 41.

## A ideia central: exemplo sugere, prova garante

Mil exemplos não provam um "sempre", a não ser que sejam todos os casos que existem, como as quatro situações do [capítulo 5](/disciplinas/matematica-e-logica/o-argumento-se-sustenta). **Um** contraexemplo derruba. Para garantir, é preciso um raciocínio que cubra todos os casos de uma vez.

| Caminho | Como começa | Bom quando |
|---|---|---|
| **direto** | suponha a condição, chegue ao resultado | a condição já dá uma conta |
| **contrapositiva** | suponha que o resultado falha, mostre que a condição falha | é mais fácil partir do fim |
| **absurdo** | suponha a condição **e** que o resultado falha, ache uma contradição | se quer provar que algo não existe |
| **indução** | prove o primeiro; prove que cada um puxa o próximo | há uma fila: n = 1, 2, 3… |
| **contraexemplo** | mostre um caso | você desconfia que é falso |

## Exemplo completo: quatro provas
Um número é **par** se é 2 × k, com k inteiro, e **ímpar** se é 2 × k + 1.

**Direto. A soma de dois ímpares é par.**
Sejam 2a + 1 e 2b + 1. A soma é 2a + 2b + 2 = 2 × (a + b + 1). É 2 vezes um inteiro: par. Valeu para *quaisquer* a e b, sem testar nenhum.

**Contrapositiva. Para todo inteiro n: se n² é par, então n é par.**
Partir de n² pede uma raiz. Vire e negue: se n é **ímpar**, n² é ímpar. Seja n = 2k + 1. Então n² = 4k² + 4k + 1 = 2 × (2k² + 2k) + 1: ímpar. Provada a virada, está provada a original.

**Absurdo. Não existe o maior número inteiro.**
Suponha que existe, e chame-o de M. M + 1 também é inteiro, e é maior. Contradição. Logo, M não existe.

**Indução. 1 + 2 + … + n = n × (n + 1) ÷ 2.**
- *Primeiro:* com n = 1, dá 1 × 2 ÷ 2 = 1. Certo.
- *Um puxa o outro:* suponha que vale para k. Some k + 1 dos dois lados: k(k + 1) ÷ 2 + (k + 1) = (k + 1)(k + 2) ÷ 2. É a mesma fórmula, com k + 1.

Como dominós: o primeiro cai, e cada um derruba o seguinte. Faltando uma das partes, a fila não cai.

## A indução dentro do programa
Um **invariante** é uma frase verdadeira a cada volta de um laço:

```js
function somar(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
    if (total !== i * (i + 1) / 2) throw new Error('invariante quebrado');
  }
  return total;
}
console.log(somar(1), somar(10), somar(1000));
```
```tela
1 55 500500
```

O teste mostrou que valeu nestas voltas. A prova diz por que vale em todas. Os dois se ajudam: a prova cobre o que não se testou, e o teste pega o que a prova esqueceu.

## Verdadeiro sem esforço
Duas provas curtas aparecem em textos de matemática:

- **Trivial:** o resultado é sempre verdadeiro, seja qual for a condição. "Se chover, 3 é ímpar."
- **Por vacuidade:** a condição nunca acontece. "Se x² < 0, então…" nos reais, qualquer fim serve. É o grupo vazio do [capítulo 6](/disciplinas/matematica-e-logica/todos-algum-nenhum).

## Cuidado com o material
Dois deslizes nas provas do material, conferidos na página:

- Para provar "se 3x − 15 é par, então x é ímpar", ele supõe x par e chega a 2 × (3a − 8) + 1. Isso é **ímpar**, e é o que a prova precisava. A última linha, porém, conclui "é par".
- Para provar por absurdo "se a × b é par, então a ou b é par", ele supõe a × b **ímpar** e a ou b par. A negação certa é a × b **par**, com a **e** b ímpares. Do jeito que está, foi provada outra frase, a volta. A prova certa: dois ímpares multiplicados dão (2a + 1)(2b + 1) = 2 × (2ab + a + b) + 1, ímpar. Contradição com "par".

O começo de toda prova por absurdo é escrever a negação com calma: **a condição vale e o resultado falha**.

## Passo a passo
1. Escreva a frase como "se… então…", com o universo.
2. Teste casos pequenos **e estranhos**: 0, 1, negativo, vazio, enorme.
3. Achou um que falha? Acabou: a frase é falsa. Conserte-a.
4. Não achou? Tente o caminho direto. Travou? Vire e negue.
5. Liste o que a prova supõe. É ali que o erro se esconde.

## Para fazer hoje
- [ ] Testei uma regra minha com 0, 1, vazio e um valor enorme.
