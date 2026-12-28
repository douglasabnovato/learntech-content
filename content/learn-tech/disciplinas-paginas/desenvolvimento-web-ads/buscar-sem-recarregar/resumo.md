# Buscar sem recarregar

O mural ficou grande, e a busca passou para o servidor. Mas ninguém quer ver a página piscar a cada letra. A saída é pedir **só os dados** e redesenhar só a lista. Essa ideia ganhou o nome de **Ajax**.

## A ideia central: a rede tem quatro respostas

| Situação | Mostre |
|---|---|
| esperando | "Procurando…" |
| chegou, com itens | a lista |
| chegou, vazia | "Nada com 'bola'." |
| falhou | "Não consegui procurar. Tentar de novo?" |

Quem programa só a segunda tem uma página que funciona na própria mesa.

Os dados viajam em **JSON**, que é texto. O `X` de Ajax vinha de XML, o formato da época.

| Em JSON | Escreve-se |
|---|---|
| um aviso, com nome e valor | `{ "nome": "Chaves" }` |
| uma lista | `[ … ]` |
| texto e nome de campo | sempre com aspas **duplas** |
| os outros valores | número, `true`, `false` e `null` |

Não cabem comentário nem vírgula sobrando no fim.

## Exemplo completo: a busca do mural
A função recebe o `buscar` de fora. Na página, é o `fetch`. No teste, um de mentira.

```js
async function pedirAvisos(texto, buscar) {
  const resposta = await buscar('/api/avisos?' + new URLSearchParams({ q: texto }));
  if (!resposta.ok) throw new Error(`O servidor respondeu ${resposta.status}`);
  return resposta.json();
}

const certo = async (endereco) => ({ ok: true, status: 200, json: async () => [{ nome: 'Chaves', endereco }] });
const caido = async () => ({ ok: false, status: 500 });

(async () => {
  console.log(await pedirAvisos('pão & leite', certo));
  await pedirAvisos('x', caido).catch((erro) => console.log(erro.message));
})();
```
```tela
[ { nome: 'Chaves', endereco: '/api/avisos?q=p%C3%A3o+%26+leite' } ]
O servidor respondeu 500
```

**A linha do `ok` é a que mais se esquece.** Para o `fetch`, uma resposta 500 é uma resposta: ele só falha sozinho quando a resposta não chega ao programa, como na queda da rede ou no bloqueio por CORS. O [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) avisa disso e confere o `ok` já no primeiro exemplo.

## A resposta que chega atrasada
A pessoa digita "ch" e depois "chave". O pedido de "ch" demora, chega **por último** e cobre o certo.

```js
const esperar = (ms, valor) => new Promise((r) => setTimeout(r, ms, valor));
const lento = (texto) => esperar(texto === 'ch' ? 40 : 5, `lista de "${texto}"`);

let tela = '';
let ultimo = 0;
async function procurarNaRede(texto) {
  const meu = ++ultimo;
  const lista = await lento(texto);
  if (meu === ultimo) tela = lista;
}

(async () => {
  await Promise.all([procurarNaRede('ch'), procurarNaRede('chave')]);
  console.log(tela);
})();
```
```tela
lista de "chave"
```

Cada pedido tem um número, e só o último pode desenhar.

## A chave não vai na página
O mural quer mostrar fotos de um serviço de imagens, que pede uma chave. O primeiro impulso:

```js
const chave = 'chave-inventada-123';
fetch('https://fotos.exemplo/busca?q=guarda-chuva&chave=' + chave);
```

Tudo o que a página tem, o visitante também tem. Ele abre a aba Rede e copia a chave. Trocar as letras de lugar ou esconder em outro arquivo não muda nada: o navegador precisa dela inteira para fazer o pedido. Quem copiar gasta o seu limite, ou a sua conta.

O caminho certo passa pelo **seu** servidor. A página pede `/api/fotos?q=guarda-chuva`. O servidor põe a chave e devolve só o que a página usa:

```js
async function fotos(texto, chave, buscar) {
  const resposta = await buscar('https://fotos.exemplo/busca?' + new URLSearchParams({ q: texto }), {
    headers: { Authorization: `Bearer ${chave}` },
  });
  if (!resposta.ok) throw new Error('O serviço de fotos não respondeu.');
  return (await resposta.json()).map(({ titulo, endereco }) => ({ titulo, endereco }));
}
const servicoDeMentira = async (_, { headers }) => ({
  ok: headers.Authorization === 'Bearer chave-inventada-123',
  json: async () => [{ titulo: 'Azul', endereco: '/azul.jpg', conta: 'interna' }],
});
(async () => console.log(await fotos('guarda-chuva', 'chave-inventada-123', servicoDeMentira)))();
```
```tela
[ { titulo: 'Azul', endereco: '/azul.jpg' } ]
```

Aqui a chave está escrita porque é inventada. A de verdade vem do ambiente, com `process.env.CHAVE_DAS_FOTOS`: é o assunto do [capítulo 9](/disciplinas/desenvolvimento-web-ads/o-mural-inteiro). Limite também quantos pedidos cada visitante faz, ou o seu servidor vira a porta aberta.

Há chaves feitas para ficar na página, como as de alguns mapas. Elas só são seguras com o limite por endereço de site ligado no painel do serviço. A documentação dele diz qual é o caso.

## O jeito antigo
Antes do `fetch`, usava-se o `XMLHttpRequest`:

| \ | `XMLHttpRequest` | `fetch` |
|---|---|---|
| Avisa que chegou | um evento, com `readyState` igual a 4 | uma promessa |
| Precisa conferir o número | sim, `status` | sim, `ok` |
| Modo que trava a página | existe, e está [em desuso](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest_API/Synchronous_and_Asynchronous_Requests) | não existe |

## Passo a passo
1. Faça a busca funcionar com o formulário comum.
2. Crie, no servidor, um endereço que devolve JSON.
3. Escreva a função que pede, com a conferência do `ok`.
4. Desenhe as quatro situações.
5. Numere os pedidos.
6. Na aba Rede, escolha uma conexão lenta e depois "offline".

## Para fazer hoje
- [ ] Desliguei a rede com a página aberta e vi o que ela diz a quem usa.
