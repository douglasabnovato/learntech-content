# Herança e polimorfismo: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

Os preços: a comum custa 10 mais o peso, a expressa custa 15 a mais, a retirada custa 0, e a moto custa 2 por quilômetro.

## Herança

### 1. Calcular os custos
**Enunciado.** Quanto custam: comum com 12 quilos, expressa com 2 quilos e moto com 4 quilos por 7 quilômetros?

**Resolução.** Comum: 10 + 12 = 22. Expressa: 10 + 2 + 15 = 27. Moto: 2 · 7 = 14, e o peso não entra na conta.

**Resposta:** 22, 27 e 14.

### 2. O total de um pedido
**Enunciado.** Um pedido tem uma comum com 1 quilo, duas expressas com 3 quilos cada e uma retirada com 9. Qual é o total?

**Resolução.** 11 + 28 + 28 + 0.

**Resposta:** 67.

### 3. O construtor que falta
**Enunciado.** Por que isto não compila?
```java
public class Bicicleta extends Entrega {
    public Bicicleta() { }
}
```
**Resposta.** Sem um `super` escrito, o Java põe `super()`. Mas `Entrega` só tem o construtor que recebe o peso. O conserto é receber o peso e passar para a mãe:
```java
public Bicicleta(int peso) {
    super(peso);
}
```

### 4. A ordem das mensagens
**Enunciado.** O que aparece na tela com `new C()`?
```java
class A { A() { System.out.print("A "); } }
class B extends A { B() { System.out.print("B "); } }
class C extends B { C() { System.out.print("C "); } }
```
**Resolução.** Cada construtor começa com um `super()` que não está escrito. O de `C` chama o de `B`, que chama o de `A`. O primeiro a mostrar é o de `A`.

**Resposta:** `A B C`.

## Polimorfismo

### 5. O que compila?
**Enunciado.** Diga se compila: a) `Entrega e = new Moto(1, 1);` b) `Moto m = new Entrega(1);` c) `Entrega e = new Moto(1, 1); e.getKm();`

**Resposta.**
- a) Sim: toda moto é uma entrega.
- b) Não: nem toda entrega é uma moto.
- c) Não: o tipo da variável é `Entrega`, e nele não há `getKm`.

### 6. Qual método roda?
**Enunciado.** O que aparece na tela?
```java
class Animal {
    String som() { return "..."; }
    String falar() { return "Eu faço " + som(); }
}
class Gato extends Animal {
    @Override
    String som() { return "miau"; }
}
// ...
Animal a = new Gato();
System.out.println(a.falar());
```
**Resolução.** `falar` só existe em `Animal`. Dentro dele, `som()` é pedido ao objeto, que é um `Gato`.

**Resposta:** `Eu faço miau`.

### 7. Campo e método
**Enunciado.** O que aparece na tela?
```java
class Base {
    int n = 1;
    int getN() { return n; }
}
class Filha extends Base {
    int n = 2;
    @Override
    int getN() { return n; }
}
// ...
Base b = new Filha();
System.out.println(b.n + " " + b.getN());
```
**Resolução.** O campo segue o tipo da variável, `Base`. O método segue o objeto, `Filha`, e lê o `n` dela.

**Resposta:** `1 2`. Campos `private` evitam essa confusão.

### 8. A troca que não aconteceu
**Enunciado.** O programa compila, e a expressa custa o preço comum. Qual é o erro?
```java
public class Expressa extends Entrega {
    public Expressa(int peso) { super(peso); }
    public int Custo() { return super.custo() + 15; }
}
```
**Resposta.** `Custo`, com letra maiúscula, é outro método. O Java separa maiúsculas de minúsculas. Com `@Override` em cima, ele não compilaria, e o erro apareceria na hora.

### 9. O zero no construtor
**Enunciado.** O que aparece na tela?
```java
class Base {
    Base() { mostrar(); }
    void mostrar() { System.out.print("base "); }
}
class Filha extends Base {
    int n = 7;
    @Override
    void mostrar() { System.out.print(n + " "); }
}
// ...
new Filha().mostrar();
```
**Resolução.** O construtor de `Base` roda antes de o `n` receber 7. O `mostrar` que roda é o da `Filha`, e ele lê 0. Depois, com o objeto pronto, a segunda chamada lê 7.

**Resposta:** `0 7`.

## Escolher bem

### 10. É um ou tem um?
**Enunciado.** Diga se é herança ou campo: a) carro e motor; b) quadrado e forma; c) gerente e funcionário; d) agenda e contato.

**Resposta.**
- a) Campo: o carro tem um motor.
- b) Herança: o quadrado é uma forma.
- c) Em geral, herança. Mas, se um funcionário pode virar gerente e deixar de ser, um campo com o cargo é melhor: o objeto não troca de classe.
- d) Campo: a agenda tem contatos.

### 11. Consertar a pilha
**Enunciado.** Reescreva a pilha do exercício anterior sem herdar de `ArrayList`.

**Resolução.**
```java
public class Pilha {
    private final List<String> itens = new ArrayList<>();

    public void empilhar(String item) {
        itens.add(item);
    }

    public String desempilhar() {
        if (itens.isEmpty()) {
            throw new IllegalStateException("a pilha está vazia");
        }
        return itens.remove(itens.size() - 1);
    }
}
```
**Resposta.** Quem usa a pilha só enxerga dois métodos. Não há como pôr embaixo de tudo.

### 12. Tirar o instanceof
**Enunciado.** Este método precisa mudar a cada classe nova. Melhore.
```java
String prazo(Entrega e) {
    if (e instanceof Moto) return "hoje";
    if (e instanceof Expressa) return "amanhã";
    return "em 5 dias";
}
```
**Resolução.** O prazo depende só da entrega. Então o método mora nela: `Entrega.prazo()` responde "em 5 dias", e `Moto` e `Expressa` trocam a resposta.

**Resposta.** Quem usa escreve `e.prazo()`. A classe nova traz o seu prazo, e o resto do programa não muda.

## Sobrecarga

### 13. Quem é chamado?
**Enunciado.** O que cada chamada devolve?
```java
static String f(long n) { return "long"; }
static String f(Integer n) { return "Integer"; }
static String f(int... n) { return "vários"; }
```
As chamadas são `f(5)`, `f(Integer.valueOf(5))`, `f(5, 6)` e `f()`.

**Resolução.**
- `f(5)`: na primeira rodada, o `int` cabe em `long`. O Java para aí e nem olha o `Integer`.
- `f(Integer.valueOf(5))`: o `Integer` serve sem mudar nada.
- `f(5, 6)` e `f()`: só o último aceita dois valores ou nenhum, na terceira rodada.

**Resposta:** `long`, `Integer`, `vários` e `vários`.

### 14. A moto que virou entrega
**Enunciado.** Com os dois métodos `quem` do resumo, o que este laço mostra? Como fazer cada uma responder por si?
```java
for (Entrega e : List.of(new Entrega(5), new Moto(3, 8))) {
    System.out.println(quem(e));
}
```
**Resolução.** Dentro do laço, `e` é do tipo `Entrega`. A escolha é uma só, feita ao compilar.

**Resposta.** Mostra "uma entrega" duas vezes. Para seguir o objeto, crie `String quem()` na classe `Entrega`, troque na `Moto` com `@Override` e chame `e.quem()`.

### 15. Compila ou não?
**Enunciado.** Quais destes casos não compilam?
```java
int area(int lado) { ... }
double area(int lado) { ... }        // caso A

void g(int a, long b) { ... }
void g(long a, int b) { ... }
g(1, 1);                             // caso B
g(1, 1L);                            // caso C
```
**Resolução.** No A, os parâmetros são iguais, e o retorno não conta. No B, os dois `g` servem, cada um aumentando um valor diferente, e nenhum é mais específico. No C, o `1L` é `long` e não cabe em `int`: só o primeiro serve.

**Resposta:** não compilam o A e o B. O C chama `g(int, long)`.
