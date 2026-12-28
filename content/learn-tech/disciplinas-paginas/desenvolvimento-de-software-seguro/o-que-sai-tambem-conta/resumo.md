# O que sai também conta

O recado de um torcedor dizia "sou <b>campeão", sem fechar a marca, e o resto da página ficou em negrito até o rodapé. O Rui riu. Depois ficou sério: se deu para mandar um negrito, dava para mandar um programa. E ele rodaria no computador de **cada** pessoa que abrisse a página, com a conta dela.

**Para quem é.** Quem mostra na tela, num arquivo ou num registro algo que veio de fora. Leia antes o [capítulo 4](/disciplinas/desenvolvimento-de-software-seguro/recado-nao-e-ordem). **Para ir mais fundo:** `textContent` e a página viva, em [A lista que responde](/disciplinas/desenvolvimento-web-ads/a-lista-que-responde).

## A ideia central: escapar para o lugar onde vai cair
Um texto não é perigoso em si. Ele fica perigoso **num lugar**. O `<` é inofensivo num arquivo de texto e abre uma marca no HTML. A quebra de linha é inofensiva no HTML e cria uma linha falsa num registro.

**Escapar** é escrever o texto de um jeito que aquele lugar leia como texto. Por isso se escapa na **saída**, na última hora, quando se sabe para onde vai. Guarde o original.

| Lugar | O que estraga | O que fazer |
|---|---|---|
| dentro de uma marca, `<p>…</p>` | `<` e `&` | escapar para HTML |
| dentro de um atributo com aspas | `"` | escapar para HTML, **sempre com aspas em volta** |
| num endereço, depois do `?` | `&`, `#`, espaço | `encodeURIComponent` |
| num `href` inteiro | `javascript:` | aceitar só `https:` e `http:` |
| num registro de linhas | quebra de linha | escrever como JSON |

Quando o texto de um estranho roda como programa na página dos outros, o nome é **XSS**. A maioria das ferramentas de tela de hoje já escapa sozinha. O perigo mora nas portas de fuga delas, que têm nomes como `innerHTML`.

## Exemplo completo: o recado na página
```js
const TROCAS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => TROCAS[c]);
function enderecoSeguro(texto) {
  try {
    const u = new URL(texto);
    return ['https:', 'http:'].includes(u.protocol) ? u.href : null;
  } catch { return null; }
}
function mostrar({ nome, recado, site }) {
  const link = enderecoSeguro(site);
  const quem = link ? `<a href="${escapar(link)}">${escapar(nome)}</a>` : escapar(nome);
  return `<p>${quem}: ${escapar(recado)}</p>`;
}
console.log(mostrar({ nome: "D'Ávila", recado: 'sou <b>campeão</b> & feliz <3', site: 'https://example.org/?a=1&b=2' }));
console.log(mostrar({ nome: 'Zé', recado: 'oi', site: 'javascript:alert(1)' }));
```
```tela
<p><a href="https://example.org/?a=1&amp;b=2">D&#39;Ávila</a>: sou &lt;b&gt;campeão&lt;/b&gt; &amp; feliz &lt;3</p>
<p>Zé: oi</p>
```

O negrito aparece agora como as letras `<b>`, e o `<3` continua um coração torto, como o ouvinte quis. No segundo caso, o endereço foi embora e o nome ficou. **Escapar não bastaria** ali: `javascript:alert(1)` não tem nenhum dos cinco sinais. O lugar "endereço" pede outra regra.

Escapar duas vezes também é defeito. Se o banco já guarda `&lt;b&gt;`, o HTML sai `&amp;lt;b…`, a pessoa vê `&lt;b&gt;` na tela em vez de `<b>`, e ninguém sabe mais qual era o original.

## Só o que foi pedido
A página do recado precisa do nome e do texto. O servidor manda isto:

```js
const linha = { id: 7, nome: 'Lia', recado: 'oi, mãe', telefone: '0000-0000', ip: '192.0.2.10' };
const publico = ({ nome, recado }) => ({ nome, recado });
console.log('tudo  :', JSON.stringify(linha));
console.log('certo :', JSON.stringify(publico(linha)));
```
```tela
tudo  : {"id":7,"nome":"Lia","recado":"oi, mãe","telefone":"0000-0000","ip":"192.0.2.10"}
certo : {"nome":"Lia","recado":"oi, mãe"}
```

A tela não mostrava o telefone, então parecia tudo bem. Mas ele estava na **resposta**, a uma tecla de distância. Monte a saída campo a campo, como na entrada. Se amanhã a tabela ganhar uma coluna `cpf`, ela não sai sozinha.

## O erro tem dois leitores
Quem usa quer saber o que fazer. Quem conserta quer saber o que houve. São dois textos, ligados por um código:

```js
let contador = 0;
const registro = [];
function responder(erro) {
  const codigo = 'E' + String(++contador).padStart(4, '0');
  registro.push({ codigo, detalhe: erro.message });
  return `Não deu para guardar o seu recado. Tente em alguns minutos. Se continuar, conte este código: ${codigo}`;
}
console.log(responder(new Error('connect ECONNREFUSED banco-interno:5432')));
console.log(registro[0]);
```
```tela
Não deu para guardar o seu recado. Tente em alguns minutos. Se continuar, conte este código: E0001
{ codigo: 'E0001', detalhe: 'connect ECONNREFUSED banco-interno:5432' }
```

O endereço do banco ficou em casa. Em produção, sorteie o código: um contador conta a todos quantos erros vocês têm.

## O registro também é uma saída
Um recado com quebra de linha pode **fabricar** uma linha de registro:

```js
const nome = 'Zé\n2026-12-26 10:00 admin entrou';
console.log('em texto:\n2026-12-26 09:59 recado de ' + nome);
console.log('em JSON:\n' + JSON.stringify({ hora: '2026-12-26 09:59', acao: 'recado', nome }));
```
```tela
em texto:
2026-12-26 09:59 recado de Zé
2026-12-26 10:00 admin entrou
em JSON:
{"hora":"2026-12-26 09:59","acao":"recado","nome":"Zé\n2026-12-26 10:00 admin entrou"}
```

Em JSON, a quebra vira `\n` escrito, e a linha continua sendo uma. E alguns dados nunca entram no registro: senha, código de sessão, chave, documento. O registro vai para cópias, para a tela de suporte, para o anexo de um e-mail. Ele vaza como tudo o mais.

## Passo a passo: revisar as saídas
1. Liste onde aparece texto de fora: página, e-mail, planilha, registro, resposta de API.
2. Escreva ao lado o **lugar** exato: marca, atributo, endereço, linha.
3. Use o recurso pronto da sua ferramenta. Procure as portas de fuga e justifique cada uma.
4. Monte a resposta campo a campo.
5. Separe a mensagem de quem usa da de quem conserta.
6. Teste com `<b>oi</b>`, com aspas e com uma quebra de linha.

## Para fazer hoje
- [ ] Abra as ferramentas do navegador num sistema seu e leia uma resposta inteira do servidor. Sobrou algum campo?
