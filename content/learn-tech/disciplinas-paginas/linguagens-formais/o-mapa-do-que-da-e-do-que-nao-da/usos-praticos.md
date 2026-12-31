# O mapa do que dá e do que não dá: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O laço que acaba por falta de dinheiro
No Ethereum, programas de qualquer pessoa rodam nas máquinas de todos. Como saber se um deles vai parar? Não se sabe. A saída foi cobrar por passo. Cada passo gasta **gás**, e cada pedido diz o máximo que aceita gastar.

Um laço sem fim gasta tudo e é cortado. O que o programa mudou é desfeito, e o gás usado não volta. Uma transferência simples custa 21.000 unidades. Não é uma resposta ao problema da parada: é um jeito de não precisar dela.

**Fonte:** [Ethereum, gás e taxas](https://ethereum.org/en/developers/docs/gas/), em inglês. A ligação com o problema da parada é nossa.

## 2. O alarme que dizia "não sei"
**Exemplo nosso.** Uma ferramenta procurava erros no código e marcava tudo como certo ou errado. Metade dos alarmes era falsa, e a equipe parou de ler. Na versão nova há três respostas: "certo", "errado" e "não consegui decidir". Os erros de verdade voltaram a ser lidos.

## 3. O formato pequeno
**Exemplo nosso.** Um projeto usava uma linguagem de programação inteira como arquivo de configuração. Para saber o valor de um campo, era preciso rodar o arquivo. Trocaram por uma lista de "nome = valor". Perderam os cálculos, que quase ninguém usava, e ganharam um validador de quarenta linhas que acerta sempre.
