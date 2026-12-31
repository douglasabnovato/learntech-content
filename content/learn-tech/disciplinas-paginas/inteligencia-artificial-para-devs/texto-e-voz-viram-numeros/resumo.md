# Texto e voz viram números

O telefone da cooperativa recebe recados o dia todo. "O caminhão não passou." "Vocês pegam óleo?" "Quero doar papelão." Ivone lê um por um e separa em três pastas. Téo quer que o programa separe. Mas um programa soma e compara números, e um recado não é número.

**Para quem é.** Quem quer classificar textos sem começar por um modelo gigante. **Para ir mais fundo:** a regra de Bayes contada com pessoas, em [O teste deu positivo](/disciplinas/probabilidade/o-teste-deu-positivo).

## A ideia central: contar o que aparece
O **processamento de linguagem natural** (PLN) trabalha com a língua de gente. O material tem camadas: um conjunto de textos é um **corpus**; cada texto tem frases; cada frase, pedaços. O pedaço é o **token**. Pode ser uma palavra, parte dela ou um sinal.

O caminho mais simples até os números é a **sacola de palavras**: esqueça a ordem e conte quantas vezes cada uma aparece.

## Exemplo completo: três pastas
```js
const recados = [
  ['o caminhão não passou na minha rua', 'reclamação'], ['não passou de novo e o saco ficou na chuva', 'reclamação'],
  ['o caminhão quebrou o meu portão', 'reclamação'], ['que dia o caminhão passa na rua sete', 'pergunta'],
  ['vocês recebem óleo de cozinha', 'pergunta'], ['que horas a cooperativa abre', 'pergunta'],
  ['tenho muito papelão para doar', 'doação'], ['posso doar uma geladeira velha', 'doação'], ['quero doar latas e papelão', 'doação'],
];
const separar = (texto) => texto.toLowerCase().match(/\p{L}+/gu) ?? [];
console.log(separar('O caminhão NÃO passou!'));
```
```tela
[ 'o', 'caminhão', 'não', 'passou' ]
```

O `\p{L}` quer dizer "qualquer letra". Com `[a-z]`, "caminhão" viraria dois pedaços, e "não", também.

Agora, o **Naive Bayes**. Para cada pasta, ele pergunta: que chance cada palavra do recado tem de aparecer aqui? E junta as respostas, como se uma palavra não tivesse nada a ver com a outra. É mentira, e daí vem o "ingênuo" do nome. Mesmo assim, costuma acertar a pasta.

```js
const vezes = {}, total = {}, quantos = {}, palavras = new Set();
for (const [texto, pasta] of recados) {
  quantos[pasta] = (quantos[pasta] ?? 0) + 1;
  vezes[pasta] ??= {};
  for (const p of separar(texto)) {
    vezes[pasta][p] = (vezes[pasta][p] ?? 0) + 1;
    total[pasta] = (total[pasta] ?? 0) + 1;
    palavras.add(p);
  }
}
function pastas(texto) {
  return Object.keys(quantos).map((pasta) => {
    let nota = Math.log(quantos[pasta] / recados.length);
    for (const p of separar(texto)) if (palavras.has(p)) nota += Math.log(((vezes[pasta][p] ?? 0) + 1) / (total[pasta] + palavras.size));
    return [pasta, nota];
  }).sort((a, b) => b[1] - a[1]);
}
const ver = (texto) => console.log(texto, '→', pastas(texto).map(([p, n]) => `${p} ${n.toFixed(1)}`).join(' | '));
ver('o caminhão não passou hoje');
ver('quero doar um sofá');
ver('que dia abre');
```
```tela
o caminhão não passou hoje → reclamação -12.7 | pergunta -15.9 | doação -17.1
quero doar um sofá → doação -7.0 | pergunta -9.2 | reclamação -9.4
que dia abre → pergunta -10.7 | doação -13.1 | reclamação -13.5
```

A maior nota ganha. Elas são negativas porque usamos o **logaritmo**: multiplicar muitas chances pequenas acabaria em zero no computador, e somar logaritmos, não. O **+ 1** evita outro desastre: sem ele, uma palavra nunca vista numa pasta daria chance zero e apagaria todas as outras.

Agora, os tropeços:

```js
ver('adorei o trabalho de vocês');
ver('oi');
```
```tela
adorei o trabalho de vocês → pergunta -11.1 | reclamação -11.2 | doação -13.1
oi → reclamação -1.1 | pergunta -1.1 | doação -1.1
```

Um elogio virou "pergunta", por um fio. E "oi" empatou nas três. Falta uma pasta **"não sei"**: se a diferença entre as duas primeiras for pequena, mande para Ivone. Isso pega a dúvida, e não todo recado estranho: "adorei o caminhão novo" ainda cai em reclamação, com folga.

## Nem toda palavra vale igual
"O" e "de" aparecem em textos de todo assunto e dizem pouco. São as **palavras vazias** (*stopwords*). Há dois tratamentos:

- **tirar** as da lista. Cuidado: "não" está em muitas listas, e "não passou" sem o "não" vira o contrário;
- **pesar**: conte quantas vezes a palavra está no texto e multiplique por um valor maior quanto **menos** textos a têm. É o **TF-IDF**.

O IDF costuma ser o **logaritmo** de "textos ÷ textos com a palavra", e cada ferramenta tem um ajuste. O [manual do scikit-learn](https://scikit-learn.org/stable/modules/feature_extraction.html) mostra a fórmula dele e diz em que difere da dos livros.

## O que a sacola perde: a ordem
```js
const sacola = (t) => separar(t).sort().join(' ');
console.log(sacola('o cachorro mordeu o carteiro') === sacola('o carteiro mordeu o cachorro'));
```
```tela
true
```

Para a sacola, são a mesma frase. Três respostas, da mais simples à mais cara:

1. **Pares de palavras** (*bigramas*): conte "não passou" como uma peça.
2. **Redes recorrentes** (RNN): leem um token por vez e levam adiante uma **memória**. Em textos longos, o começo se apaga, porque a culpa some ao voltar muitos passos. A **LSTM** e a **GRU** têm portões que decidem o que guardar e o que esquecer. A **bidirecional** lê também de trás para a frente.
3. **Transformer**, de 2017: cada token olha para todos os outros e dá um peso a cada um; nos que escrevem texto, olha só para os anteriores. É a **atenção**, e está na base dos modelos de conversa de 2026.

Nesses modelos, cada token vira uma lista de números, um **vetor**, ajustada no treino. Palavras usadas em lugares parecidos ficam com vetores parecidos.

## Voz: medir o ar muitas vezes por segundo
O som é o ar vibrando. O microfone mede a pressão em intervalos iguais, e cada medida vira um número: é a **amostragem**. Com 44.100 medidas por segundo, 5 segundos são 220.500 números. De quantas medidas se precisa? De **mais que o dobro** da vibração mais rápida que se quer guardar. Com menos, acontece isto:

```js
const medir = (vibracoes, porSegundo) =>
  Array.from({ length: 6 }, (_, i) => (Math.sin(2 * Math.PI * vibracoes * i / porSegundo) + 0).toFixed(2)).join(' ');
console.log('7 por segundo:', medir(7, 10));
console.log('3 por segundo:', medir(3, 10));
```
```tela
7 por segundo: 0.00 -0.95 0.59 0.59 -0.95 0.00
3 por segundo: 0.00 0.95 -0.59 -0.59 0.95 0.00
```

Medidas dez vezes por segundo, a vibração de 7 dá os números da de 3, com o sinal trocado. Quem recebe só os números ouve um som mais grave, que não existia.

Do som ao texto, os sistemas cortam a gravação em fatias de centésimos de segundo, medem quanto há de grave e de agudo em cada uma e procuram a sequência de letras mais provável, com a ajuda de um modelo da língua. É ele que escolhe entre "sessão" e "seção".

## Passo a passo: classificar mensagens
1. Leia cem mensagens. Que pastas existem de verdade?
2. Tire nome, telefone e endereço antes de guardar.
3. Peça a duas pessoas que separem as mesmas cinquenta. Onde discordam?
4. Comece com sacola de palavras e Naive Bayes.
5. Crie a pasta "não sei", e leia toda semana uma amostra das outras.
6. Só troque por um modelo maior se ele ganhar no [teste](/disciplinas/inteligencia-artificial-para-devs/decorou-ou-aprendeu), e some o preço.

## Para fazer hoje
- [ ] Separe dez mensagens suas em três pastas e anote as duas palavras que mais entregam cada pasta.
