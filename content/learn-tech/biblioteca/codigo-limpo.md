# Código Limpo, de Robert C. Martin: o que manter e o que discutir

**O que é.** Um livro de 2008 sobre escrever código que outra pessoa entende: nomes, funções, comentários, erros, testes e uma lista final de sinais de problema.

**Para quem.** Quem escreve código que funciona e tem vergonha de mostrar.

**O que foi lido para esta página.** O sumário e o começo do livro. O resto não é avaliado aqui. As ressalvas são opinião nossa, e o código e os exercícios também são nossos.

## A ideia central: escreva para quem vai mudar
O computador aceita qualquer nome. Quem vai mudar o código daqui a um ano, não. E essa pessoa pode ser você.

**Mantenha:** nomes que dizem a intenção; uma função, um assunto; erros tratados; testes que contam o que o código faz.

**Discuta:** o tamanho das funções. Cortar tudo em pedaços minúsculos pode espalhar uma ideia simples por dez lugares. A pergunta útil não é "quantas linhas?", e sim **"consigo entender sem abrir outro arquivo?"**.

## Exemplo completo: o total de um pedido
**Antes.** Funciona, e ninguém sabe o que é `f`, nem de onde vêm 20000 e 1500:

```js
function calc(l, f) {
  let t = 0;
  for (let i = 0; i < l.length; i++) { if (l[i].q > 0) { t = t + l[i].p * l[i].q; } }
  if (f) { t = t - t * 0.1; }
  if (t > 20000) { return t; } else { return t + 1500; }
}
```

**Depois.** Os valores são em centavos, e cada número ganhou um nome:

```js
const DESCONTO_SOCIO = 0.1;
const FRETE = 1500;
const FRETE_GRATIS_ACIMA_DE = 20000;

const somar = (itens) =>
  itens.filter((i) => i.quantidade > 0).reduce((soma, i) => soma + i.centavos * i.quantidade, 0);

function totalDoPedido(itens, { socio = false } = {}) {
  const subtotal = somar(itens);
  const comDesconto = socio ? Math.round(subtotal * (1 - DESCONTO_SOCIO)) : subtotal;
  const frete = comDesconto > FRETE_GRATIS_ACIMA_DE ? 0 : FRETE;
  return comDesconto + frete;
}
```

O ganho maior não é a beleza. Com os nomes, aparecem **perguntas** que a primeira versão escondia:

- Um pedido vazio paga frete?
- O frete grátis olha o valor antes ou depois do desconto?
- Quem compra exatos R$ 200 paga frete?

As respostas estão nos exercícios. E quem decide é quem cuida da loja, e não quem arruma o código.

## Antes de arrumar
1. Escreva testes com o que o código faz **hoje**, com os defeitos também.
2. Mude uma coisa por vez: primeiro os nomes, depois a forma.
3. Rode os testes a cada passo.
4. Achou um defeito? Anote e conserte **depois**, em outra mudança.

Sem testes, você não está arrumando: está torcendo. Como fazer isso em código antigo está em [Mexer no que ninguém quer tocar](/disciplinas/engenharia-de-software/mexer-no-que-ninguem-quer-tocar).

## Exercícios resolvidos
### 1. Dois itens de R$ 30. Quanto dá o total para quem não é sócio, e para quem é?

<details>
<summary>Resposta do exercício 1</summary>

Sem desconto: 6.000 + 1.500 = **7.500** centavos, ou R$ 75. Para sócio: 5.400 + 1.500 = **6.900**, ou R$ 69.

</details>

### 2. Quanto paga um pedido vazio? Como corrigir?

<details>
<summary>Resposta do exercício 2</summary>

**1.500**: R$ 15 de frete para entregar nada. O defeito já existia na versão antiga. A correção é uma linha, depois do subtotal:

```js
function totalCorrigido(itens, opcoes) {
  if (somar(itens) === 0) return 0;
  return totalDoPedido(itens, opcoes);
}
```

Um brinde de R$ 0, sozinho, também sairia sem frete. É mais uma pergunta para a loja.

</details>

### 3. Quem compra exatos R$ 200 paga frete?

<details>
<summary>Resposta do exercício 3</summary>

**Paga**: o código usa `>`, e o total dá 21.500. Com um centavo a mais, dá 20.001. Se o anúncio diz "a partir de R$ 200", o certo é `>=`. O nome `FRETE_GRATIS_ACIMA_DE` ajuda a notar a diferença.

</details>

### 4. As duas versões dão sempre o mesmo resultado?

<details>
<summary>Resposta do exercício 4</summary>

**Quase.** Para um sócio com R$ 10,05 em itens, a antiga devolve 2404,5, e a nova, **2.405**: ela arredonda, porque meio centavo não existe. É uma mudança de comportamento, pequena e boa. Mas precisa ser dita, e não escondida no meio da arrumação.

</details>

### 5. Um sócio compra R$ 220 em itens. O frete é grátis?

<details>
<summary>Resposta do exercício 5</summary>

**Não**: com o desconto, ficam R$ 198, e o total é **21.300**. Se a conta olhasse o valor antes do desconto, seriam 19.800. Alguém precisa decidir, e um teste com o nome da regra guarda a decisão.

</details>

### 6. Melhore os nomes: `const ok = (d) => d <= 7`, usada para a troca de produtos

<details>
<summary>Resposta do exercício 6</summary>

```js
const DIAS_PARA_TROCA = 7;
const podeTrocar = (diasDesdeACompra) => diasDesdeACompra <= DIAS_PARA_TROCA;
```

Quem lê `if (podeTrocar(dias))` não precisa abrir a função. Uma função que responde sim ou não fica bem com um verbo no nome: pode, tem, está.

</details>

### 7. Qual comentário fica? "Soma 1 ao contador" ou "Centavos inteiros, porque 0,1 + 0,2 não dá 0,3"

<details>
<summary>Resposta do exercício 7</summary>

**O segundo.** O primeiro repete o código e vai mentir no dia em que o código mudar. O segundo conta um **porquê** que o código não mostra, e evita que alguém "simplifique" e traga o erro de volta.

</details>

### 8. O que há de ruim em `totalDoPedido(itens, true)`?

<details>
<summary>Resposta do exercício 8</summary>

Quem lê não sabe o que é `true`. Por isso, a versão nova recebe um objeto: `totalDoPedido(itens, { socio: true })`. E o perigo é maior do que parece: na versão nova, um `true` solto é **ignorado**, e o sócio paga o preço cheio, sem erro nenhum.

</details>

### 9. Alguém partiu o total em cinco funções de uma linha, em cinco arquivos. Ficou mais limpo?

<details>
<summary>Resposta do exercício 9</summary>

**Não**, se para entender uma conta é preciso abrir os cinco. Separe quando o pedaço tem nome próprio, é usado em outro lugar ou muda por outro motivo. Aqui, `somar` se paga: tem nome claro e um assunto só. Uma função `aplicarFrete` só valeria a pena se a regra do frete crescesse.

</details>

### 10. Como comparar a versão antiga com a nova em centenas de pedidos?

<details>
<summary>Resposta do exercício 10</summary>

Deixe as duas no projeto por um tempo e sorteie pedidos:

```js
const noFormatoAntigo = (itens) => itens.map((i) => ({ q: i.quantidade, p: i.centavos }));

const combinam = (itens, socio) =>
  Math.abs(calc(noFormatoAntigo(itens), socio) - totalDoPedido(itens, { socio })) < 1;
```

A folga de menos de um centavo aceita o arredondamento do exercício 4, e nada além dele. Inclua nos pedidos os casos estranhos: lista vazia, quantidade zero e quantidade negativa. Quando tudo combinar, apague a antiga.

</details>

## Como ler
A ordem é uma sugestão nossa, feita pelo sumário. Comece por nomes, funções e comentários. Leia com um código seu aberto ao lado. Os exemplos são em Java: aproveite a ideia e adapte a forma. Do mesmo autor, sobre o sistema inteiro, veja [Arquitetura Limpa](/biblioteca/arquitetura-limpa).

## Onde encontrar
Robert C. Martin, *Código Limpo*. A obra original, *Clean Code*, tem uma [2ª edição na página da editora](https://www.informit.com/store/clean-code-9780135398579), em inglês. Da primeira, lemos só o que está em "O que foi lido". Procure a edição brasileira na biblioteca da sua faculdade.

## Para fazer hoje
- [ ] Escrevi um teste do que o código faz hoje.
- [ ] Troquei três nomes ruins e nada mais, e os testes continuaram verdes.
- [ ] Anotei uma pergunta que os nomes novos revelaram e levei a quem decide.
