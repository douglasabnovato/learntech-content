# Threads: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A tela que não congela
Num programa de janelas em Java, com Swing, uma thread só cuida da tela: ela recebe os cliques e desenha. Se você baixar um arquivo dentro do clique de um botão, ela fica ocupada, e a janela para de responder.

O tutorial da Oracle separa os papéis: tarefas rápidas na thread da tela, e tarefas longas numa thread à parte. Para mexer na tela, a outra devolve o recado:
```java
new Thread(() -> {
    String texto = baixar(endereco);
    SwingUtilities.invokeLater(() -> campo.setText(texto));
}).start();
```
**Fonte:** The Java Tutorials, [Concurrency in Swing](https://docs.oracle.com/javase/tutorial/uiswing/concurrency/initial.html)

## 2. A data que saiu trocada
Um programa com várias threads costuma guardar um formatador de datas num campo `static`, para reaproveitar. Com `SimpleDateFormat`, isso é um erro: a documentação diz que ele não é protegido e pede um para cada thread, ou uma trava por fora. Duas threads ao mesmo tempo podem embaralhar as datas uma da outra.

A própria documentação sugere a troca: o `DateTimeFormatter`, que não muda depois de criado. É o item 2 da nossa lista: dividir só o que não muda.

**Fonte:** documentação do Java 21, [SimpleDateFormat](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/text/SimpleDateFormat.html)

## 3. Um servidor com uma thread para cada pedido
Um servidor simples atende cada pedido numa thread. O código fica fácil de ler, de cima para baixo. O problema era o custo: a thread comum é do sistema operacional, e não dá para ter muitas. E cada pedido passa quase todo o tempo esperando o banco de dados ou outra máquina.

As threads virtuais, do Java 21, foram criadas para esse caso. O texto da proposta diz também o que não fazer com elas: não monte uma equipe fixa, porque são baratas e podem ser criadas uma por tarefa.

**Fonte:** [JEP 444: Virtual Threads](https://openjdk.org/jeps/444)
