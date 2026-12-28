# O programa de ontem

O computador da sorveteria tinha um programa antigo, de 2008. Ninguém lembrava quem escreveu. Ele multiplicava três medidas para achar o volume de um pote.

O Ivo testou com 1, 2 e 3. Deu 6.

— Está certo!

A Nair, que ajudava no balcão, pegou um pote de verdade:

— Põe 2, 3 e 4.

Deu 6 outra vez.

**Para quem é.** Para quem recebeu um código que "sempre funcionou". **Para ir mais fundo:** escolher bons testes, em [O programa rodou. Está certo?](/disciplinas/algoritmos-if/o-programa-rodou-esta-certo). Lá, o programa é seu. Aqui, é de outra pessoa, e alguém depende dele.

## A ideia central: faça o erro aparecer antes de mexer

Consertar é diferente de reescrever. Você não sabe tudo o que o programa faz, e alguém depende dele. A ordem protege:

| Passo | Pergunta |
|---|---|
| repetir | com que entrada o erro **sempre** aparece? |
| encolher | qual é a menor entrada que ainda erra? |
| suspeitar | que linha explicaria esse número? |
| mudar **uma** coisa | o caso errado ficou certo? |
| rodar tudo de novo | os casos que davam certo continuam certos? |
| guardar | o caso virou teste? |

## Exemplo completo: quatro defeitos

Os defeitos vieram de programas de estudo de 2008, em VisuAlg. O primeiro está transcrito. Os outros foram refeitos por nós, com o mesmo erro. **Não executamos nada no VisuAlg**: o que foi testado é o JavaScript.

### 1. A posição no lugar do conteúdo

Só o miolo do programa, como estava:

```text
resultado<-1
para i de 1 ate 3 faca
  leia(vet[i])
  resultado<-resultado*i
fimpara
```

E consertado:

```text
resultado<-1
para i de 1 ate 3 faca
  leia(vet[i])
  resultado<-resultado*vet[i]
fimpara
```

Os dois, em JavaScript:

```js
function produtoAntigo(v) {
  let r = 1;
  for (let i = 0; i < v.length; i++) r = r * (i + 1);
  return r;
}
function produto(v) {
  let r = 1;
  for (let i = 0; i < v.length; i++) r = r * v[i];
  return r;
}
for (const v of [[1, 2, 3], [2, 3, 4]]) console.log(v.join(' x '), '| antigo:', produtoAntigo(v), '| novo:', produto(v));
```
```tela
1 x 2 x 3 | antigo: 6 | novo: 6
2 x 3 x 4 | antigo: 6 | novo: 24
```

O programa multiplicava os **números das posições**, contadas a partir de 1, e não o que estava guardado nelas. Com 1, 2 e 3, posição e conteúdo são iguais, e o teste passa por sorte.

**O teste que acha:** valores cujo produto não seja 6, que é 1 × 2 × 3. Com 7, 4 e 5, o certo é 140. Trocar a ordem não basta: 3, 2 e 1 também dão 6.

### 2. A variável trocada

Converter segundos em horas, minutos e segundos:

```js
function horaAntiga(s) {
  const hora = Math.floor(s / 3600);
  const resto = s % 3600;
  const minuto = Math.floor(resto / 60);
  const segundo = minuto % 60;
  return `${hora}:${minuto}:${segundo}`;
}
function hora(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${m}:${s % 60}`;
}
for (const s of [3661, 3725]) console.log(s, '| antigo:', horaAntiga(s), '| novo:', hora(s));
```
```tela
3661 | antigo: 1:1:1 | novo: 1:1:1
3725 | antigo: 1:2:2 | novo: 1:2:5
```

O segundo saía do minuto. Com 3.661, os dois valem 1, e ninguém percebe.

**O teste que acha:** uma entrada em que minuto e segundo sejam diferentes, e a conta de volta. Horas × 3.600 + minutos × 60 + segundos tem de dar o número de entrada. Com 3.725, o antigo dá 3.722.

### 3. A média que passa do maior

Média de duas notas, a segunda com peso dobrado:

```js
const mediaAntiga = (a, b) => ((a + b) * 2) / 3;
const media = (a, b) => (a + b * 2) / 3;
for (const [a, b] of [[6, 0], [9, 9], [4, 7]]) console.log(a, b, '| antigo:', mediaAntiga(a, b), '| novo:', media(a, b));
```
```tela
6 0 | antigo: 4 | novo: 2
9 9 | antigo: 12 | novo: 9
4 7 | antigo: 7.333333333333333 | novo: 6
```

O peso caiu sobre as duas notas, e o divisor ficou 3. Duas notas 9 davam 12.

**O teste que acha:** valores iguais. A média de 9 e 9 é 9, com qualquer peso. Para outros defeitos, valores iguais escondem o erro: cada teste pega um tipo.

### 4. O acumulador que começa em zero

Fatorial é o produto de 1 até o número: 4! = 1 × 2 × 3 × 4 = 24.

```js
function fatorialAntigo(n) {
  let r = 0;
  for (let j = 1; j <= n; j++) r = r * j;
  return r;
}
function fatorial(n) {
  let r = 1;
  for (let j = 1; j <= n; j++) r = r * j;
  return r;
}
console.log([0, 1, 4].map(fatorialAntigo).join(' '), '|', [0, 1, 4].map(fatorial).join(' '));
```
```tela
0 0 0 | 1 1 24
```

Zero vezes qualquer coisa é zero. **Soma começa em 0; multiplicação, em 1.** Com o 1 no começo, o caso 0! = 1 sai de graça, porque o laço nem roda.

A [demonstração](/laboratorio/o-programa-de-ontem) roda os quatro, linha por linha.

### Guarde os casos

```js
const casos = [
  ['produto', produto([2, 3, 4]), 24],
  ['hora', hora(3725), '1:2:5'],
  ['média de iguais', media(9, 9), 9],
  ['fatorial de zero', fatorial(0), 1],
];
for (const [nome, veio, esperado] of casos) console.log(veio === esperado ? 'ok' : 'ERRO', nome);
```
```tela
ok produto
ok hora
ok média de iguais
ok fatorial de zero
```

Da próxima vez que alguém mexer, rode estes quatro casos: se um desses erros voltar, eles avisam.

## Passo a passo: consertar sem quebrar

1. Copie o programa. Trabalhe na cópia, ou num ramo do [controle de versão](/fundamentos-da-web/git-e-github).
2. Anote o que ele responde hoje em três casos.
3. Ache a menor entrada que erra e calcule à mão a resposta certa.
4. Siga as linhas com essa entrada, numa tabela.
5. Mude uma linha e rode **todos** os casos.
6. Escreva em uma frase o que estava errado, e guarde o caso.

## Para fazer hoje

- [ ] Pegar um programa seu, antigo, e testar com valores iguais e com uma lista vazia.
