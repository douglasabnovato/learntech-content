# Classes abstratas e interfaces

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Uma **classe abstrata** deixa uma parte pronta e outra por escrever.
- Uma **interface** é um contrato: diz o que o objeto sabe fazer, e não como.
- Uma classe tem uma mãe só, mas pode cumprir vários contratos.
- Quem usa o contrato não precisa conhecer as classes.

## O problema
Um teatro vende ingressos de plateia, balcão e camarote. Todo ingresso tem preço, mas não existe "o preço de um ingresso": cada tipo tem o seu. O que escrever na classe mãe?
```java
public int preco() {
    return 0;   // só para constar
}
```
Esse zero é uma armadilha. Se uma filha nova esquecer de trocar o método, o programa compila e vende de graça.

## Classe abstrata
```java
public abstract class Ingresso {
    private final int lugar;

    public abstract int preco();
}
```
O método `abstract` não tem corpo. Ele diz: **toda filha precisa responder isto**. Quem esquece não compila.

- Uma classe com método abstrato precisa ser `abstract` também.
- Não dá para criar um objeto dela: `new Ingresso(...)` não compila.
- Ela pode ter campos, construtor e métodos prontos, como qualquer classe.
- O construtor serve para as filhas, que o chamam com `super(...)`.
- Uma filha que não escreve tudo o que falta precisa ser `abstract` também.

### O roteiro na mãe
```java
protected abstract String setor();

public final String nome() {
    return setor() + " " + lugar;
}
```
A mãe manda no formato, e a filha preenche uma parte. Este jeito de dividir o trabalho se chama **método modelo** (*template method*). O `final` impede que uma filha troque o roteiro.

## Interface
O caixa do teatro vende ingresso e também pipoca. Pipoca não é um ingresso, então herança não serve. O que os dois têm em comum é só isto: têm nome e preço.
```java
public interface Vendavel {
    String nome();
    int preco();
}

public class Pipoca implements Vendavel { ... }
```
Quem escreve `implements` promete ter os métodos. O Java confere ao compilar.
```java
for (Vendavel v : vendidos) {
    total += v.preco();
}
```
O caixa funciona com tudo o que já existe e com o que ainda vai ser criado.

- Os métodos do contrato são `public`, mesmo sem escrever.
- Um campo escrito numa interface é uma constante, igual para todos. A interface não guarda nada de cada objeto.
- Uma classe pode cumprir vários contratos: `class Plateia extends Ingresso implements Reembolsavel`.
- Uma classe abstrata pode assinar o contrato e deixar que as filhas cumpram.

### O método que já vem pronto
```java
default String etiqueta() {
    return nome() + ": R$ " + preco();
}
```
Desde o Java 8, a interface pode trazer um método pronto, com `default`. Como ela não tem campos do objeto, ele usa os outros métodos do contrato. A classe pode trocar.

Se duas interfaces trazem o mesmo método pronto, a classe que assina as duas precisa escrever o seu. Senão, não compila.

## Qual das duas?
| \ | Classe abstrata | Interface |
|---|---|---|
| Diz | o que o objeto **é** | o que o objeto **sabe fazer** |
| Campos de cada objeto | sim | não, só constantes (`static final`) |
| Construtor | sim | não |
| Métodos prontos | sim | sim, com `default` |
| Quem enxerga os métodos sem corpo | você escolhe, menos `private` | todos: são sempre `public` |
| Quantas por classe | uma | várias |
| Serve para | uma família com partes iguais | classes sem parentesco |

As duas funcionam juntas. No teatro, `Vendavel` é o contrato, `Ingresso` junta o que é igual nos ingressos, e `Pipoca` cumpre o contrato sozinha.

## Peça o contrato, e não a classe
O tipo da variável diz o que dá para pedir. Escolha o menor que resolva: um método que só soma preços recebe `Vendavel`, e não `Plateia`.

O mesmo vale para perguntar. Se o espetáculo for cancelado, quem recebe de volta?
```java
if (v instanceof Reembolsavel r) {
    soma += r.devolucao();
}
```
Perguntar por `Plateia` deixaria o balcão de fora. A pergunta certa é sobre o que o objeto sabe fazer.

## Um cuidado: contrato pequeno
Se `devolucao()` estivesse em `Vendavel`, a pipoca teria de escrever um método que não faz sentido. Quando uma classe precisa inventar resposta para cumprir o contrato, o contrato está grande demais. Divida em dois.

## Mais de uma mãe
Em Java, uma classe tem uma mãe só. Outras linguagens permitem mais, e os nomes aparecem nos livros.

### Herança múltipla e compartilhada
Em C++, uma classe pode herdar de duas:
```cpp
struct Aparelho { int serie; };
class Impressora : public Aparelho {};
class Scanner : public Aparelho {};
class Multifuncional : public Impressora, public Scanner {};
```
Impressora e scanner trazem, cada um, o seu `Aparelho`. A multifuncional fica com **dois** números de série, e o C++ não sabe qual usar quando alguém pede `serie`. O desenho das quatro classes forma um losango, e o caso ficou conhecido como **problema do diamante**.

Quando o certo é um aparelho só, as duas do meio avisam que aceitam dividir:
```cpp
class Impressora : public virtual Aparelho {};
class Scanner : public virtual Aparelho {};
```
Esta é a herança **compartilhada**. A multifuncional passa a ter um `Aparelho`, usado pelas duas.

O Java foge do problema: a classe pode assinar vários contratos, mas a interface não tem campos de objeto para repetir. Sobra só o caso de dois métodos prontos iguais, e aí a classe precisa escrever o seu.

### Herança dinâmica
Em Java e em C++, a classe do objeto é escolhida na criação e não muda. É a herança **estática**. Em algumas linguagens, dá para trocar a mãe com o programa rodando. Em JavaScript, `Object.setPrototypeOf(objeto, outro)` faz isso, e a documentação avisa que é lento e que quase sempre há um caminho melhor.

O caminho melhor vale para qualquer linguagem: guarde num campo a parte que muda e troque o campo. O capítulo 11 faz isso com a tarifa de um aluguel.

## Ler um diagrama de classes
A **UML** é um jeito combinado de desenhar programas. O desenho mais usado é o de classes. Cada classe é uma caixa com três partes: nome, campos e métodos.
```classe
Ingresso {abstract}
---
- lugar: int
---
+ preco(): int
# setor(): String
```
O sinal na frente diz quem alcança: `+` é `public`, `-` é `private` e `#` é `protected`. O tipo vem depois do nome.

As linhas entre as caixas contam a relação:

| Desenho | Quer dizer | No teatro |
|---|---|---|
| linha cheia, com triângulo vazio na mãe | herda | `Plateia` para `Ingresso` |
| linha tracejada, com triângulo vazio no contrato | cumpre | `Pipoca` para `Vendavel` |
| linha simples, com números nas pontas | conhece, e quantos | um `Caixa` para `0..*` `Vendavel` |
| losango cheio do lado do dono | é parte, e não vive sem o dono | os itens de uma nota fiscal |
| losango vazio do lado do dono | faz parte, mas vive sozinho | as faixas de uma playlist |

O `0..*` quer dizer "de nenhum a muitos". O triângulo aponta sempre para a mãe ou para o contrato, porque é a filha que conhece a mãe.

Use o diagrama para conversar antes de escrever o código, com três ou quatro caixas e só os métodos que importam. Um desenho com tudo fica velho na primeira mudança. A disciplina de Modelagem de Sistemas trata dos outros diagramas.

A [demonstração](/laboratorio/classes-abstratas-e-interfaces) mostra a mãe que deixa uma parte por fazer, o caixa que não conhece ninguém e os erros mais comuns.

## Para conferir se entendeu
1. Se não dá para criar um objeto de `Ingresso`, por que ela tem construtor?
2. Uma classe abstrata pode não ter nenhum método abstrato?
3. Por que `Pipoca` não herda de `Ingresso`?

<details>
<summary>Respostas</summary>

1. Para as filhas. O `super(...)` delas preenche o lugar e a base.
2. Pode. Aí o `abstract` só impede criar objetos dela.
3. Porque pipoca não é um ingresso. Ela ganharia um lugar e um setor que não tem.

</details>
