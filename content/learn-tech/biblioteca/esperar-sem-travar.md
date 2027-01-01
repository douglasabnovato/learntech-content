# Esperar sem travar

**O que é.** O que fica de seis eventos de programação de uma semana: como o JavaScript espera uma resposta sem parar a página.

**Para quem.** Quem já escreve funções e se perde quando aparece `async`.

**O que foi lido.** Quatro anotações de uma trilha de fundamentos e dos seis eventos, uma delas só em parte. Os vídeos não foram vistos. O código e os exemplos são nossos.

## A ideia central: faça um projeto e mude o tema
Num evento desses, você monta em poucos dias um projeto com servidor, página e aplicativo. Ele dá ritmo e vontade de continuar. O que falta é tempo para entender.

**Escolha um só e mude o tema.** O servidor que guardava salas para alugar pode guardar hortas comunitárias. Para trocar, você precisa entender cada parte.

A ferramenta da semana envelhece. O caminho do dado fica: tela, pedido, servidor, banco, resposta. E a parte que mais confunde nesse caminho é a **espera**.

## Exemplo completo: a horta e o clima
Buscar dados demora. O JavaScript não fica parado: ele combina o que fazer **quando** a resposta chegar. Esta função finge um pedido que leva um tempo:

```js
const esperar = (ms, valor) => new Promise((ok) => setTimeout(() => ok(valor), ms));

async function emFila() {
  const horta = await esperar(100, 'horta');
  const clima = await esperar(100, 'clima');
  return [horta, clima];
}

async function juntos() {
  return Promise.all([esperar(100, 'horta'), esperar(100, 'clima')]);
}
```

| Jeito | Tempo aproximado |
|---|---|
| em fila | **200** milissegundos |
| juntos | **100** milissegundos |

Use a fila só quando o segundo pedido depende do primeiro.

## E se um dos dois falhar?
**O clima falhou. A página da horta deve sumir?** Com `Promise.all`, sim: uma falha derruba o conjunto. Com `Promise.allSettled`, cada um responde por si:

```js
async function pagina(buscarHorta, buscarClima) {
  const [horta, clima] = await Promise.allSettled([buscarHorta(), buscarClima()]);
  if (horta.status === 'rejected') return { erro: 'Não foi possível abrir a horta. Tente de novo.' };
  return { horta: horta.value, clima: clima.status === 'fulfilled' ? clima.value : 'indisponível' };
}
```

A horta é essencial, e o clima, não. Quem decide isso é o produto, e não o JavaScript.

## A resposta que chega fora de ordem
A pessoa digita "al" e depois "alface". A primeira busca demora mais, chega por último, e a tela mostra o resultado errado. A saída é aceitar só a resposta do pedido mais novo:

```js
function criarBusca(buscar, mostrar) {
  let ultimo = 0;
  return async (texto) => {
    const meu = ++ultimo;
    const lista = await buscar(texto);
    if (meu === ultimo) mostrar(lista);
  };
}
```

Para ver a espera num pedido de verdade, leia [Buscar sem recarregar](/disciplinas/desenvolvimento-web-ads/buscar-sem-recarregar).

## Exercícios resolvidos
### 1. Três pedidos levam 100, 300 e 200 milissegundos. Quanto demora em fila, e quanto juntos?

<details>
<summary>Resposta do exercício 1</summary>

Em fila, a soma: **600**. Juntos, o mais lento: **300**.

</details>

### 2. Alguém esqueceu o `await`: `const horta = esperar(100, 'horta')`. O que há em `horta`?

<details>
<summary>Resposta do exercício 2</summary>

Uma **promessa**, e não o texto. Na tela, ela pode aparecer como `[object Promise]`. Quando vir isso, procure o `await` que falta.

</details>

### 3. O clima depende da cidade da horta. Dá para pedir os dois juntos?

<details>
<summary>Resposta do exercício 3</summary>

**Não.** Aqui a fila é o certo:

```js
async function hortaComClima(buscarHorta, buscarClima) {
  const horta = await buscarHorta();
  const clima = await buscarClima(horta.cidade);
  return { ...horta, clima };
}
```

Se isso ficar lento, o servidor pode responder os dois num pedido só.

</details>

### 4. Este código busca 5 hortas, de 100 milissegundos cada. Quanto demora?

```js
async function umaPorVez(ids, buscar) {
  const lista = [];
  for (const id of ids) lista.push(await buscar(id));
  return lista;
}
```

<details>
<summary>Resposta do exercício 4</summary>

**500** milissegundos: o `await` dentro do laço faz fila. Juntas, elas levam **100**:

```js
async function todas(ids, buscar) {
  return Promise.all(ids.map((id) => buscar(id)));
}
```

Com centenas de itens, não peça tudo de uma vez: o servidor pode recusar. Divida em grupos.

</details>

### 5. No `Promise.all`, o clima chegou antes da horta. A ordem do resultado muda?

<details>
<summary>Resposta do exercício 5</summary>

**Não.** O resultado segue a ordem dos pedidos, e não a de chegada. A horta continua na primeira posição.

</details>

### 6. Em que ordem as letras aparecem?

```js
console.log('a');
esperar(0, 'b').then((letra) => console.log(letra));
console.log('c');
```

<details>
<summary>Resposta do exercício 6</summary>

**a, c, b**. Mesmo com zero de espera, o que foi combinado para depois só roda quando o código atual termina.

</details>

### 7. Alguém trocou o `for` por `forEach` com `async`. Por que a lista sai vazia?

```js
async function comForEach(ids, buscar) {
  const lista = [];
  ids.forEach(async (id) => lista.push(await buscar(id)));
  return [...lista];
}
```

<details>
<summary>Resposta do exercício 7</summary>

O `forEach` não espera ninguém: ele dispara os pedidos e segue. O `return` roda antes da primeira resposta. Use o `for` do exercício 4, ou o `Promise.all` com `map`.

</details>

### 8. Em `criarBusca`, o pedido mais novo falhou. O que a pessoa vê?

<details>
<summary>Resposta do exercício 8</summary>

A lista **antiga**, sem nenhum aviso. Trate a falha, e só a do pedido mais novo:

```js
function criarBuscaComAviso(buscar, mostrar, avisar) {
  let ultimo = 0;
  return async (texto) => {
    const meu = ++ultimo;
    try {
      const lista = await buscar(texto);
      if (meu === ultimo) mostrar(lista);
    } catch {
      if (meu === ultimo) avisar('A busca falhou. Tente de novo.');
    }
  };
}
```

</details>

### 9. O servidor não responde nunca. Como desistir depois de um tempo?

<details>
<summary>Resposta do exercício 9</summary>

Ponha o pedido para correr contra um relógio:

```js
function comLimite(pedido, ms) {
  let relogio;
  const limite = new Promise((_, falhar) => {
    relogio = setTimeout(() => falhar(new Error('Demorou demais')), ms);
  });
  return Promise.race([pedido, limite]).finally(() => clearTimeout(relogio));
}
```

A página desiste, mas o pedido continua a caminho. Com `fetch`, dá para cancelar de verdade: `fetch(url, { signal: AbortSignal.timeout(5000) })`.

</details>

### 10. Vale tentar de novo quando um pedido falha?

<details>
<summary>Resposta do exercício 10</summary>

Para **ler** dados, sim, com um limite:

```js
async function tentar(pedir, vezes) {
  for (let i = 1; ; i++) {
    try {
      return await pedir();
    } catch (erro) {
      if (i >= vezes) throw erro;
    }
  }
}
```

Para **gravar**, cuidado: o pedido pode ter dado certo, e só a resposta se perdeu. Repetir uma compra pode cobrar duas vezes. Nesse caso, o servidor precisa reconhecer o pedido repetido. Num sistema de verdade, espere um pouco mais a cada tentativa.

</details>

## Para fazer hoje
- [ ] Rodei `emFila` e `juntos` e medi o tempo.
- [ ] Provoquei a falha do clima, e a página continuou de pé.
- [ ] Escolhi um projeto que copiei e escrevi qual seria o meu tema.
