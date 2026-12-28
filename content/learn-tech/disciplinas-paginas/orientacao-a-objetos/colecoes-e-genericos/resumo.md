# Coleções e genéricos

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- **Lista** guarda em ordem, **conjunto** não repete, e **mapa** liga uma chave a um valor.
- O conjunto e o mapa dependem do `equals` e do `hashCode` que você escreve.
- A ordem pode vir do próprio objeto ou de um comparador à parte.
- **Genérico** é o código que serve para vários tipos, com o Java conferindo cada um.

## Escolher a coleção
| Pergunta | Coleção | No Java |
|---|---|---|
| A posição importa, e pode repetir? | lista | `ArrayList` |
| Só interessa se está ou não está? | conjunto | `HashSet` |
| Quero achar um valor por um nome ou código? | mapa | `HashMap` |
| Quem chega primeiro sai primeiro? | fila | `ArrayDeque` |

O conjunto e o mapa têm três versões. A diferença é a ordem em que você percorre:

| Final | Ordem | Exemplo |
|---|---|---|
| `Hash…` | nenhuma garantida | `HashSet`, `HashMap` |
| `LinkedHash…` | a de chegada | `LinkedHashSet`, `LinkedHashMap` |
| `Tree…` | a dos valores: alfabética, crescente | `TreeSet`, `TreeMap` |

Declare a variável pela interface: `Set<Livro> livros = new LinkedHashSet<>()`. Para mudar de versão, só esta linha muda.

## Quando dois objetos são iguais?
```java
livros.add(new Livro("Mapas", "Ana", 300));
livros.add(new Livro("Mapas", "Ana", 300));   // false: já tem
```
São dois objetos. Eles só contam como o mesmo livro porque `Livro` diz o que é ser igual.

O `HashSet` trabalha em dois passos:
1. O `hashCode` do objeto vira o número de uma **gaveta**.
2. Dentro da gaveta, o `equals` compara com quem está lá.

Por isso, há uma regra: **objetos iguais precisam ter o mesmo `hashCode`**. Quem escreve um escreve o outro, com os mesmos campos.
```java
@Override
public int hashCode() {
    return Objects.hash(titulo, autor);
}
```
O contrário não vale: dois livros diferentes podem cair na mesma gaveta. O `equals` separa.

### Não mude o que está guardado
Se o título mudar depois, o `hashCode` muda, e o conjunto procura na gaveta errada. O livro está lá e não é achado. O melhor é ter campos `final`, como em `Livro`.

Uma classe curta que só guarda dados pode ser um `record`. Ele já traz `equals`, `hashCode` e campos que não mudam.

## Mapa: contar e agrupar
```java
paginas.merge(l.getAutor(), l.getPaginas(), Integer::sum);
grupos.computeIfAbsent(l.getAutor(), autor -> new ArrayList<>()).add(l);
```
- `merge`: se a chave não existe, põe o valor. Se existe, junta os dois.
- `computeIfAbsent`: se a chave não existe, cria o valor. Depois, devolve o que está lá.
- `getOrDefault(chave, 0)`: responde 0 para uma chave que não existe. O `get` responderia `null`.

## Ordenar
**A ordem natural** mora na classe, com a interface `Comparable`. Só há uma:
```java
public int compareTo(Livro outro) {
    int porTitulo = titulo.compareTo(outro.titulo);
    return porTitulo != 0 ? porTitulo : autor.compareTo(outro.autor);
}
```
O resultado é negativo se este vem antes, zero se empatam, e positivo se vem depois.

**As outras ordens** ficam fora da classe, com `Comparator`. Pode haver quantas precisar:
```java
copia.sort(Comparator.comparingInt(Livro::getPaginas).thenComparing(Comparator.naturalOrder()));
```
- O `sort` muda a lista. Para não mexer na original, ordene uma cópia.
- Faça a ordem natural combinar com o `equals`. O `TreeSet` usa só a ordem: se `compareTo` der zero, ele acha que é repetido.
- Não compare com `a - b`: com números grandes, a conta estoura. Use `Integer.compare(a, b)`.

## Tirar durante a volta
Tirar da lista no meio de um `for` comum quebra o laço. Há dois jeitos certos:
```java
Iterator<Livro> it = livros.iterator();
while (it.hasNext()) {
    if (it.next().getPaginas() < 100) {
        it.remove();
    }
}
```
```java
livros.removeIf(l -> l.getPaginas() < 100);
```
O segundo faz o mesmo em uma linha.

## Genéricos
Sem eles, uma lista guardaria qualquer coisa, e o erro só apareceria com o programa rodando. Com `List<Livro>`, o Java recusa um texto ao compilar.

Você também pode escrever os seus. O `T` é um tipo que só será escolhido por quem usa:
```java
public class Historico<T> {
    private final ArrayDeque<T> itens = new ArrayDeque<>();

    public void registrar(T item) { ... }
    public T ultimo() { ... }
}
```
Um método pode ser genérico sozinho. O `<T>` vem antes do tipo da resposta:
```java
public static <T> T maior(Collection<? extends T> itens, Comparator<? super T> ordem)
```

- O tipo precisa ser uma classe: `List<Integer>`, e não `List<int>`. O Java converte entre os dois sozinho.
- Uma `List<Moto>` **não** é uma `List<Entrega>`. Se fosse, daria para pôr uma bicicleta na lista de motos.
- `List<? extends Entrega>` aceita as duas. Dela, dá para tirar entregas, mas não dá para pôr.
- `Comparator<? super Moto>` aceita um comparador de motos ou de qualquer entrega.
- Os tipos entre `< >` só existem ao compilar. Rodando, o Java não sabe se a lista era de `String`.

A [demonstração](/laboratorio/colecoes-e-genericos) mostra as gavetas do conjunto, o mapa que soma e os erros mais comuns.

## Para conferir se entendeu
1. Por que um `HashSet` precisa do `hashCode`, se tem o `equals`?
2. Qual coleção guarda cada palavra de um texto com o número de vezes que aparece, em ordem alfabética?
3. Dois livros de mesmo `hashCode` são iguais?

<details>
<summary>Respostas</summary>

1. Para abrir uma gaveta só. Sem ele, teria de comparar com todos.
2. Um `TreeMap<String, Integer>`.
3. Não necessariamente. Quem decide é o `equals`.

</details>
