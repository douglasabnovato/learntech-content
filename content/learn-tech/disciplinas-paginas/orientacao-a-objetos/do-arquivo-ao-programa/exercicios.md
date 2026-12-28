# Do arquivo ao programa: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Compilar e rodar

### 1. Três comandos, três erros
**Enunciado.** O arquivo `Ola.java` tem a classe `Ola`, com o `main`. O que acontece com cada comando, numa pasta em que só existe esse arquivo? a) `java Ola` b) `javac Ola` c) `javac Ola.java` e depois `java Ola.class`

**Resolução.**
- a) O `java` procura o bytecode, e ainda não há `Ola.class`.
- b) O `javac` quer o nome do **arquivo**, com `.java`.
- c) O primeiro comando está certo. O segundo pede uma classe chamada `Ola.class`, com ponto no nome, e ela não existe.

**Resposta.** Os três falham. O certo é `javac Ola.java` e depois `java Ola`. Para um arquivo só, `java Ola.java` também serve.

### 2. O que instalar
**Enunciado.** Bia vai escrever um programa em Java 21. Caio só vai rodá-lo, num servidor. O que cada um precisa ter?

**Resolução.** Escrever pede o `javac`. Rodar pede a JVM e as classes prontas. O JDK tem as três coisas.

**Resposta.** Bia precisa do JDK. Caio precisa da JVM com as classes prontas, na versão 21 ou mais nova, e o mais simples é instalar o JDK também. Com uma versão mais antiga que a da compilação, o programa não abre.

## Contas, laços e textos

### 3. A conta muda com o tipo
**Enunciado.** Quanto dá cada uma? a) `7 / 2` b) `7 % 2` c) `7 / 2.0` d) `1 + 7 / 2 * 2`

**Resolução.**
- a) São dois inteiros: 3, e o resto se perde.
- b) O `%` é justamente o resto: 1.
- c) Basta um lado com casas: 3.5.
- d) A divisão e a multiplicação vêm antes, da esquerda para a direita: 7 / 2 = 3, 3 × 2 = 6, 1 + 6 = 7.

**Resposta.** 3, 1, 3.5 e 7.

### 4. O que o switch antigo mostra
**Enunciado.** O que aparece para `dia` igual a 1, 2, 3 e 4?
```java
switch (dia) {
    case 1: System.out.print("um ");
    case 2: System.out.print("dois "); break;
    case 3: System.out.print("três ");
    default: System.out.print("outro ");
}
```
**Resolução.** Entra-se pelo caso que combina e desce-se até um `break` ou o fim.
- 1: mostra "um", não há `break`, cai no 2 e para.
- 2: mostra "dois" e para.
- 3: mostra "três" e cai no `default`.
- 4: vai direto ao `default`.

**Resposta.** "um dois", "dois", "três outro" e "outro".

### 5. Quantas voltas?
**Enunciado.** Quantas vezes o corpo roda em `for (int i = 10; i > 0; i -= 3)`?

**Resolução.** O `i` vale 10, 7, 4 e 1. Depois vale -2, e o laço para.

**Resposta.** 4 vezes.

### 6. A média das notas
**Enunciado.** Escreva um método que recebe um `int[]` e devolve a média. Qual é o cuidado com 7, 9 e 4? E com nenhuma nota?

**Resolução.** Não preciso da posição, então uso o `for` curto. A soma é 20, e `20 / 3` daria 6. Para ter casas, uma das partes precisa ser `double`. Sem notas, não há média: é melhor recusar do que dividir por zero.
```java
static double media(int[] notas) {
    if (notas.length == 0) {
        throw new IllegalArgumentException("não há notas");
    }
    int soma = 0;
    for (int nota : notas) {
        soma += nota;
    }
    return (double) soma / notas.length;
}
```
**Resposta.** Para 7, 9 e 4, dá 6,67, arredondando. O `(double)` vale para `soma`, antes da divisão. Escrever `(double) (soma / notas.length)` seria tarde demais.

### 7. O texto ao contrário
**Enunciado.** Escreva um método que devolve o texto de trás para a frente.

**Resolução.** O laço começa na última posição, `length() - 1`, e vai até a 0, inclusive. Como o texto é montado aos poucos, uso `StringBuilder`.
```java
static String inverso(String texto) {
    StringBuilder resposta = new StringBuilder();
    for (int i = texto.length() - 1; i >= 0; i--) {
        resposta.append(texto.charAt(i));
    }
    return resposta.toString();
}
```
**Resposta.** `inverso("java")` devolve "avaj". Com texto vazio, o laço não roda, e a resposta é vazia. Na vida real, `new StringBuilder(texto).reverse()` já faz isso.

### 8. Forçar a conversão
**Enunciado.** Quanto dá cada uma? a) `(byte) 130` b) `(int) -3.7` c) `Math.round(3.7)`

**Resolução.**
- a) O `byte` acaba em 127. Os três que passaram contam a partir de -128: 128 vira -128, 129 vira -127, 130 vira -126.
- b) O corte vai na direção do zero: -3, e não -4.
- c) Arredondar é outra coisa: 4.

**Resposta.** -126, -3 e 4.

### 9. Três tentativas
**Enunciado.** Um programa pede uma senha até acertar, no máximo três vezes. Qual laço usar? Escreva o laço.

**Resolução.** É preciso perguntar pelo menos uma vez antes de conferir: é o caso do `do`. Há duas condições para continuar: errou **e** ainda há tentativa.
```java
int tentativas = 0;
String digitada;
do {
    digitada = teclado.nextLine();
    tentativas++;
} while (!digitada.equals(certa) && tentativas < 3);
boolean entrou = digitada.equals(certa);
```
**Resposta.** O `do`. Repare no fim: sair do laço não quer dizer que acertou, e por isso a senha é conferida de novo.

## Cuidados

### 10. Quem enxerga?
**Enunciado.** No pacote `banco`, a classe pública `Conta` tem o campo `protected int limite` e o método `int taxa()`, sem nada na frente. A classe `ContaJovem`, do pacote `escola`, é filha de `Conta`. Dentro de `ContaJovem`, o que compila? a) `limite = 5;` b) `taxa();` c) `outra.limite = 5;`, com `outra` do tipo `Conta`

**Resolução.**
- a) `protected` chega às filhas, e o campo é dela mesma: compila.
- b) Sem nada na frente, só o pacote `banco` enxerga. Ser filha não ajuda: não compila.
- c) Em outro pacote, a filha não alcança o `protected` por uma variável do tipo do pai: não compila.

**Resposta.** Só a primeira.

### 11. Quantas filas de cadeiras?
**Enunciado.** São 45 pessoas, e cada fila tem 10 lugares. Alguém escreveu `45 / 10`. Quantas filas faltaram?

**Resolução.** A divisão entre inteiros dá 4, e quatro filas sentam 40 pessoas. As 5 que sobram precisam de mais uma. O método `filas` do capítulo tira 10 pessoas por volta e conta 5 voltas: 45, 35, 25, 15, 5.

**Resposta.** Faltou uma: são 5 filas. Outro jeito é dividir e somar 1 quando `45 % 10` não é zero.

### 12. Montar um texto grande
**Enunciado.** Um laço de 1.000 voltas faz `texto = texto + "x"`. Quantos caracteres são copiados, no total, se cada volta cria um texto novo? Como evitar?

**Resolução.** Na volta 1, o texto novo tem 1 caractere. Na volta 2, tem 2. Na volta 1.000, tem 1.000. A soma 1 + 2 + … + 1.000 é 1.000 × 1.001 / 2.

**Resposta.** 500.500 caracteres para montar um texto de 1.000. Com um `StringBuilder` só, cada volta acrescenta no fim, sem refazer o texto inteiro.
