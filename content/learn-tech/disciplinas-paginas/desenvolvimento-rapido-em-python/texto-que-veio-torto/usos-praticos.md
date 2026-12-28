# Texto que veio torto: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Um em cada cinco
O Excel lia o nome do gene MARCH1 como 1º de março. A reportagem do The Verge conta que um estudo achou erros assim em um quinto dos artigos com dados de genes. No fim, mudou-se o nome dos genes: MARCH1 virou MARCHF1.

**O que fazer:** ao abrir um arquivo de dados numa planilha, diga que as colunas de código são texto. E não salve por cima do original.

**Fonte:** [The Verge, os genes que viraram datas](https://www.theverge.com/2020/8/6/21355674/human-genes-rename-microsoft-excel-misreading-dates)
## 2. Quem gerou o arquivo?
Não existe um jeito único de escrever CSV. O módulo do Python fala em dialetos: o separador e as aspas podem mudar conforme o programa que gerou o arquivo.

**O que fazer:** antes de ler o CSV de outra pessoa, abra-o num editor de texto. Veja o separador e se há título na primeira linha.

**Fonte:** [Python, o módulo `csv`](https://docs.python.org/3/library/csv.html)
## 3. O boleto em dobro
**Exemplo nosso:** “José da Silva” e “Jose da silva ” estavam no cadastro da escola, e a família recebeu dois boletos. O programa passou a avisar: “já existe alguém parecido; é a mesma pessoa?”.

**O que fazer:** use a chave de comparação para avisar, e não para juntar sozinho. Duas pessoas podem ter o mesmo nome.
