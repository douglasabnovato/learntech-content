# Meio segundo, mil vezes por dia

Um botão mais perto poupa um terço de segundo. Bobagem? No caixa do mercado, mil vezes por dia, em duzentas lojas, não é. Dá para calcular o tempo da mão e o da escolha antes de escrever uma linha.

**Antes de começar:** noção de logaritmo. log₂ de 8 é 3, porque 2 × 2 × 2 = 8.

## A ideia central: longe e pequeno demora
A **lei de Fitts** diz que o tempo de chegar a um alvo cresce com a distância e diminui com o tamanho:

> dificuldade = log₂(distância ÷ tamanho + 1)
> tempo = a + b × dificuldade

Os números *a* e *b* se medem, com gente e aparelho. Aqui usamos 100 e 150 milésimos, **inventados** para o exercício.

| Distância | Tamanho | Dificuldade | Tempo (ms) |
|---|---|---|---|
| 600 | 20 | 4,95 | 843 |
| 600 | 40 | 4,00 | 700 |
| 300 | 20 | 4,00 | 700 |
| 600 | 120 | 2,58 | 488 |
| 70 | 10 | 3,00 | 550 |

Dobrar o tamanho deu o mesmo que cortar a distância pela metade. E tamanho, em geral, é mais fácil de conseguir: faça a **linha inteira** clicável, e não só o texto.

Serve também para o contrário: o perigoso deve ficar longe e fora do caminho.

## Escolher também demora
A **lei de Hick**: entre *n* opções **igualmente prováveis e conhecidas**, o tempo cresce com log₂(n + 1). Usamos 150 milésimos por passo, também **inventados**, e sem a parte fixa que uma medida real teria:

| Opções | Tempo (ms) |
|---|---|
| 1 | 150 |
| 7 | 450 |
| 15 | 600 |
| 64 | 903 |

De 7 para 15 opções, só um terço a mais. Então 64 itens de uma vez levam 903, e dois menus de 8 levam **951**. Partir o menu não ajudou, e ainda exige mais cliques.

Cuidado: isso vale quando a pessoa **sabe** o que procura e há ordem. Numa lista bagunçada, ela lê um por um, e o tempo cresce junto com a lista. Não use Hick para defender um menu de 64 itens em desordem.

## Exemplo completo: escolher a cidade
Some as ações, com tempos de um modelo clássico, o [KLM](https://en.wikipedia.org/wiki/Keystroke-level_model). Apontar leva 1,1 s; clicar, apertar e soltar, 0,2; levar a mão ao teclado, 0,4; pensar, 1,35. A tecla depende de quem digita: usamos 0,28.

| Caminho | Ações | Tempo |
|---|---|---|
| três listas: região, estado e cidade | 3 × (pensar, apontar, clicar) | **7,95 s** |
| digitar dez letras | pensar, apontar, clicar, mão, 10 teclas | 5,85 s |
| já vem preenchida com a última; duas teclas | pensar, 2 teclas | **1,91 s** |

A melhor tela foi a que quase não perguntou. O valor sugerido precisa estar **visível** e ser fácil de trocar. Senão, vira erro.

O modelo supõe alguém treinado e sem errar. Serve para **comparar** caminhos, e não para prometer tempo.

A [demonstração](/laboratorio/meio-segundo-mil-vezes-por-dia) aumenta e aproxima um botão, abre menus de 7 a 64 itens, soma as ações de três caminhos e multiplica 0,3 segundo por um dia.

## O tempo de espera
Uma [regra prática](https://www.nngroup.com/articles/response-times-3-important-limits/) tem três marcas. Até 0,1 segundo parece na hora. Até 1, a pessoa percebe, e segue. Perto de 10, ela vai embora fazer outra coisa. Passou de 1, mostre que está trabalhando. Passou de 10, diga quanto falta e deixe sair.

## Passo a passo: deixar uma tarefa mais rápida
1. Escolha a que mais se repete, e não a mais feia.
2. Escreva as ações e some.
3. Corte **perguntas** antes de cortar cliques.
4. Sugira o valor mais provável.
5. Aumente o alvo do que se usa toda hora. No nível AA, a WCAG pede [pelo menos 24 por 24](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) pixels de CSS, com exceções. Para o dedo, maior é melhor.
6. Meça com gente. O modelo não sabe de dúvida.

## Para fazer hoje
Escreva as ações da tarefa que você mais repete no computador. Qual pergunta podia sumir?
