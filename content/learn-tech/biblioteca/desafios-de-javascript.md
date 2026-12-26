# Desafios de JavaScript: do zero à tela que sabe esperar

**O que é.** Onze desafios nossos, em quatro degraus: funções e listas, página, módulos e espera.

**Para quem.** Quem conhece a sintaxe e trava na hora de resolver.

**O que foi lido.** As cinco folhas de exercícios de um curso, inteiras. Delas vêm só os degraus. Enunciados, códigos e respostas são nossos.

## A ideia central: separe a regra da tela
Quem trava costuma tentar tudo de uma vez: ler o campo, decidir, desenhar. Divida em três:

1. **Entrada:** o que chega, e o que pode vir torto.
2. **Regra:** uma função que recebe e devolve. Não toca na página. **Testa-se sem navegador.**
3. **Saída:** pôr o resultado na tela ou no terminal.

Se a regra está certa e a tela está errada, você sabe onde procurar. É o maior ganho de tempo deste texto.

## Passo a passo para qualquer desafio
1. Reescreva o pedido com um exemplo: "entra isto, sai aquilo".
2. Liste três casos chatos: vazio, repetido, no limite.
3. Escreva a função com o nome do que ela **devolve**.
4. Rode os casos.
5. Só então ligue a tela.

## Exemplo completo: a lista de presença da oficina
**O pedido:** um campo e um botão acrescentam nomes a uma lista. **Exemplo:** lista com "Ana", entra " Beto ", sai "Ana, Beto". **Casos chatos:** vazio, "ana" repetida em minúscula, alguém digitando código.

### A regra
```js
function acrescentar(lista, texto) {
  const nome = texto.trim();
  if (!nome) return { lista, aviso: 'Escreva um nome.' };
  const igual = n => n.toLocaleLowerCase('pt-BR') === nome.toLocaleLowerCase('pt-BR');
  if (lista.some(igual)) return { lista, aviso: `${nome} já está na lista.` };
  return { lista: [...lista, nome], aviso: '' };
}
```

Ela devolve uma lista **nova**, e não altera a que recebeu. Assim, comparar o antes e o depois continua possível.

### A tela
```html
<form id="cadastro">
  <label>Nome <input id="campo" autocomplete="off"></label>
  <button>Acrescentar</button>
</form>
<p id="aviso" role="status"></p>
<ul id="nomes"></ul>
<script>
  const pegar = id => document.getElementById(id);
  let lista = [];
  pegar('cadastro').addEventListener('submit', evento => {
    evento.preventDefault();
    const resultado = acrescentar(lista, pegar('campo').value);
    lista = resultado.lista;
    pegar('aviso').textContent = resultado.aviso;
    pegar('nomes').replaceChildren(...lista.map(nome => {
      const item = document.createElement('li');
      item.textContent = nome;
      return item;
    }));
    if (!resultado.aviso) pegar('campo').value = '';
    pegar('campo').focus();
  });
</script>
```

Quatro escolhas que valem para sempre:

- **`submit` no formulário**, e não clique no botão: a tecla Enter também funciona.
- **`textContent`**, e não `innerHTML`: se alguém digitar `<img src=x onerror=...>`, aparece como texto e não roda.
- **`role="status"`**: o leitor de tela anuncia o aviso.
- **O campo só esvazia se deu certo**: quem errou corrige, sem digitar de novo.

## Degrau 1: funções e listas
### 1. Devolva os números pares entre dois valores, incluindo as pontas

<details>
<summary>Resposta do exercício 1</summary>

```js
function paresEntre(inicio, fim) {
  const pares = [];
  const primeiro = Math.ceil(inicio / 2) * 2;
  for (let n = primeiro; n <= fim; n += 2) pares.push(n);
  return pares;
}
```

`paresEntre(3, 9)` dá `[4, 6, 8]`. Começar no primeiro par e andar de 2 em 2 evita testar cada número. Se o fim vier antes do início, sai lista vazia.

</details>

### 2. Diga o nível de quem contribui: até 2 entregas, "começando"; de 3 a 9, "firme"; 10 ou mais, "referência"

<details>
<summary>Resposta do exercício 2</summary>

```js
function nivel(entregas) {
  if (!Number.isInteger(entregas) || entregas < 0) throw new Error('Informe um número inteiro, de 0 em diante.');
  if (entregas >= 10) return 'referência';
  if (entregas >= 3) return 'firme';
  return 'começando';
}
```

**A armadilha é o limite.** "De 1 a 3" e "de 3 a 6" deixam o 3 em dois lugares, e um "de 7 acima" depois de "até 6" deixa 6,5 em nenhum. Vá do maior para o menor, com `>=`: não sobra buraco. Teste 2, 3, 9 e 10.

</details>

### 3. Uma lista de empréstimos vira uma frase por pessoa, em ordem alfabética

<details>
<summary>Resposta do exercício 3</summary>

```js
function resumo(emprestimos) {
  const porPessoa = new Map();
  for (const { nome, livro } of emprestimos) {
    if (!porPessoa.has(nome)) porPessoa.set(nome, []);
    porPessoa.get(nome).push(livro);
  }
  return [...porPessoa]
    .sort(([a], [b]) => a.localeCompare(b, 'pt-BR'))
    .map(([nome, livros]) => `${nome}: ${livros.length} ${livros.length === 1 ? 'livro' : 'livros'} (${livros.join(', ')})`);
}
```

Sem `localeCompare`, "Ágata" vai para depois de "Zeca", porque a ordem padrão compara códigos de caracteres.

</details>

### 4. Conte as palavras de um texto, sem diferenciar maiúsculas

<details>
<summary>Resposta do exercício 4</summary>

```js
function contarPalavras(texto) {
  const contagem = new Map();
  for (const palavra of texto.toLocaleLowerCase('pt-BR').match(/[\p{L}\p{N}]+/gu) ?? []) {
    contagem.set(palavra, (contagem.get(palavra) ?? 0) + 1);
  }
  return contagem;
}
```

`"Sol, sol e SOL!"` dá sol 3, e 1. O `\p{L}` com a letra `u` aceita acentos; `\w` cortaria "maçã" em pedaços. O `?? []` cobre o texto vazio, em que `match` devolve `null`.

</details>

## Degrau 2: a página
### 5. Cada clique cria um quadrado, e o mouse sobre ele troca a cor. Como evitar um ouvinte por quadrado?

<details>
<summary>Resposta do exercício 5</summary>

Um só ouvinte no pai basta, porque o evento sobe até ele:

```html
<button id="novo">Novo quadrado</button>
<div id="area"></div>
<style>#area > div { width: 100px; height: 100px; background: #b00020; margin: 4px; }</style>
<script>
  const area = document.getElementById('area');
  document.getElementById('novo').addEventListener('click', () => area.append(document.createElement('div')));
  area.addEventListener('mouseover', evento => {
    if (evento.target !== area) evento.target.style.background = corAleatoria();
  });
</script>
```

```js
function corAleatoria(sorteio = Math.random) {
  return '#' + Math.floor(sorteio() * 0x1000000).toString(16).padStart(6, '0');
}
```

O `padStart` importa: sem ele, um número pequeno viraria `#ff`, que não é cor válida. E receber o sorteio por fora torna a função testável.

</details>

## Degrau 3: módulos
### 6. Um arquivo exporta um valor e uma classe. Como importar com outros nomes?

<details>
<summary>Resposta do exercício 6</summary>

```text
// oficina.js
export const vagas = 20;
export default class Oficina { static info() { return 'aberta'; } }

// principal.js
import MinhaOficina, { vagas as vagasDaOficina } from './oficina.js';
```

O **padrão** (`default`) entra sem chaves e com o nome que você quiser. O **nomeado** entra entre chaves e só muda de nome com `as`. Cada arquivo tem no máximo um padrão. No navegador, use `<script type="module">`.

</details>

## Degrau 4: esperar
### 7. Transforme três esperas aninhadas em linhas retas

<details>
<summary>Resposta do exercício 7</summary>

```js
const esperar = ms => new Promise(pronto => setTimeout(pronto, ms));
async function contar(vezes, passo, ms = 1000) {
  for (let i = 1; i <= vezes; i++) {
    await esperar(ms);
    passo(i);
  }
}
```

`contar(3, i => console.log(i + 's'))` escreve uma linha por segundo. Com `forEach` no lugar do `for`, as três sairiam juntas, porque o `forEach` não espera.

</details>

### 8. Busque dados e trate quatro situações: achou, não existe, erro do servidor, sem rede

<details>
<summary>Resposta do exercício 8</summary>

```js
async function buscar(url, pedir = fetch) {
  let resposta;
  try { resposta = await pedir(url); }
  catch { return { estado: 'sem rede' }; }
  if (resposta.status === 404) return { estado: 'não existe' };
  if (!resposta.ok) return { estado: 'erro', codigo: resposta.status };
  return { estado: 'achou', dados: await resposta.json() };
}
```

**A armadilha:** `fetch` **não** cai no `catch` com um 404. A página respondeu; só respondeu que não tem. Outras bibliotecas, como o Axios, fazem diferente, então um código copiado de lá engana aqui.

</details>

### 9. O que mostrar enquanto espera?

<details>
<summary>Resposta do exercício 9</summary>

```js
async function mostrarBusca(url, desenhar, pedir) {
  desenhar('Carregando...');
  const r = await buscar(url, pedir);
  const texto = {
    'achou': () => r.dados.length ? r.dados.map(d => d.name).join(', ') : 'Nenhum repositório ainda.',
    'não existe': () => 'Não achamos essa pessoa. Confira o nome.',
    'erro': () => 'O serviço falhou. Tente daqui a pouco.',
    'sem rede': () => 'Sem conexão. Verifique a internet.',
  };
  desenhar(texto[r.estado]());
}
```

Repare no quinto estado, que quase todo mundo esquece: **achou, mas está vazio**.

</details>

### 10. A pessoa busca "ana", muda para "beto", e a resposta de "ana" chega por último. O que aparece?

<details>
<summary>Resposta do exercício 10</summary>

Sem cuidado, os dados de Ana sob o nome de Beto. Guarde a vez de cada pedido:

```js
function soOMaisRecente(tarefa) {
  let vez = 0;
  return async (...dados) => {
    const minha = ++vez;
    const resultado = await tarefa(...dados);
    return minha === vez ? { valido: true, resultado } : { valido: false };
  };
}
```

Quem não é o último volta com `valido: false`, e a tela ignora.

</details>

### 11. Três buscas independentes de um segundo cada. Quanto demoram?

<details>
<summary>Resposta do exercício 11</summary>

Com um `await` embaixo do outro, 3 segundos. Com `await Promise.all([a(), b(), c()])`, cerca de 1. Mas uma falha derruba as três. Se cada uma deve contar a própria história, use `Promise.allSettled`.

</details>

## Para fazer hoje
- [ ] Resolvi um desafio sem olhar e comparei.
- [ ] Testei o oitavo com a rede desligada.
