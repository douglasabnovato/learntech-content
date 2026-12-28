# Classes e objetos

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Um **objeto** junta os dados e as funções que cuidam deles.
- A **classe** é o molde: diz que dados e que funções cada objeto terá.
- Uma variável não guarda o objeto. Guarda uma **referência**, que diz onde ele está.
- Cada objeto protege os seus dados. Quem está fora pede, e não mexe.

## De funções soltas para objetos
Num programa em C, os dados ficam de um lado e as funções do outro. Qualquer função pode mudar qualquer dado que receba.

Na orientação a objetos, os dois andam juntos. A conta guarda o saldo **e** sabe sacar. Quem usa a conta não faz a subtração: pede o saque.

| Nome | O que é | Na conta |
|---|---|---|
| Classe | o molde | `Conta` |
| Objeto | uma coisa feita com o molde | a conta da Ana |
| Atributo, ou campo | um dado do objeto | `titular`, `saldo` |
| Método | o que o objeto sabe fazer | `depositar`, `sacar` |
| Mensagem | o pedido feito ao objeto | `a.sacar(30)` |

O primeiro jeito se chama **programação procedural**, e não está errado. Os dois jeitos facilitam mudanças diferentes. Com funções soltas, criar uma operação nova é escrever uma função, mas um tipo novo de dado obriga a mexer em todas. Com objetos é o contrário: um tipo novo é uma classe nova, mas uma operação nova pode mexer em todas as classes. O capítulo 3 mostra isso com as entregas.

## Criar um objeto
```java
Conta a = new Conta("Ana", 100);
```
São três coisas em uma linha: a variável `a`, o `new`, que cria o objeto, e o **construtor**, que põe os primeiros valores.

### O construtor
Tem o nome da classe e não tem tipo de retorno, nem `void`. Ele roda uma vez para cada objeto criado.
```java
public Conta(String titular, int saldo) {
    this.titular = titular;
    this.saldo = saldo;
}
```
O `this` é a referência para o objeto que está sendo criado. Aqui ele separa o campo do parâmetro, porque os dois têm o mesmo nome. Sem o `this`, `saldo = saldo` copia o parâmetro nele mesmo, e o campo fica com zero.

Se a classe não tem construtor nenhum, o Java cria um sem parâmetros. **Se você escreve um, o de graça some.** Com o construtor acima, `new Conta()` não compila.

O construtor é também o lugar de recusar valores ruins. No código deste capítulo, uma conta não nasce com saldo negativo.

## Referências
```java
Conta b = a;
```
Isto **não** cria outra conta. Copia a referência, e as duas variáveis chegam no mesmo objeto. Um depósito feito por `b` aparece em `a`.

### Comparar
- `a == b` pergunta: é o **mesmo** objeto?
- `a.equals(b)` pergunta: são **iguais**? Quem escreve a classe decide o que isso quer dizer. Se ninguém escrever, vale o mesmo que `==`.

A classe `String` já traz o seu `equals`, que compara as letras. Por isso, textos se comparam com `equals`. O `==` às vezes acerta, porque o Java reaproveita os textos escritos entre aspas no código. É um acerto que engana: com um texto lido do teclado, ele falha.

### Nenhum objeto
`null` quer dizer que a variável não chega em objeto nenhum. Chamar um método nela para o programa com `NullPointerException`.

### O que um método recebe
Recebe uma **cópia da referência**. Então ele pode mudar o objeto de quem chamou, mas não pode trocar a variável de quem chamou por outra conta.

### Quando ninguém chega no objeto
Se nenhuma variável leva mais a um objeto, a memória dele pode ser recolhida pelo Java. O momento é o Java que escolhe. Não há `delete`, como em C++.

## Encapsulamento
```java
private int saldo;
```
Com `private`, só o código da classe `Conta` mexe no saldo. De fora, o único caminho são os métodos, e eles conferem a regra.

| Palavra | Quem alcança |
|---|---|
| `private` | só a própria classe |
| nenhuma | as classes do mesmo pacote |
| `protected` | o mesmo pacote e as classes filhas |
| `public` | todos |

- Comece com `private` e abra só o que for preciso.
- Um `get` para cada campo é comum, mas não é obrigatório. Um `set` para cada campo quase desfaz a proteção. `sacar` e `depositar` dizem mais do que `setSaldo`.
- O `private` vale para a **classe**, e não para o objeto. Em `transferir`, uma conta mexe no saldo da outra, e isso compila.
- `final` num campo quer dizer que ele recebe valor uma vez só. O titular não muda.

## O que é da classe
Com `static`, o campo ou o método é da classe, e não de cada objeto. Há um contador só para todas as contas: `Conta.getCriadas()`.

Um método `static` não tem `this`. Por isso, ele não alcança o `saldo` sem receber uma conta. É o caso do `main`, que roda antes de existir qualquer objeto seu.

### A classe também é um objeto
Com o programa rodando, cada classe é representada por um objeto do tipo `Class`: `a.getClass()` e `Conta.class` chegam no mesmo. Ele sabe o nome da classe e os métodos dela. É o Java que cria esses objetos, e não você: `Class` não tem construtor público.

Em Python, dá para ir além. A classe também é um objeto, feito por outra classe, chamada `type`. Quem escreve uma filha de `type` muda o jeito como as classes nascem. A classe de uma classe se chama **metaclasse**. Quase sempre há um jeito mais simples, como um decorador de classe. É bom saber o que é quando o nome aparece.

A [demonstração](/laboratorio/classes-e-objetos) mostra cada uma dessas ideias, com as variáveis e os objetos.

## Para conferir se entendeu
1. Depois de `Conta b = a;`, quantas contas existem?
2. Por que `setSaldo` protege menos do que `sacar`?
3. Um método recebe uma conta e faz `c = null`. O que muda para quem chamou?

<details>
<summary>Respostas</summary>

1. Uma. São duas variáveis para o mesmo objeto.
2. Porque aceita qualquer valor. O `sacar` confere se há saldo.
3. Nada. Só a cópia da referência mudou.

</details>
