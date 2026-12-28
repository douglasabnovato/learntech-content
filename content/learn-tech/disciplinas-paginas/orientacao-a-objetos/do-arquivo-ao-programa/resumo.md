# Do arquivo ao programa

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- O `javac` transforma o seu texto em **bytecode**, e a **JVM** roda o bytecode.
- Um programa se divide em **pacotes**, e o pacote também decide quem enxerga o quê.
- Decidir é com `if` e `switch`. Repetir é com `for`, `while` e `do`.
- O **tipo** muda a conta: `45 / 60` dá 0, e `45.0 / 60` dá 0,75.

## O caminho do programa
```
Ola.java  --javac-->  Ola.class  --java-->  o programa rodando
```
| Sigla | O que é | Para quem |
|---|---|---|
| JVM | a máquina que roda o bytecode | todo programa Java precisa dela |
| JDK | a JVM, as classes prontas e as ferramentas, como o `javac` | quem programa |

Há materiais que falam também do JRE, a JVM com as classes prontas e sem as ferramentas. Desde o Java 11, a Oracle não o oferece mais separado: instala-se o JDK.

O `.class` é o mesmo em qualquer sistema. O que muda de um para o outro é a JVM.

### Rodar um arquivo só
Para um programa pequeno, um comando basta:
```
java Ola.java
```
Ele compila na memória e já roda. Existe desde o Java 11.

### O main
```java
public class Ola {
    public static void main(String[] args) {
        System.out.println("Olá!");
    }
}
```
A JVM procura exatamente este método. Em `args` chega o que foi escrito depois do nome da classe. A partir do Java 25, um programa pequeno pode ter só `void main()`. A forma de cima continua valendo e é a que você vai encontrar.

## Pacotes
Pacote é a pasta das classes. A primeira linha do arquivo diz qual é:
```java
package loja.venda;

import loja.estoque.Produto;
```
- O arquivo fica em `loja/venda/`. O nome completo da classe é `loja.venda.Pedido`.
- O `import` só encurta o nome. Ele não copia nem carrega nada.
- Sem `public`, a classe só é vista dentro do próprio pacote. Use isso: o que não aparece fora pode mudar sem quebrar ninguém.

Um detalhe do `protected`: em outro pacote, a filha alcança o campo do pai **por ela mesma**, e não por um objeto qualquer do tipo do pai.
```java
// em outro pacote, dentro de class Filha extends Pai
this.valor = 1;     // pode
outroPai.valor = 1; // o javac recusa
```

Para entregar o programa, as classes vão juntas num arquivo `.jar`, que é um pacote compactado. E o `javadoc` transforma os comentários `/** … */` em páginas: é assim que é feita a documentação do próprio Java.

## Guardar valores
| Tipo | Guarda | Cuidado |
|---|---|---|
| `int` | inteiros até uns 2 bilhões | passou disso, dá a volta e fica negativo |
| `long` | inteiros bem maiores | o número leva um `L`: `3_000_000_000L` |
| `double` | casas decimais | `0.1 + 0.2` não dá exatamente `0.3` |
| `boolean` | `true` ou `false` | |
| `char` | um caractere | aspas simples: `'a'` |

Dinheiro não combina com `double`. Guarde centavos num `int` ou `long`, como faz a `Bilheteria`, ou use `BigDecimal`.

**Conversão.** De menor para maior, o Java faz sozinho. De maior para menor, você precisa pedir, e o que não couber é cortado: `(int) 3.99` dá 3.

**`var`.** Desde o Java 10, `var nome = "Ana";` deixa o Java descobrir o tipo. Continua sendo `String` para sempre. Use quando o tipo está na cara.

### Chamar um método passa uma cópia
Sempre. O que muda é o que foi copiado:
- de um `int`, vai a cópia do número;
- de um objeto, vai a cópia da **referência**. Por ela, o método pode mudar o objeto. Mas, se fizer a sua variável apontar para outro, quem chamou não percebe.

É por isso que não dá para escrever em Java um método que troque duas variáveis de quem chamou.

### Texto
Uma `String` nunca muda. Todo método que parece mudar devolve outra: `nome = nome.toUpperCase()`. Para montar um texto aos poucos, num laço, use `StringBuilder`, que é feito para mudar.

## Decidir
```java
return switch (tipo) {
    case INTEIRA -> CENTAVOS_DA_INTEIRA;
    case MEIA -> CENTAVOS_DA_INTEIRA / 2;
    case GRATIS -> 0;
};
```
Esta forma, com seta, vale desde o Java 14. Ela devolve um valor e roda um caso só. Com um `enum`, o Java ainda confere se nenhum tipo ficou de fora.

Na forma antiga, com dois-pontos, a execução **cai para o caso de baixo** se faltar o `break`. Você vai encontrá-la em muito código: procure os `break` antes de confiar.

## Repetir
| Laço | Quando |
|---|---|
| `for (Ingresso t : pedido)` | passar por todos, sem precisar da posição |
| `for (int i = 0; i < n; i++)` | a posição importa |
| `while (condição)` | não sei quantas vezes, e pode ser nenhuma |
| `do { } while (condição)` | não sei quantas vezes, e é pelo menos uma |

Prefira o de cima da tabela que resolver. Menos partes, menos erros.

- As posições vão de 0 a `length - 1`. Por isso, `<` e não `<=`.
- Quem anda é uma parte só: o `i++` do `for` ou uma linha no corpo. As duas juntas pulam itens.
- O `break` sai do laço. O `continue` pula para a próxima volta.

## Quando o objeto some
Você cria com `new` e não apaga. Quando nenhuma variável chega mais num objeto, o **coletor de lixo** pode levá-lo, na hora em que ele quiser. Por isso, não conte com ele para fechar arquivos: isso é trabalho do `try` com recurso, do [capítulo 5](/disciplinas/orientacao-a-objetos/excecoes). O método `finalize`, que alguns materiais citam para isso, está marcado para sair do Java.

A [demonstração](/laboratorio/do-arquivo-ao-programa) mostra cada um desses pontos passo a passo.

## Para conferir se entendeu
1. O mesmo `.class` roda no Windows e no Linux? O que muda entre eles?
2. Quanto dá `100 * (45 / 60)`? E `100.0 * 45 / 60`?
3. Um método recebe uma lista e faz `lista = new ArrayList<>()`. A lista de quem chamou ficou vazia?

<details>
<summary>Respostas</summary>

1. Roda. Muda a JVM, que é feita para cada sistema.
2. Dá 0, porque `45 / 60` é uma divisão entre inteiros. A outra dá 75.0.
3. Não. O método só trocou a cópia da referência que recebeu. Com `lista.clear()`, sim, ficaria.

</details>
