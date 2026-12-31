# Toda função tem volta?

Do CPF se chega à pessoa. Do mês de aniversário, não: há gente demais em cada mês. As duas são funções, e só uma se desfaz. Saber qual é qual evita apagar uma informação que não volta.

**Antes de começar:** o que é função, em [Uma entrada, uma saída](/disciplinas/matematica-e-logica/uma-entrada-uma-saida), e domínio, do [capítulo 1](/disciplinas/calculo-1/distancia-nao-tem-sinal).

## Os números que se usam
Os **naturais** contam. Os **inteiros** incluem os negativos. Os **racionais** são as frações. Os **reais** preenchem a reta toda, com os que não são fração: a raiz de 2, o π. Um **intervalo** é um pedaço da reta: [2, 5] inclui as pontas, e (2, 5), não.

## A ideia central: para voltar, cada saída precisa de um dono só
- **Injetora:** entradas diferentes dão saídas diferentes. Nenhuma saída tem dois donos.
- **Sobrejetora:** toda saída prometida é alcançada. Nenhuma fica sem dono.
- **Bijetora:** as duas coisas. Só ela tem **inversa**, a função que volta.

No gráfico, uma reta deitada corta a injetora no máximo uma vez. E o gráfico da inversa é o mesmo, refletido na diagonal y = x.

## Exemplo completo: achar a inversa
Escreva y = f(x), isole x e troque as letras.

> a inversa de `3x + 6` é `x/3 − 2`

> a inversa de `(x + 1)/(x − 2)` é `(2x + 1)/(x − 1)`

**E x²?** Não é injetora: 3 e −3 dão 9. A saída é **recortar** a entrada. Com x ≥ 0, a inversa de `x²` é `raiz(x)`. O recorte é uma escolha, e precisa ser dito.

## A galeria

| Família | Marca | Exemplo |
|---|---|---|
| constante, identidade, 1º grau | reta | `3x + 6` |
| módulo | bico | módulo de x |
| quadrática | parábola | `x²` |
| polinomial | lisa, com subidas e descidas | `x³ − 3x²` |
| racional | pode fugir onde o de baixo é zero | `1/x` |
| exponencial | multiplica por igual a cada passo | `2ˣ` |
| logarítmica | desfaz a exponencial | `ln(x)` |
| trigonométrica | repete | `sen(x)` |

**Par ou ímpar.** Par: f(−x) = f(x), como x² e o cosseno. O gráfico é igual dos dois lados. Ímpar: f(−x) = −f(x), como x³ e o seno. A maioria não é nenhuma das duas.

**Periódica.** Repete a cada passo fixo. O seno, a cada 2π.

## Exponencial e logaritmo
A inversa de `exp(x)` é `ln(x)`. Por isso ln(1) = 0, ln(ab) = ln(a) + ln(b), e o logaritmo só aceita positivos. Em outra base: a inversa de `2ˣ` é `ln(x)/ln(2)`.

## Voltar do seno
O seno repete, então não é injetor. Recorta-se de −π/2 a π/2, e a inversa é o **arco-seno**. Cada arco tem o seu recorte:

| Arco | Aceita | Devolve |
|---|---|---|
| arcsen | de −1 a 1 | de −π/2 a π/2 |
| arccos | de −1 a 1 | de 0 a π |
| arctg | qualquer real | de −π/2 a π/2, sem as pontas |

Cuidado: arcsen(sen(3)) não é 3. O 3 está fora do recorte. Dá π − 3, ou **0,1416**.

## As hiperbólicas
Um cabo pendurado por duas pontas não faz uma parábola. Faz um **cosseno hiperbólico**. São combinações da exponencial:

- senh(x) = (exp(x) − exp(−x)) ÷ 2, ímpar;
- cosh(x) = (exp(x) + exp(−x)) ÷ 2, par;
- tgh(x) = senh(x) ÷ cosh(x), sempre entre −1 e 1.

O nome vem de uma igualdade parecida com a do círculo: **cosh² − senh² = 1**. E as inversas são logaritmos:

- a inversa de `senh(x)` é `ln(x + raiz(x² + 1))`, para qualquer x;
- com x ≥ 0, a inversa de `cosh(x)` é `ln(x + raiz(x² − 1))`, que aceita de 1 em diante;
- a inversa de `tgh(x)` é `ln((1 + x)/(1 − x))/2`, que aceita entre −1 e 1, sem as pontas.

O cosseno hiperbólico é par, e por isso precisa do recorte.

A [demonstração](/laboratorio/toda-funcao-tem-volta) liga pessoas a crachás e a meses, recorta uma parábola, desfaz uma conta e mostra por que o arco-seno não devolve o 3.

## Passo a passo: tem volta?
1. Quais são as entradas permitidas? E as saídas prometidas?
2. Ache duas entradas com a mesma saída. Achou? Não é injetora.
3. Há saída sem dono? Encolha a promessa.
4. Não é injetora e você precisa voltar? Recorte, e escreva o recorte.
5. Isole x e troque as letras.
6. Teste: ida e volta devolvem o número?

## Para fazer hoje
Escolha um campo de um cadastro. Dele se volta à pessoa? Sempre?
