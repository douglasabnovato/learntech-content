# Threads: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Andar ao mesmo tempo

### 1. O que aparece primeiro?
**Enunciado.** A main cria uma thread que mostra "B", chama `start` e, na linha seguinte, mostra "A". O que aparece? E se for `run` no lugar de `start`?

**Resolução.** Depois do `start`, há duas linhas andando, e ninguém combinou a ordem. Com `run`, a própria main mostra "B" e só depois segue.

**Resposta.** Com `start`, pode ser "A B" ou "B A". Com `run`, é sempre "B A", e a thread nova nunca começou.

### 2. Quantas ordens?
**Enunciado.** A thread A mostra A1 e depois A2. A thread B mostra B1 e depois B2. Quantas saídas diferentes podem aparecer?

**Resolução.** A ordem dentro de cada uma é fixa. O que varia é a mistura. São 4 lugares, e escolho 2 para a A: 4 × 3 / 2.

**Resposta.** 6: A1 A2 B1 B2, A1 B1 A2 B2, A1 B1 B2 A2, B1 A1 A2 B2, B1 A1 B2 A2 e B1 B2 A1 A2.

### 3. Quatro somas, e o que sobra
**Enunciado.** Duas threads fazem `valor++` duas vezes cada, sem trava, a partir de 0. Que valores podem aparecer no fim?

**Resolução.** O 4 é o caso certo. O 3 aparece se uma soma se perder. O 2 aparece se as duas voltas andarem sempre juntas. Menos do que 2 não sai: a última thread a acabar leu, na sua segunda volta, pelo menos o 1 da primeira.

Há um caminho curioso para o 2. Ana lê 0 e para. Bia faz a sua primeira soma. Ana guarda 1 por cima. Bia lê esse 1. Ana faz a segunda, e Bia guarda 2.

**Resposta.** 2, 3 ou 4.

### 4. O estado de cada uma
**Enunciado.** Diga o estado: a) chamou `sleep(500)` b) quer entrar num método `synchronized` ocupado c) chamou `outra.join()` d) está numa conta longa e) foi criada e esquecida

**Resolução.** Dormir com hora marcada é diferente de dormir até alguém avisar. E estar na porta é diferente dos dois.

**Resposta.** a) `TIMED_WAITING` b) `BLOCKED` c) `WAITING` d) `RUNNABLE` e) `NEW`

## Travas

### 5. Consertar o contador de visitas
**Enunciado.** O que está errado?
```java
class Visitas {
    private int total;
    public void chegou() { total++; }
    public synchronized int total() { return total; }
}
```
**Resolução.** Só a leitura está protegida. Duas chegadas ao mesmo tempo ainda podem se perder, porque `chegou` não pede trava nenhuma.

**Resposta.** Pôr `synchronized` também em `chegou`. Outra saída é trocar o `int` por um `AtomicInteger` e usar `incrementAndGet()`, que soma num passo só, sem você escrever a trava.

### 6. Travas que não se encontram
**Enunciado.** Cada thread faz `synchronized (new Object()) { contador.valor++; }`. Isso protege a soma?

**Resolução.** A trava é do objeto. Cada volta cria um objeto novo, e cada thread fica com a sua. Ninguém espera ninguém.

**Resposta.** Não. A soma ainda se perde. As duas precisam usar o **mesmo** objeto, guardado num campo `final`. Pelo mesmo motivo, não use como trava um campo que troca de valor: ao trocar, as threads passam a olhar travas diferentes.

### 7. O saldo que ficou negativo
**Enunciado.** Uma conta tem 100. `temSaldo(80)` e `tirar(80)` são `synchronized`. Duas threads fazem `if (conta.temSaldo(80)) conta.tirar(80);`. Pode dar errado?

**Resolução.** Cada método está protegido, mas não há nada protegendo o espaço entre os dois. As duas perguntam, as duas ouvem sim, e as duas tiram.

**Resposta.** Pode: o saldo fica em -60. A pergunta e a retirada precisam estar num método só, como em `Conta.transferir`, que confere e tira com a mesma trava.

## Equipes de threads

### 8. O programa que não acaba
**Enunciado.** O programa mostrou o resultado certo, mas o terminal não voltou. Ele usa `Executors.newFixedThreadPool(4)`. O que faltou?

**Resolução.** As quatro threads da equipe continuam vivas, esperando mais tarefas. Elas não são de serviço, e o programa só acaba quando as threads comuns acabam.

**Resposta.** Faltou `equipe.shutdown()`, num `finally`, para valer também quando há erro.

### 9. Repartir as páginas
**Enunciado.** `BuscaEmPartes` reparte 10 páginas entre 4 threads. Quantas páginas em cada parte? E 3 páginas entre 5 threads?

**Resolução.** O tamanho da parte é a divisão arredondada para cima: (10 + 3) / 4 = 3, com inteiros. Partes de 3 até acabar. Para 3 páginas e 5 threads, (3 + 4) / 5 = 1.

**Resposta.** 3, 3, 3 e 1. No segundo caso, três partes de 1, e duas threads ficam sem trabalho.

## Impasse, tempo e vez

### 10. Onde está o impasse?
**Enunciado.** Uma tela usa a trava da `agenda` e depois a do `contato`. Um serviço usa a do `contato` e depois a da `agenda`. O programa para uma vez por semana. Explique e conserte.

**Resolução.** Quase sempre um dos dois termina antes de o outro começar. Uma vez por semana, a tela pega a agenda, e o serviço pega o contato, no mesmo instante. Cada um quer o que está com o outro.

**Resposta.** Combinar uma ordem só, por exemplo agenda e depois contato, nos dois lugares. Para confirmar a suspeita, o comando `jstack`, que vem com o JDK, mostra onde cada thread está parada.

### 11. Mais threads, menos tempo?
**Enunciado.** Um trabalho leva 100 segundos: 20 não podem ser divididos, e 80 podem. Quanto leva com 2, 4 e 8 threads, num computador com 8 núcleos? Qual é o melhor tempo possível?

**Resolução.** O tempo é 20 + 80 / n. Com 2, 20 + 40. Com 4, 20 + 20. Com 8, 20 + 10. Por mais threads que haja, os 20 ficam.

**Resposta.** 60, 40 e 30 segundos. Nunca menos de 20: o trabalho não fica nem 5 vezes mais rápido. Na prática, ainda há o custo de criar threads e juntar as respostas.

### 12. Pingue-pongue
**Enunciado.** Uma thread mostra "ping", a outra mostra "pong", e elas precisam se alternar sempre, começando por "ping". Use dois semáforos.

**Resolução.** Cada semáforo é a vez de alguém. Começa com uma vaga para o ping e nenhuma para o pong. Quem joga passa a vez ao outro.
```java
Semaphore vezDoPing = new Semaphore(1);
Semaphore vezDoPong = new Semaphore(0);

// thread do ping, a cada volta
vezDoPing.acquire();
System.out.println("ping");
vezDoPong.release();

// thread do pong, a cada volta
vezDoPong.acquire();
System.out.println("pong");
vezDoPing.release();
```
**Resposta.** Em qualquer ordem que o sistema escolha, a saída é ping, pong, ping, pong. Aqui, quem devolve a vaga não é quem a pegou. Com uma trava comum, isso não seria possível.
