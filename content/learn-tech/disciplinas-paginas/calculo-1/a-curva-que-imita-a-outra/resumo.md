# A curva que imita a outra

Um processador soma e multiplica. Como ele sabe quanto é o seno de 0,5? Uma resposta possível: com um polinômio que finge ser o seno. Com só dois termos, ele acerta três casas.

**Antes de começar:** a aproximação pela reta, do [capítulo 8](/disciplinas/calculo-1/a-reta-que-faz-conta-de-cabeca).

## A ideia central: copie mais que a inclinação
A tangente copia o valor e a inclinação. E se copiar também a curvatura? E a mudança da curvatura? Cada derivada a mais é um grau a mais no polinômio. Perto de 0, a **fórmula de Taylor** diz:

> f(0) + f'(0)·x + f''(0)·x²/2! + f'''(0)·x³/3! + …

O fatorial está ali porque derivar x³ três vezes deixa 6. A divisão o cancela, e cada derivada fica exatamente a que se queria. Perto de outro ponto a, use as derivadas em a, e (x − a) no lugar de x.

## Exemplo completo: a exponencial
Todas as derivadas de exp(x) em 0 valem 1. Então:

> 1 + x + x²/2 + x³/6 + x⁴/24 + …

Em x = 1, isso dá o número e:

| Até o grau | Valor | Falta |
|---|---|---|
| 1 | 2,0000 | 0,7183 |
| 2 | 2,5000 | 0,2183 |
| 3 | 2,6667 | 0,0516 |
| 4 | 2,7083 | 0,0099 |
| 5 | 2,7167 | 0,0016 |

## Mais três

| Função | Imitação perto de 0 |
|---|---|
| sen(x) | x − x³/6 + x⁵/120 − … |
| cos(x) | 1 − x²/2 + x⁴/24 − … |
| ln(1 + x) | x − x²/2 + x³/3 − … |

O seno é ímpar, e só tem potências ímpares. O cosseno, pares.

Seno de 0,5, com dois termos: 0,5 − 0,125/6 = **0,47917**. De verdade: 0,47943. Em programa, cada termo sai do anterior, e não é preciso calcular fatorial:

```js
function seno(x, termos) {
  let termo = x, soma = 0;
  for (let k = 1; k <= termos; k++) {
    soma += termo;
    termo *= (-x * x) / ((2 * k) * (2 * k + 1)); // do x para o x³, do x³ para o x⁵
  }
  return soma;
}
console.log(seno(0.5, 2).toFixed(5)); // 0.47917
console.log(seno(0.5, 4).toFixed(5)); // 0.47943
```

## Quanto falta?
O erro ao parar no grau n parece com o termo seguinte, com a derivada num ponto **entre** 0 e x:

> erro = f⁽ⁿ⁺¹⁾(c)·xⁿ⁺¹ ÷ (n + 1)!

Não se sabe quem é c. Não faz mal: basta saber até onde a derivada pode chegar. No seno, ela nunca passa de 1. E há um detalhe a favor: o termo de x⁴ do seno é **zero**. Então x − x³/6 é a imitação até o grau 3 e também até o **grau 4**. Use n = 4: com dois termos em 0,5, o erro não passa de 0,5⁵/120 = 0,00026. Isso é garantia, e não palpite. A fórmula do erro fica aqui sem prova. Com n = 0, a fórmula é o teorema do valor médio, do [capítulo 11](/disciplinas/calculo-1/por-que-vale).

## Nem sempre mais é melhor
ln(1 + x) em x = 2 vale 1,0986. A imitação dá:

| Até o grau | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Valor | 2,000 | 0,000 | 2,667 | −1,333 |

Cada termo **piora**. Ela só serve de −1 a 1, sem o −1. A exponencial, o seno e o cosseno servem em toda parte, mas longe de 0 pedem muitos termos.

A [demonstração](/laboratorio/a-curva-que-imita-a-outra) aumenta o grau até a curva encostar no seno, soma o número e, mostra uma imitação que piora e tira voltas de um ângulo grande.

## Passo a passo: imitar
1. Escolha o centro: perto de onde vai usar, e fácil.
2. Calcule as derivadas ali.
3. Divida cada uma pelo fatorial.
4. Que erro você aceita? Prenda a derivada seguinte e ache o grau.
5. Confira que o ponto está na região em que serve.
6. Compare com um valor conhecido.

## Para fazer hoje
Some 1 + 1 + 1/2 + 1/6 + 1/24 + 1/120 na calculadora. Quantas casas de e você acertou?
