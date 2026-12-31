# Saltar até a raiz

A bisseção ganha uma casa a cada três passos, mais ou menos. Há um método em que as casas certas **dobram** a cada passo: 1, 3, 7, 14. Com quatro passos, acaba a precisão do computador. O preço: ele pode ir embora e nunca mais voltar.

**Antes de começar:** o [capítulo 4](/disciplinas/calculo-numerico/cercar-a-raiz), e a tangente, de [Cálculo I](/disciplinas/calculo-1/a-velocidade-de-agora).

## A ideia central: um ponto que não se mexe
Reescreva f(x) = 0 como x = g(x). Chute um x, calcule g(x), e use a resposta como novo x. Se a sequência para em algum lugar, ele é a raiz. É a **iteração de ponto fixo**.

De x³ − x − 2 = 0 saem, entre outras:

- g(x) = raiz cúbica de (x + 2);
- g(x) = x³ − 2.

As duas estão certas, e só uma serve. Com 1,5 na primeira: **1,51829; 1,52094; 1,52132; 1,52137**. Na segunda, foge.

**O critério:** converge se, perto da raiz, |g'(x)| **não passa de um número menor que 1**, e se o chute está perto o bastante. **Por quê?** Seja r a raiz: r = g(r). O erro novo é g(x) − g(r). Pelo [valor médio](/disciplinas/calculo-1/por-que-vale), isso é g'(c)·(x − r), com c entre os dois. Se |g'| não passa de K, menor que 1, cada passo multiplica o erro por K, no máximo, e o ponto não sai de perto. Na primeira, g' vale 0,144 na raiz. Na segunda, 6,9.

## Newton-Raphson
Siga a **tangente** até o zero:

> x novo = x − f(x) ÷ f'(x)

É o ponto fixo em que g' vale **0** na raiz: por isso é tão rápido.

## Exemplo completo: quatro passos

| Passo | Newton, de 1,5 | Secante, de 1 e 2 |
|---|---|---|
| 1 | 1,5217391304 | 1,3333333333 |
| 2 | 1,5213798060 | 1,4626865672 |
| 3 | 1,5213797068 | 1,5311694321 |
| 4 | 1,5213797068 | 1,5209264205 |
| 5 | – | 1,5213763167 |
| 6 | – | 1,5213797080 |
| 7 | – | 1,5213797068 |

A **secante** troca a derivada pela inclinação entre os **dois últimos** pontos. Não pede derivada. É a mesma reta da falsa posição, mas sem cercar: joga fora sempre o mais velho.

## Ordem de convergência
Quanto o erro novo depende do velho? Diz-se que a ordem é **p** quando, perto da raiz:

> erro novo ≈ C × (erro velho)ᵖ, sem os sinais

| Método | Ordem | O que quer dizer |
|---|---|---|
| falsa posição, ponto fixo comum | 1 | o erro é multiplicado por um número menor que 1 |
| bisseção | 1, em média | o trecho cai pela metade; o erro do meio pode até subir num passo |
| secante | 1,618 | no meio |
| Newton | **2** | o erro novo é parecido com o **quadrado** do velho |

As ordens ficam aqui sem prova. Valem perto de uma raiz **simples**. Em Newton, C = |f''/(2f')| na raiz: aqui, 0,768. O erro depois do passo 1 é 0,000359. A previsão para o passo 2 é 0,768 × 0,000359² = 0,000000099. Veio **0,000000099**.

Numa raiz dupla, como a de (x − 1)², Newton só divide o erro por 2: de 2, vai a 1,5; 1,25; 1,125.

## Quando Newton falha
- **Derivada zero ou quase:** a tangente vai longe demais.
- **Volta em círculo:** em x³ − 8x + 16, partindo de 0: vai a 2, volta a 0, vai a 2…
- **Chute ruim:** acha outra raiz, que não era a que se queria.

**O melhor dos dois:** cerque com bisseção, e depois solte Newton. Se ele sair do trecho, volte a cortar. As bibliotecas boas fazem algo assim.

A [demonstração](/laboratorio/saltar-ate-a-raiz) escreve a mesma conta de dois jeitos, segue a tangente, põe três métodos para correr e mostra um chute que vai e volta sem chegar.

## Passo a passo: Newton
1. Isole a raiz.
2. Chute dentro do trecho.
3. Calcule f e f'. f' é quase zero? Outro chute.
4. Ande. Saiu do trecho? Corte ao meio.
5. Pare quando mudar pouco **e** f for pequena.
6. Limite de 50 passos. Passou? Avise, e não devolva o último.

```js
function newton(f, derivada, x) {
  for (let passo = 1; passo <= 50; passo++) {
    const novo = x - f(x) / derivada(x);
    if (Math.abs(novo - x) < 1e-12) return novo;
    x = novo;
  }
  return null; // não chegou: avise
}
const f = (x) => x ** 3 - x - 2;
const raiz = newton(f, (x) => 3 * x ** 2 - 1, 1.5);
console.log(raiz.toFixed(10)); // 1.5213797068
```

## Para fazer hoje
Ache a raiz de 10 com lápis: chute 3 e use (x + 10/x)/2, duas vezes.
