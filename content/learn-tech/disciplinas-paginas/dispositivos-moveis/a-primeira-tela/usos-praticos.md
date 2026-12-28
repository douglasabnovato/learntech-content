# A primeira tela: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O nome que não atualiza
O guia do React mostra uma lista em que se guardam os itens e também uma cópia do item escolhido. Ao editar o item, a cópia fica com o nome antigo. O conserto dele é guardar só o código do escolhido.

**O que fazer:** procure no seu estado um dado guardado duas vezes. Troque a cópia pelo código do item.

**Fonte:** [React, como estruturar o estado](https://react.dev/learn/choosing-the-state-structure)
## 2. A dica depois do nome
O React Native separa duas coisas: o rótulo, que o leitor de tela fala quando o botão é escolhido, e a dica, que conta o resultado da ação quando o rótulo não basta.

**O que fazer:** dê rótulo a todo botão que só tem desenho. Use a dica só quando o resultado puder surpreender.

**Fonte:** [React Native, acessibilidade](https://reactnative.dev/docs/accessibility)
## 3. O carrinho que não bate
**Exemplo nosso:** o ícone da loja mostra 2 itens, e a tela do carrinho, 3. A equipe procura defeito no servidor. O ícone tinha um contador próprio, que esquecia de somar os brindes.

**O que fazer:** quando dois números da tela discordam, procure de onde cada um sai. Deixe uma fonte só.
