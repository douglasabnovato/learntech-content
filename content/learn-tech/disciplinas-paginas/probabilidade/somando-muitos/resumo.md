# Somando muitos

"Já deu cara demais, agora vai compensar." Não vai. A moeda não deve nada a ninguém. Mesmo assim, a proporção se aproxima de metade. As duas frases são verdade, e entender por quê é entender metade da estatística.

**Antes de começar:** o balanço da média, do [capítulo 5](/disciplinas/probabilidade/quanto-isso-balanca), e a normal, do [capítulo 7](/disciplinas/probabilidade/o-onibus-que-nunca-chega).

## A ideia central: a parte assenta, a conta não
Pela **lei dos grandes números**, a média de muitas repetições independentes se aproxima da esperança. Ela se aproxima porque o começo **se dilui**, e não porque é corrigido.

| Moedas | Distância média até a metade, em caras | Em parte do total |
|---|---|---|
| 100 | 4 | 4% |
| 10.000 | 40 | 0,4% |
| 1.000.000 | 399 | 0,04% |

A distância em caras **cresce**. A distância em parte **encolhe**. Quem aposta "na compensação" olha a coluna do meio, e ela vai para o outro lado.

A [demonstração](/laboratorio/somando-muitos) joga até cinco mil moedas, soma dez dados e aumenta uma pesquisa de cem em cem pessoas.

## A curva do sino
Um dado é achatado: todas as faces iguais. Some dois: o 7 já é o mais comum. Some dez, e o desenho é quase uma normal.

É o **teorema central do limite**: a soma de muitos efeitos independentes, nenhum mandando nos outros, tende à normal, **seja qual for** o formato de cada um.

A conta para a soma de 10 dados ficar entre 30 e 40:

- exata, com todos os casos: **68,7%**;
- pela normal: **69,2%**, medindo de 29,5 a 40,5, porque a curva é contínua e a soma não é.

Com dez dados, o atalho já erra só meio ponto.

## Exemplo completo: a pesquisa
Perguntam a 1.000 pessoas sorteadas: "aprova?". Dizem sim 52%. Quanto acreditar?

O desvio de cada resposta é no máximo 0,5. O da média de 1.000 é 0,5 ÷ √1.000 = 1,58%. Com 95%, são 1,96 desvios: **3,1 pontos** para cada lado.

| Pessoas | Margem |
|---|---|
| 100 | 9,8 |
| 1.000 | 3,1 |
| 4.000 | 1,5 |

De 48,9% a 55,1%. A pesquisa **não** garante que a maioria aprova.

Cuidado com a leitura dos 95%. É a parte das pesquisas, feitas assim, cujo intervalo pega o valor real. Não é a chance de **este** intervalo estar certo. Com pouca gente, a faixa fica enorme: veja [Cinco pessoas e um silêncio](/disciplinas/interface-humano-computador/cinco-pessoas-e-um-silencio).

Repare no que não entrou: o tamanho do país. Mil pessoas bem sorteadas servem para uma cidade ou para um continente. E repare no **bem sorteadas**. Um milhão de respostas de quem quis clicar tem margem minúscula em volta do número errado. Tamanho não conserta escolha.

## Quando não funciona
- **Tudo ligado:** se um vai, todos vão. Não há mil efeitos, há um.
- **Um gigante no meio:** some a renda de cem pessoas com um bilionário, e a soma é ele.
- **Caudas pesadas demais:** existem curvas sem média, como a de [Cauchy](https://en.wikipedia.org/wiki/Cauchy_distribution). Repetir não ajuda.

## Simular quando a conta não sai
Sorteie mil vezes e conte. O erro também cai com a raiz: cem vezes mais sorteios para mais uma casa decimal. Guarde a **semente** do sorteio, para outra pessoa repetir. As demonstrações desta disciplina fazem a conta exata, e por isso não precisam dela.

## Passo a passo: tirar conclusão de uma amostra
1. Como foram escolhidos? Todos podiam entrar?
2. Quantos responderam, e quantos se recusaram?
3. Calcule a margem: para proporção, perto de 1 ÷ √n.
4. Escreva o intervalo, e não só o número.
5. A decisão muda dentro do intervalo? Então ainda não dá para decidir.
6. Precisa da metade da margem? Quatro vezes mais gente.

## Para fazer hoje
Ache uma pesquisa na notícia. Quantas pessoas? Como foram escolhidas? Cabe um empate na margem?
