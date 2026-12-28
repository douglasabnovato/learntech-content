# Herança e polimorfismo

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Com **herança**, uma classe nova começa com tudo o que outra já tem.
- A classe filha pode **trocar** um método da mãe.
- Com **polimorfismo**, a mesma chamada roda métodos diferentes, conforme o objeto.
- Herança só serve quando a filha **é um** tipo da mãe. Para o resto, use um campo.

## O problema
Uma loja tem quatro formas de entrega, e cada uma tem o seu preço. Sem herança, o cálculo vira uma escada:
```java
if (tipo == 1) total += 10 + peso;
else if (tipo == 2) total += 25 + peso;
else if (tipo == 3) total += 0;
```
Cada forma nova obriga a achar e mudar todas as escadas do programa.

## Herança
```java
public class Moto extends Entrega {
    private final int km;
}
```
A `Moto` tem o `km`, que é dela, e também tudo o que a `Entrega` tem. O objeto é **um só**, com os campos das duas classes.

| Nome | Outros nomes | Aqui |
|---|---|---|
| Classe mãe | superclasse, classe base | `Entrega` |
| Classe filha | subclasse, classe derivada | `Moto`, `Expressa`, `Retirada` |

- Em Java, cada classe tem uma mãe só. Quem não diz qual é herda de `Object`.
- O campo `private` da mãe existe no objeto da filha, mas a filha não mexe nele direto. Usa os métodos da mãe.
- Construtores **não** são herdados.

### A ordem dos construtores
```java
public Moto(int peso, int km) {
    super(peso);
    this.km = km;
}
```
O `super(...)` chama o construtor da mãe e vem antes de usar o objeto. Até o Java 24, tinha de ser a primeira linha. Desde o Java 25, pode haver contas antes dele ([JEP 513](https://openjdk.org/jeps/513)). A parte da mãe fica pronta antes da parte da filha. Se você não escrever o `super`, o Java põe um `super()` sem parâmetros. Se a mãe não tiver esse construtor, o programa não compila.

## Trocar um método
```java
@Override
public int custo() {
    return super.custo() + 15;
}
```
A `Expressa` troca o `custo` da mãe, e isso se chama **sobrescrever**. O `super.custo()` usa a conta da mãe. Se o preço básico mudar, a expressa acompanha.

O `@Override` é um pedido ao Java: confira se estou mesmo trocando um método da mãe. Um nome com letra trocada ou um parâmetro a mais, e o programa não compila.

| \ | Sobrescrever | Sobrecarregar |
|---|---|---|
| O que é | trocar o método da mãe | ter outro método com o mesmo nome |
| Parâmetros | iguais | diferentes |
| Quem escolhe | o objeto, quando o programa roda | os tipos escritos no código, ao compilar |

## Polimorfismo
```java
Entrega e = new Expressa(5);
e.custo();   // 30
```
Há dois tipos nesta linha:
- o da **variável**, `Entrega`, diz o que dá para pedir;
- o do **objeto**, `Expressa`, diz qual método roda.

A escolha acontece na hora da chamada. Por isso, chama-se **ligação dinâmica**. A escada de `if` some:
```java
for (Entrega e : entregas) {
    total += e.custo();
}
```
Para uma quinta forma de entrega, escreva uma classe nova. Este laço não muda.

O contrário é a **ligação estática**: a escolha é feita ao compilar, pelos tipos escritos no código, e não muda mais. Em Java, ela vale para campos, para métodos `static` e `private` e para a escolha entre métodos de mesmo nome. Em C++, ela é o padrão: um método só segue o objeto se a classe mãe escrever `virtual`.

### Vale dentro da mãe também
O `recibo()` foi escrito em `Entrega` e chama `custo()`. Num objeto `Expressa`, roda o `custo` da `Expressa`. A mãe usa um método que nem existia quando ela foi escrita.

### O que não segue o objeto
Campos, métodos `static` e métodos `private` não são trocados. Se a filha repete o nome de um campo, o objeto fica com os dois.

## Sobrecarga: um nome, vários métodos
```java
static String prazo(int dias) { return "em " + dias + " dias"; }
static String prazo(String dia) { return "na " + dia; }
```
Os dois se chamam `prazo`, e o Java sabe qual usar pelos parâmetros: `prazo(5)` ou `prazo("sexta")`. O tipo de retorno não conta. Dois métodos que só diferem no retorno não compilam.

### Como o Java escolhe
Ele tenta em três rodadas e para na primeira que achar alguém:
1. sem embrulhar nada. Um `int` pode virar `long`, e uma `Moto` serve onde se pede uma `Entrega`;
2. trocando entre `int` e `Integer`, e os outros pares desse tipo;
3. com os métodos que aceitam quantos valores vierem, como `int...`.

Se dois servem na mesma rodada, ganha o mais específico. Se nenhum for mais específico, a chamada é **ambígua** e não compila.

### O tipo que vale é o da variável
```java
static String quem(Entrega e) { return "uma entrega"; }
static String quem(Moto m) { return "uma moto"; }

Entrega e = new Moto(3, 8);
quem(e);   // "uma entrega"
```
O objeto é uma `Moto`, mas a escolha é feita ao compilar, e ali só se sabe que `e` é uma `Entrega`. Se a resposta tem de seguir o objeto, ponha um método na `Entrega` e troque na `Moto`.

### Os nomes que os livros usam
| Tipo de polimorfismo | A ideia | Onde |
|---|---|---|
| **ad hoc**, por sobrecarga | um nome para vários códigos, um por tipo | esta seção |
| **ad hoc**, por conversão | o valor é convertido para caber: `int` em `long` | a primeira rodada |
| **universal**, por inclusão | um código serve a uma classe e a todas as filhas | o laço das entregas |
| **universal**, paramétrico | um código serve a qualquer tipo: `List<T>` | capítulo 6 |

*Ad hoc* quer dizer "feito para o caso": é preciso escrever um código para cada tipo. No universal, um código só serve para tipos que ainda nem existem.

## Um cuidado: o construtor
Não chame, no construtor, um método que a filha possa trocar. O construtor da mãe roda antes, quando os campos da filha ainda valem zero. O método da filha usa esses zeros e responde errado, sem nenhum aviso.

No construtor, use só métodos `private`, `static` ou `final`. Desde o Java 25, a filha também pode dar valor aos próprios campos antes do `super(...)`, e aí o método não encontra zeros.

## Subir e descer de tipo
- **Subir** é sempre seguro: toda `Moto` é uma `Entrega`. Não precisa escrever nada.
- **Descer** precisa de conversão, e pode falhar: nem toda `Entrega` é uma `Moto`.

```java
if (e instanceof Moto m) {
    km += m.getKm();
}
```
A pergunta e a conversão ficam juntas. Mas, se o programa tem muitos `instanceof`, talvez falte um método na classe mãe.

## Quando não herdar
Faça a frase: **uma Moto é uma Entrega?** Se ela soa certa em qualquer situação, herança pode servir.

Uma pilha é uma lista? Não: numa lista dá para pôr no meio, e numa pilha não. Se `Pilha` herda de `ArrayList`, ganha todos os métodos dele, também os que estragam a pilha. O certo é a pilha **ter** uma lista num campo `private` e mostrar só `empilhar` e `desempilhar`.

A [demonstração](/laboratorio/heranca-e-polimorfismo) mostra as entregas, a ordem dos construtores e os erros mais comuns.

## Para conferir se entendeu
1. Em `Entrega e = new Moto(3, 8)`, dá para chamar `e.getKm()`?
2. O que o `@Override` muda no programa que está rodando?
3. Por que o preço calculado no construtor da mãe pode sair zero?

<details>
<summary>Respostas</summary>

1. Não. A variável é do tipo `Entrega`, que não tem esse método. Nem compila.
2. Nada. Ele só faz o Java conferir na hora de compilar.
3. Porque roda o método da filha antes de os campos dela receberem valor.

</details>
