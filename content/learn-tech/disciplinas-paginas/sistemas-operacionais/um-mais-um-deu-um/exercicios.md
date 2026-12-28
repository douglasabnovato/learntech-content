# Um mais um deu um: exercícios resolvidos

Cada soma são três passos: ler, somar à parte e gravar.

## O que pode dar

### 1. Mais cinco, menos três
**Enunciado.** Total 10. Uma linha soma 5, outra tira 3, sem tranca. Que resultados são possíveis?

**Resolução.** 12, o certo; 15, se a retirada se perdeu; e 7, se a soma se perdeu.

### 2. Três viram um
**Enunciado.** Três linhas somam 1 ao mesmo total, que começa em 0. Ele pode terminar em 1?

**Resolução.** Pode: todas leem 0 e gravam 1. Acontece em 1.404 das 1.680 ordens.

### 3. Só leitura
**Enunciado.** Duas linhas só leem o mesmo dado, e ninguém muda. Há corrida?

**Resolução.** Não. Dado que ninguém muda pode ser dividido à vontade.

## Achar o defeito

### 4. Conferir e criar
**Enunciado.** Em `if (!existe(arquivo)) criar(arquivo)`, onde está o defeito, se há dois programas?

**Resolução.** Entre conferir e criar. Use a opção que cria **só se não existir**, numa operação, e trate o erro.

### 5. O erro no meio
**Enunciado.** A função pega a tranca, e o meio dela dá erro. O que acontece?

**Resolução.** Se ninguém soltar, todos esperam para sempre. Solte no `finally`.

### 6. Uma tranca só
**Enunciado.** Uma tranca só, para o programa inteiro, resolve as corridas?

**Resolução.** Evita as corridas e acaba com o ganho de ter várias linhas. É um começo honesto. Depois, separe por dado.

## Fila e testes

### 7. A fila cheia
**Enunciado.** A fila tem 3 lugares, e a linha que tira está lenta. O que acontece com a que põe?

**Resolução.** Enche a fila e espera. É bom: a lentidão aparece na hora, e a memória não estoura.

### 8. Mil vezes certo
**Enunciado.** O teste passou mil vezes. Isso prova que não há corrida?

**Resolução.** Não prova. Mude o número de linhas, ponha pausas ou examine todas as ordens de um caso pequeno, como fizemos.
