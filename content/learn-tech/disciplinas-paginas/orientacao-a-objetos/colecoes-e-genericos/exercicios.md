# Coleções e genéricos: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Escolher e usar

### 1. Quantos nomes?
**Enunciado.** Chegam os nomes Bia, Ana, Bia, Caio e Ana. Quantos itens ficam num `ArrayList`? E num `TreeSet`? Em que ordem o `TreeSet` mostra?

**Resolução.** A lista guarda tudo, também os repetidos. O conjunto guarda cada nome uma vez, e o `TreeSet` percorre em ordem.

**Resposta:** 5 e 3. A ordem é Ana, Bia, Caio.

### 2. Qual coleção?
**Enunciado.** Escolha: a) os produtos de um carrinho, na ordem em que entraram, com repetição; b) os códigos de cupom já usados; c) o preço de cada produto, achado pelo código; d) os pedidos que esperam na cozinha.

**Resposta.**
- a) `ArrayList`: a ordem importa, e pode repetir.
- b) `HashSet`: só interessa se já foi usado.
- c) `HashMap`, do código para o preço.
- d) `ArrayDeque`: o primeiro que chega é o primeiro que sai.

### 3. Contar palavras
**Enunciado.** O que aparece na tela?
```java
Map<String, Integer> vezes = new TreeMap<>();
for (String p : "o rato roeu a roupa e o rato fugiu".split(" ")) {
    vezes.merge(p, 1, Integer::sum);
}
System.out.println(vezes);
```
**Resolução.** Cada palavra nova entra com 1. As repetidas somam: "o" e "rato" aparecem duas vezes. O `TreeMap` mostra em ordem.

**Resposta:** `{a=1, e=1, fugiu=1, o=2, rato=2, roeu=1, roupa=1}`

### 4. Os três últimos
**Enunciado.** Num `Historico<Integer>` de limite 3, registre 4, 8, 15, 16 e 23. O que `itens()` e `ultimo()` devolvem?

**Resolução.** Com 4, 8 e 15, ele está cheio. O 16 tira o 4, e o 23 tira o 8.

**Resposta:** 15, 16 e 23. O último é 23.

## Igualdade e ordem

### 5. O par que falta
**Enunciado.** Um `HashSet<Ponto>` aceitou dois pontos (1, 2). O que falta na classe?
```java
class Ponto {
    final int x;
    final int y;
    Ponto(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Ponto p && x == p.x && y == p.y;
    }
}
```
**Resolução.** Falta o `hashCode`. Sem ele, cada objeto tem o seu número, e os dois pontos quase sempre caem em gavetas diferentes.
```java
@Override
public int hashCode() {
    return Objects.hash(x, y);
}
```
**Resposta.** Com os dois métodos, o segundo ponto é recusado. Desde o Java 16, `record Ponto(int x, int y) { }` traz tudo pronto.

### 6. Mais velhos primeiro
**Enunciado.** Bia tem 30 anos, Ana tem 25, Caio tem 30, e Davi tem 25. Ordene por idade, dos mais velhos para os mais novos, e por nome no empate.

**Resolução.**
```java
pessoas.sort(Comparator.comparingInt(Pessoa::getIdade).reversed()
        .thenComparing(Pessoa::getNome));
```
O `reversed` inverte só o que veio antes dele. O nome continua de A a Z.

**Resposta:** Bia, Caio, Ana, Davi.

### 7. O total que só lembra do último
**Enunciado.** Com os preços 10, 20 e 5, o que este método devolve? Conserte.
```java
double total(List<Produto> produtos) {
    double total = 0;
    for (Produto p : produtos) {
        total = p.getPreco();
    }
    return total;
}
```
**Resolução.** O `=` troca o valor a cada volta. No fim, sobra o último: 5. O certo é `total += p.getPreco()`.

**Resposta:** devolve 5, e devia devolver 35. Com um produto só, o erro não aparece: teste com dois ou mais.

### 8. A lista que não foi criada
**Enunciado.** Por que `new Sessao().vender("A1")` para com `NullPointerException`?
```java
class Sessao {
    private List<String> lugares;

    void vender(String lugar) {
        lugares.add(lugar);
    }
}
```
**Resposta.** O campo foi declarado, mas a lista nunca foi criada: ele vale `null`. O conserto é `private final List<String> lugares = new ArrayList<>();`. Com `final`, o Java nem compila se você esquecer de dar um valor.

### 9. Números que são textos
**Enunciado.** Um `TreeSet<String>` recebeu "10", "9" e "2". Em que ordem ele mostra? E um `TreeSet<Integer>` com 10, 9 e 2?

**Resolução.** Textos são comparados letra por letra: "1" vem antes de "2", e por isso "10" vem primeiro.

**Resposta:** 10, 2, 9 com textos. 2, 9, 10 com números.

## Genéricos

### 10. O que compila?
**Enunciado.** Diga se compila: a) `List<int> n = new ArrayList<>();` b) `List<Entrega> e = new ArrayList<Moto>();` c) `List<? extends Entrega> e = new ArrayList<Moto>();` d) com a lista de c), `e.add(new Moto(3, 8));`

**Resposta.**
- a) Não: `int` não é uma classe. Use `List<Integer>`.
- b) Não: uma lista de motos não é uma lista de entregas.
- c) Sim: aceita uma lista de qualquer tipo de entrega.
- d) Não: o Java só sabe que é uma lista de algum tipo de entrega. Poderia ser de retiradas.

### 11. Um par de qualquer coisa
**Enunciado.** Escreva uma classe que guarda dois valores, de tipos que podem ser diferentes, e um método que devolve o par trocado.

**Resolução.**
```java
public final class Par<A, B> {
    private final A primeiro;
    private final B segundo;

    public Par(A primeiro, B segundo) {
        this.primeiro = primeiro;
        this.segundo = segundo;
    }

    public A getPrimeiro() { return primeiro; }

    public B getSegundo() { return segundo; }

    public Par<B, A> trocado() {
        return new Par<>(segundo, primeiro);
    }
}
```
**Resposta.** `new Par<>("Ana", 25).trocado()` é um `Par<Integer, String>`. O Java acompanha a troca dos tipos.

### 12. O imóvel mais caro
**Enunciado.** Um catálogo tem casas, terrenos e apartamentos. Todos herdam de `Imovel`, que tem o método `int preco()`. Ache o mais caro, e tire do catálogo os que custam mais de 500 mil.

**Resolução.** O `maior` do capítulo já serve, sem mudar nada:
```java
Imovel caro = Busca.maior(catalogo, Comparator.comparingInt(Imovel::preco));
catalogo.removeIf(i -> i.preco() > 500_000);
```
**Resposta.** O comparador chama `preco()`, e cada imóvel responde com a sua conta. É o polimorfismo do [capítulo 3](/disciplinas/orientacao-a-objetos/heranca-e-polimorfismo), o contrato do [capítulo 4](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces) e a coleção deste, juntos em duas linhas.
