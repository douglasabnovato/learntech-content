# Cada coisa na sua gaveta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A volta que chega pela metade
O manual do Node.js mostra dois arquivos que se chamam com `require`. Para não girar sem fim, o segundo recebe o primeiro ainda inacabado, com valores que vão mudar depois.

**O que fazer:** apareceu um valor vazio logo na partida do programa? Desenhe quem chama quem entre os arquivos. Se houver volta, leve a parte comum para um terceiro arquivo.

**Fonte:** [Node.js, módulos e voltas (em inglês)](https://nodejs.org/api/modules.html#cycles)
## 2. A linguagem que proíbe
Na linguagem Go, a regra está na definição: um pacote não pode importar a si mesmo, nem direta nem indiretamente. Quem faz uma volta não consegue montar o programa.

**O que fazer:** se a sua linguagem não proíbe, ponha a regra no projeto. Um teste que lê os `import` e procura voltas avisa no mesmo dia, e não meses depois.

**Fonte:** [Go, definição da linguagem (em inglês)](https://go.dev/ref/spec#Import_declarations)
## 3. O mapa na primeira semana
**Exemplo nosso, inventado:** quem chegou à equipe pediu um desenho do sistema e recebeu um com 200 classes. Ninguém conseguiu explicá-lo. No dia seguinte, sete caixas e as setas bastaram.

**O que fazer:** para apresentar um projeto, comece pelos pacotes. Mostre as setas e diga qual é a pior delas. Abra uma caixa só quando alguém perguntar.
