# Use a Cabeça! JavaScript, de Michael Morrison: a página que responde

**O que é.** Um livro cheio de desenhos, diálogos e exercícios no papel, da Alta Books com a O'Reilly.

**Para quem.** Quem dorme com texto técnico. Quem já programa pode achar lento.

**O que foi lido para esta página.** O capítulo 1 inteiro, sobre páginas interativas, e o começo do 2, sobre dados. O resto não é avaliado aqui. Os exemplos são nossos e foram executados.

## A ideia central: algo acontece, uma função responde
O HTML dá a estrutura, o CSS dá a aparência, e o JavaScript dá a **ação**. Uma página que ignora o que a pessoa faz é uma parede.

Todo o resto se apoia num ciclo de três passos:

1. **Evento:** a pessoa clicou, digitou, enviou.
2. **Função:** o código lê o que há e decide.
3. **Resposta:** a página muda, à vista de quem agiu.

O livro ensina isso com um bichinho de estimação virtual que cumprimenta quem clica nele. É simples, e é o ciclo inteiro.

## A escrita mudou. As ideias, não

| No livro | Hoje |
|---|---|
| `var` | `const`, e `let` quando o valor muda |
| `onclick="..."` no HTML | `addEventListener`, no arquivo de código |
| `alert` e `prompt` | um texto na própria página |
| `type="text/javascript"` | não precisa |
| `"Olá, " + nome + "."` | `` `Olá, ${nome}.` `` |

Por que tirar o código do HTML? Para poder testar a função sozinha, sem abrir página nenhuma.

## Exemplo completo: um jogo de adivinhar
**A regra:** pensei num número de 1 a 100. Diga se o meu é maior ou menor que o palpite.

**1. A regra, sem página nenhuma.**

```js
function palpite(segredo, texto) {
  const n = Number(texto);
  if (String(texto).trim() === '' || !Number.isInteger(n) || n < 1 || n > 100) {
    return 'Digite um número inteiro de 1 a 100';
  }
  if (n === segredo) return 'Acertou!';
  return n < segredo ? 'O meu é maior' : 'O meu é menor';
}
```

**2. A página.**

```html
<form id="jogo">
  <label for="numero">Seu palpite</label>
  <input id="numero" inputmode="numeric" autocomplete="off">
  <button>Tentar</button>
</form>
<p id="resposta" role="status"></p>
```

**3. A ligação entre as duas.**

```js
function ligar(documento, segredo) {
  const campo = documento.querySelector('#numero');
  const resposta = documento.querySelector('#resposta');
  documento.querySelector('#jogo').addEventListener('submit', (evento) => {
    evento.preventDefault();
    resposta.textContent = palpite(segredo, campo.value);
    campo.select();
  });
}
```

Na página, chame `ligar(document, 1 + Math.floor(Math.random() * 100))`.

O que cada escolha compra:

- **`submit`, e não `click`:** a tecla Enter também funciona.
- **`preventDefault`:** sem ele, o envio recarrega a página e o jogo some.
- **`textContent`:** escreve texto puro. Com `innerHTML`, o que a pessoa digita poderia virar código.
- **`role="status"`:** o leitor de tela anuncia a resposta.

## Passo a passo para qualquer interação
1. Escreva em português: "quando ___, então ___".
2. Escreva a função que decide, sem tocar na página.
3. Teste com o certo, o vazio, o absurdo e os limites.
4. Só então ligue ao evento.
5. Experimente sem mouse.
6. Olhe o console do navegador: nenhum erro vermelho.

## Exercícios resolvidos
### 1. Evento, função ou resposta?
a) o texto fica verde; b) a pessoa solta a tecla; c) somar os itens.

<details>
<summary>Resposta do exercício 1</summary>

a) resposta; b) evento; c) função.

</details>

### 2. Que tipo?
`'25'`, `25`, `true` e `'true'`.

<details>
<summary>Resposta do exercício 2</summary>

Texto, número, booleano e **texto**. As aspas mandam.

</details>

### 3. A soma que gruda
O campo tem 2, e `campo.value + 3` dá `23`. Por quê?

<details>
<summary>Resposta do exercício 3</summary>

O que vem de um campo é sempre **texto**. Converta: `Number(campo.value) + 3` dá 5.

</details>

### 4. O vazio
Quanto é `Number('')`? E `Number('12a')`?

<details>
<summary>Resposta do exercício 4</summary>

**0** e `NaN`. O vazio vira zero sem avisar. No jogo de 1 a 100, o limite já o recusaria. Num de 0 a 10, viraria um palpite. Por isso conferimos o texto.

</details>

### 5. As comparações que enganam
Preveja antes de rodar:

```js
const casos = [
  0 == '',
  0 == '0',
  '' == '0',
  null == undefined,
  NaN === NaN,
  0.1 + 0.2 === 0.3,
];
```

<details>
<summary>Resposta do exercício 5</summary>

Verdadeiro, verdadeiro, **falso**, verdadeiro, **falso**, **falso**. Zero é "igual" aos dois textos, e eles são diferentes entre si. Use `===`. Para o `NaN`, `Number.isNaN`. Para dinheiro, conte centavos inteiros.

</details>

### 6. O clique que não acontece
`botao.addEventListener('click', salvar())`. O que há de errado?

<details>
<summary>Resposta do exercício 6</summary>

Os parênteses **chamam** `salvar` na hora, e o botão recebe o resultado. O certo é entregar a função: `salvar`.

</details>

### 7. "Não achei." `querySelector('#jogo')` devolveu `null`, e o elemento está na página. Por quê?

<details>
<summary>Resposta do exercício 7</summary>

O código rodou antes de o elemento existir. Use `<script defer src="jogo.js">`, ou ponha o `script` no fim do `body`.

</details>

### 8. Em quantos palpites sempre se acerta?

<details>
<summary>Resposta do exercício 8</summary>

```js
function tentativas(segredo) {
  let ini = 1;
  let fim = 100;
  let vezes = 0;
  while (true) {
    const meio = Math.floor((ini + fim) / 2);
    vezes++;
    if (meio === segredo) return vezes;
    if (meio < segredo) ini = meio + 1;
    else fim = meio - 1;
  }
}
```

No máximo **7**, sempre pelo meio. Com seis perguntas, dá para separar só 63 números; com sete, 127.

</details>

### 9. O nome em branco
`if (nome)` antes de cumprimentar: o que ele recusa? E o nome `'   '`?

<details>
<summary>Resposta do exercício 9</summary>

Recusa o vazio, mas aceita os espaços, que são texto. Use `nome.trim()`.

</details>

## Onde encontrar
Michael Morrison, Alta Books e O'Reilly. Lemos a edição brasileira de 2009, ISBN 978-85-7608-213-2, que está na [página do livro na O'Reilly](https://www.oreilly.com/library/view/use-a-cabeca/9788576082132/).

## Para fazer hoje
- [ ] Previ os seis casos do exercício 5 no papel antes de rodar.
