# Exceções: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Lançar e tratar

### 1. A ordem das letras
**Enunciado.** O que aparece na tela com `texto` igual a `"5"`? E com `"cinco"`?
```java
try {
    System.out.print("A ");
    Integer.parseInt(texto);
    System.out.print("B ");
} catch (NumberFormatException e) {
    System.out.print("C ");
} finally {
    System.out.print("D ");
}
System.out.print("E ");
```
**Resolução.** Com `"5"`, o `try` vai até o fim, e o `catch` é pulado. Com `"cinco"`, o `parseInt` lança, e o B nunca aparece. O D e o E saem nos dois casos.

**Resposta:** `A B D E` e `A C D E`.

### 2. Um dia na recepção
**Enunciado.** Um armário novo tem 2 portas. Chegam cinco pedidos, nesta ordem: bolsa na 2, livro na 2, livro na 3, nada na 1 e livro na 1. O que a `Recepcao` responde? Quantos atendimentos ela conta?

**Resolução.**

| Pedido | Resposta |
|---|---|
| bolsa na 2 | Guardado na porta 2. |
| livro na 2 | Não deu: a porta 2 está ocupada. Portas livres: 1. |
| livro na 3 | Não deu: não existe a porta 3. |
| nada na 1 | Não deu: falta dizer o que guardar. |
| livro na 1 | Guardado na porta 1. |

**Resposta.** Cinco atendimentos: o `finally` conta também os que falharam.

### 3. A exceção que sobe
**Enunciado.** O que aparece na tela com `a()`?
```java
static void c() {
    System.out.println("c");
    throw new IllegalStateException();
}
static void b() {
    try {
        c();
        System.out.println("b");
    } finally {
        System.out.println("fim de b");
    }
}
static void a() {
    try {
        b();
        System.out.println("a");
    } catch (IllegalStateException e) {
        System.out.println("cuidei");
    }
}
```
**Resolução.** O `c` lança. O `b` não tem `catch`: roda só o `finally`, e a exceção segue para o `a`, que trata. As linhas que mostram "b" e "a" são puladas.

**Resposta:** `c`, `fim de b`, `cuidei`.

## Escolher o tipo

### 4. Verificada ou não?
**Enunciado.** Escolha para cada caso: a) chamar `sacar(-5)`; b) o arquivo que a pessoa escolheu não existe mais; c) usar um registro que já foi fechado; d) não há saldo para o saque.

**Resposta.**
- a) Não verificada, `IllegalArgumentException`: quem chamou errou.
- b) Verificada: acontece com um programa certo. O Java usa `NoSuchFileException`, que descende de `IOException`.
- c) Não verificada, `IllegalStateException`.
- d) Em geral, verificada e escrita por você, como `SaldoInsuficienteException`: quem chama deve pensar no caso. Há quem prefira não verificada. O importante é ser a mesma escolha no programa todo.

### 5. A ordem dos catch
**Enunciado.** Por que isto não compila?
```java
try {
    ler();
} catch (Exception e) {
    System.out.println("algo deu errado");
} catch (java.io.IOException e) {
    System.out.println("não consegui ler");
}
```
**Resposta.** `IOException` é filha de `Exception`. O primeiro `catch` já pega todas, e o segundo nunca rodaria. Inverta: o mais específico em cima.

### 6. Dois recursos
**Enunciado.** `Porta` mostra o seu nome ao fechar. O que aparece na tela?
```java
try (Porta um = new Porta("um"); Porta dois = new Porta("dois")) {
    System.out.println("uso");
}
```
**Resolução.** O bloco roda primeiro. Depois, fecha na ordem contrária à que abriu. Faz sentido: o segundo pode depender do primeiro.

**Resposta:** `uso`, `dois`, `um`.

## Escrever bem

### 7. A inserção não permitida
**Enunciado.** Um painel tem 5 casas para números, de 0 a 4, como num vetor. (As portas do armário começam em 1.) Pôr um número numa casa já preenchida deve lançar uma exceção sua, que diga a casa e o número que está lá.

**Resolução.**
```java
public class CasaPreenchidaException extends Exception {
    private static final long serialVersionUID = 1L;

    private final int casa;

    public CasaPreenchidaException(int casa, int atual) {
        super("a casa " + casa + " já tem o número " + atual);
        this.casa = casa;
    }

    public int getCasa() {
        return casa;
    }
}

public class Painel {
    private final Integer[] casas = new Integer[5];

    public void por(int casa, int numero) throws CasaPreenchidaException {
        if (casas[casa] != null) {
            throw new CasaPreenchidaException(casa, casas[casa]);
        }
        casas[casa] = numero;
    }
}
```
**Resposta.** O vetor é de `Integer`, e não de `int`, para separar "vazia" (`null`) de "tem um zero". Uma casa que não existe já lança `ArrayIndexOutOfBoundsException`, sem escrever nada.

### 8. Achar a causa
**Enunciado.** Alguém digitou `7b` como porta. Qual é a mensagem da exceção que sai de `lerPorta`? E a da causa?

**Resolução.** O `parseInt` lança uma `NumberFormatException` que cita o texto. O `lerPorta` lança outra, em palavras de quem usa o armário, e guarda a primeira.

**Resposta:** "a porta precisa ser um número". A causa diz `For input string: "7b"`.

### 9. Pela metade
**Enunciado.** O que fica errado se a conta de destino recusar o depósito? Conserte.
```java
void transferir(Conta de, Conta para, int valor) {
    de.sacar(valor);
    para.depositar(valor);
}
```
**Resolução.** O dinheiro já saiu de uma conta e não entrou na outra. A exceção não devolve. Há dois consertos:
- conferir antes tudo o que pode ser recusado, e só depois mudar;
- se só dá para saber tentando, desfazer e deixar a exceção seguir:
```java
void transferir(Conta de, Conta para, int valor) {
    de.sacar(valor);
    try {
        para.depositar(valor);
    } catch (RuntimeException e) {
        de.depositar(valor);
        throw e;
    }
}
```
**Resposta.** O `throw e` é importante: quem pediu a transferência precisa saber que ela não aconteceu.

### 10. A filha que promete menos
**Enunciado.** Por que `ArmarioRemoto` não compila?
```java
class ArmarioRemoto extends Armario {
    // ...
    @Override
    public void guardar(int porta, String objeto) throws Exception { ... }
}
```
**Resolução.** Quem tem uma variável `Armario` se preparou só para `PortaOcupadaException`. Se a filha pudesse lançar qualquer `Exception`, essa pessoa seria pega de surpresa.

**Resposta.** Ao trocar um método, a filha pode declarar as mesmas exceções verificadas, filhas delas ou nenhuma. Nunca outras. As não verificadas são livres.

### 11. Tentar de novo
**Enunciado.** Escreva um método que guarda na primeira porta livre e devolve o número dela.

**Resolução.** Um jeito é tentar cada porta e tratar a recusa:
```java
int guardarOndeDer(Armario armario, int portas, String objeto) {
    for (int porta = 1; porta <= portas; porta++) {
        try {
            armario.guardar(porta, objeto);
            return porta;
        } catch (PortaOcupadaException e) {
            // ocupada: tenta a próxima
        }
    }
    throw new IllegalStateException("todas as portas estão ocupadas");
}
```
**Resposta.** Funciona, e aqui o `catch` sem código tem motivo, escrito no comentário. Mas é um sinal de que falta algo no armário: com um método `primeiraLivre()`, um `if` resolveria.

### 12. Exceção ou if?
**Enunciado.** Melhore.
```java
int i = 0;
try {
    while (true) {
        System.out.println(nomes[i++]);
    }
} catch (ArrayIndexOutOfBoundsException e) {
    // acabou
}
```
**Resposta.** O fim do vetor não é um erro: dá para saber antes, com `for (String nome : nomes)`. A versão com exceção ainda esconde defeitos. Se o código de dentro errar uma posição de outro vetor, o laço acaba calado.
