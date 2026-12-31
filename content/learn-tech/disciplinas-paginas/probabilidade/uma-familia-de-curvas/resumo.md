# Uma família de curvas

A normal não sabe contar a vida de um pneu, a nota de uma loja nova nem o tamanho de um arquivo. Para cada história há uma curva feita sob medida. Os nomes assustam, e a leitura é sempre a mesma: a chance é a área.

**Antes de começar:** os moldes do [capítulo 6](/disciplinas/probabilidade/quatro-moldes) e as três curvas do [capítulo 7](/disciplinas/probabilidade/o-onibus-que-nunca-chega).

## A ideia central: escolha pela história
Ninguém decora estas fórmulas. O que se guarda é **que pergunta** cada uma responde. A conta fica com o programa.

## Os que contam

| Molde | A história | Média | Variância |
|---|---|---|---|
| uniforme discreta | n resultados iguais, de 1 a n | (n + 1)/2 | (n² − 1)/12 |
| Bernoulli | uma tentativa: 1 ou 0 | p | p(1 − p) |
| binomial | acertos em n tentativas | np | np(1 − p) |
| geométrica | tentativas até o 1º acerto | 1/p | (1 − p)/p² |
| **binomial negativa** | tentativas até o **r-ésimo** acerto | r/p | r(1 − p)/p² |
| Poisson | quantos num período | m | m |
| hipergeométrica | ruins (R) em n tirados de N, sem volta | nR/N | n(R/N)(1 − R/N)(N − n)/(N − 1) |

A binomial negativa é uma soma de r geométricas. Por isso a média e a variância se multiplicam por r.

As chances de duas que ainda não tinham conta:

- uniforme discreta: 1/n para cada valor de 1 a n;
- binomial negativa: C(n − 1, r − 1) · pʳ · (1 − p)ⁿ⁻ʳ, para n a partir de r. A última tentativa é acerto, e os outros r − 1 acertos se espalham antes.

**Cuidado com o nome:** muitos programas contam as **falhas** antes do r-ésimo acerto, e não as tentativas. A média fica menor em r. Leia a ajuda da função.

## Os que medem

| Curva | A história | Exemplo | Média | Variância |
|---|---|---|---|---|
| Gama | soma de k esperas exponenciais | k = 3, escala 10 | 30,00 | 300,00 |
| Weibull | tempo de vida, com desgaste | forma k = 2, escala 10 | 8,86 | 21,46 |
| Beta | uma proporção, de 0 a 1 | a = 8 e b = 2 | 0,80 | 0,015 |
| Lognormal | produto de muitos efeitos | μ = 0 e σ = 1, do logaritmo | 1,65 | 4,67 |
| Qui-quadrado | soma dos quadrados de n normais padrão independentes | n = 4 | 4,00 | 8,00 |
| t de Student | média de poucas medidas | ν = 5, ou 6 medidas | 0,00 | 1,67 |
| F de Snedecor | razão entre dois balanços | graus a = 4 e b = 10 | 1,25 | 1,56 |
| Gama invertida | 1 dividido por uma Gama | forma a = 4, escala b = 30 | 10,00 | 50,00 |
| Gaussiana inversa | tempo até alcançar uma marca, à deriva | média 10, forma λ = 40 | 10,00 | 25,00 |

Os números saem de um programa nosso, que soma a área de cada densidade.

**ν são os graus de liberdade:** na média de uma amostra, o número de medidas **menos 1**. Com 5 medidas, ν = 4, e a variância da t é 2.

## As fórmulas, para consulta
Γ é a função Gama: Γ(n) = (n − 1)! para n inteiro, e ela preenche os valores do meio. B(a, b) = Γ(a)·Γ(b) ÷ Γ(a + b). A escala se escreve s.

| Curva | Onde vive | Densidade |
|---|---|---|
| Uniforme (a, b) | a < x < b | 1 ÷ (b − a) |
| Exponencial (m) | x > 0 | exp(−x/m) ÷ m |
| Normal (μ, σ) | todos os reais | exp(−(x − μ)² ÷ (2σ²)) ÷ (σ · raiz(2π)) |
| Gama (k, s) | x > 0 | xᵏ⁻¹ · exp(−x/s) ÷ (sᵏ · Γ(k)) |
| Weibull (k, s) | x > 0 | (k/s) · (x/s)ᵏ⁻¹ · exp(−(x/s)ᵏ) |
| Beta (a, b) | 0 < x < 1 | xᵃ⁻¹ · (1 − x)ᵇ⁻¹ ÷ B(a, b) |
| Lognormal (μ, σ) | x > 0 | exp(−(ln(x) − μ)² ÷ (2σ²)) ÷ (x · σ · raiz(2π)) |
| Qui-quadrado (n) | x > 0 | a da Gama, com k = n/2 e s = 2 |
| t (ν) | todos os reais | c · (1 + x²/ν) elevado a −(ν + 1)/2, com c = Γ((ν + 1)/2) ÷ (raiz(νπ) · Γ(ν/2)) |
| F (a, b) | x > 0 | c · x elevado a (a/2 − 1) · (1 + a·x/b) elevado a −(a + b)/2, com c = (a/b) elevado a a/2, ÷ B(a/2, b/2) |
| Gama invertida (a, b) | x > 0 | bᵃ · exp(−b/x) ÷ (Γ(a) · xᵃ⁺¹) |
| Gaussiana inversa (m, λ) | x > 0 | raiz(λ ÷ (2π·x³)) · exp(−λ(x − m)² ÷ (2m²·x)) |

| Curva | Média | Variância |
|---|---|---|
| Gama | k·s | k·s² |
| Weibull | s·Γ(1 + 1/k) | s²·[Γ(1 + 2/k) − Γ(1 + 1/k)²] |
| Beta | a/(a + b) | a·b ÷ [(a + b)²·(a + b + 1)] |
| Lognormal | exp(μ + σ²/2) | (exp(σ²) − 1)·exp(2μ + σ²) |
| Qui-quadrado | n | 2n |
| t | 0, se ν > 1 | ν/(ν − 2), se ν > 2 |
| F | b/(b − 2), se b > 2 | 2b²·(a + b − 2) ÷ [a·(b − 2)²·(b − 4)], se b > 4 |
| Gama invertida | b/(a − 1), se a > 1 | b² ÷ [(a − 1)²·(a − 2)], se a > 2 |
| Gaussiana inversa | m | m³/λ |

## Exemplo completo: a loja nova
Uma loja tem 8 avaliações: 7 boas e 1 ruim. Outra tem 800: 640 boas. Qual é melhor?

A primeira tem 87,5%. Mas com 8 notas, quase nada se sabe. Comece sem opinião: toda proporção é possível, por igual. Cada nota boa soma 1 ao primeiro número da **Beta**, e cada ruim, 1 ao segundo. De (1, 1) vai-se a **(8, 2)**: média de 80%, com desvio de 12 pontos.

A segunda vai a (641, 161): também cerca de 80%, com desvio de 1,4 ponto. As duas empatam na média. Só uma das duas é conhecida.

A [demonstração](/laboratorio/uma-familia-de-curvas) dá notas a uma loja nova, soma esperas de uma fila e compara uma peça nova com uma velha.

## O parentesco
- Gama com k = 1 é a exponencial. Weibull de forma 1, também.
- Qui-quadrado é uma Gama.
- t com muitas medidas vira a normal. Com ν = 1, é a de Cauchy, do [capítulo 8](/disciplinas/probabilidade/somando-muitos): sem média.
- O logaritmo de uma lognormal é normal. Desconfiou? Desenhe o logaritmo dos dados.

## Passo a passo: escolher
1. Conta ou mede?
2. Pode ser negativo? Tem teto?
3. Que história gerou o número: soma, produto, espera, proporção, desgaste?
4. Proponha a curva e desenhe junto dos dados.
5. Olhe as pontas, e não só o meio.
6. Duas servem? Fique com a mais simples.

## Para fazer hoje
Ordene um produto por nota, numa loja qualquer. O primeiro da lista tem quantas avaliações?
