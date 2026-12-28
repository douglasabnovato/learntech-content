# O link que apaga: exercícios resolvidos

Pense primeiro em quem recebe o pedido: ele lê ou muda alguma coisa?

## Ler ou mudar

### 1. GET ou POST?
**Enunciado.** Escolha o método de cada pedido: buscar um produto, sair da conta, baixar um relatório, curtir uma foto.

**Resolução.** GET, POST, GET, POST. Sair muda a sessão: com um link, qualquer página poderia desconectar você.

### 2. O endereço da busca
**Enunciado.** Por que o formulário de busca de um site deve usar `GET`?

**Resolução.** Porque só lê, e o endereço com a pergunta pode ser salvo e enviado a alguém.

### 3. A senha no endereço
**Enunciado.** Um formulário de login usa `GET`. Onde a senha vai parar?

**Resolução.** No endereço. Fica no histórico do navegador e nos registros do servidor. Use `POST`, com HTTPS.

## Mostrar o que a pessoa digitou

### 4. Escape na mão
**Enunciado.** Como fica o texto `Pão & "Cia" <3` depois da troca dos caracteres especiais?

**Resolução.** `Pão &amp; &quot;Cia&quot; &lt;3`. O `&` é trocado primeiro. Se fosse por último, estragaria os outros.

### 5. Duas vezes
**Enunciado.** A tela mostra `Tom &amp; Jerry`. O que aconteceu?

**Resolução.** O texto foi trocado duas vezes: uma ao guardar e outra ao mostrar. Troque só ao mostrar.

## Quando algo dá errado

### 6. O que falta?
**Enunciado.** O servidor recebe `POST /remover` com um `id` que não existe.

**Resolução.** Nada quebra: não há o que remover, e o resultado desejado, "não estar lá", já vale. Voltar para a lista basta.

### 7. O botão certo
**Enunciado.** Uma lista tem dez botões "Remover". Qual o problema para quem usa leitor de tela?

**Resolução.** Fora da linha, os dez soam iguais. "Remover Ana" resolve.

### 8. Quem perdeu?
**Enunciado.** Três pedidos leem o arquivo com 5 contatos, incluem um cada e gravam. Quantos ficam?

**Resolução.** **6**: os 5 e o do último que gravou. Dois se perderam.
