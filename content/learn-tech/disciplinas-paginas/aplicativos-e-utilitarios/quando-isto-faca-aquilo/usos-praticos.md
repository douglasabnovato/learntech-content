# Quando isto, faça aquilo: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A animação que corre demais na tela nova
Uma página tem um aviso que desliza. No computador de quem fez, ficou suave. Numa tela de 120 quadros por segundo, ele passa voando.

O manual da MDN avisa disso. A função `requestAnimationFrame` chama o seu código antes de cada desenho da tela, e a frequência costuma seguir a da própria tela: 60 é a mais comum, e 75, 120 e 144 também são usadas. O manual manda usar o tempo que a função recebe para calcular quanto a animação avança.

É a mesma regra do herói: velocidade por segundo, e não por quadro.

**Fonte:** [MDN, requestAnimationFrame, em inglês](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)

## 2. A regra que dispara a si mesma
**Exemplo nosso.** Uma automação diz: "quando chegar um e-mail, responda que recebemos". Do outro lado, alguém tem a mesma regra. Um responde ao outro, sem parar, a noite inteira.

O conserto é o mesmo do inimigo que tira vidas: uma condição a mais. "Quando chegar um e-mail **e** eu ainda não respondi a esta pessoa hoje." Toda regra de "quando… faça…" pede a pergunta: o que ela faz pode dispará-la de novo?

## 3. O botão clicado duas vezes
**Exemplo nosso.** "Quando clicar em Comprar, crie o pedido." A internet está lenta, nada acontece, e a pessoa clica de novo. São dois pedidos.

Assim como o herói só pula se estiver no chão, a compra só vale se não houver outra em andamento. No primeiro clique, a página desliga o botão e mostra "enviando". O servidor também confere, porque a página pode falhar.
