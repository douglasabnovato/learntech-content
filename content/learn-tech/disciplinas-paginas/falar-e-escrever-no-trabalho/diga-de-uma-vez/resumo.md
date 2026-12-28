# Diga de uma vez

O Renato foi escrever para a prefeitura, pedindo o salão. Caprichou:

"Vimos por meio desta solicitar a V. Sa. que seja verificada a possibilidade de que nos venha a ser estar sendo cedido o espaço que se encontra localizado na praça, a fim de que possamos estar realizando…"

A Dona Célia leu em voz alta e perdeu o fôlego no meio.

— O que você quer, meu filho?

— O salão. Às quintas.

— Então escreva isso.

**Para quem é.** Para quem acha que texto de trabalho precisa ser difícil. **Para ir mais fundo:** o que cada texto deve ter, no [capítulo 3](/disciplinas/falar-e-escrever-no-trabalho/para-quem-e-este-texto); uma apresentação reescrita e comentada, no guia [Pitch pessoal](https://douglasabnovato.github.io/career/guias/pitch-pessoal.html).

## A ideia central: a pessoa lê uma vez só

[Linguagem simples](https://en.wikipedia.org/wiki/Plain_language) é escrever para que a pessoa ache o que precisa, entenda e use, na primeira leitura. Não é escrever "infantil". Um texto claro respeita o tempo de quem lê, inclusive de quem sabe muito.

| Peso | Como aparece | Mais leve |
|---|---|---|
| **quês demais** | "peço que me diga o que é que falta" | "diga o que falta" |
| **gerúndio à toa** | "vou estar enviando" | "vou enviar", "envio hoje" |
| **voz passiva** | "foi decidido o cancelamento" | "a diretoria cancelou" |
| **verbo disfarçado** | "fazer a verificação de" | "verificar" |
| **repetição** | "encarar de frente", "há dois anos atrás" | "encarar", "há dois anos" |
| **enfeite** | "vimos por meio desta" | comece pelo assunto |

## Exemplo completo: emagrecer a carta

**1. Ache o pedido.** Usar o salão da praça, às quintas.

**2. Ponha-o na frente, com quem faz o quê.** "Pedimos o salão da praça às quintas, das 18h às 22h, de março a junho."

**3. Dê o motivo em uma frase.** "O Cineclube Aurora passa filmes de graça para cerca de 40 moradores."

**4. Diga o próximo passo.** "Podemos assinar o termo nesta semana. Quem pode nos atender?"

**5. Leia em voz alta.** Se faltar ar, há um ponto faltando.

### Um ajudante, e não um juiz

Dá para fazer um programa que **aponta** alguns dos pesos. Quem decide é você:

```js
const sinais = [
  ['gerúndio à toa', /\b(vou|vai|vamos|vão|possa|possamos) estar \p{L}+ndo\b/giu],
  ['repetição', /\b(há \p{L}+ anos atrás|encarar de frente|elo de ligação|surpresa inesperada)\b/giu],
  ['enfeite', /\b(vimos por meio desta|venho por meio desta)\b/giu],
];
function olhar(texto) {
  const frases = texto.split(/(?<=[.!?])\s+/);
  const maior = Math.max(...frases.map((f) => f.split(/\s+/).length));
  const ques = (texto.match(/(?<!\p{L})que(?!\p{L})/giu) ?? []).length;
  const achados = sinais.flatMap(([nome, regra]) => (texto.match(regra) ?? []).map((t) => `${nome}: "${t}"`));
  return [`maior frase: ${maior} palavras; quês: ${ques}`, ...achados];
}
const antes = 'Vimos por meio desta solicitar que seja verificado o pedido que fizemos há dois anos atrás, para que possamos estar usando o salão.';
const depois = 'Pedimos o salão às quintas. Fizemos o mesmo pedido há dois anos.';
console.log(olhar(antes).join('\n'));
console.log('---');
console.log(olhar(depois).join('\n'));
```
```tela
maior frase: 23 palavras; quês: 3
gerúndio à toa: "possamos estar usando"
repetição: "há dois anos atrás"
enfeite: "Vimos por meio desta"
---
maior frase: 7 palavras; quês: 0
```

O programa erra dos dois jeitos. "Vou estar viajando na quinta" está certo: naquela hora, a viagem estará acontecendo. E uma frase sem nenhum sinal pode não dizer nada.

### Nem todo gerúndio é gerundismo

O [gerundismo](https://pt.wikipedia.org/wiki/Gerundismo) é usar "estar + gerúndio" para uma ação simples e futura. "Vou estar transferindo a ligação" promete um processo sem fim. "Transfiro agora" promete uma ligação. Quem fala assim muitas vezes quer ser gentil. O problema não é a pessoa: é que a frase não diz quando.

### Nem toda voz passiva é ruim

"O filme foi restaurado em 1998." Quem restaurou não importa aqui, e a frase está ótima. A passiva incomoda quando **esconde** o responsável: "erros foram cometidos".

## Frases com dois sentidos

| Frase | Pode ser | Conserto |
|---|---|---|
| "O Renato falou com o diretor na sala **dele**." | na sala de qual dos dois? | "na sala do diretor" |
| "Vi o homem com o binóculo." | quem tinha o binóculo? | "Com o binóculo, vi o homem." |
| "Vendem-se armários para escritórios usados." | o que é usado? | "armários usados, para escritórios" |

Quem escreveu não percebe: já sabe o que quis dizer. Dê o texto a outra pessoa.

## Passo a passo: revisar em cinco minutos

1. Risque a primeira frase. Fez falta? Muitas vezes, não.
2. Ache o verbo principal e quem o faz. Ponha-os perto.
3. Divida a frase que passa de umas 25 palavras.
4. Corte o que se repete.
5. Troque a palavra difícil, se a fácil diz o mesmo. Termo técnico certo **fica**: explique-o uma vez.
6. Procure "dele", "isso" e "mesmo": está claro a quem se referem?
7. Leia em voz alta, ou peça a alguém.

## Para fazer hoje

- [ ] Pegue a última mensagem longa que você enviou e reescreva-a com a metade das palavras.
