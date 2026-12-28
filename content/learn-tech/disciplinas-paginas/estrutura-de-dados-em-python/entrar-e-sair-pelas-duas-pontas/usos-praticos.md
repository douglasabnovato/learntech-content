# Entrar e sair pelas duas pontas: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Só o fim do arquivo
A documentação compara o `deque` com limite ao comando `tail` do Unix, que mostra as últimas linhas de um arquivo. Ele também serve para guardar só as atividades mais recentes.

**O que fazer:** para ver as 10 últimas linhas de um registro enorme, use `deque(arquivo, maxlen=10)`. O programa lê tudo, e guarda só dez.

**Fonte:** [Python, receitas com deque](https://docs.python.org/3/library/collections.html#deque-recipes)
## 2. Um de cada vez, em roda
Entre as receitas da documentação está um rodízio: o da frente dá um item, vai para o fim com `rotate(-1)`, e a vez passa. Quem não tem mais nada sai com `popleft()`.

**O que fazer:** quando várias filas disputam o mesmo atendente, experimente o rodízio. Nenhuma fila longa segura as outras.

**Fonte:** [Python, receitas com deque](https://docs.python.org/3/library/collections.html#deque-recipes)
## 3. Desfazer, até certo ponto
**Exemplo nosso:** um editor de texto guardava todas as ações para o botão “desfazer”, e a memória só crescia. Com `deque(maxlen=100)`, a ação número 101 joga fora a mais velha.

**O que fazer:** se a caixa guarda história, dê a ela um limite. E conte à pessoa qual é.
