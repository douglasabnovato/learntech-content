# Uma página em oito aulas: HTML, CSS e JavaScript com Git desde o primeiro dia

**O que é.** O plano de um curso em que uma página nasce em oito etapas, cada uma com ponto de partida, gabarito e registro no Git.

**Para quem.** Iniciantes, sozinhos ou em turma, e quem vai dar a aula.

**O que foi lido para esta página.** As apresentações das oito etapas e da versão final, o começo do guia de Git, o JavaScript da versão final e os arquivos que cada página pede. O tema aqui é outro, nosso: um **barco de histórias** que visita cidades ribeirinhas.

## A ideia central: o gabarito de hoje é o começo de amanhã
Quem falta a uma aula de programação costuma desistir na seguinte. Aqui, cada etapa começa do gabarito da anterior. Ninguém carrega o defeito de ontem.

| Etapa | Aprende | Pronto quando |
|---|---|---|
| 0 | ambiente e arquivos ligados | título colorido e mensagem no console |
| 1 | HTML com sentido | a página se entende sem CSS |
| 2 | reset e variáveis | mudar uma cor muda tudo |
| 3 | topo e rodapé | dá para navegar só com o teclado |
| 4 | abertura e grade | três colunas viram uma no celular |
| 5 | dados viram cartões | acrescentar um porto é uma linha |
| 6 | filtros e menu | o botão ativo é anunciado |
| 7 | celular, movimento, publicar | está no ar e respeita quem reduz animação |

## Exemplo completo: a página ao fim da etapa 6
Quatro arquivos. Copie e abra o `index.html`.

**index.html**
```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Barco de histórias</title>
  <link rel="stylesheet" href="css/estilo.css">
</head>
<body>
  <main>
    <h1>Barco de histórias</h1>
    <div id="filtros" role="group" aria-label="Filtrar portos">
      <button type="button" data-tipo="todos" aria-pressed="true">Todos</button>
      <button type="button" data-tipo="contos" aria-pressed="false">Contos</button>
      <button type="button" data-tipo="música" aria-pressed="false">Música</button>
    </div>
    <p id="quantos" role="status"></p>
    <ul id="portos" role="list"></ul>
  </main>
  <script src="js/dados.js"></script>
  <script src="js/principal.js"></script>
</body>
</html>
```

**css/estilo.css**
```css
:root { --rio: #0b5563; --papel: #fffdf7; --tinta: #1d2a2e; }
body { margin: 0; background: var(--papel); color: var(--tinta); font: 1rem/1.6 system-ui, sans-serif; }
main { max-width: 60rem; margin: 0 auto; padding: 1rem; }
button { min-height: 2.75rem; padding: 0 1rem; border: 2px solid var(--rio); border-radius: .5rem; background: transparent; color: var(--rio); font: inherit; }
button[aria-pressed="true"] { background: var(--rio); color: var(--papel); }
button:focus-visible { outline: 3px solid var(--tinta); outline-offset: 2px; }
#portos { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: 1rem; padding: 0; list-style: none; }
#portos li { padding: 1rem; border: 1px solid var(--rio); border-radius: .5rem; }
```

**js/dados.js**
```js
const PORTOS = [
  { nome: 'Barra Mansa', tipo: 'contos' },
  { nome: 'Ilha do Mel', tipo: 'música' },
  { nome: 'Pedra & Cal', tipo: 'contos' },
];
```

**js/principal.js**
```js
const filtrar = (portos, tipo) => tipo === 'todos' ? portos : portos.filter((p) => p.tipo === tipo);
const contar = (n, tipo) => `${n} ${n === 1 ? 'porto' : 'portos'}${tipo === 'todos' ? '' : ` de ${tipo}`}`;

function cartao(porto) {
  const item = document.createElement('li');
  const nome = document.createElement('h2');
  const tipo = document.createElement('p');
  nome.textContent = porto.nome;
  tipo.textContent = porto.tipo;
  item.append(nome, tipo);
  return item;
}

function mostrar(tipo) {
  const lista = filtrar(PORTOS, tipo);
  document.querySelector('#portos').replaceChildren(...lista.map(cartao));
  document.querySelector('#quantos').textContent = contar(lista.length, tipo);
  for (const botao of document.querySelectorAll('#filtros button')) {
    botao.setAttribute('aria-pressed', String(botao.dataset.tipo === tipo));
  }
}

document.querySelector('#filtros').addEventListener('click', (evento) => {
  const botao = evento.target.closest('button');
  if (botao) mostrar(botao.dataset.tipo);
});
mostrar('todos');
```

A função `mostrar` recebe o tipo e refaz tudo a partir dele: cartões, contagem e botões. Nenhum pedaço da tela guarda uma versão própria da verdade.

## Passo a passo de cada aula
1. Copie o gabarito da etapa anterior e crie um ramo: `git switch -c etapa-5-cartoes`.
2. Mostre a página de hoje **pronta** por um minuto. Feche.
3. Construa em pedaços pequenos, abrindo o navegador a cada um.
4. Quebre algo de propósito e ache o defeito em grupo.
5. Confira a coluna "Pronto quando".
6. Registre: `git commit -m "Etapa 5: cartões dos portos"`.
7. Compare com o gabarito. Diferente não quer dizer errado: explique a diferença.

## Exercícios resolvidos
### 1. Entrou o porto "Boa Vista", de música. O que muda no código?

<details>
<summary>Resposta do exercício 1</summary>

Uma linha em `dados.js`. Se foi preciso mexer em outro arquivo, dados e tela estavam misturados.

</details>

### 2. O filtro "teatro" ainda não tem portos. O que aparece?

<details>
<summary>Resposta do exercício 2</summary>

Nenhum cartão e a frase "0 portos de teatro". Sem ela, a pessoa pensaria que a página quebrou.

</details>

### 3. Muitos cursos montam o cartão com texto e `innerHTML`. O que acontece se o nome for `<img src=x onerror="alert(1)">`?

<details>
<summary>Resposta do exercício 3</summary>

O navegador cria a imagem, ela falha e o código **roda**. Com `textContent`, o nome aparece escrito, letra por letra. Enquanto os dados são seus, não há risco. No dia em que vierem de um formulário, há.

</details>

### 4. A página abre sem cartões. O console diz `PORTOS is not defined`. Por onde começar?

<details>
<summary>Resposta do exercício 4</summary>

Pela aba Rede: recarregue e procure 404. Se `dados.js` não foi encontrado, tudo o que depende dele para, inclusive os filtros.

</details>

### 5. Como descobrir isso antes da aula?

<details>
<summary>Resposta do exercício 5</summary>

Com um teste que lê o HTML e confere se cada arquivo pedido existe:

```js
const pedidos = (html) => [...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)]
  .map((m) => m[1]).filter((a) => !/^(https?:)?\/\//.test(a));
const faltando = (html, existe) => pedidos(html).filter((a) => !existe(a));
```

</details>

### 6. Trocaram a ordem dos dois `<script>`. O que quebra?

<details>
<summary>Resposta do exercício 6</summary>

`principal.js` roda primeiro e procura `PORTOS`, que ainda não existe. Quem usa vem depois de quem fornece.

</details>

### 7. Quantas colunas aparecem numa tela de 320 pontos?

<details>
<summary>Resposta do exercício 7</summary>

Uma. Sobram 288 depois das margens, e `min(100%, 16rem)` pede 256 por coluna. Duas pediriam 256 + 16 + 256 = 528.

</details>

### 8. Duas pessoas mudaram a mesma linha do README. O Git parou. Quebrou?

<details>
<summary>Resposta do exercício 8</summary>

Não. Ele achou duas versões da mesma linha e pediu uma decisão. Abra o arquivo, deixe o texto que vale, apague as marcas `<<<<<<<`, `=======` e `>>>>>>>`, e faça `git add` e `git commit`. Provoque isso de propósito numa aula: o susto passa.

</details>

### 9. Na etapa 7, os cartões entram com movimento. E quem fica tonto?

<details>
<summary>Resposta do exercício 9</summary>

Ponha a animação dentro de `@media (prefers-reduced-motion: no-preference)`. Quem pediu menos movimento recebe a página parada, com tudo visível.

</details>

## Onde encontrar
Sobre `innerHTML`, veja a [MDN](https://developer.mozilla.org/pt-BR/docs/Web/API/Element/innerHTML).

## Para fazer hoje
- [ ] Fiz a etapa 0 com um tema meu e o primeiro registro no Git.
