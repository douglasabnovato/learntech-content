# Exceções

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- Quando um método não consegue fazer o que prometeu, ele **lança** uma exceção.
- A exceção sobe, de quem foi chamado para quem chamou, até alguém **tratar**.
- Quem descobre o problema quase nunca é quem sabe resolver.
- Se ninguém trata, o programa para e mostra o caminho que ela fez.

## O problema
Um guarda-volumes tem portas numeradas. O que `guardar` faz se a porta já está ocupada?
```java
int r = armario.guardar(1, "casaco");
if (r == -1) { /* ocupada */ }
if (r == -2) { /* não existe */ }
```
Com códigos assim, basta esquecer um `if` para o casaco sumir sem aviso. A exceção muda isso: o erro não passa despercebido, a não ser que alguém o esconda.

## Lançar
```java
if (portas[i] != null) {
    throw new PortaOcupadaException(porta);
}
portas[i] = objeto;
```
O `throw` recebe um **objeto** e sai do método na hora. A linha de baixo não roda.

## Tratar
```java
try {
    armario.guardar(1, "casaco");
    System.out.println("Guardado.");
} catch (PortaOcupadaException e) {
    System.out.println("Não deu: " + e.getMessage());
} finally {
    atendimentos++;
}
```
| Parte | Quando roda |
|---|---|
| `try` | sempre começa. Para na linha que lançar |
| `catch` | só se a exceção for do tipo dele, ou de uma filha |
| `finally` | nos dois casos, com erro ou sem erro |

- Roda **um** `catch` só: o primeiro que combinar, de cima para baixo.
- Ponha o tipo mais específico em cima. Se a mãe vier antes, o de baixo nunca rodaria, e o Java não compila.
- Dois tipos com a mesma resposta cabem num só: `catch (A | B e)`.
- Se nenhum combinar, o `finally` roda, e a exceção continua subindo.

## Dois tipos de exceção
| \ | Verificada | Não verificada |
|---|---|---|
| Herda de | `Exception` | `RuntimeException` |
| O Java obriga a cuidar | sim, ao compilar | não |
| Serve para | o que pode acontecer mesmo num programa certo | defeito de quem chamou |
| Aqui | `PortaOcupadaException` | `IllegalArgumentException` |

"Cuidar" quer dizer uma de duas coisas: tratar com `catch`, ou avisar na assinatura que ela pode sair:
```java
public void guardar(int porta, String objeto) throws PortaOcupadaException
```
Há ainda `Error`, para problemas graves da máquina do Java, como falta de memória. Em geral, não se trata.

## Escrever a sua
```java
public class PortaOcupadaException extends Exception {
    private final int porta;

    public PortaOcupadaException(int porta) {
        super("a porta " + porta + " está ocupada");
        this.porta = porta;
    }
}
```
Uma exceção é uma classe comum. O `super` recebe a mensagem. Um campo com o dado ajuda quem trata: é melhor que recortar o número do texto.

Antes de escrever, veja se o Java já tem uma que sirva:
- `IllegalArgumentException`: o valor recebido não serve;
- `IllegalStateException`: o objeto não está pronto para isso agora.

### Trocar sem perder a causa
```java
catch (NumberFormatException e) {
    throw new IllegalArgumentException("a porta precisa ser um número", e);
}
```
A recepção fala de portas, e não de conversão de texto. Trocar a exceção faz sentido. O `e` no fim guarda a original, e o relatório mostra as duas, com `Caused by`.

## Fechar o que abriu
Arquivo e conexão precisam ser fechados, mesmo se algo falhar no meio. O **try com recurso** cuida disso:
```java
try (Registro r = new Registro(linhas)) {
    r.anotar("pedido");
}
```
- Serve para qualquer classe que cumpra a interface `AutoCloseable`, que tem o método `close`.
- O `close` roda no fim do bloco, e **antes** do `catch`.
- Com dois recursos, fecha na ordem contrária à que abriu.

## Cinco cuidados
1. **Não deixe o `catch` vazio.** O erro some, e o programa segue errado.
2. **Não pegue `Exception` para tratar um caso só.** Você esconde defeitos que nem imaginou.
3. **Confira antes de mudar.** A exceção não desfaz o que já foi feito.
4. **Não use `return` no `finally`.** Ele apaga a exceção que estava saindo.
5. **Não use exceção no lugar de um `if`.** Se dá para perguntar antes, pergunte.

A [demonstração](/laboratorio/excecoes) mostra o caminho da exceção e o que acontece quando um cuidado é esquecido.

## Para conferir se entendeu
1. Se o `try` chega ao fim sem erro, o que roda depois dele?
2. Por que `guardar` não mostra a mensagem na tela ela mesma?
3. Uma `RuntimeException` precisa aparecer no `throws`?

<details>
<summary>Respostas</summary>

1. O `finally`, se houver, e depois a linha seguinte. Nenhum `catch` roda.
2. Porque ela não sabe quem chamou. Pode ser uma tela, um site ou um teste. Cada um responde do seu jeito.
3. Não. O Java só cobra as verificadas.

</details>
