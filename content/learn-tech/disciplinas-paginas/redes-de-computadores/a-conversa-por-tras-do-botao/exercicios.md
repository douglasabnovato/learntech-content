# A conversa por trás do botão: exercícios resolvidos

Leia o número antes da frase. O primeiro algarismo já decide quase tudo.

## Correio

### 1. 450 ou 550
**Enunciado.** O servidor de correio respondeu 450. O que fazer? E se fosse 550?

**Resolução.** 450: guardar e tentar mais tarde. 550: devolver a quem escreveu.

### 2. A linha .env
**Enunciado.** O texto da carta tem a linha `.env`. O que passa pela rede?

**Resolução.** `..env`. Quem recebe tira o primeiro ponto.

### 3. Ninguém aceito
**Enunciado.** O cliente manda `DATA` depois de todos os destinatários serem recusados. O que o nosso servidor responde?

**Resolução.** **503**, fora de ordem: não há para quem entregar.

## FTP e POP3

### 4. Que porta?
**Enunciado.** O servidor respondeu `227 (10,0,0,1,4,1)`. Em que porta ele espera?

**Resolução.** 4 × 256 + 1 = **1025**. E o endereço é de rede interna: de fora, não vai funcionar.

### 5. Trava ao listar
**Enunciado.** O FTP entra, aceita a senha e trava ao listar. O que há?

**Resolução.** A conversa passou, e a segunda ligação não. Tente o modo passivo, e veja no servidor se a faixa de portas está liberada.

### 6. A luz caiu
**Enunciado.** No POP3, o programa apagou 5 cartas, e a luz caiu antes do `QUIT`. Perdeu?

**Resolução.** Não. Eram só marcas. Elas continuam no servidor.

## Gerência

### 7. O inteiro −5
**Enunciado.** Escreva o inteiro −5 em bytes, com tipo, tamanho e conteúdo.

**Resolução.** `02 01 fb`: tipo 2, um byte, e 256 − 5 = 251, que é `fb`.

### 8. O fim do passeio
**Enunciado.** Na árvore há `…2.9`, `…2.10` e `…20.1`. Você passeia por `…2`. O que recebe?

**Resolução.** `…2.9` e `…2.10`, nessa ordem. O próximo nome é `…20.1`, de outro galho. É assim que o passeio sabe que acabou.
