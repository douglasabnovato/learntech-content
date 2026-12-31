# Uma caixa dentro da outra: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Pastas dentro de pastas
A função `os.walk` percorre uma pasta e todas as que estão dentro dela. O manual avisa: se você mandar seguir atalhos, um atalho que aponta para a pasta de cima pode fazer a busca nunca acabar.

**O que fazer:** use `os.walk` em vez de escrever a sua recursão de pastas. Deixe os atalhos de fora, que é o padrão.

**Fonte:** [Python, a função os.walk (em inglês)](https://docs.python.org/3/library/os.html#os.walk)
## 2. Um valor padrão para cada escolha
Quem cria um modelo para o scikit-learn, biblioteca de aprendizado de máquina, recebe um conselho: os parâmetros de criação devem ter nome e, sempre que possível, um valor padrão. Assim dá para criar o modelo sem passar nada.

**O que fazer:** pegue uma função sua com quatro parâmetros ou mais. Dê valor padrão aos que quase não mudam e exija o nome deles com `*`.

**Fonte:** [scikit-learn, como criar um modelo (em inglês)](https://scikit-learn.org/stable/developers/develop.html)
## 3. Respostas de respostas
O mural de um curso mostra comentários, e cada comentário pode ter respostas, que também têm respostas. Alguém quer saber quantas mensagens há numa conversa.

**O que fazer:** escreva a função em duas linhas: conte 1 pelo comentário e some o que a mesma função disser de cada resposta. Teste com um comentário sem resposta nenhuma.

**Exemplo nosso, inventado:** o mural do curso.
