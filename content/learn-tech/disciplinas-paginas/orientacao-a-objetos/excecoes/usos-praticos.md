# Exceções: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Ler um arquivo sem deixar aberto
O método `Files.lines` lê um arquivo linha a linha, sem carregar tudo na memória. Por isso, o arquivo fica aberto enquanto você lê. A documentação diz que ele deve ser usado num `try` com recurso, para fechar logo depois:
```java
try (Stream<String> linhas = Files.lines(caminho)) {
    linhas.forEach(System.out::println);
}
```
Sem isso, um programa que roda por dias vai juntando arquivos abertos, até o sistema recusar o próximo.

**Fonte:** documentação do Java 21, [Files.lines](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html#lines(java.nio.file.Path))

## 2. A mensagem que conta demais
Um site mostra na tela a mensagem da exceção: "arquivo não encontrado", com o caminho completo. Quem ataca aprende como as pastas do servidor estão organizadas, e às vezes até o nome de um usuário.

O guia de segurança da Oracle trata disso na regra 2-1: tirar a informação sensível antes de passar a exceção para fora. É o trabalho da `Recepcao`. Ela trata o erro, mostra uma frase simples e guarda o detalhe para quem cuida do sistema.

**Fonte:** Oracle, [Secure Coding Guidelines for Java SE](https://www.oracle.com/java/technologies/javase/seccodeguide.html), regra 2-1

## 3. Quando fechar também dá errado
O `try` falhou, e o `close` falhou em seguida. Qual das duas exceções sai? No `try` com recurso, sai a primeira, que é a que explica o problema. A segunda não se perde: fica guardada dentro dela, e aparece no relatório como `Suppressed`. O método `getSuppressed` devolve a lista.

Com um `finally` escrito à mão, seria o contrário: a do `close` tomaria o lugar da primeira.

**Fonte:** documentação do Java 21, [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html), e [especificação do Java 21, parte 14.20](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html)
