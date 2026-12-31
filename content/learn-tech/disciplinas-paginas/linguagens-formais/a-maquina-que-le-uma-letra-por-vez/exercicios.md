# A máquina que lê uma letra por vez: exercícios resolvidos

A máquina de preço e as máquinas de `0` e `1` são as do resumo.

## Percorrer e desenhar

### 1. Um preço pela metade
**Enunciado.** Percorra `10.` na máquina de preço. Ela aceita ou recusa esse texto?

**Resolução.** início → inteiro → inteiro → ponto. Não é final: recusa.

### 2. Pelo menos um 1
**Enunciado.** Desenhe a máquina que aceita textos de `0` e `1` com pelo menos um `1`.

**Resolução.** Dois estados. "Ainda não vi": com `0` fica, com `1` vai para "já vi". "Já vi" é final, e nele tudo fica.

### 3. De três em três
**Enunciado.** Quantos estados bastam para aceitar textos em que a quantidade de `a` é múltipla de 3?

**Resolução.** Três: resto 0, resto 1 e resto 2. A máquina não conta até o fim. Ela só guarda o resto.

## Contas com máquinas

### 4. O contrário do preço
**Enunciado.** Trocando os finais da máquina de preço, que textos ela passa a aceitar?

**Resolução.** Tudo o que não é número: `3.`, `.5`, `1.2.3` e também o **texto vazio**, que para no início.

### 5. As duas de uma vez
**Enunciado.** O texto `0101` passa na máquina que exige as duas coisas ao mesmo tempo?

**Resolução.** Sim. Dois zeros, quantidade par, e termina em `1`. O caminho para em "par, sim".

## Fora do texto

### 6. A catraca
**Enunciado.** Uma catraca está trancada. Moeda destranca; empurrar passa e tranca. E se vier moeda com ela destrancada?

**Resolução.** A tabela obriga a responder: trancada + moeda → destrancada; trancada + empurrar → trancada; destrancada + empurrar → trancada; destrancada + moeda → destrancada. A quarta casa revela que a segunda moeda se perde. É uma regra de negócio, e alguém precisa decidir.

### 7. O semáforo
**Enunciado.** O semáforo não aceita nem recusa textos. Como descrevê-lo com estados?

**Resolução.** Com uma máquina que **mostra** algo em cada estado: verde, amarelo, vermelho. Quando a saída depende só do estado, chama-se máquina de **Moore**. Quando depende do estado e da letra lida, como o troco que sai ao receber a moeda, é de **Mealy**.

### 8. O texto vazio
**Enunciado.** Por que a máquina de "quantidade par de zeros" aceita o texto vazio?

**Resolução.** Porque zero é par. Se o vazio não serve, isso é outra regra, e pede um estado inicial que não seja final.
