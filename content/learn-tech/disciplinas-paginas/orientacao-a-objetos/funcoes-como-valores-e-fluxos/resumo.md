# Funções como valores e fluxos

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Uma **lambda** é uma função guardada numa variável, para outra pessoa chamar depois.
- Por trás, ela é um objeto que cumpre uma **interface de um método só**.
- Um **fluxo** passa os itens por etapas: escolher, transformar, juntar.
- Nada anda até alguém pedir o **resultado**, e cada fluxo serve uma vez.

## Lambda
Você já entregou uma função a alguém no [capítulo 6](/disciplinas/orientacao-a-objetos/colecoes-e-genericos): `livros.removeIf(l -> l.getPaginas() < 100)`. Quem percorre é a lista. Quem decide é a sua função.

```java
v -> v.centavos() > 1000            // recebe uma venda, responde sim ou não
(a, b) -> a + b                     // recebe duas coisas
() -> System.out.println("Oi")      // não recebe nada
```
Com mais de uma linha, entram as chaves e o `return`.

### O tipo vem de uma interface
A lambda não tem tipo sozinha. Ela cumpre uma interface que tenha **um método sem corpo**, a interface funcional. O Java já traz as mais usadas:

| Interface | Recebe e devolve | Método | Exemplo |
|---|---|---|---|
| `Predicate<T>` | um T, e devolve sim ou não | `test` | `v -> v.centavos() > 1000` |
| `Function<T, R>` | um T, e devolve um R | `apply` | `v -> v.produto()` |
| `Consumer<T>` | um T, e não devolve nada | `accept` | `v -> System.out.println(v)` |
| `Supplier<T>` | nada, e devolve um T | `get` | `() -> new ArrayList<>()` |

E você pode escrever a sua. O `@FunctionalInterface` faz o Java conferir que há um método só:
```java
@FunctionalInterface
public interface Desconto {
    int aplicar(int centavos);

    default Desconto depois(Desconto outro) {
        return centavos -> outro.aplicar(aplicar(centavos));
    }
}
```
O `depois` recebe uma função e devolve outra. É como encaixar peças: `Desconto.porcentagem(10).depois(Desconto.fixo(100))`.

### Quando já existe um método com nome
`v -> v.produto()` só chama um método. Dá para citar o método: `Venda::produto`. É o mesmo valor, com menos símbolos.

### O que a lambda leva junto
Ela pode usar uma variável de fora, mas leva uma **cópia**. Por isso, o Java exige que essa variável receba valor uma vez só. Se você precisa somar, não mude uma variável de fora: peça a soma ao fluxo.

## Fluxo
```java
List<String> caros = vendas.stream()
        .filter(v -> v.centavos() > 1000)   // escolher
        .map(Venda::produto)                // transformar
        .sorted()
        .toList();                          // o pedido
```
Leia de cima para baixo: das vendas, as de mais de 1000, delas o produto, em ordem, numa lista.

| Etapa | Exemplos | Faz andar? |
|---|---|---|
| do meio | `filter`, `map`, `distinct`, `sorted`, `limit` | não: só anota |
| final | `toList`, `count`, `sum`, `max`, `findFirst`, `forEach`, `collect` | sim |

Três consequências:
- **É preguiçoso.** Cada item faz o caminho até o fim antes do próximo. Se o `findFirst` achou, o resto nem é olhado.
- **É de uma vez só.** Depois da etapa final, peça outro à lista.
- **Não muda a origem.** E você também não deve mudá-la durante a passada.

A ordem das etapas conta. `limit(2)` antes do `filter` corta primeiro e escolhe depois.

### Números
`mapToInt` abre um fluxo de `int`, com `sum`, `average` e `max`. Sem ele, cada número seria um objeto `Integer`.

## Agrupar
O `groupingBy` monta um mapa. Ele tem três formas, e cada uma acrescenta uma parte:

| Forma | O que sai |
|---|---|
| `groupingBy(chave)` | cada chave com a **lista** dos itens |
| `groupingBy(chave, oQueFazer)` | cada chave com o resultado: contagem, soma, outro conjunto |
| `groupingBy(chave, ondeGuardar, oQueFazer)` | o mesmo, no mapa que você escolher |

```java
vendas.stream().collect(Collectors.groupingBy(
        Venda::loja, TreeMap::new, Collectors.summingInt(Venda::centavos)));
// {Bairro=9300, Centro=1850}
```
Nas duas primeiras, a documentação não garante qual mapa vem. Se a ordem das chaves importa, use a terceira.

Quando a pergunta é só sim ou não, o `partitioningBy` divide em dois: `true` e `false`. Os dois grupos sempre existem, mesmo vazios.

## Uma resposta que pode não existir
Qual é a maior venda de uma lista vazia? O `max` devolve um `Optional`: uma caixa com um item ou sem nenhum.
```java
String nome = relatorio.maior().map(Venda::produto).orElse("nenhuma");
```
- `orElse`: a reserva. `orElseThrow`: uma exceção. `ifPresent`: só faz se houver.
- Use para a **resposta** de um método. Para um campo ou um parâmetro, não foi feito para isso.
- Evite o `get()`: ele falha quando a caixa está vazia, e o nome não avisa.

## Fluxo ou laço?
| Prefira o fluxo | Prefira o laço |
|---|---|
| escolher, transformar, somar, agrupar | parar no meio por mais de um motivo |
| dá para ler as etapas em voz alta | cada volta muda várias coisas |

Os dois estão certos. Se a lambda passou de umas três linhas, dê um nome a ela: um método.

A [demonstração](/laboratorio/funcoes-como-valores-e-fluxos) mostra cada item andando pelo fluxo e os erros mais comuns.

## Para conferir se entendeu
1. Por que uma interface com dois métodos sem corpo não aceita uma lambda?
2. Num fluxo com `filter` e `map`, mas sem etapa final, quantos itens são olhados?
3. O que `groupingBy(Venda::loja)` devolve para uma loja sem vendas?

<details>
<summary>Respostas</summary>

1. O Java não saberia qual dos dois ela está escrevendo.
2. Nenhum.
3. Nada: a chave nem aparece no mapa. Só entra quem veio de algum item.

</details>
