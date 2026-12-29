# Ler um gráfico

"A que preço vendo o pastel?" Barato demais, não paga o recheio. Caro demais, ninguém compra. Em algum lugar no meio está a resposta, e um desenho mostra onde.

## A ideia central: cada ponto é uma resposta

Um ponto no **plano cartesiano** é um par: (6, 160) diz "com o preço 6, o lucro é 160". Primeiro o de baixo, depois o do lado. (160, 6) é outro ponto, e outra frase.

| O que procurar | Onde está no desenho | O que responde |
|---|---|---|
| **raiz** | onde a altura é zero | quando dá zero? |
| **máximo** | o ponto mais alto | qual é o maior valor? Melhor ou pior, depende do assunto |
| **mínimo** | o ponto mais baixo | e o menor? |
| **sobe** ou **desce** | da esquerda para a direita | mais disso dá mais daquilo? |

## Exemplo completo: o preço do pastel
Cada pastel custa R$ 2. Dona Célia estima vender 100 menos 10 para cada real do preço: a R$ 4, seriam 60. É uma estimativa, a testar no primeiro dia.

> lucro(p) = (p − 2) × (100 − 10p)

```js
const lucro = (p) => (p - 2) * (100 - 10 * p);
for (let p = 1; p <= 11; p++) {
  const valor = lucro(p);
  const barra = valor > 0 ? '#'.repeat(valor / 10) : '';
  console.log(`${String(p).padStart(2)} ${String(valor).padStart(5)} ${barra}`.trimEnd());
}
```
```tela
 1   -90
 2     0
 3    70 #######
 4   120 ############
 5   150 ###############
 6   160 ################
 7   150 ###############
 8   120 ############
 9    70 #######
10     0
11   -90
```

Leia em voz alta:

- **Raízes: 2 e 10.** A R$ 2, não há ganho. A R$ 10, ninguém compra.
- **Máximo: R$ 6**, com lucro de R$ 160. Duas respostas diferentes: *onde* está o melhor e *quanto* ele vale.
- **Sobe até 6 e desce depois.**
- **É igual dos dois lados:** o melhor preço fica no meio das raízes, (2 + 10) ÷ 2.

E uma armadilha: a R$ 11, a fórmula "vende" −10 pastéis. O −90 é só a conta seguindo sozinha. A estimativa vale até R$ 10; o [capítulo 4](/disciplinas/matematica-e-logica/uma-entrada-uma-saida) dá nome a isso.

## Intervalos: a ponta entra ou não?
"Preço entre 2 e 10" deixa dúvida. A notação resolve:

| Escrita | Desenho | Quer dizer |
|---|---|---|
| [2, 10] | ●──● | 2 ≤ p ≤ 10: com as pontas |
| (2, 10) ou ]2, 10[ | ○──○ | 2 < p < 10: sem elas |
| [2, 10) ou [2, 10[ | ●──○ | 2 ≤ p < 10: só a primeira |
| [2, +∞) | ●──→ | de 2 em diante |

Na escrita, (2, 10) também poderia ser um ponto: o assunto diz qual dos dois é, e ]2, 10[ evita a dúvida. Com centavos, separe por ponto e vírgula.

O preço que **dá lucro** está em (2, 10). O tamanho do intervalo é 8 nos três primeiros casos: uma ponta não ocupa espaço.

## Distância: o valor absoluto
A distância de x até 6, sem sinal, se escreve |x − 6|. "Preço a no máximo 1 real do ideal" é |p − 6| ≤ 1, ou seja, [5, 7]. Nesse intervalo, o lucro não cai abaixo de 150.

## O que é e o que não é função
Um gráfico é de **função** quando cada valor de baixo tem **uma** resposta. Passe uma régua em pé pelo desenho: se ela tocar a linha em dois pontos, não é.

Preço → lucro é função. Lucro → preço, não: 120 vem de R$ 4 e de R$ 8.

E função não precisa ter fórmula. A tabela "hora → tamanho da fila", anotada no papel, é uma.

## Cuidado com o material
O material escreve o segundo trimestre do ano como o intervalo [4, 6]. Num intervalo de números reais estão também 4,5 e 5,99. Se os meses são inteiros, escreva {4, 5, 6}. A diferença aparece no programa: "até o mês 6" inclui o dia 30 de junho?

## Passo a passo: ler antes de concluir
1. O que está em cada eixo, e em que unidade?
2. O eixo começa em zero?
3. Leia um ponto em voz alta, como frase.
4. Ache raiz, máximo e mínimo.
5. Diga onde sobe e onde desce.
6. Pergunte o que o desenho **não** mostra: quem mediu, quando, quantas vezes.

## Para fazer hoje
- [ ] Peguei um gráfico de uma notícia e conferi onde o eixo começa.
