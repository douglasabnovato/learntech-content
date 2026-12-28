# Classes abstratas e interfaces: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

Os preços: a plateia custa a base, o balcão custa 60% da base, e o camarote custa a base mais 40. A pipoca custa 12, e a grande, 20. A plateia devolve a metade do preço, o balcão devolve tudo, e o resto não devolve.

## Classes abstratas

### 1. Três preços da mesma base
**Enunciado.** Com base 80, quanto custam a plateia, o balcão e o camarote?

**Resolução.** Plateia: 80. Balcão: 80 · 60 / 100 = 48. Camarote: 80 + 40 = 120.

**Resposta:** 80, 48 e 120.

### 2. Vender e cancelar
**Enunciado.** Com base 70, o caixa vendeu duas plateias, um balcão, um camarote e uma pipoca grande. Quanto entrou? Se o espetáculo for cancelado, quanto volta?

**Resolução.** Entrou 70 + 70 + 42 + 110 + 20 = 312. Voltam 35 de cada plateia e 42 do balcão: 35 + 35 + 42 = 112.

**Resposta:** entrou 312, e voltam 112.

### 3. O que não compila?
**Enunciado.** Ache os erros.
```java
abstract class Forma {
    abstract double area() { return 0; }
}
class Quadrado extends Forma {
    private double lado;
}
// ...
Forma f = new Forma();
```
**Resposta.** São três:
- método `abstract` não tem corpo: o certo é `abstract double area();`
- `Quadrado` não escreveu `area`: ou escreve, ou vira `abstract` também;
- `Forma` é abstrata, e não dá para criar um objeto dela.

### 4. Completar a família
**Enunciado.** Escreva a `Arquibancada`. O setor é "Arquibancada", e ela custa um quarto da base. Não tem devolução.

**Resolução.** Ela herda de `Ingresso` e completa os dois métodos que faltam.
```java
public class Arquibancada extends Ingresso {
    public Arquibancada(int lugar, int base) {
        super(lugar, base);
    }

    @Override
    protected String setor() {
        return "Arquibancada";
    }

    @Override
    public int preco() {
        return getBase() / 4;
    }
}
```
**Resposta.** O `Caixa` não muda. O nome e a etiqueta já vêm prontos.

### 5. O roteiro da bebida
**Enunciado.** O que aparece na tela?
```java
abstract class Bebida {
    abstract String misturar();
    final String preparar() {
        return "ferver a água, " + misturar() + ", servir";
    }
}
class Cha extends Bebida {
    @Override
    String misturar() { return "pôr o sachê"; }
}
class Cafe extends Bebida {
    @Override
    String misturar() { return "passar no filtro"; }
}
// ...
System.out.println(new Cha().preparar());
System.out.println(new Cafe().preparar());
```
**Resolução.** O `preparar` é da mãe e vale para os dois. No meio, `misturar()` é pedido ao objeto.

**Resposta:**
```
ferver a água, pôr o sachê, servir
ferver a água, passar no filtro, servir
```

## Interfaces

### 6. O `public` que faltou
**Enunciado.** Por que isto não compila?
```java
interface Ligavel {
    void ligar();
}
class Lampada implements Ligavel {
    void ligar() { }
}
```
**Resposta.** Os métodos sem corpo da interface são `public`, mesmo sem escrever. Em `Lampada`, sem nada na frente, o `ligar` ficou mais fechado do que o contrato promete. O certo é `public void ligar()`.

### 7. Classe abstrata ou interface?
**Enunciado.** Escolha para cada caso: a) contas corrente e poupança, com número, saldo e depósito iguais; b) tudo o que pode ser impresso: nota, foto, crachá; c) um avião e um pássaro, que voam.

**Resposta.**
- a) Classe abstrata: é uma família, com campos e métodos iguais.
- b) Interface: não há parentesco, só uma coisa que todos sabem fazer.
- c) Interface: os dois voam, mas um não tem nada do outro.

### 8. Dois métodos prontos iguais
**Enunciado.** Por que `Celular` não compila? Conserte.
```java
interface Camera { default String abrir() { return "câmera"; } }
interface Agenda { default String abrir() { return "agenda"; } }
class Celular implements Camera, Agenda { }
```
**Resolução.** O Java não escolhe por você. A classe precisa escrever o seu `abrir`, e pode usar um dos dois:
```java
class Celular implements Camera, Agenda {
    @Override
    public String abrir() {
        return Camera.super.abrir();
    }
}
```
**Resposta.** Com o método escrito, compila, e abre a câmera.

### 9. Um contrato com um método só
**Enunciado.** O que aparece na tela?
```java
interface Conta {
    int fazer(int n);
}
static void aplicar(int[] numeros, Conta c) {
    for (int n : numeros) {
        System.out.print(c.fazer(n) + " ");
    }
}
// ...
int[] tres = { 1, 2, 3 };
aplicar(tres, n -> n * 2);
aplicar(tres, n -> n * n);
```
**Resolução.** Quando a interface tem um método só por escrever, dá para criar o objeto com uma **lambda**: `n -> n * 2` é um objeto `Conta` cujo `fazer` devolve o dobro. A primeira chamada mostra 2, 4 e 6. A segunda, 1, 4 e 9.

**Resposta:** `2 4 6 1 4 9`.

## Escolher bem

### 10. O contrato grande demais
**Enunciado.** Este contrato serve para uma impressora simples, que não digitaliza?
```java
interface Aparelho {
    void imprimir(String texto);
    String digitalizar();
}
```
**Resposta.** Não. Ela teria de escrever um `digitalizar` que só reclama ou devolve nada. Divida em `Impressora` e `Digitalizadora`. O aparelho que faz as duas coisas assina os dois contratos.

### 11. Pedir o mínimo
**Enunciado.** Este método soma preços. O que há de errado no parâmetro?
```java
int somar(List<Plateia> itens) { ... }
```
**Resolução.** Ele só usa `preco()`, que está em `Vendavel`. Do jeito que está, recusa balcão e pipoca. Trocar por `List<Vendavel>` resolve quase tudo, mas ainda recusa uma `List<Plateia>`: para o Java, uma lista de plateias não é uma lista de vendáveis. Numa `List<Vendavel>` dá para pôr uma pipoca, e a lista de plateias não pode aceitar isso.

**Resposta.** `int somar(List<? extends Vendavel> itens)`: aceita uma lista de qualquer coisa que se venda. O [capítulo 6](/disciplinas/orientacao-a-objetos/colecoes-e-genericos) explica esse `?`.

### 12. Tirar a escada
**Enunciado.** Este método precisa mudar a cada pagamento novo. Melhore.
```java
int taxa(String tipo, int valor) {
    if (tipo.equals("cartao")) return valor * 3 / 100;
    if (tipo.equals("boleto")) return 2;
    return 0;
}
```
**Resolução.** A taxa depende só do tipo de pagamento. Cada um vira uma classe que cumpre o contrato:
```java
interface Pagamento {
    int taxa(int valor);
}
class Cartao implements Pagamento {
    @Override
    public int taxa(int valor) { return valor * 3 / 100; }
}
class Boleto implements Pagamento {
    @Override
    public int taxa(int valor) { return 2; }
}
```
**Resposta.** Quem cobra escreve `p.taxa(valor)`. E some um erro escondido: com a escada, um tipo escrito errado, como `"cartão"`, saía com taxa zero, sem aviso.

## Outras heranças e o diagrama

### 13. Quantos números de série?
**Enunciado.** Em C++, `Impressora`, `Scanner` e `Fax` herdam de `Aparelho`, que tem o campo `serie`. `Tudo` herda das três. Quantos campos `serie` há num objeto `Tudo`? E se só `Impressora` e `Scanner` usarem `virtual`?

**Resolução.** Sem `virtual`, cada caminho traz uma cópia: são três. Com `virtual` em duas, essas duas dividem uma cópia, e o `Fax` traz a dele.

**Resposta:** três no primeiro caso, e duas no segundo.

### 14. Do desenho ao código
**Enunciado.** Escreva em Java a classe deste desenho. Há uma linha tracejada dela para `Vendavel`, com triângulo vazio.
```classe
Programa
---
- paginas: int
---
+ nome(): String
+ preco(): int
```
O preço é 5, ou 8 se o programa tiver mais de 20 páginas.

**Resposta.**
```java
public class Programa implements Vendavel {
    private final int paginas;

    public Programa(int paginas) {
        this.paginas = paginas;
    }

    @Override
    public String nome() {
        return "Programa";
    }

    @Override
    public int preco() {
        return paginas > 20 ? 8 : 5;
    }
}
```
O desenho não mostra o construtor nem a conta do preço. Ele diz o que a classe oferece, e não como.

### 15. O espectador que virou sócio
**Enunciado.** `Comum` e `Socio` herdam de `Espectador`, e só o sócio tem desconto. Uma pessoa virou sócia no meio do ano. Em Java, como trocar a classe do objeto?

**Resolução.** Não dá: a classe é escolhida no `new`. Criar outro objeto e copiar os dados deixa para trás quem ainda aponta para o antigo. O que muda é só o plano da pessoa, e não a pessoa.

**Resposta.** Uma classe `Espectador` só, com um campo do tipo `Plano`, que é uma interface com `desconto()`. Virar sócio é trocar o campo.
