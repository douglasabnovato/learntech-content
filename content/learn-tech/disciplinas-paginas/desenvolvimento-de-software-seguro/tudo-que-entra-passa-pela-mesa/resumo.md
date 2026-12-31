# Tudo que entra passa pela mesa

Na rádio, nenhum recado vai direto ao microfone: passa antes pela mesa da Dalva. O site não tinha mesa. Numa manhã chegaram um recado vazio, um com 40 mil letras, um pedido para o dia 31 de fevereiro e o recado de um senhor chamado D'Ávila, que o sistema recusou. Dos quatro, só o último estava certo.

**Para quem é.** Quem recebe dados de formulário, endereço, arquivo ou outro sistema. **Para ir mais fundo:** o formulário e o servidor em PHP, em [Receber um formulário](/disciplinas/desenvolvimento-web-ads/receber-um-formulario).

## A ideia central: diga o que serve, e recuse o resto
Há dois jeitos de conferir. Um lista o que é **proibido**: sem `<`, sem `script`, sem aspas. Sempre falta um, e ainda barra o D'Ávila. O outro descreve o que é **aceito**, e recusa tudo que não couber na descrição.

Cada campo responde a quatro perguntas, nesta ordem:

| Pergunta | Recado | Dia do pedido |
|---|---|---|
| Qual o **tipo**? | texto | texto no formato `2026-12-31` |
| Que **tamanho**? | 1 a 280 | 10 |
| Que **forma**? | sem caracteres de controle | quatro, dois e dois algarismos |
| Faz **sentido**? | tem algo que se veja | o dia existe e ainda não passou |

As três primeiras olham o dado sozinho. A quarta precisa saber do assunto, e é a que mais esquecem.

## Exemplo completo: a mesa do site
A função recebe algo desconhecido e devolve uma de duas coisas: um pedido **limpo**, ou a lista de motivos.

```js
function diaExiste(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;
  const d = new Date(texto + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === texto;
}
const letras = (t) => [...t].length;
const seVe = (t) => /[\p{L}\p{N}\p{P}\p{S}]/u.test(t);
function conferir(entrada, hoje) {
  const erros = [];
  const e = entrada && typeof entrada === 'object' ? entrada : {};
  const nome = typeof e.nome === 'string' ? e.nome.normalize('NFC').trim() : '';
  const recado = typeof e.recado === 'string' ? e.recado.replaceAll('\r\n', '\n').normalize('NFC').trim() : '';
  if (!seVe(nome) || letras(nome) > 80) erros.push('nome: de 1 a 80 letras');
  if (!seVe(recado) || letras(recado) > 280) erros.push('recado: de 1 a 280 letras');
  if (/[\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(nome + recado.replaceAll('\n', ''))) erros.push('há caractere de controle');
  if (typeof e.dia !== 'string' || !diaExiste(e.dia)) erros.push('dia: não existe');
  else if (e.dia < hoje) erros.push('dia: já passou');
  return erros.length ? { erros } : { pedido: { nome, recado, dia: e.dia } };
}
const casos = [
  { nome: "Seu D'Ávila", recado: 'Um abraço para a Rua 3 <3', dia: '2026-12-31', admin: true },
  { nome: '  ', recado: 'a'.repeat(40000), dia: '2027-02-31' },
  { nome: ['Lia'], recado: 'oi', dia: '2026-01-01' },
  null,
];
for (const c of casos) console.log(JSON.stringify(conferir(c, '2026-12-26')));
```
```tela
{"pedido":{"nome":"Seu D'Ávila","recado":"Um abraço para a Rua 3 <3","dia":"2026-12-31"}}
{"erros":["nome: de 1 a 80 letras","recado: de 1 a 280 letras","dia: não existe"]}
{"erros":["nome: de 1 a 80 letras","dia: já passou"]}
{"erros":["nome: de 1 a 80 letras","recado: de 1 a 280 letras","dia: não existe"]}
```

Repare em quatro decisões:

1. **O D'Ávila e o `<3` passam.** São texto legítimo. O apóstrofo e o sinal de menor só viram perigo em **outro lugar**, e é lá que se cuida deles: capítulos [4](/disciplinas/desenvolvimento-de-software-seguro/recado-nao-e-ordem) e [5](/disciplinas/desenvolvimento-de-software-seguro/o-que-sai-tambem-conta).
2. **O `admin: true` sumiu.** O pedido limpo é montado campo a campo. Copiar o objeto inteiro deixaria o ouvinte escolher campos que ninguém ofereceu.
3. **Recusar é melhor do que consertar.** Tirar pedaços do recado muda o que a pessoa escreveu, e o que sobra pode formar outra coisa. Aparar as pontas e juntar formas equivalentes da mesma letra ou do fim de linha é o máximo.
4. **Só o pedido limpo segue.** O resto do programa nunca mais vê a `entrada`.

Dois detalhes do código: `seVe` recusa o recado feito só de espaços de largura zero, que parece vazio e não é (ela pode vir antes do tamanho, porque não tem repetição e não trava); e `letras` conta 🎵 como um, enquanto o `.length` contaria dois.

Falta uma regra, de propósito: `9999-12-31` passa. Quantos dias à frente a rádio aceita? Quem sabe é a Dalva.

## Número que não é o que parece
O tipo engana mais do que a forma:

```js
for (const t of ['', ' ', '12', '1e3', '0x10', '-1', '1.5', '12abc']) {
  const certo = /^[0-9]{1,4}$/.test(t);
  console.log(JSON.stringify(t).padEnd(8), 'Number:', String(Number(t)).padEnd(5), 'parseInt:', String(parseInt(t, 10)).padEnd(4), 'aceito:', certo);
}
```
```tela
""       Number: 0     parseInt: NaN  aceito: false
" "      Number: 0     parseInt: NaN  aceito: false
"12"     Number: 12    parseInt: 12   aceito: true
"1e3"    Number: 1000  parseInt: 1    aceito: false
"0x10"   Number: 16    parseInt: 0    aceito: false
"-1"     Number: -1    parseInt: -1   aceito: false
"1.5"    Number: 1.5   parseInt: 1    aceito: false
"12abc"  Number: NaN   parseInt: 12   aceito: false
```

O campo vazio virou zero, `1e3` virou mil, e o `parseInt` aceitou metade de `12abc`. Confira a **forma do texto** antes, e só então converta.

## A conferência que vira o problema
Uma expressão regular também gasta tempo. Algumas, com um texto feito sob medida, tentam **todas** as divisões possíveis antes de desistir. A culpada costuma ser uma repetição dentro de outra, como `(a+)+`. Contamos as tentativas com um programa que faz o mesmo tipo de busca:

```js
function tentativas(n) { // quantas tentativas até desistir de dividir n letras em grupos
  let conta = 0;
  const tentar = (resta) => { for (let g = resta; g >= 1; g--) { conta++; tentar(resta - g); } };
  tentar(n);
  return conta;
}
console.log([5, 10, 15, 20].map((n) => `${n} letras: ${tentativas(n)}`).join('\n'));
```
```tela
5 letras: 31
10 letras: 1023
15 letras: 32767
20 letras: 1048575
```

Cada letra a mais **dobra** o trabalho. O motivo, e o jeito de ler que não dobra, estão em [Linguagens Formais, capítulo 2](/disciplinas/linguagens-formais/seguir-todos-os-caminhos). Com 40 letras, seria mais de um trilhão. Três cuidados: limite o tamanho **antes** da expressão, a começar pelo tamanho do pedido inteiro, no servidor; evite repetição dentro de repetição, e teste com um texto comprido que quase combina.

## Arquivo também é entrada
O nome diz `vinheta.mp3`. O nome é um texto que a pessoa escreveu. Para arquivo, confira o tamanho, a lista curta de tipos aceitos e os primeiros bytes. Depois dê **você** um nome novo, e guarde fora da pasta que o site publica:

```js
const comeca = (bytes, marca) => marca.every((b, i) => bytes[i] === b);
const TIPOS = { mp3: [0x49, 0x44, 0x33], png: [0x89, 0x50, 0x4e, 0x47] };
const tipoDe = (bytes) => Object.keys(TIPOS).find((t) => comeca(bytes, TIPOS[t])) ?? 'recusado';
console.log(tipoDe([0x49, 0x44, 0x33, 4]), tipoDe([0x89, 0x50, 0x4e, 0x47]), tipoDe([0x3c, 0x68, 0x74, 0x6d]));
```
```tela
mp3 png recusado
```

Os primeiros bytes ajudam, e não provam: um arquivo pode começar como imagem e ter outra coisa dentro. E há MP3 sem essa marca, que aqui seria recusado. Por isso são várias conferências, e não uma.

## Passo a passo: pôr uma mesa na porta
1. Liste todas as entradas: formulário, endereço, cabeçalho, *cookie*, arquivo, resposta de outro sistema.
2. Para cada campo, responda às quatro perguntas.
3. Escreva uma função que devolve o pedido limpo ou os motivos.
4. Chame essa função **no servidor**, na primeira linha.
5. Diga à pessoa o que corrigir, com palavras, sem culpar.
6. Teste com vazio, enorme, tipo trocado, campo a mais e nome com apóstrofo.

## Para fazer hoje
- [ ] Escolha um formulário seu e mande direto ao servidor, na sua máquina, um campo que a tela não oferece. Veja se ele some.
