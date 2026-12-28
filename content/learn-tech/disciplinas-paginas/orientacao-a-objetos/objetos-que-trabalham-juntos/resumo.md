# Objetos que trabalham juntos

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Um objeto pode ter outros objetos como campos. Assim se montam coisas grandes com peças pequenas.
- Um vetor ou uma lista de objetos guarda **referências**, e não os objetos.
- Cada classe faz a sua parte: a faixa sabe a duração dela, e a playlist sabe somar.
- Quem tem uma lista por dentro não entrega essa lista para os outros mexerem.

## Vetor de objetos
```java
Faixa[] v = new Faixa[3];
```
Isto cria **um vetor com três lugares vazios**. Não cria nenhuma faixa. Cada lugar vale `null` até receber um objeto.

O vetor tem tamanho fixo. Por isso, costuma andar com um contador, que diz quantos lugares estão ocupados. Daí vêm dois erros comuns:
- **ir uma posição além**, com `i <= quantas`, e cair num lugar vazio;
- **esquecer do limite** ao adicionar, e escrever fora do vetor. O Java para o programa com `ArrayIndexOutOfBoundsException`.

## Uma lista que cresce
```java
List<Faixa> faixas = new ArrayList<>();
```
O `ArrayList` usa um vetor por dentro e cuida do contador e do limite. Quando o vetor enche, ele troca por um maior.

| Para | Vetor | `ArrayList` |
|---|---|---|
| ler a posição 2 | `v[2]` | `faixas.get(2)` |
| trocar a posição 2 | `v[2] = f` | `faixas.set(2, f)` |
| pôr no fim | `v[quantas++] = f` | `faixas.add(f)` |
| tirar a posição 2 | mover os seguintes à mão | `faixas.remove(2)` |
| quantos há | o seu contador | `faixas.size()` |

O `<Faixa>` diz o que a lista aceita. Pôr outra coisa nela nem compila.

### Passar por todos
```java
for (Faixa f : faixas) {
    total += f.getSegundos();
}
```
Leia assim: para cada faixa `f` da lista. Não há índice, e não há como errar o limite. Use o índice só quando a posição importa.

### Procurar
Compare títulos com `equals`, e não com `==`. Decida também o que responder quando não achar: aqui é `null`, e quem chama precisa conferir.

### Guardar o maior
Guarde a **faixa** mais longa até agora, e não só o número. Se você usar uma variável à parte para o recorde, lembre de trocar as duas juntas. Esquecer uma delas faz ganhar a última da lista.

### Tirar durante o laço
Ao tirar a posição 0, a faixa da posição 1 passa para a 0. Se o `i` anda, ela é pulada. No `for` sem índice é pior: em geral o programa para com `ConcurrentModificationException`.

O jeito simples é pedir para a lista:
```java
faixas.removeIf(f -> f.getSegundos() < 100);
```
Leia o que está entre parênteses assim: para cada `f`, a condição para sair é ter menos de 100 segundos.

## Quem faz o quê
Uma pergunta ajuda a decidir onde um método mora: **quem tem os dados para responder?**
- Quantos segundos dura? A faixa sabe.
- Quanto dura tudo? A playlist sabe, porque tem todas as faixas.
- Como mostrar na tela? Nenhuma das duas. Se `duracao()` só imprimisse, não serviria para comparar duas playlists.

Uma classe que faz de tudo fica difícil de mudar. Uma que só guarda dados, sem nenhuma regra, espalha as regras pelo resto do programa.

## Tem um
Quando um objeto usa outro como parte dele, dizemos que ele **tem um**. Há dois jeitos:

| Nome | Ideia | Exemplo |
|---|---|---|
| Agregação | a parte vive sem o todo e pode ser dividida | a playlist e as faixas |
| Composição | a parte só existe dentro do todo | a playlist e a lista que ela cria |

Em Java, os dois se escrevem do mesmo jeito: com um campo. A diferença está em quem cria a parte e em quem mais chega nela.

Como a mesma faixa pode estar em duas playlists, mudar o título dela muda nas duas. Às vezes é o que se quer. Quando não é, copie o objeto ou faça com que ele não mude.

## Não entregar o que está dentro
```java
public List<Faixa> getFaixas() {
    return faixas;              // entrega a lista de verdade
}
```
Com isso, qualquer parte do programa pode fazer `getFaixas().clear()`. O campo é `private`, mas a lista já saiu.

Entregue uma cópia que não muda: `List.copyOf(faixas)`. As faixas são as mesmas. Só a lista é outra.

A [demonstração](/laboratorio/objetos-que-trabalham-juntos) mostra as duas versões, uma ao lado da outra na lista de cenas.

## Para conferir se entendeu
1. Quantas faixas existem depois de `new Faixa[10]`?
2. Por que o `for` com índice pula uma faixa quando tira outra?
3. Tirar uma faixa da playlist apaga a faixa?

<details>
<summary>Respostas</summary>

1. Nenhuma. Existe um vetor com 10 lugares vazios.
2. Porque as seguintes andam uma posição para trás, e o índice anda para a frente.
3. Não. Tira só a referência. Outra playlist ou outra variável ainda pode chegar nela.

</details>
