# Vinte e três pessoas numa sala

Junte 23 pessoas. A chance de duas fazerem aniversário no mesmo dia passa de metade. Muita gente chuta que seriam precisas umas 180, metade do ano. O erro não está na conta: está na pergunta que a cabeça responde no lugar.

**Antes de começar:** conjuntos e contar sem listar, em Matemática e Lógica, capítulos [1](/disciplinas/matematica-e-logica/quem-esta-em-cada-lista) e [2](/disciplinas/matematica-e-logica/contar-sem-listar).

## A ideia central: quantos casos, de quantos possíveis
Liste tudo o que pode acontecer: é o **espaço**. Marque os casos que interessam: é o **evento**. Se todos os casos são **igualmente** prováveis, a chance é uma divisão.

> chance = casos que interessam ÷ casos possíveis

O "igualmente" é onde se erra. Com dois dados, a soma vai de 2 a 12: são 11 resultados. A chance de dar 7 não é 1 em 11. Os casos iguais são os 36 pares, e 6 deles somam 7: **1 em 6**.

## Três regras que resolvem quase tudo
- **Tudo soma 1.** Alguma coisa acontece.
- **O contrário:** chance de não acontecer = 1 − chance de acontecer.
- **Um ou outro:** some as duas chances e **tire** a dos dois juntos, que foi contada duas vezes.

As leis de **De Morgan** ligam as duas últimas: não ter "A ou B" é não ter A **e** não ter B; não ter "A e B" é faltar **pelo menos um**.

A regra do contrário é a mais útil. "Pelo menos um" quase sempre se calcula por "nenhum".

## Exemplo completo: o aniversário
Suponha 365 dias, todos igualmente prováveis. A pergunta "pelo menos um par igual" tem casos demais. Vire: **todos diferentes**.

A primeira pessoa tem qualquer dia. A segunda precisa de um dos 364 que sobram. A terceira, de um dos 363.

> todos diferentes = 365/365 × 364/365 × 363/365 × …

| Pessoas | Chance de haver par |
|---|---|
| 10 | 11,7% |
| 22 | 47,6% |
| **23** | **50,7%** |
| 30 | 70,6% |
| 57 | 99,0% |

Por que surpreende? A cabeça responde a "alguém faz aniversário no **meu** dia?". A pergunta era sobre **qualquer** par, e 23 pessoas formam 253 pares.

A [demonstração](/laboratorio/vinte-e-tres-pessoas-numa-sala) deixa você encher a sala, somar dois dados e ver um código de quatro números se repetir.

## De onde vem o número da chance
- **De contar** casos iguais: dado, carta, sorteio.
- **De observar** muitas vezes: a peça falha 2 em cada 1.000.
- **De um palpite** informado: "70% de chance de fechar o contrato".

As contas são as mesmas. A confiança, não. Diga sempre de onde veio.

## Passo a passo: uma chance
1. Escreva um caso possível, por extenso. Outro. Eles têm o mesmo peso?
2. Conte quantos há.
3. Conte os que interessam, ou os que **não** interessam, se for mais fácil.
4. Divida.
5. Deu menos que 0 ou mais que 1? Volte ao 1.
6. Faça sentido: é muito, é pouco, como se imaginava?

## Para fazer hoje
Numa turma ou lista com 30 pessoas, procure dois aniversários iguais.
