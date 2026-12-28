# Classes e objetos: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Classe e objeto

### 1. Separar o que é o quê
**Enunciado.** Num sistema de ônibus há: `Onibus`, o ônibus 4021, a placa, e a ação de abrir a porta. O que é classe, objeto, atributo e método?

**Resposta.** `Onibus` é a classe. O 4021 é um objeto. A placa é um atributo. Abrir a porta é um método.

### 2. Contar objetos
**Enunciado.** Quantas contas existem no fim? E quantas variáveis?
```java
Conta a = new Conta("Ana", 10);
Conta b = a;
Conta c = new Conta("Ana", 10);
Conta d = null;
```
**Resolução.** Só o `new` cria. Ele aparece duas vezes. A linha do `b` copia uma referência, e o `d` não chega em nada.

**Resposta:** 2 contas e 4 variáveis.

### 3. Seguir as referências
**Enunciado.** O que aparece na tela?
```java
Conta a = new Conta("Ana", 100);
Conta b = new Conta("Bia", 20);
Conta c = a;
a = b;
a.depositar(5);
c.sacar(40);
System.out.println(a.getSaldo() + " " + b.getSaldo() + " " + c.getSaldo());
```
**Resolução.**

| Linha | Conta da Ana | Conta da Bia | Quem chega onde |
|---|---|---|---|
| `c = a` | 100 | 20 | `a` e `c` na Ana, `b` na Bia |
| `a = b` | 100 | 20 | `c` na Ana, `a` e `b` na Bia |
| `a.depositar(5)` | 100 | 25 | igual |
| `c.sacar(40)` | 60 | 25 | igual |

**Resposta:** `25 25 60`.

## Construtor

### 4. O construtor que sumiu
**Enunciado.** A classe tem `public Conta(String titular, int saldo)`. Por que `new Conta()` não compila?

**Resposta.** O construtor sem parâmetros só vem de graça quando a classe não tem nenhum. Para `new Conta()` compilar, seria preciso escrever esse construtor. Aqui não faz sentido: toda conta precisa de um titular. O que faz sentido é um construtor só com o titular, para `new Conta("Ana")`:
```java
public Conta(String titular) {
    this(titular, 0);
}
```
Com ele, `new Conta()` continua sem compilar, e isso é bom. O `this(...)` chama o outro construtor da mesma classe, e a conferência dos valores fica num lugar só.

### 5. Achar o erro
**Enunciado.** Qual é o saldo depois de `new Conta("Ana", 100)`?
```java
public Conta(String titular, int valor) {
    this.titular = titular;
    int saldo = valor;
}
```
**Resolução.** `int saldo` cria uma variável **nova**, que só existe dentro do construtor. O campo não foi tocado.

**Resposta:** 0. O certo é `this.saldo = valor;`.

## Métodos e regras

### 6. Saques em sequência
**Enunciado.** A conta tem 100. São pedidos saques de 60, 60, 30 e 20, nesta ordem. O que cada um responde, e quanto sobra?

**Resolução.**

| Pedido | Saldo antes | Resposta | Saldo depois |
|---|---|---|---|
| 60 | 100 | `true` | 40 |
| 60 | 40 | `false` | 40 |
| 30 | 40 | `true` | 10 |
| 20 | 10 | `false` | 10 |

**Resposta:** sobra 10.

### 7. Mostrar ou devolver
**Enunciado.** Um método calcula o total e faz `System.out.println(total)`. Por que é melhor devolver o total com `return`?

**Resposta.** Quem recebe o valor decide o que fazer com ele: mostrar, somar com outro, gravar ou testar. Quem só mostra na tela serve para uma coisa só.

### 8. Transferir para si mesma
**Enunciado.** Tire de `transferir` a conferência `destino == this`. A conta tem 100. O que acontece com `a.transferir(30, a)`?

**Resolução.** O método calcula antes o saldo novo do destino: 100 + 30 = 130. Depois tira 30 da origem, que fica com 70. Por fim, grava 130 no destino, que é a mesma conta.

**Resposta:** o saldo vira 130. A conta ganhou 30 do nada.

### 9. A ordem importa
**Enunciado.** Por que `transferir` calcula o saldo novo do destino **antes** de tirar o dinheiro da origem?

**Resposta.** Essa soma pode falhar, se o resultado não couber num `int`. Feita antes, a falha acontece com as duas contas ainda como estavam. Feita depois, a origem já teria perdido o dinheiro.

## Referências e static

### 10. O método que não troca
**Enunciado.** O que aparece na tela?
```java
static void trocar(Conta x, Conta y) {
    Conta guarda = x;
    x = y;
    y = guarda;
}
// ...
trocar(ana, bia);
System.out.println(ana.getTitular());
```
**Resolução.** `x` e `y` são cópias das referências. O método trocou as cópias, e elas somem quando ele termina.

**Resposta:** `Ana`.

### 11. Escrever o equals
**Enunciado.** Duas contas são iguais quando têm o mesmo titular. Escreva o `equals`.

**Resolução.**
```java
@Override
public boolean equals(Object outro) {
    return outro instanceof Conta c && titular.equals(c.titular);
}

@Override
public int hashCode() {
    return titular.hashCode();
}
```
O parâmetro é `Object`, e não `Conta`. O `instanceof` responde `false` para `null`. Quem escreve o `equals` escreve também o `hashCode`: objetos iguais precisam ter o mesmo número, ou coleções como `HashSet` não os acham.

### 12. Static no lugar errado
**Enunciado.** Alguém escreveu `private static int saldo;`. O que acontece com as contas?

**Resposta.** Passa a existir um saldo só, da classe. Criar a conta da Bia com 20 muda também o saldo da Ana. O `static` serve para o que é de todas, como o contador.
