# Conferir a máquina antes de ligar: exercícios resolvidos

O validador e a máquina com estados demais são os do resumo.

## Validar a forma

### 1. O que falta?
**Enunciado.** Alfabeto `x`; estados p e q; inicial p; final q; p com `x` vai para q. O que falta?

**Resolução.** Se não há apostas, falta dizer para onde q vai com `x`. Se há, está completa.

### 2. Inicial com letra minúscula
**Enunciado.** A descrição diz "inicial: s0", e os estados são S0 e S1. O que o validador diz?

**Resolução.** O estado inicial "s0" não existe. Maiúscula e minúscula são letras diferentes. Uma boa mensagem sugeriria o nome parecido.

### 3. Ninguém chega
**Enunciado.** Um estado que ninguém alcança a partir do inicial é um erro?

**Resolução.** A máquina roda igual sem ele. É um **aviso**: talvez falte um passo que levaria até lá.

## Perguntas com resposta exata

### 4. A menor diferença
**Enunciado.** Ache o menor texto em que `^\d+(\.\d+)?$` e `^\d+\.?\d*$` discordam.

**Resolução.** Dígito e ponto, como `3.`. Com uma letra só, as duas concordam.

### 5. Nada é aceito
**Enunciado.** Procurou-se a menor palavra que a máquina aceita, e não existe nenhuma. O que concluir?

**Resolução.** A máquina recusa tudo. Num fluxo de pedidos, quer dizer que nenhum chega ao fim.

### 6. Infinitas palavras
**Enunciado.** Como saber se uma máquina aceita infinitas palavras, sem testar todas?

**Resolução.** Procure um laço num estado que se alcança a partir do inicial **e** de onde se chega a um final. Se há, dá para rodar nele quantas vezes quiser. Se não há, a lista de palavras acaba.

## Na vida real

### 7. O beco
**Enunciado.** Um pedido vai de novo a pago, e de pago a enviado, que é o final, ou a "em análise". O que há de errado?

**Resolução.** De "em análise" não se sai. O validador de forma não reclama se apostas valem; a pergunta "todo estado chega a um final?" acha.

### 8. Um erro ou todos
**Enunciado.** O validador deve parar no primeiro erro ou mostrar todos de uma vez?

**Resolução.** Mostrar **todos**. Quem corrige um por vez roda cinco vezes para achar cinco erros. Só cuide para um erro não gerar dez mensagens repetidas.
