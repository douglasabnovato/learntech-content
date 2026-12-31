# Um pouco de sorte, de propósito: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A ordem sorteada, com o número na tela
O pytest-randomly é um complemento do pytest, a ferramenta de testes de Python. Ele **embaralha** a ordem dos testes. Assim aparecem os que só passavam porque outro tinha rodado antes.

E se um falhar só naquela ordem? No começo de cada execução, ele escreve a **semente** usada. Para repetir, basta passar o mesmo número, com `--randomly-seed=1234`, ou pedir a última, com `--randomly-seed=last`. É sorte de propósito, e com recibo.

**Fonte:** [pytest-randomly, página do projeto](https://github.com/pytest-dev/pytest-randomly), em inglês

## 2. O mapa do jogo que ninguém repetia
**Exemplo nosso.** Um jogo sorteava as fases, e uma jogadora contou que ficou presa numa sala sem porta. A equipe jogou 40 fases e não achou a sala. Passaram a mostrar a semente no canto da tela. O relato seguinte veio com o número, e o defeito foi achado na primeira tentativa.

## 3. Dez esboços em vez de um
**Exemplo nosso.** Para o cartaz de uma feira, a equipe costumava polir a primeira ideia. Num ano, cada pessoa fez dois esboços em dez minutos, sem mostrar aos outros. Escolheram três e só então melhoraram. O cartaz final saiu de um esboço que ninguém defenderia no começo.
