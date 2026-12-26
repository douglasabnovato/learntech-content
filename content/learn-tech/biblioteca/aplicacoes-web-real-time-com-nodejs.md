# Aplicações web real-time com Node.js, de Caio Ribeiro Pereira: avisar sem que perguntem

**O que é.** Um livro brasileiro que constrói uma agenda com bate-papo: Express, sessões, Socket.IO, MongoDB, Redis, testes e produção.

**Para quem.** Quem já fez um servidor simples e quer mensagens na hora.

**O que foi lido para esta página.** O começo do capítulo 1 e do 3 (por que não bloquear), o 6 em parte (conexão aberta, bate-papo, salas e eventos), o começo da 7.6 (histórico) e as seções 9.2 e 9.3 (vários processos). O resto não é avaliado aqui. O exemplo é nosso e foi executado.

## A ideia central: quem sabe da novidade é quem fala
No pedido comum, a página pergunta e o servidor responde. Se nada mudou, a viagem foi à toa. Numa conexão que **fica aberta**, o servidor fala quando há o que dizer.

| O que você precisa | Escolha | Por quê |
|---|---|---|
| um número novo a cada minuto | perguntar de novo | é o mais simples, e um minuto de atraso não incomoda |
| só o servidor avisa | eventos do servidor (SSE) | é HTTP comum, e o navegador reconecta sozinho |
| os dois lados falam o tempo todo | WebSocket | um canal só, nos dois sentidos |

O livro vai direto ao terceiro caso, com o Socket.IO. Comece pela primeira linha que resolver.

## Exemplo completo: a fila da cantina
A cozinha termina um pedido, e o celular de quem espera avisa. Só o servidor fala: SSE basta.

**Parte 1: a sala.** Uma lista de quem ouve e os últimos avisos, numerados.

```js
export function criarSala(guardar = 100) {
  const ouvintes = new Set();
  const recentes = [];
  let numero = 0;
  return {
    entrar(avisar, desde = numero) {
      const perdeu = desde > numero || desde < numero - recentes.length;
      if (!perdeu) recentes.filter((e) => e.numero > desde).forEach((e) => avisar(e));
      ouvintes.add(avisar);
      return { perdeu, sair: () => ouvintes.delete(avisar) };
    },
    publicar(texto) {
      const evento = { numero: ++numero, texto };
      recentes.push(evento);
      if (recentes.length > guardar) recentes.shift();
      for (const avisar of ouvintes) {
        try { avisar(evento); } catch { ouvintes.delete(avisar); }
      }
      return evento;
    },
    quantos: () => ouvintes.size,
  };
}
```

**Parte 2: o servidor.** Cada aviso vira um texto com `id` e `data`, e termina com uma linha em branco.

```js
import { createServer } from 'node:http';

export function criarServidor(sala) {
  return createServer((pedido, resposta) => {
    if (pedido.url !== '/avisos') return resposta.writeHead(404).end();
    resposta.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' });
    resposta.write(': conectado\n\n');
    const enviar = (e) => resposta.write(`id: ${e.numero}\ndata: ${JSON.stringify(e)}\n\n`);
    const ultimo = pedido.headers['last-event-id'] ?? '';
    const desde = /^\d{1,15}$/.test(ultimo) ? Number(ultimo) : undefined;
    const { perdeu, sair } = sala.entrar(enviar, desde);
    if (perdeu) resposta.write('event: recarregar\ndata: {}\n\n');
    resposta.on('close', sair);
  });
}
```

**Parte 3: a página.** Ela precisa de um `<ul id="lista">`.

```js
const fonte = new EventSource('/avisos');
fonte.onmessage = (e) => {
  const item = document.createElement('li');
  item.textContent = JSON.parse(e.data).texto;
  document.querySelector('#lista').append(item);
};
fonte.addEventListener('recarregar', () => location.reload());
```

Quando a rede volta, o navegador reconecta e manda sozinho o último `id`, no cabeçalho `Last-Event-ID`. Por isso o aviso 42 não se perde.

## Passo a passo
1. Escreva em uma frase quem avisa quem, e quanto atraso é aceitável.
2. Escolha a primeira linha da tabela que atende.
3. Numere os avisos e guarde os últimos.
4. Tire da lista quem saiu.
5. Desligue a rede por 10 segundos e veja se algo se perdeu.
6. Só depois pense em dois servidores.

## Exercícios resolvidos
### 1. O preço de perguntar
São 200 celulares perguntando a cada 5 segundos. Saem 30 avisos por hora.

<details>
<summary>Resposta do exercício 1</summary>

200 ÷ 5 = 40 pedidos por segundo, ou **144.000 por hora**. Com a conexão aberta, são 30 × 200 = **6.000** envios. É 24 vezes menos.

</details>

### 2. O atraso de perguntar
Com a pergunta a cada 5 segundos, quanto demora a notícia?

<details>
<summary>Resposta do exercício 2</summary>

No pior caso, **5 segundos**. Em média, 2,5.

</details>

### 3. Qual escolher?
(a) Previsão do tempo na tela da recepção. (b) Progresso de um arquivo sendo convertido. (c) Duas pessoas desenhando no mesmo quadro.

<details>
<summary>Resposta do exercício 3</summary>

(a) Perguntar de novo. (b) SSE: só o servidor sabe. (c) WebSocket: os dois mandam traços sem parar.

</details>

### 4. O nome que vira código
No bate-papo do livro, a mensagem é montada como HTML e entra na página com `innerHTML`. O que acontece se alguém escrever `<img src=x onerror=...>`?

<details>
<summary>Resposta do exercício 4</summary>

O navegador de **quem recebe** executa. Nossa página usa `textContent`, e o texto aparece como texto. É o primeiro ponto a mudar se você seguir o livro.

</details>

### 5. A sala secreta
O livro dá à sala um nome feito com MD5 da data e hora. Dá para adivinhar?

<details>
<summary>Resposta do exercício 5</summary>

Dá. A data em texto vai até o segundo: numa hora, são só **3.600** nomes possíveis. Embaralhar não cria surpresa. Use `crypto.randomUUID()` e, além do nome, confira se a pessoa pode entrar.

</details>

### 6. Um ouvinte com defeito
O celular de uma pessoa causa erro no envio. Os outros recebem?

<details>
<summary>Resposta do exercício 6</summary>

Sim, por causa do `try`. Sem ele, o laço pararia nela, e todos os seguintes ficariam sem aviso.

</details>

### 7. Ausência longa
A sala guarda 100 avisos. O celular viu o 20 e volta quando já se está no 150.

<details>
<summary>Resposta do exercício 7</summary>

O mais antigo guardado é o 51. Do 21 ao 50 não há como recuperar: `perdeu` é verdadeiro, e a página recarrega. Mandar só o que resta, calado, seria pior: a pessoa acharia que viu tudo.

</details>

### 8. O servidor reiniciou
A contagem voltou a zero, e o celular diz que viu o 41.

<details>
<summary>Resposta do exercício 8</summary>

41 é maior que o número atual, e `perdeu` é verdadeiro de novo. Sem essa conferência, ele ficaria mudo até o aviso 42. Se o servidor já passou do 41 na nova contagem, o número sozinho não denuncia a troca: guarde os avisos num banco.

</details>

### 9. Quatro processos
Para usar o computador todo, o livro liga um processo por núcleo. A cozinha fala com um deles. Quem ouve?

<details>
<summary>Resposta do exercício 9</summary>

Só quem está conectado **ao mesmo processo**: com quatro e gente bem dividida, um quarto. O livro mostra problema parecido com o login guardado na memória, e resolve com o Redis, um lugar comum aos quatro. Para os avisos vale a mesma saída.

</details>

## O que envelheceu
O exemplar lido usa Node 0.10 e Socket.IO 0.9: aproveite o desenho, e não os comandos. Ele diz que faltam navegadores com WebSocket; hoje os atuais têm. A editora anuncia uma edição atualizada para o Node 16.

## Onde encontrar
Caio Ribeiro Pereira, editora Casa do Código. O exemplar lido não traz o ano. A edição atual está na [página da editora](https://www.casadocodigo.com.br/products/livro-nodejs).

## Para fazer hoje
- [ ] Escrevi por que o meu projeto precisa, ou não, de tempo real.
