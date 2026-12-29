# Quatro moldes

Uma companhia vende 105 lugares num avião de 100. Parece golpe. É uma conta: com 10% de faltas, sobra gente em menos de 2 voos a cada 100. Em média, o avião voa com 5,5 lugares vazios, contra 10 se vendesse só 100.

**Antes de começar:** contagem e média, dos capítulos [1](/disciplinas/probabilidade/vinte-e-tres-pessoas-numa-sala) e [4](/disciplinas/probabilidade/quanto-da-em-media).

## A ideia central: reconhecer a história
Muitos problemas são a mesma história com roupa diferente. Reconheça a história, e a conta já existe. A lista de cada valor com a sua chance se chama **função de probabilidade**:

| Molde | A história | Média |
|---|---|---|
| **binomial** | n tentativas iguais e independentes; quantas dão certo? | n × p |
| **geométrica** | tentar até dar certo; quantas tentativas? | 1 ÷ p |
| **Poisson** | muitos poderiam, cada um quase nunca; quantos num período? | m |
| **sorteio sem volta** (hipergeométrica) | tirar alguns de um grupo; quantos ruins? | tirados × parte ruim |

A chance de dar exatamente k, em cada um:

| Molde | A conta |
|---|---|
| binomial | C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ |
| geométrica | (1 − p)ᵏ⁻¹ · p |
| Poisson | exp(−m) · mᵏ ÷ k! |
| sorteio sem volta | C(R, k) · C(N − R, n − k) ÷ C(N, n), com R ruins em N |

C(n, k) é o número de jeitos de escolher k entre n. E k! é o produto de 1 até k: 3! = 1 × 2 × 3 = 6. Para "k ou mais", some as chances de cada valor, ou faça 1 menos as que ficaram de fora.

## Exemplo completo: os quatro
**Binomial: o avião.** São 105 vendas, e cada pessoa aparece com chance de 90%. A chance de virem mais de 100:

| Vendidos | Sobra gente |
|---|---|
| 102 | 0,03% |
| **105** | **1,7%** |
| 108 | 14,3% |

Três lugares a mais, e o risco multiplica por oito. O molde supõe que cada um decide sozinho. Uma família de seis falta ou vem **junta**, e o balanço real é maior.

**Geométrica: até conectar.** Dá certo em 75% das vezes. Média de 1,33 tentativa. A chance de precisar de mais de 3 é 0,25³ = **1,6%**. É a conta para escolher quantas vezes tentar.

**Poisson: os pedidos de senha nova.** Chegam 4 por hora, em média, sem combinar entre si.

- nenhum numa hora: exp(−4) = **1,8%**;
- oito ou mais: 1 menos as chances de 0 a 7, **5,1%**. É perto de uma hora em cada vinte.

Quem dimensiona a equipe para a média passa aperto toda semana.

**Sorteio sem volta: as cópias de segurança.** De 40 cópias, 4 não abrem. Testam-se 6. A chance de não ver **nenhuma** ruim é 36/40 × 35/39 × 34/38 × 33/37 × 32/36 × 31/35 = **50,7%**. Com 10% das cópias perdidas, o teste diz que está tudo bem em mais da metade das vezes. Testando 18, isso cai para 8,0%.

A [demonstração](/laboratorio/quatro-moldes) vende lugares a mais num avião, conta pedidos por hora e testa cópias de segurança uma a uma.

## "Uma em cem" em cem vezes
Uma chance de 1%, repetida 100 vezes. Vai acontecer? Com **63,4%**, pelo menos uma vez. Não é certeza, e está longe de ser "quase nunca". O Poisson, com média 1, dá quase o mesmo: 63,2%.

## Passo a passo: escolher o molde
1. Há um número fixo de tentativas? Binomial.
2. Conta-se até o primeiro acerto? Geométrica.
3. Só se sabe a média por hora, por página, por quilômetro? Poisson.
4. Tira-se sem devolver, e o grupo é pequeno? Sorteio sem volta.
5. As tentativas são mesmo **iguais** e **independentes**? Se não, desconfie do balanço.
6. Compare com dados de verdade, se houver.

## Para fazer hoje
Ache algo que acontece "umas 3 vezes por semana". Em quantas semanas não acontece nenhuma?
