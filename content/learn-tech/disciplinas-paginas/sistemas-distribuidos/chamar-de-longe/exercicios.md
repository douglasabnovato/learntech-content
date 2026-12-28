# Chamar de longe: exercícios resolvidos

Em cada caso, separe três finais: fez, não fez ou não se sabe.

## Tempo e bytes

### 1. Quarenta chamadas
**Enunciado.** Uma tela faz 40 chamadas, uma depois da outra, de 30 ms. Quanto demora?

**Resolução.** `40*30` dá **1.200** ms. Uma chamada que traga tudo leva pouco mais de 30.

### 2. O número 1 ao contrário
**Enunciado.** O número 1, em 4 bytes, foi lido na ordem trocada. Que número saiu?

**Resolução.** Os bytes `0 0 0 1` viram `1 0 0 0`: `256*256*256` dá **16.777.216**.

## Pode repetir?

### 3. Apagar duas vezes
**Enunciado.** A operação "apagar a reserva 77" pode se repetir sem estrago?

**Resolução.** Pode: na segunda vez, já não há o que apagar. Só não responda com **erro** à repetida.

### 4. Renovar duas vezes
**Enunciado.** E a operação "renovar por mais 7 dias", pode se repetir?

**Resolução.** Não: viram 14. "Renovar **até** 20 de março" pode.

### 5. Dez minutos de memória
**Enunciado.** O servidor lembra os pedidos dos últimos 10 minutos. Alguém repete depois de 15. O que acontece?

**Resolução.** Ele não reconhece e **faz de novo**. Lembre por mais tempo do que alguém pode repetir.

## Objetos e prazos

### 6. A cópia da lista
**Enunciado.** No RMI, você recebe a cópia de uma lista e acrescenta um livro. A lista do Centro mudou?

**Resolução.** **Não.** Só mudaria por uma chamada ao objeto remoto.

### 7. Prazo de dentro maior
**Enunciado.** A chama B, que chama C. O prazo de A é 2 s, e o de B, 5 s. O que está errado?

**Resolução.** A desiste, e B continua esperando C, à toa, por mais 3 s. O prazo de dentro deve ser **menor**, ou ir junto no pedido.

## A pessoa na tela

### 8. Não se sabe
**Enunciado.** Deu "não se sabe" ao reservar. O que mostrar à pessoa?

**Resolução.** "Estamos conferindo a sua reserva." Depois, **pergunte** pelo número do pedido. Nem "deu certo", nem "deu errado".
