# Uma janela: exercícios resolvidos

Com o `tkinter`: o programa monta a tela e espera a pessoa agir.

## Ligar o botão

### 1. Roda sozinho
**Enunciado.** O botão chama a função assim que a janela abre, e depois não faz nada. O que está escrito errado?

**Resolução.** Foi escrito `command=procurar()`. Com parênteses, a função roda na hora, e o botão recebe o resultado dela, que é vazio.

**Resposta:** **os parênteses estão sobrando**: use `command=procurar`.

### 2. Três botões iguais
**Enunciado.** Um laço cria três botões com `command=lambda: abrir(nome)`, e os três abrem o último. Conserte.

**Resolução.** A função só lê `nome` na hora do clique, quando o laço já acabou.

**Resposta:** **guarde o valor na hora**: `command=lambda n=nome: abrir(n)`.

### 3. Depois do mainloop
**Enunciado.** Você escreveu código depois de `mainloop()`, e ele só roda quando a janela fecha. É defeito?

**Resolução.** O `mainloop` fica esperando eventos até a janela fechar.

**Resposta:** **não é defeito**. O que precisa acontecer antes vem antes dele.

## Arrumar a tela

### 4. Pack ou grid?
**Enunciado.** Para um formulário com rótulos e campos, `pack` ou `grid`?

**Resolução.** O `grid` tem linhas e colunas. O `pack` empilha. Não misture os dois na mesma moldura.

**Resposta:** **`grid` para o formulário**, e `pack` para empilhar poucas peças.

### 5. Cinco mil livros
**Enunciado.** A lista tem 5 mil livros. A janela deve mostrar todos?

**Resolução.** Ninguém lê 5 mil linhas, e a janela pode ficar lenta.

**Resposta:** **mostre os primeiros, com um campo de busca**.

### 6. Vermelho basta?
**Enunciado.** Mostrar o campo com erro em vermelho é suficiente?

**Resolução.** Há quem não distinga a cor, e ela não diz o que fazer.

**Resposta:** **não basta**: escreva o que houve e como corrigir, perto do campo.

### 7. Tem certeza?
**Enunciado.** A janela deve perguntar “tem certeza?” ao devolver um livro?

**Resolução.** Devolver se desfaz. A pergunta serve para o que não volta, como apagar.

**Resposta:** **melhor um botão “desfazer”**. Pergunta demais ensina a clicar em sim.

## Decidir

### 8. Onde mora a regra
**Enunciado.** Onde pôr a regra “um livro não sai duas vezes”: no botão, na função ou no banco?

**Resolução.** Se ficar no botão, uma segunda tela vai esquecê-la.

**Resposta:** **na função e no banco**, fora da janela.

### 9. Janela ou site?
**Enunciado.** Quando fazer uma janela, e quando fazer um site?

**Resolução.** Olhe quantas pessoas usam, em quantos aparelhos, e se há internet.

**Resposta:** **janela para um computador só; site para várias pessoas em aparelhos diferentes**.
