# Funções: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Usar um banco de dados sem saber como ele é feito
O SQLite guarda dados num arquivo, e quem programa em C fala com ele chamando funções.

São mais de 225 no total. O próprio guia acalma quem está começando: a maioria pode ser ignorada no início, e o essencial são dois objetos e oito funções.

É o que você já faz com `printf`. Basta conhecer o nome, o que entregar e o que volta. O corpo fica por conta de quem escreveu.

**Fonte:** [SQLite, introdução à interface C](https://sqlite.org/cintro.html)

## 2. Criar a sua função na planilha
O Planilhas Google permite criar **funções nomeadas**. Você escolhe o nome, diz quais valores ela recebe e escreve a fórmula. Depois, usa como as que já vêm prontas, e pode levá-la para outras planilhas.

As partes são as deste capítulo: nome, parâmetros e corpo. O `comDesconto` do nosso programa caberia ali, e a fórmula deixaria de ser copiada de célula em célula.

O exemplo do desconto é nosso, e não da página.

**Fonte:** [Google, funções nomeadas](https://support.google.com/docs/answer/12504534)

## 3. A função pequena de que muita gente dependia
Em 22 de março de 2016, um pacote chamado `left-pad` foi retirado do npm, o lugar de onde programas em JavaScript baixam peças prontas. Ele fazia uma tarefa simples: completar um texto à esquerda até chegar a um tamanho.

Milhares de projetos dependiam dele, muitos sem saber, porque usavam uma peça que usava outra. As instalações falharam por cerca de duas horas e meia.

Reaproveitar uma função poupa trabalho, e também cria uma dependência. É a cena "Uma função chama outra" em tamanho grande: se a de dentro some, a de fora para.

**Fonte:** [npm, kik, left-pad e npm](https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm.html)
