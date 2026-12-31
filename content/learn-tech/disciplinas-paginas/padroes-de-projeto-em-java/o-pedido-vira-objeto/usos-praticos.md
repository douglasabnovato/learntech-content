# O pedido vira objeto: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A mudança que desfaz a mudança
O `git revert` não apaga o que foi feito. Ele grava uma mudança nova, que desfaz a antiga. A história continua inteira.

**O que fazer:** se a mudança errada já foi enviada para a equipe, use `git revert`. Antes, guarde ou grave o que estiver aberto: o comando pede a pasta limpa.

**Fonte:** [Git, git-revert (em inglês)](https://git-scm.com/docs/git-revert)
## 2. O desfazer que já vem pronto
A classe `UndoManager`, do Java para telas de computador, guarda uma lista de edições em ordem, sabe desfazer e refazer, e tem um limite de quantas guarda.

**O que fazer:** antes de escrever o seu, veja se a sua ferramenta já traz um. Se for escrever, copie a ideia do limite: a lista não pode crescer para sempre.

**Fonte:** [Java 21, UndoManager (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/undo/UndoManager.html)
## 3. O relatório da madrugada
**Exemplo nosso, inventado:** gerar o relatório travava a tela por três minutos. O pedido passou a ser gravado numa fila, e outro programa o executa de noite.

**O que fazer:** grave no pedido tudo o que ele precisa para rodar sozinho. E decida o que acontece se ele rodar duas vezes.
