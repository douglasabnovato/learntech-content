# Quem sai para o próximo entrar: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O Redis não guarda a ordem certa
O Redis é um banco que vive na memória. Quando ela enche, ele pode ser ajustado para tirar a chave menos recente. Só que não é bem assim: manter a ordem exata de uso **gastaria mais memória**. Então ele **sorteia** algumas chaves e tira, entre elas, a que está parada há mais tempo.

A página dele usa 5 sorteadas no exemplo e diz que, com 10, o resultado fica perto do exato. É a mesma ideia da segunda chance: quase tão boa, e bem mais barata.

**Fonte:** [Redis, tirar chaves da memória](https://redis.io/docs/latest/develop/reference/eviction/), em inglês. A comparação com a segunda chance é nossa.

## 2. A mesa da costureira
**Exemplo nosso.** Na mesa cabem seis linhas. As outras ficam no armário. Ao trocar, guardava-se a que chegou primeiro, que era quase sempre a preta, usada em tudo. Passaram a guardar a que está parada há mais tempo. As idas ao armário caíram pela metade.

## 3. A busca que apagava a cache
**Exemplo nosso.** Uma loja guardava na memória os 500 produtos mais vistos. Um robô de busca visitava 20 mil, uma vez cada, e expulsava todos. De manhã, tudo ficava lento. As visitas do robô deixaram de entrar na cache.
