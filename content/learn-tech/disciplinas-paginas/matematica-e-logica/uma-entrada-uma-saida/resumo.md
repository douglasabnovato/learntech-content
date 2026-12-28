# Uma entrada, uma saída

Na entrada da festa, cada criança ganha uma pulseira com número. No fim, alguém acha uma pulseira no chão. Dá para saber de quem é? Só se nenhum número foi repetido.

## A ideia central: toda função tem uma promessa

Uma **função** liga cada entrada a **exatamente uma** saída. A mesma entrada dá sempre a mesma resposta.

| Nome | O que é | Na festa |
|---|---|---|
| **domínio** | as entradas aceitas | as crianças que entraram |
| **contradomínio** | as saídas possíveis | os números impressos, 1 a 100 |
| **imagem** | as saídas que **aconteceram** | os números já entregues |

E três perguntas dizem o que dá para fazer com ela:

| A função é… | quando… | então… |
|---|---|---|
| **injetora** | entradas diferentes dão saídas diferentes | a saída identifica a entrada |
| **sobrejetora** | todo o contradomínio foi usado | não sobrou pulseira |
| **bijetora** | as duas coisas | dá para voltar: existe a **inversa** |

## Exemplo completo: a pulseira perdida

```js
function analisar(ligacoes, possiveis) {
  const saidas = Object.values(ligacoes);
  const imagem = new Set(saidas);
  const injetora = imagem.size === saidas.length;
  const sobrejetora = possiveis.every((p) => imagem.has(p));
  return `injetora: ${injetora}, sobrejetora: ${sobrejetora}, tem volta: ${injetora && sobrejetora}`;
}
console.log(analisar({ Bia: 1, Leo: 2, Nina: 3 }, [1, 2, 3]));
console.log(analisar({ Bia: 1, Leo: 2, Nina: 2 }, [1, 2, 3]));
console.log(analisar({ Bia: 1, Leo: 2, Nina: 3 }, [1, 2, 3, 4]));
```
```tela
injetora: true, sobrejetora: true, tem volta: true
injetora: false, sobrejetora: false, tem volta: false
injetora: true, sobrejetora: false, tem volta: false
```

No segundo caso, a pulseira 2 pode ser de Leo ou de Nina. No terceiro, toda pulseira **entregue** acha seu dono, mas a 4 não é de ninguém. Aceite só os números da imagem, e a volta passa a existir.

No gráfico, use a régua **deitada**: se ela toca a linha em dois pontos, a função não é injetora.

## A volta desfaz a ida
A **inversa** devolve a entrada. Preço em reais para fichas de R$ 3: divida por 3. A volta: multiplique por 3.

```js
const codificar = (n) => (n * 7 + 5) % 10;
const decodificar = (n) => ((n + 5) * 3) % 10;
const digitos = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(digitos.map(codificar).join(' '));
console.log(digitos.map(codificar).map(decodificar).join(' '));
```
```tela
5 2 9 6 3 0 7 4 1 8
0 1 2 3 4 5 6 7 8 9
```

Funciona porque 7 × 3 = 21, que termina em 1. E somar 5 de novo desfaz a soma: 5 + 5 = 10, e o último dígito não muda. Troque o 7 por 4, e a função repete saídas: não há mais volta. Isto é um brinquedo para ver a ideia, **não** serve para proteger nada.

## O domínio: o que não se pode perguntar
"Quanto cada um paga, se dividirmos R$ 600 por n pessoas?" é 600 ÷ n. Com n = 0, não há resposta.

| Aparece | Fique de olho em |
|---|---|
| uma divisão | o de baixo não pode ser 0 |
| uma raiz quadrada | o de dentro não pode ser negativo |
| uma situação real | meia pessoa, preço negativo, data que não existe |

O terceiro é o mais esquecido. A fórmula aceita −3 pessoas; a festa, não.

## Cresce, desce, repete
- **Crescente:** se a entrada aumenta, a saída nunca diminui. Se sempre aumenta, sem ficar parada, é **estritamente** crescente, e então é injetora.
- **Decrescente:** se a entrada aumenta, a saída nunca aumenta.
- **Periódica:** repete a cada tanto. O tanto é o **período**. O dia da semana repete a cada 7; o ponteiro das horas, a cada 12 horas. As curvas *seno* e *cosseno* repetem a cada volta completa.

Para achar um valor distante de algo periódico, use o **resto**. Se hoje é sábado, que dia é daqui a 100? 100 = 14 × 7 + 2: segunda-feira.

## Cuidado com o material
O material diz que o domínio de 1 ÷ x é ℝ\* e que o asterisco indica os reais **positivos** sem o zero. O asterisco tira só o zero: os negativos ficam. 1 ÷ (−2) é −0,5, e o próprio gráfico da página mostra esse lado.

## Passo a passo: antes de guardar só a saída
1. Escreva o que entra e o que sai.
2. Liste as entradas proibidas e decida o que responder a elas.
3. Procure duas entradas com a mesma saída. Achou? Não há volta.
4. Se precisar voltar, guarde também a entrada. A exceção é a senha: dela, nunca guarde o original.
5. Se supôs que algo só cresce, escreva o que acontece quando não crescer.

## Para fazer hoje
- [ ] Achei no meu trabalho uma troca que não tem volta, e vi se o original está guardado. Se for senha, o certo é que não esteja.
