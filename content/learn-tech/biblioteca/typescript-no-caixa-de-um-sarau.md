# TypeScript no caixa de um sarau: o aviso que chega antes do erro

**O que é.** O que os tipos resolvem e o que não resolvem, com o caixa de um evento pequeno: dinheiro, Pix e, depois, cartão.

**Para quem.** Quem já escreve JavaScript.

**O que foi lido.** Os exemplos e desafios de TypeScript de um bootcamp fullstack gratuito: tipos, funções, enumerações e o que fazer com o que pode faltar. Nenhum exemplo foi copiado: o caixa e os exercícios são nossos.

## A ideia central: diga a verdade sobre os dados
O TypeScript não conserta o programa. Ele **avisa antes de rodar** que duas partes não combinam. E o aviso só vale se os tipos disserem a verdade:

| Escreveu | O que acontece |
|---|---|
| `any` | desliga os avisos. Evite |
| `unknown` | aceita tudo, mas obriga a conferir antes de usar |
| `valor!` | "confie em mim, existe". Se não existir, o programa quebra quando usar o valor |
| `if (valor !== undefined)` | confere de verdade |

Tudo aqui supõe o modo `strict` ligado no `tsconfig.json`. Sem ele, vários destes avisos somem.

## Exemplo completo: o caixa
O pagamento é em dinheiro, com troco, ou por Pix, com um código. Um tipo descreve as duas formas:

```ts
type Pagamento =
  | { forma: 'dinheiro'; recebidoCentavos: number }
  | { forma: 'pix'; codigo: string };

type Venda = { itens: { nome: string; centavos: number }[]; pagamento: Pagamento };

function total(venda: Venda): number {
  return venda.itens.reduce((soma, item) => soma + item.centavos, 0);
}

function recibo(venda: Venda): string {
  const valor = total(venda);
  switch (venda.pagamento.forma) {
    case 'dinheiro': {
      const troco = venda.pagamento.recebidoCentavos - valor;
      if (troco < 0) throw new Error(`Faltam ${-troco} centavos`);
      return `Total ${valor}, troco ${troco}`;
    }
    case 'pix':
      return `Total ${valor}, Pix ${venda.pagamento.codigo}`;
  }
}
```

Dentro do caso `'dinheiro'`, o TypeScript sabe que existe `recebidoCentavos`. No caso `'pix'`, ele não deixa você usar esse campo. O nome disso é **união discriminada**: um campo em comum, aqui `forma`, diz qual das formas você tem na mão. O [manual do TypeScript](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) mostra outros casos.

## O tipo não existe quando o programa roda
O TypeScript confere e depois some: o que roda é JavaScript. Uma resposta da internet pode vir diferente do combinado, e nenhum tipo impede. Receba como `unknown` e confira:

```ts
function lerPreco(dado: unknown): number {
  if (typeof dado === 'object' && dado !== null && 'centavos' in dado
      && typeof dado.centavos === 'number') return dado.centavos;
  throw new Error('Preço inválido');
}
```

## Antes de entrar num curso patrocinado
Um curso gratuito pago por uma empresa pode ter seleção no fim. Leia o edital: prazo, critério e uso dos seus dados. E guarde **um projeto seu**, porque exercícios iguais aos de toda a turma não destacam ninguém.

## Exercícios resolvidos
### 1. Café de 500 centavos, bolo de 800, e a pessoa paga com 2.000 em dinheiro. O que `recibo` devolve? E se pagar com 1.000?

<details>
<summary>Resposta do exercício 1</summary>

`Total 1300, troco 700`. Com 1.000, a função para com o erro `Faltam 300 centavos`.

</details>

### 2. Por que guardar centavos, e não reais?

<details>
<summary>Resposta do exercício 2</summary>

Porque `0.1 + 0.2` dá `0.30000000000000004`. Com inteiros, `10 + 20` dá 30. Divida por 100 só na hora de mostrar.

</details>

### 3. Isto compila? E o que acontece ao rodar?

```ts
const preco: any = '5';
console.log(preco.toFixed(2));
```

<details>
<summary>Resposta do exercício 3</summary>

Compila e **quebra ao rodar**: texto não tem `toFixed`. Com `unknown` no lugar de `any`, nem compila, e o erro aparece no editor.

</details>

### 4. `avisar(0)` devolve o quê? Conserte.

```ts
function avisar(estoque?: number): string {
  if (estoque) return `${estoque} no estoque`;
  return 'não informado';
}
```

<details>
<summary>Resposta do exercício 4</summary>

`não informado`, e está errado: zero é uma informação. O `if (estoque)` trata o 0 como ausência, e o TypeScript não avisa. Pergunte o que você quer saber:

```ts
function avisarCerto(estoque?: number): string {
  if (estoque !== undefined) return `${estoque} no estoque`;
  return 'não informado';
}
```

</details>

### 5. O que há de errado neste `!`?

```ts
function primeiroCaro(precos: number[]): string {
  return precos.find((p) => p > 1000)!.toFixed(0);
}
```

<details>
<summary>Resposta do exercício 5</summary>

`find` devolve `undefined` quando nada serve. O `!` cala o aviso, e `primeiroCaro([500, 800])` quebra ao rodar. Trate o caso:

```ts
function primeiroCaroCerto(precos: number[]): string {
  const achado = precos.find((p) => p > 1000);
  return achado === undefined ? 'nenhum' : achado.toFixed(0);
}
```

</details>

### 6. O sarau passou a aceitar cartão, com parcelas. O que muda?

<details>
<summary>Resposta do exercício 6</summary>

Acrescente a forma ao tipo e um caso ao `switch`:

```ts
type PagamentoNovo = Pagamento | { forma: 'cartao'; parcelas: number };

function descrever(p: PagamentoNovo): string {
  switch (p.forma) {
    case 'dinheiro': return 'dinheiro';
    case 'pix': return `Pix ${p.codigo}`;
    case 'cartao': return p.parcelas === 1 ? 'cartão à vista' : `cartão em ${p.parcelas} vezes`;
  }
}
```

Se você esquecer o caso `'cartao'`, o compilador reclama que a função pode terminar sem devolver um texto. **É esse o ganho:** a mudança no tipo mostra os lugares que precisam mudar.

</details>

### 7. E se a função não devolver nada? Como fazer o compilador avisar do caso esquecido?

<details>
<summary>Resposta do exercício 7</summary>

Guarde o que sobrou numa variável do tipo `never`, que não aceita nada:

```ts
function registrar(p: Pagamento, diario: string[]): void {
  switch (p.forma) {
    case 'dinheiro': diario.push('gaveta'); break;
    case 'pix': diario.push('banco'); break;
    default: {
      const esquecido: never = p;
      throw new Error(`Forma desconhecida: ${JSON.stringify(esquecido)}`);
    }
  }
}
```

Enquanto os dois casos cobrem tudo, compila. Com uma terceira forma no tipo, a linha do `never` acusa.

</details>

### 8. Quanto dá esta conta?

```ts
const lido = JSON.parse('{"centavos":"5"}') as { centavos: number };
console.log(lido.centavos + 1);
```

<details>
<summary>Resposta do exercício 8</summary>

`51`, em texto. O `as` não confere nem converte: só manda o compilador acreditar. Quem confere é uma função como `lerPreco`, que recusaria esse dado.

</details>

### 9. `lerPreco` aceita um preço que não é preço. Qual? Feche a brecha.

<details>
<summary>Resposta do exercício 9</summary>

`NaN` e números negativos ou quebrados: todos são `number`. Em centavos, o preço é inteiro e não fica abaixo de zero:

```ts
function lerPrecoCerto(dado: unknown): number {
  const valor = lerPreco(dado);
  if (!Number.isInteger(valor) || valor < 0) throw new Error('Preço inválido');
  return valor;
}
```

</details>

### 10. Que situação impossível este tipo deixa passar?

```ts
type Pedido = { pago: boolean; codigoPix?: string };
```

<details>
<summary>Resposta do exercício 10</summary>

Um pedido pago sem código, e um não pago com código. Descreva só o que existe:

```ts
type PedidoCerto = { pago: false } | { pago: true; codigoPix: string };
```

Agora `{ pago: true }` sozinho nem compila.

</details>

## Para fazer hoje
- [ ] Liguei o modo `strict` num projeto meu e resolvi três avisos sem usar `any`.
- [ ] Achei um `!` no meu código e troquei por uma conferência.
- [ ] Escrevi uma união com um campo que diz qual é a forma.
