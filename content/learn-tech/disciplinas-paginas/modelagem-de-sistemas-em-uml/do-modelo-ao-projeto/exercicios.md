# Do modelo ao projeto: exercícios resolvidos

As classes são Casa, Emprestimo e Lote. A Casa recebe o pedido, confere o atraso, soma os pacotes, pergunta aos lotes e só depois retira. O limite é de 3 pacotes.

## Quem faz o quê

### 1. Quem confere?
**Enunciado.** A página do balcão já avisa quando se escolhem mais de 3 pacotes. A Casa precisa conferir o limite outra vez?

**Resolução.** O pedido pode chegar por outra página, ou por outro programa. A página ajuda, mas não garante.

**Resposta:** **precisa: a regra mora na Casa, e a página só ajuda**. Assim, nenhum caminho escapa dela.

### 2. Guardar ou calcular?
**Enunciado.** Vale guardar um campo `atrasado` em cada empréstimo, com sim ou não?

**Resolução.** O valor certo muda sozinho quando o dia vira, e ninguém mexeu no empréstimo.

**Resposta:** **não: guarde o dia do empréstimo e calcule o atraso**. Um campo guardado passaria a mentir à meia-noite.

### 3. Agora são 4
**Enunciado.** A horta aumentou o limite de 3 para 4 pacotes por empréstimo. No código há um número, `LIMITE`, e uma frase de erro com “de 1 a 3” escrito à mão. O que muda?

**Resolução.** O número é só o começo. Procure o 3 nos textos, nos desenhos e nos testes.

**Resposta:** **o `LIMITE`, a frase do erro, a regra R2, o caso de uso, o desenho e os testes**. Se a frase usar o `LIMITE`, ela não envelhece.

## A ordem importa

### 4. O pacote que sumiu
**Enunciado.** Alguém mudou o programa: ele retira de cada lote logo depois de perguntar. O pedido é 1 do L1, que tem 10, e 1 do L2, que está em teste. O que fica registrado?

**Resolução.** O L1 responde sim e baixa para 9. O L2 responde não, e o pedido para.

**Resposta:** **o L1 fica com 9, e não há empréstimo**. O conserto é perguntar a todos antes de retirar.

### 5. Mesmo lote, dois itens
**Enunciado.** O L1 tem 2 pacotes. Um pedido traz dois itens do L1: um com 2 e outro com 1. O total é 3. O programa do capítulo pergunta a todos e depois retira. O que acontece?

**Resolução.** Cada pergunta, sozinha, recebe sim: 2 cabem, e 1 cabe. Ao retirar, o primeiro item leva os 2.

**Resposta:** **o segundo item quebra, depois de o primeiro já ter saído**. O conserto é juntar os itens do mesmo lote antes de perguntar.

### 6. Devolveu demais
**Enunciado.** Rute deve 4 pacotes e traz 6. O programa responde “devolução maior que a dívida”. O que falta decidir, e quem decide?

**Resolução.** Os 2 a mais podem ser doação, crédito ou engano. São três regras diferentes.

**Resposta:** **se os 2 a mais viram doação: quem decide é a horta**. Quem programa não inventa a regra.

## Cruzar o modelo

### 7. O que o cruzamento diz?
**Enunciado.** As regras vão de R1 a R6. Os casos de uso citam R1, R2, R3, R4 e R5. Uma classe tem a operação `descartar`, que nenhuma sequência chama. Quais são os achados?

**Resolução.** Procure a regra sem caso e a operação sem quem a chame.

**Resposta:** **a R6 não está em nenhum caso, e ninguém chama `descartar`**. O primeiro é esquecimento; o segundo pede uma conversa.

### 8. Mais um caso
**Enunciado.** Acrescentaram o caso “Avisar do prazo”, que cita a R6. Ninguém desenhou a sequência dele, e `descartar` continua sem uso. O que o cruzamento acusa agora?

**Resolução.** A R6 saiu da lista, porque um caso já a cita. Procure o caso sem mensagens.

**Resposta:** **o caso novo não tem sequência, e `descartar` continua lá**. Cada conserto pode mostrar o próximo passo.

### 9. Lista vazia
**Enunciado.** O cruzamento não achou mais nada: regras, casos, mensagens e classes concordam. O sistema está certo?

**Resolução.** O programa compara os desenhos entre si. Todos podem repetir o mesmo engano.

**Resposta:** **os desenhos concordam, e isso não prova que estão certos**. Conte a história de Rute a quem trabalha no balcão.
