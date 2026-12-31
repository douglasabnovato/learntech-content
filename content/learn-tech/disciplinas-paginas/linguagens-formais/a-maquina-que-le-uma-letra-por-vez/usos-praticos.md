# A máquina que lê uma letra por vez: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A página que se lê letra por letra
A especificação do HTML descreve como o navegador separa as marcas do texto: uma **máquina de estados**. Ela começa no estado de dados. Ao ler um `<`, passa para o estado de marca aberta. E segue assim, quase sempre consumindo um caractere por vez.

O que acontece quando a página acaba no meio de uma marca também está escrito. Com `<div id=`, por exemplo, a marca é ignorada. Como a tabela diz o que fazer em cada caso, navegadores diferentes podem ler do mesmo jeito uma página com defeito.

**Fonte:** [HTML Standard, seção de leitura](https://html.spec.whatwg.org/multipage/parsing.html), em inglês

## 2. O campo que reclamava cedo demais
**Exemplo nosso.** Num cadastro, o campo de telefone ficava vermelho no primeiro dígito. As pessoas apagavam e começavam de novo. A equipe separou dois avisos: "incompleto", em cinza, e "errado", em vermelho. O segundo só aparece quando nada do que se digite depois conserta.

## 3. O pedido que voltava no tempo
**Exemplo nosso.** Uma loja guardava a situação do pedido num texto livre, e um pedido entregue voltou a "novo". Fizeram a tabela: cinco situações nas linhas, seis ações nas colunas. Das trinta casas, vinte eram "não pode". Ninguém tinha escrito isso antes, e o programa também não sabia.
