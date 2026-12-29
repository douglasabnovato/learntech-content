# Dois ao mesmo tempo: exercícios resolvidos

O cenário é o estoque e as inscrições da associação, mexidos por mais de uma pessoa ao mesmo tempo.

## Há corrida?

### 1. Dois que só leem
**Enunciado.** Duas pessoas consultam o estoque de cadeiras no mesmo segundo, e nenhuma muda nada. Há condição de corrida?

**Resolução.** O resultado só depende da ordem quando alguém grava.

**Resposta:** **não: é preciso pelo menos uma escrita**.

### 2. Dois que somam
**Enunciado.** O estoque tem 10. Ana soma 5 e Beto soma 5, ao mesmo tempo e sem tranca. Que totais podem aparecer?

**Resolução.** Se um termina antes de o outro ler, os dois valem. Se os dois leem 10, o último grava 15 por cima.

**Resposta:** **20, o certo, ou 15, quando um apaga o do outro**.

### 3. Mil vezes sem erro
**Enunciado.** Um colega rodou o teste mil vezes e deu certo em todas. Isso prova que não há corrida?

**Resolução.** O encaixe ruim é raro. Ele pode não ter ocorrido nas mil vezes.

**Resposta:** **não: a prova é mostrar que ninguém cabe no meio dos passos**.

## Tranca e semáforo

### 4. Cinco na porta
**Enunciado.** Um semáforo começa em 3. Chegam cinco alunos, e ninguém sai. Quantos ficam esperando na fila?

**Resolução.** Cada um que entra tira uma vaga. As três vagas acabam no terceiro.

**Resposta:** **dois: entram três, e os outros esperam**.

### 5. O erro com a tranca na mão
**Enunciado.** O programa fechou a tranca, deu erro no meio e parou sem abrir. O que acontece com os outros, e como evitar?

**Resolução.** Quem espera só anda quando a tranca abre. O trecho que abre precisa rodar também quando dá erro.

**Resposta:** **os outros esperam para sempre; abra a tranca num trecho que sempre roda, como o `finally`**.

### 6. Uma vaga só
**Enunciado.** Um semáforo que começa em 1 serve de tranca? Se serve, em que ele é diferente dela?

**Resolução.** Com uma vaga, entra um por vez. A diferença está em quem pode devolver.

**Resposta:** **serve; mas, na tranca, só quem fechou deveria abrir, e no semáforo qualquer um devolve a vaga**.

## Achar o passo que se divide

### 7. Trancar o prédio inteiro
**Enunciado.** Alguém propõe uma tranca única para o sistema todo. Funciona? E qual é o preço de fazer assim?

**Resolução.** Com uma tranca só, ninguém se atropela. Mas quem mexe na feira espera quem mexe na secretaria.

**Resposta:** **funciona, mas todos viram uma fila só; tranque o dado disputado, não o prédio**.

### 8. Se não existe, crie
**Enunciado.** O script pergunta se o arquivo existe e, se a resposta for não, cria. Onde está a corrida, e como tirá-la?

**Resolução.** Entre a pergunta e a criação cabe outro script, que também ouviu “não”.

**Resposta:** **entre perguntar e criar; peça ao sistema, num passo só, para criar apenas se não existir**.

### 9. Clicou duas vezes
**Enunciado.** Uma pessoa clicou duas vezes em “pagar”, e chegaram dois pedidos iguais. Que cuidado evita a cobrança dobrada?

**Resolução.** Os dois pedidos podem passar juntos pela pergunta “já foi pago?”. É preciso reconhecer que são o mesmo.

**Resposta:** **dar um número único ao pedido e recusar o segundo com o mesmo número**.
