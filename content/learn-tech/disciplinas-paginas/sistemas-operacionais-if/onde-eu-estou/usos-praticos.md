# Onde eu estou: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O nome vazio que apaga tudo
Um roteiro de limpeza tem a linha `rm -rf "$PASTA/"*`. Um dia, ninguém preencheu `PASTA`. O que sobra é `/*`, a raiz inteira.

O ShellCheck, um programa que lê roteiros e aponta perigos, avisa exatamente disso. A sugestão dele é escrever `"${PASTA:?}/"*`. Com o `:?`, se o nome estiver vazio, o comando para com erro em vez de apagar.

**Fonte:** [ShellCheck, aviso SC2115, em inglês](https://www.shellcheck.net/wiki/SC2115)

## 2. Ver antes de limpar
Você quer tirar do projeto os arquivos soltos que o Git não acompanha. No meio deles pode estar uma anotação que só existe ali.

O `git clean` tem o "echo antes do rm" pronto: com `-n`, ele só mostra o que apagaria. Por padrão, sem `-f`, ele se recusa a apagar. Rode com `-n`, leia a lista e só então troque por `-f`.

**Fonte:** [Git, documentação do git clean, em inglês](https://git-scm.com/docs/git-clean)

## 3. Funciona na mão e falha de madrugada
**Exemplo nosso.** Uma pessoa escreveu um roteiro que junta as fotos do dia. À mão, funciona. Na tarefa agendada, dá "arquivo não encontrado".

O roteiro dizia `cat fotos/lista.txt`, sem barra na frente. À mão, ela sempre estava na pasta do projeto. A tarefa agendada começa em outra pasta. O conserto foi uma linha no começo do roteiro, entrando na pasta pelo caminho inteiro. Para descobrir, bastou pôr um `pwd` no roteiro e ler o que ele escreveu.
