# Transformar o acaso

O lado de um quadrado é sorteado entre 0 e 1, por igual. A área também fica entre 0 e 1. Também é por igual? Não: metade das áreas fica abaixo de 1/4. Passar o acaso por uma conta muda a sua forma.

**Antes de começar:** média e balanço, dos capítulos [4](/disciplinas/probabilidade/quanto-da-em-media) e [5](/disciplinas/probabilidade/quanto-isso-balanca), e densidade, do [capítulo 7](/disciplinas/probabilidade/o-onibus-que-nunca-chega). Nas contas, entram derivadas, de [Cálculo I](/disciplinas/calculo-1/as-regras-do-jogo).

## A ideia central: siga os casos, e não a curva
Se Y = g(X), a chance de Y cair num lugar é a chance de X cair **onde g leva até lá**. Traduza a pergunta sobre Y numa pergunta sobre X.

## Exemplo completo: a área do quadrado
X é o lado, uniforme de 0 a 1. Y = X². Pela acumulada:

> chance de Y ≤ y = chance de X ≤ raiz(y) = raiz(y)

Em y = 1/4: **1/2**. Derivando, a densidade é 1/(2·raiz(y)): alta perto do zero.

**A mesma conta, em fórmula.** Se g só sobe ou só desce, e a volta x = h(y) tem derivada, então:

> densidade de Y em y = densidade de X em h(y) × |h'(y)|

Aqui, h(y) = raiz(y), e h'(y) = 1/(2·raiz(y)). O módulo está ali porque, se g desce, h' é negativa. Se g sobe e desce, parta em pedaços e some.

A média de Y não precisa disso. É a média de x² com a densidade de X: **1/3**. E o quadrado da média de X é 1/4. Média da conta e conta da média são coisas diferentes.

**Quando a conta é uma reta.** Para Y = aX + b: média a·m + b, e variância **a²** vezes a de X. O b só desloca.

**Fabricar o acaso.** Passe um sorteio uniforme pela inversa da acumulada, e sai a curva que se quiser. Para a exponencial: −média × ln(1 − u). É assim que se fabrica, num programa, o ônibus sem padrão do capítulo 7.

A [demonstração](/laboratorio/transformar-o-acaso) sorteia o lado de um quadrado, fabrica esperas a partir de um número e conta o maior de dois dados.

## Momentos
O **momento** de ordem k é a média de X elevado a k. O primeiro é a média. O segundo dá a variância:

> variância = segundo momento − média²

O terceiro, medido a partir da média, conta para que lado a cauda se estica. O quarto, o peso das pontas.

## A função que guarda todos
A **função geradora de momentos** é a média de exp(tX), para t perto de 0. Parece estranha, e faz três coisas:

1. **Guarda.** A primeira derivada em t = 0 é a média. A segunda, o segundo momento. E assim por diante.
2. **Soma.** Para variáveis independentes, a geradora da soma é o **produto** das geradoras.
3. **Identifica.** Se duas são iguais perto de 0, as variáveis têm a mesma distribuição.

| \ | Geradora |
|---|---|
| Bernoulli | 1 − p + p·exp(t) |
| binomial | a de Bernoulli, elevada a n |
| Poisson | exp(m(exp(t) − 1)) |
| exponencial, de média m | 1/(1 − m·t), com t < 1/m |
| normal | exp(média·t + variância·t²/2) |

**Exemplo completo.** Dois balcões recebem Poisson de 3 e de 2 por hora. A geradora da soma é exp(3(exp(t) − 1)) × exp(2(exp(t) − 1)) = exp(**5**(exp(t) − 1)). É a de um Poisson de média 5. Uma linha, sem somar chance por chance.

Nem toda curva tem geradora: a lognormal e a de Cauchy não têm.

## Passo a passo: a distribuição de uma conta
1. Que valores Y pode ter?
2. Discreta? Junte os casos de X que dão o mesmo Y.
3. Contínua? Escreva "Y ≤ y" como pergunta sobre X.
4. Derive para achar a densidade.
5. Só quer a média? Não faça nada disso: use a média da conta.
6. É uma soma? Tente a geradora.
7. Confira com um sorteio.

## Para fazer hoje
Sorteie dez números de 0 a 1 e eleve ao quadrado. Quantos ficaram abaixo de 1/4?
