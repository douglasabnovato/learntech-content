# Primeiros passos com Node.js, de João Rubens: um servidor sem instalar nada além do Node

**O que é.** Um livro brasileiro e direto: o que é o Node, um servidor com o módulo `http`, módulos, Express, banco de dados, login e publicação.

**Para quem.** Quem só usou JavaScript no navegador.

**O que foi lido para esta página.** O capítulo 3 (o que é o Node), o 4 (o primeiro servidor), o 5 (módulos) e o 12 (sessões). O resto não é avaliado aqui. O exemplo é nosso e foi executado.

## A ideia central: um atendente só, que não fica parado
O Node atende com **uma** linha de execução. Parece pouco. Funciona porque ele não espera: pede o dado ao banco, atende o próximo e volta quando a resposta chega.

| Tarefa | Quem trabalha | O atendente fica livre? |
|---|---|---|
| ler arquivo, consultar banco, chamar outro site | o disco, o banco, a rede | sim, se usar `await` |
| calcular, ordenar milhões de itens, montar um texto enorme | o próprio atendente | **não**: todos esperam |

O defeito mais comum do iniciante mora na segunda linha.

## Exemplo completo: o mural do bairro
Ler avisos e publicar avisos. São três peças, cada uma com uma tarefa.

**Peça 1: as regras.** Não sabe nada de rede. Recebe texto, devolve código e corpo.

```js
export function criarMural() {
  const avisos = [];
  return function responder(metodo, endereco, corpo = '') {
    const caminho = endereco.split('?')[0];
    if (caminho !== '/avisos') return { codigo: 404, corpo: { erro: 'Não achei esta página' } };
    if (metodo === 'GET') return { codigo: 200, corpo: avisos };
    if (metodo !== 'POST') return { codigo: 405, corpo: { erro: 'Aqui dá para ler e publicar' }, permite: 'GET, POST' };
    let dado;
    try { dado = JSON.parse(corpo); } catch { return { codigo: 400, corpo: { erro: 'O texto enviado não é JSON' } }; }
    const texto = typeof dado?.texto === 'string' ? dado.texto.trim() : '';
    if (!texto || texto.length > 200) return { codigo: 400, corpo: { erro: 'O aviso precisa ter de 1 a 200 letras' } };
    const aviso = { id: avisos.length + 1, texto };
    avisos.push(aviso);
    return { codigo: 201, corpo: aviso };
  };
}
```

**Peça 2: a leitura.** O que a pessoa envia chega em pedaços. Aqui eles são juntados, com um limite.

```js
async function lerCorpo(pedido, limite = 10_000) {
  const partes = [];
  let tamanho = 0;
  for await (const parte of pedido) {
    tamanho += parte.length;
    if (tamanho <= limite) partes.push(parte);
  }
  return tamanho > limite ? null : Buffer.concat(partes).toString('utf8');
}
```

**Peça 3: o servidor.** Só liga as duas.

```js
import { createServer } from 'node:http';

export function criarServidor(responder = criarMural()) {
  return createServer(async (pedido, resposta) => {
    try {
      const corpo = await lerCorpo(pedido);
      const r = corpo === null
        ? { codigo: 413, corpo: { erro: 'Texto grande demais' } }
        : responder(pedido.method, pedido.url, corpo);
      const cabecalhos = { 'content-type': 'application/json; charset=utf-8' };
      if (r.permite) cabecalhos.allow = r.permite;
      resposta.writeHead(r.codigo, cabecalhos);
      resposta.end(JSON.stringify(r.corpo));
    } catch {
      resposta.destroy();
    }
  });
}
```

Para ligar, some ao fim do arquivo `criarServidor().listen(3000, '127.0.0.1')` e salve como `mural.mjs`. Rode `node mural.mjs` e abra `http://127.0.0.1:3000/avisos`: aparece `[]`.

## Passo a passo
1. Instale a versão do Node marcada como **LTS**.
2. Escreva as regras numa função sem rede, e teste-a.
3. Ligue o servidor em `127.0.0.1`.
4. Peça um endereço certo, um errado e um método errado.
5. Mande um texto que não é JSON, um vazio e um enorme.
6. Só então pense em instalar o Express.

## Exercícios resolvidos
### 1. Em que ordem aparece?

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

<details>
<summary>Resposta do exercício 1</summary>

**A, D, C, B.** Primeiro termina o que já está rodando. Depois vêm as promessas prontas. O relógio, mesmo em zero, fica para a volta seguinte.

</details>

### 2. Três consultas
Elas levam 30, 20 e 50 ms, e nenhuma depende da outra. Quanto demora?

<details>
<summary>Resposta do exercício 2</summary>

Uma por vez, 30 + 20 + 50 = **100 ms**. Juntas, com `await Promise.all([a(), b(), c()])`, cerca de **50 ms**: o tempo da mais lenta. Se a terceira depende da primeira, são 30 + 50 = 80.

</details>

### 3. A conta pesada
Um relatório ocupa o atendente por 200 ms. Dez pessoas pedem juntas. Quanto espera a última?

<details>
<summary>Resposta do exercício 3</summary>

10 × 200 = **2 segundos**, e quem só queria o mural espera também. Aqui `await` não ajuda: não há ninguém trabalhando fora.

</details>

### 4. A página que não carrega
O servidor recebe o pedido, escreve no terminal, e o navegador fica rodando. O que faltou?

<details>
<summary>Resposta do exercício 4</summary>

`resposta.end()`. O livro mostra isso de propósito no primeiro servidor. Todo caminho do código precisa responder.

</details>

### 5. 404 ou 405?

<details>
<summary>Resposta do exercício 5</summary>

`/nada` dá **404**: o endereço não existe. `DELETE /avisos` dá **405**: existe, mas não aceita essa ação. O cabeçalho `allow` diz o que aceita.

</details>

### 6. O endereço com pergunta
O livro compara `request.url == '/teste'`. E se pedirem `/teste?pagina=2`?

<details>
<summary>Resposta do exercício 6</summary>

Não é igual, e a página existente fica sem resposta. Por isso separamos no `?` antes de comparar.

</details>

### 7. Quem consegue acessar?
Qual a diferença entre `listen(3000)` e `listen(3000, '127.0.0.1')`?

<details>
<summary>Resposta do exercício 7</summary>

Sem o endereço, o Node aceita conexões da rede toda, inclusive do Wi-Fi da cantina. Com `127.0.0.1`, só do seu computador.

</details>

### 8. Desistiu no meio
Alguém começa a enviar um texto e a rede cai. O que acontece sem o `try`?

<details>
<summary>Resposta do exercício 8</summary>

A leitura falha, ninguém trata o erro, e o Node **encerra o servidor para todos**. Com o `try`, só aquele pedido termina.

</details>

### 9. O servidor que esquece
Cada pedido HTTP chega sem memória do anterior. Como o site sabe que você já entrou?

<details>
<summary>Resposta do exercício 9</summary>

O servidor guarda uma sessão e entrega um código, que o navegador devolve num cookie a cada pedido. Duas perguntas para o seu: a sessão está só na memória? Então reiniciar desconecta todos, como o livro avisa. O cookie tem `HttpOnly`, `Secure` e `SameSite`? Sem isso, fica mais fácil roubá-lo ou usá-lo.

</details>

## O que envelheceu
- O livro cita o Node 7.4 e ensina `require`. Hoje o Node também aceita `import`, como nesta página.
- Diz que o Node não cria outras linhas de execução. Hoje existe o `worker_threads`, para contas pesadas.
- Sugere o editor Atom, que foi descontinuado.
- O login do exemplo compara nome e senha escritos no código. Serve para entender a sessão, e nunca para usar.

## Onde encontrar
João Rubens, editora Casa do Código, ISBN 978-85-5519-285-2. Está na [página da editora](https://www.casadocodigo.com.br/products/livro-primeiros-passos-node).

## Para fazer hoje
- [ ] Liguei o mural e pedi um endereço errado de propósito.
