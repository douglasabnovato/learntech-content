# Tentar e voltar atrás

Antes deste capítulo, leia o de [recursividade](/disciplinas/estrutura-de-dados-1/recursividade).

## A ideia do capítulo em quatro linhas
- Alguns problemas só se resolvem tentando: faça uma escolha e siga adiante.
- Se não der certo, **desfaça** a escolha e tente a próxima.
- Só dá para dizer "não existe" depois de esgotar as escolhas que ainda podiam servir.
- O número de caminhos cresce depressa. Corte cedo os que não servem.

Este método se chama **backtracking**, ou tentativa e erro com volta.

## A receita
```
tenta(situação):
    se chegou ao fim: responda "deu certo"
    para cada escolha possível agora:
        se a escolha serve:
            faça a escolha
            se tenta(nova situação) deu certo: responda "deu certo"
            desfaça a escolha
    responda "não deu"
```
As quatro perguntas de sempre:

| Pergunta | No passeio do cavalo |
|---|---|
| Quando acabou? | todas as casas foram pisadas |
| Quais são as escolhas? | os 8 saltos |
| Quando uma escolha serve? | a casa existe e ainda não foi pisada |
| O que desfazer? | a marca na casa |

## Com ele ou sem ele
Dados alguns valores maiores que zero, há um grupo que some o alvo? Cada valor tem duas escolhas: entra ou não entra.
```c
if (falta == 0) {
    return 1;
}
if (falta < 0 || i == n) {
    return 0;
}
usa[i] = 1;
if (escolhe(v, usa, n, i + 1, falta - v[i], conta)) {
    return 1;
}
usa[i] = 0;
return escolhe(v, usa, n, i + 1, falta, conta);
```
O `falta` não precisa ser desfeito: cada chamada tem a sua cópia. O vetor `usa` precisa, porque é o mesmo para todas. O `conta` só mede o trabalho.

## O passeio do cavalo
O cavalo do xadrez anda 2 casas para um lado e 1 para o outro. O desafio é pisar em todas as casas, uma vez em cada.

Dois vetores guardam os 8 saltos: quanto muda a linha e quanto muda a coluna. Um laço passa por eles, sem 8 `if` separados.

A ordem dos testes importa:
```c
return l >= 0 && l < n && c >= 0 && c < n && t[l][c] == 0;
```
Primeiro, se a casa existe. Só depois, o que há nela. Com `&&`, o C para no primeiro "não".

O programa `cavalo.c` começa no canto:

| Tabuleiro | Casas pisadas até a resposta | Resposta |
|---|---|---|
| 3 por 3 | 15 | não há passeio |
| 4 por 4 | 2.223 | não há passeio |
| 5 por 5 | 8.840 | há |

No de 5 por 5, o passeio tem 25 casas. As outras 8.815 vezes foram desfeitas.

## Trabalhar menos

### Pensar antes
O cavalo sempre troca de cor. Num tabuleiro de lado ímpar, há uma casa a mais da cor dos cantos. Quem começa na outra cor não consegue. No de 5 por 5, essa conta evita pisar em casas 1.829.421 vezes.

### Cortar cedo
Passou do alvo? Pare já. Com valores maiores que zero, continuar só piora. **Cuidado:** com valores negativos, esse corte está errado, porque a soma pode voltar a cair.

### Escolher melhor a ordem
Vá primeiro para a casa com **menos saídas**. As casas difíceis são visitadas antes de ficarem presas. É a regra de Warnsdorff, de 1823 ([MathWorld](https://mathworld.wolfram.com/KnightGraph.html)).

O programa `guiado.c` usa a regra e **nunca volta atrás**. No de 8 por 8, completa o passeio a partir de 63 das 64 casas. Falha em uma: a da linha 3, coluna 5. Em caso de empate, ele fica com o primeiro salto da lista. Outra forma de desempatar pode dar outro resultado.

| \ | `cavalo.c` | `guiado.c` |
|---|---|---|
| Se existe passeio | acha, mas pode demorar muito | é rápido, mas pode não achar |
| Se não acha | é certeza de que não existe | não prova nada |

## As rainhas
Ponha n rainhas num tabuleiro de n por n sem que uma ataque a outra. Cada linha tem uma rainha. Então basta um vetor: `q[l]` é a coluna da rainha da linha l.

Uma rainha que está `d` linhas acima ataca três colunas: a mesma, `d` à esquerda e `d` à direita.

Para **contar** as respostas, não pare na primeira: some as de todas as escolhas.

| Rainhas | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Respostas | 1 | 0 | 0 | 2 | 10 | 4 | 40 | 92 |

## Três erros comuns
- **Não desfazer.** O caminho que falhou continua marcado.
- **Ignorar a resposta da chamada.** O caminho é achado lá embaixo, e a notícia se perde na volta.
- **Olhar a casa antes de ver se ela existe.** O programa lê fora do vetor.

A [demonstração](/laboratorio/tentar-e-voltar-atras) mostra os três.

## Para conferir se entendeu
1. O que precisa ser desfeito: uma variável passada por valor ou um vetor?
2. Por que o programa testa se a casa existe antes de olhar o que há nela?
3. O cavalo guiado parou antes do fim. Isso prova que não há passeio?

<details>
<summary>Respostas</summary>

1. O vetor, porque todas as chamadas usam o mesmo. A variável passada por valor é uma cópia.
2. Para não ler fora do vetor. Com `&&`, o segundo teste só é feito se o primeiro der sim.
3. Não. Ele tenta um caminho só. Quem esgota as escolhas é o `cavalo.c`.

</details>
