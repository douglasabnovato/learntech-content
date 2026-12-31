# O melhor ponto

Uma van faz entregas. Devagar, a hora do motorista pesa. Depressa, o combustível pesa. No meio há uma velocidade que custa menos que todas, e a derivada a acha sem precisar testar nenhuma.

**Antes de começar:** as regras, do [capítulo 5](/disciplinas/calculo-1/as-regras-do-jogo).

## A ideia central: no topo, a reta é deitada
Derivada positiva: sobe. Negativa: desce. Ao passar de uma para a outra, num lugar sem bico, ela é **zero**. Então o melhor ponto só pode estar em três lugares:

1. onde a derivada é zero;
2. onde ela não existe;
3. nas **pontas** do trecho permitido.

São candidatos, e não vencedores. Falta comparar.

## Exemplo completo: a van
Os números são inventados. O combustível de cada quilômetro custa 0,02·v reais, com v em km/h. Cada **hora** do motorista e da van custa 128 reais.

**O que se quer menor:** o custo de um quilômetro, 0,02v + 128t, em que t é o tempo dele, em horas. **O que prende:** v·t = 1, porque é um quilômetro. Tire t da segunda e ponha na primeira. Sobra uma letra só:

> custo = `0,02 · v + 128/v`

Derivada: `0,02 − 128/v²`. Igualando a zero, v² = 6.400.

| \ | Velocidade | Tempo de 1 km | Custo de 1 km |
|---|---|---|---|
| **a melhor** | 80 km/h | 45,0 s | 3,20 reais |
| mais depressa | 100 km/h | 36,0 s | 3,28 reais |

Na melhor, as duas parcelas são **iguais**: 1,60 de combustível e 1,60 de tempo. E ir a 100 custa só 2,5% a mais. Perto do melhor ponto, a curva é quase plana: errar um pouco custa quase nada. É uma das lições mais úteis do assunto.

O modelo não sabe do limite da estrada, da subida nem do trânsito. Se o limite for 60, o melhor ponto está fora do trecho permitido, e vence a **ponta**: 60 km/h, a 3,33 reais.

## Desenhar com a derivada
Para `x³ − 6x²`:

- a derivada, `3x² − 12x`, é zero em **0** e em **4**. Sobe, desce, sobe;
- em 0 há um topo, de valor 0; em 4, um fundo, de valor **−32**;
- a segunda derivada, `6x − 12`, diz a **curvatura**: antes do 2, boca para baixo; depois, boca para cima. O 2 é o ponto de **inflexão**. Isso dá outro teste para um ponto de derivada zero: segunda derivada positiva, fundo; negativa, topo; **zero, o teste não responde**.

**De −1 a 7,** o maior valor não é o do topo. Em 7, ela vale **49**. Quem esquece as pontas perde o vencedor.

## Derivada zero não basta
`x³` tem derivada zero em 0 e não tem topo nem fundo: descansa e continua subindo. Olhe sempre o sinal **antes** e **depois**.

A [demonstração](/laboratorio/o-melhor-ponto) testa cinco velocidades, percorre uma curva com topo e fundo, compara dois preços e para num ponto que não é topo nem fundo.

## Passo a passo: achar o melhor
1. O que se quer maior ou menor? Escreva a conta.
2. O que prende as letras? Use para ficar com **uma**.
3. Que valores são permitidos?
4. Derive, iguale a zero e resolva.
5. Junte as pontas e os bicos.
6. Calcule a função em todos os candidatos. Compare.
7. Quanto custa ficar um pouco fora? Talvez outra razão decida.

## Para fazer hoje
Ache uma escolha sua em que um custo sobe e outro desce. Escreva os dois como contas da mesma letra e procure o ponto em que a soma é menor.
