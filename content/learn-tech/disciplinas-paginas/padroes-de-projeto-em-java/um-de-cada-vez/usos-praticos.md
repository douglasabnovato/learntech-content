# Um de cada vez: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O erro que avisa cedo
Muitas coleções do Java lançam `ConcurrentModificationException` quando percebem que mudaram no meio do caminho. Pode acontecer até com uma tarefa (*thread*) só: por exemplo, ao chamar `lista.remove` dentro do laço. O manual avisa que essa percepção não é garantida.

**O que fazer:** para tirar itens em Java, use `removeIf`, ou o `remove` do próprio iterador. Não conte com o erro para achar o defeito.

**Fontes:** [Java 21, ConcurrentModificationException (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ConcurrentModificationException.html) e [Iterator (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Iterator.html)
## 2. Um estado de cada vez
O Java descreve cada tarefa por um estado, tirado de uma lista fechada. O manual diz que ela só pode estar em um por vez.

**O que fazer:** escreva os estados do seu objeto como uma lista fechada, num `enum`, e não como vários campos de sim ou não.

**Fonte:** [Java 21, Thread.State (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.State.html)
## 3. Enviado sem estar pago
**Exemplo nosso, inventado:** o pedido de uma loja tinha os campos `pago` e `enviado`. Um dia, saiu um pacote com `enviado` marcado e `pago` vazio.

**O que fazer:** troque os dois campos por um só, com os valores criado, pago, enviado e entregue. Só deixe passar para enviado quem está em pago.
