# Um catálogo em JSON que não quebra a loja

**O que é.** Como guardar os produtos de uma loja pequena num arquivo, conferir o arquivo antes de mostrar e fazer as contas de preço sem erro.

**Para quem.** Quem já escreve um pouco de JavaScript e quer pôr uma lista de produtos numa página.

**O que foi lido.** O começo de um catálogo de livros infantis em JSON, com preço, promoção, lote e categoria. Os livros de lá são reais e ficaram de fora. Os daqui são inventados, e o código e os exercícios são nossos.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

## A ideia central: o arquivo também erra
JSON é um texto que guarda dados com nome. Qualquer pessoa edita, e por isso qualquer pessoa erra: um preço com vírgula, um código repetido, uma promoção maior que o preço. A loja não pode descobrir isso na frente do cliente. **Decida o formato, e confira antes de mostrar.**

## Exemplo completo: a estante de livros
```json
[
  { "id": 1, "titulo": "O Barco de Papel", "autores": ["Lia Prado"], "precoCentavos": 5000, "promocaoCentavos": 4500, "categoria": "Aventura", "imagem": "livro-01.jpg" },
  { "id": 2, "titulo": "A Lua na Janela", "autores": ["Rui Melo", "Ana Reis"], "precoCentavos": 6000, "promocaoCentavos": null, "categoria": "Emoções", "imagem": "livro-02.jpg" }
]
```

**Quatro decisões** estão escondidas aí:

1. **Dinheiro em centavos.** Em JavaScript, `0.1 + 0.2` não dá exatamente `0.3`. Com inteiros, a soma é exata.
2. **Autores em lista.** Um texto como "Ana / Rui" obriga a adivinhar onde separar.
3. **Sem promoção é `null`.** Repetir o preço cheio faria a loja anunciar 0% de desconto.
4. **`id` nunca muda.** O título pode ser corrigido; o código, não.

**Confira antes de mostrar.** A função devolve a lista de erros, e não só o primeiro:

```js
function validar(livros) {
  const erros = [];
  const vistos = new Set();
  for (const l of livros) {
    if (vistos.has(l.id)) erros.push(`id ${l.id} repetido`);
    vistos.add(l.id);
    if (!l.titulo?.trim()) erros.push(`id ${l.id} sem título`);
    if (!Array.isArray(l.autores) || l.autores.length === 0) erros.push(`id ${l.id} sem autor`);

    const preco = l.precoCentavos;
    const promocao = l.promocaoCentavos;
    if (!Number.isInteger(preco) || preco <= 0) erros.push(`id ${l.id} com preço inválido`);
    else if (promocao !== null && !(Number.isInteger(promocao) && promocao > 0 && promocao < preco))
      erros.push(`id ${l.id} com promoção inválida`);
  }
  return erros;
}
```

**Mostre o preço.** A divisão por 100 só acontece na hora de escrever na tela:

```js
const reais = (centavos) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const desconto = (l) =>
  l.promocaoCentavos === null ? 0 : Math.round((1 - l.promocaoCentavos / l.precoCentavos) * 100);
```

No primeiro livro, o preço é **R$ 45,00**, com **10%** de desconto.

**Agrupe por categoria,** para montar as prateleiras:

```js
function porCategoria(livros) {
  const grupos = {};
  for (const l of livros) (grupos[l.categoria] ??= []).push(l.titulo);
  return grupos;
}
```

## Na página
- Ponha o título do livro no texto alternativo da capa.
- Escreva o preço em texto, e não na imagem.
- Coloque o título com `textContent`, e não com `innerHTML`: assim um título com `<` aparece como texto, e não vira código.
- Se a loja cobra de verdade, o servidor calcula o total de novo. O preço que veio do navegador pode ter sido mudado.

## Exercícios resolvidos
### 1. Três livros custam 19,90 cada. Quanto dá `19.9 * 3` em JavaScript? E em centavos?

<details>
<summary>Resposta do exercício 1</summary>

Dá **59.699999999999996**. Em centavos, `1990 * 3` dá **5970**, que são R$ 59,70. O computador guarda 19.9 como um número muito próximo, e o erro aparece na conta.

</details>

### 2. Um livro de R$ 29,90 está por R$ 19,90. Qual é o desconto que a loja mostra?

<details>
<summary>Resposta do exercício 2</summary>

1 − 1990 ÷ 2990 = 0,334…, e a função arredonda para **33%**.

</details>

### 3. O preço é 5000, e a promoção também. O que `validar` diz?

<details>
<summary>Resposta do exercício 3</summary>

**"com promoção inválida"**. A promoção precisa ser menor que o preço. Se não há desconto, escreva `null`.

</details>

### 4. Alguém apagou o campo `promocaoCentavos` de um livro. Passa?

<details>
<summary>Resposta do exercício 4</summary>

**Não passa.** O campo que falta vale `undefined`, que é diferente de `null`, e a função acusa promoção inválida. É bom que seja assim: `null` diz "não há promoção", e o campo ausente diz "alguém esqueceu".

</details>

### 5. O preço veio entre aspas: `"5000"`. Por que isso importa?

<details>
<summary>Resposta do exercício 5</summary>

Porque é texto, e não número. Somar textos junta um no outro: `"5000" + "6000"` dá **"50006000"**. O `Number.isInteger` recusa, e `validar` diz "com preço inválido".

</details>

### 6. Um livro de R$ 100,00 está por R$ 99,90. O que a etiqueta mostra?

<details>
<summary>Resposta do exercício 6</summary>

**0%**, porque 0,1% arredonda para zero. A promoção é válida, mas a etiqueta fica ridícula. Uma saída: mostrar a porcentagem só quando `desconto(livro) >= 1`, e sempre mostrar os dois preços.

</details>

### 7. Dois livros têm o `id` 7. O segundo está sem título. Quantos erros saem?

<details>
<summary>Resposta do exercício 7</summary>

**Dois:** "id 7 repetido" e "id 7 sem título". Devolver a lista inteira poupa viagens: quem edita conserta tudo de uma vez.

</details>

### 8. Sobrou uma vírgula depois do último livro. O que acontece?

<details>
<summary>Resposta do exercício 8</summary>

`JSON.parse` lança um erro, e **nenhum** livro aparece. O JavaScript aceita essa vírgula; o JSON, não. Comentários também não valem. Confira o arquivo antes de publicar, e mostre uma mensagem se a leitura falhar.

</details>

### 9. Some o carrinho: dois do primeiro livro e um do segundo

<details>
<summary>Resposta do exercício 9</summary>

O preço que vale é o da promoção, quando ela existe:

```js
const precoAtual = (l) => l.promocaoCentavos ?? l.precoCentavos;
const total = (itens) => itens.reduce((soma, { livro, quantos }) => soma + precoAtual(livro) * quantos, 0);
```

2 × 4500 + 6000 = **15000**, ou R$ 150,00.

</details>

### 10. A categoria de um livro veio como "aventura", com letra minúscula. O que `porCategoria` faz?

<details>
<summary>Resposta do exercício 10</summary>

Cria **duas** prateleiras, "Aventura" e "aventura". Escolha uma lista fixa de categorias e faça `validar` recusar o que não estiver nela. Consertar só na tela esconde o erro do arquivo.

</details>

## Para fazer hoje
- [ ] Criei um catálogo com três itens meus.
- [ ] Coloquei um erro de propósito, e `validar` o encontrou.
- [ ] Testei um item sem promoção e um com promoção maior que o preço.
