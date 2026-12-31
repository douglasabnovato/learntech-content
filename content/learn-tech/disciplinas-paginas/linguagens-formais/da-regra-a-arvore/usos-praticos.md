# Da regra à árvore: uma calculadora que entende a ordem: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A mesma conta, duas respostas
Quanto é `4^3^2`? A Wikipédia comparou programas. O Excel e o MATLAB juntam pela esquerda, (4³)², e respondem 4.096. A busca do Google e o Wolfram Alpha juntam pela direita, 4 elevado a 9, e respondem 262.144.

Há outra armadilha no Excel: `=-2^2` dá 4, porque o sinal de menos tem mais força do que a potência. Na matemática escrita, o costume é −4. Nenhum dos programas errou a conta. Cada um tem a sua **gramática**. Na dúvida, ponha os parênteses.

**Fonte:** [Order of operations, Wikipédia](https://en.wikipedia.org/wiki/Order_of_operations), em inglês

## 2. O desconto escrito por quem vende
**Exemplo nosso.** Numa loja, cada regra de desconto virava um pedido à equipe de programas. Criaram uma linguagem de cinco palavras: "se total acima de 200 e cliente antigo, 10%". O leitor tem quatro funções. A mensagem de erro diz a palavra que faltou, e o setor de vendas passou a se virar sozinho.

## 3. O filtro com "e" e "ou"
**Exemplo nosso.** Uma busca aceitava `aberto e JF ou BH`, e cada pessoa entendia de um jeito. A equipe escreveu a gramática, com o "e" mais forte do que o "ou", e passou a mostrar a leitura na tela: "(aberto e JF) ou BH". Quem queria outra coisa punha os parênteses na hora.
