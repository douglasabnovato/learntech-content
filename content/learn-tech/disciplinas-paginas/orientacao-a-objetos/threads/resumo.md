# Threads

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Uma **thread** é uma linha de execução. Um programa pode ter várias, andando ao mesmo tempo.
- Elas dividem a mesma memória. É o que as torna úteis, e é de onde vêm os erros.
- Uma **trava** faz vários passos valerem por um. Quem espera sem trabalhar solta a trava e **dorme**.
- O melhor é dividir o trabalho de um jeito que quase nada precise de trava.

## Para que serve
- **Não parar enquanto espera.** Um programa baixa um arquivo e continua respondendo aos cliques.
- **Terminar antes.** Uma conta grande é dividida entre os núcleos do processador.

O segundo caso tem limite. Se uma parte do trabalho não pode ser dividida, ela manda no tempo final. O exercício 11 faz essa conta.

## Criar, começar e esperar
```java
Thread t = new Thread(() -> somarTudo(notas));
t.start();
// a main continua aqui, ao mesmo tempo
t.join();   // espera t acabar
```
- A tarefa é um `Runnable`: uma função que não recebe nem devolve nada. Também dá para criar uma filha de `Thread`, mas isso gasta a única herança da classe sem precisar.
- `start` cria a linha nova. `run` é só o método: quem o chama é quem o roda.
- Cada thread começa **uma vez**. Um segundo `start` lança `IllegalThreadStateException`.
- `join` espera a outra acabar. Se ela terminou por causa de um erro, também acabou, e o `join` volta.

### Os estados
| Estado | A thread está |
|---|---|
| `NEW` | criada, sem `start` |
| `RUNNABLE` | rodando ou esperando a vez no processador |
| `BLOCKED` | parada na porta: a trava está com outra |
| `WAITING` | dormindo, até alguém avisar (`wait`) ou acabar (`join`) |
| `TIMED_WAITING` | dormindo, com hora para acordar (`sleep`, por exemplo) |
| `TERMINATED` | acabada |

O `getState` serve para entender um problema, e não para decidir o que fazer. Quando você lê a resposta, ela já pode ter mudado.

### A ordem não é sua
Quem escolhe quem anda é o sistema. Duas execuções iguais podem dar ordens diferentes. A **prioridade** é um pedido, e não uma garantia. O `Thread.sleep(100)` também não: ele diz quanto dormir, e não que a outra já terminou.

### Threads de serviço
O programa acaba quando acabam as threads comuns. As de serviço, chamadas *daemon*, são encerradas junto, no meio do que estiverem fazendo. Marque com `setDaemon(true)` antes do `start`, e nunca para algo que grava dados.

## Quando duas mexem na mesma coisa
`valor++` parece um passo, e são três: ler, somar e guardar. Se duas threads leem o mesmo 5, as duas guardam 6. Uma soma se perdeu.

É a **condição de corrida**. O pior dela é que quase sempre dá certo: o erro aparece um dia, com o sistema cheio, e some quando você vai olhar.

### A trava
```java
public synchronized void somarUm() {
    valor++;
}
```
Todo objeto do Java tem uma trava. Um método `synchronized` pega a do próprio objeto ao entrar e solta ao sair, mesmo que saia por uma exceção. Enquanto isso, quem quiser entrar em **qualquer** método `synchronized` do mesmo objeto espera.

- **Ler também precisa.** Sem a trava, uma thread pode ver um valor antigo por muito tempo.
- **A mesma trava para todos.** Uma thread com a trava de A e outra com a de B não se protegem.
- **O conjunto todo.** Conferir o saldo e tirar o dinheiro precisam estar juntos, na mesma trava. Dois métodos protegidos, chamados um depois do outro, deixam uma fresta entre eles.

Para proteger só um trecho, ou outro objeto: `synchronized (objeto) { … }`.

## Esperar com educação
Um garçom chega ao balcão, e não há prato. Ele não pode ficar perguntando sem parar, nem dormir com a chave da cozinha no bolso.
```java
while (itens.isEmpty()) {
    wait();
}
T item = itens.removeFirst();
notifyAll();
```
- `wait` dorme **e** solta a trava. Ao acordar, precisa pegá-la de novo.
- `notifyAll` acorda todos que dormem naquele objeto. `notify` acorda um só, e o Java não diz qual.
- Os três só podem ser chamados com a trava na mão.
- Use sempre `while`, e não `if`. Entre o aviso e a sua vez, outro pode ter levado o item. E a documentação avisa que uma thread pode acordar sem aviso nenhum.

No dia a dia, prefira o que já vem pronto. O nosso `Balcao` existe no Java com o nome de `ArrayBlockingQueue`, com `put` e `take`.

### Semáforo
Quando o limite é de quantidade, como 3 impressoras para 20 pessoas, use um `Semaphore(3)`: `acquire` pega uma vaga, ou espera, e `release` devolve. Ao contrário da trava, quem devolve não precisa ser quem pegou. Por isso, ele também serve para uma thread avisar a outra.

## Impasse
Ana tem a trava 1 e quer a 2. Bia tem a 2 e quer a 1. As duas esperam para sempre, e o programa não mostra erro nenhum: só para.

A saída mais simples é **combinar a ordem**: todo mundo pega primeiro a de menor número, seja qual for o sentido da transferência. É o que faz `Conta.transferir`.

## Dividir o trabalho
Criar threads à mão é raro. O comum é ter uma **equipe** e entregar tarefas:
```java
ExecutorService equipe = Executors.newFixedThreadPool(4);
Future<Integer> resposta = equipe.submit(() -> contarParte(parte, palavra));
int quantas = resposta.get();   // espera a resposta
equipe.shutdown();              // sem isto, o programa não acaba
```
- A tarefa é um `Callable`: como o `Runnable`, mas devolve um valor e pode lançar exceção.
- Se a tarefa falhou, o `get` lança uma `ExecutionException`, com o erro verdadeiro dentro. Por isso, o `shutdown` vai num `finally`.
- Desde o Java 19, a equipe pode ir num `try` com recurso, e o `shutdown` é feito por ele.

Repare em `BuscaEmPartes`: cada tarefa conta na **sua** variável e devolve o número. Só uma thread soma. Não há variável dividida, e não há trava.

### Do mais simples ao mais delicado
1. Não divida nada: cada thread com os seus dados, e a resposta no fim.
2. Divida só o que **não muda**: `String`, `record` com campos que não mudam.
3. Use o que já vem pronto: `AtomicInteger` para um contador, `ConcurrentHashMap`, `ArrayBlockingQueue`.
4. Só então escreva `synchronized`. E deixe `wait` e `notifyAll` por último.

## Pedir para parar
`t.interrupt()` é um pedido. Se a thread dorme, ela acorda com `InterruptedException`. Quem recebe arruma o que falta e sai. Um `catch` vazio aqui joga o pedido fora. Se você não pode tratar, refaça o pedido com `Thread.currentThread().interrupt()`.

O antigo `stop` parava à força e soltava as travas com os dados pela metade. No Java 21, ele só lança uma exceção.

## Threads virtuais
Desde o Java 21, `Thread.ofVirtual().start(tarefa)` cria uma thread muito mais barata. Dá para ter centenas de milhares. Servem para quem passa o tempo **esperando**, como um servidor. Não fazem uma conta andar mais rápido: os núcleos são os mesmos.

A [demonstração](/laboratorio/threads) mostra com quem está a trava em cada passo e os erros mais comuns.

## Para conferir se entendeu
1. Um programa com um erro de corrida passou em cem testes. Isso prova o quê?
2. Por que o `wait` precisa soltar a trava?
3. Dois métodos `synchronized` de objetos diferentes podem rodar ao mesmo tempo?

<details>
<summary>Respostas</summary>

1. Só que, naquelas cem ordens, o erro não apareceu.
2. Porque quem vai resolver a espera precisa entrar com a mesma trava.
3. Podem. Cada objeto tem a sua.

</details>
