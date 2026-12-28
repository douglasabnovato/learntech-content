# A tabela na mão: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Dois vazios que se encontram
O manual do pandas avisa: se a chave estiver vazia nas duas tabelas, o `merge` junta essas linhas **entre si**. Num banco de dados, vazio não é igual a vazio, e isso não acontece. Dez leituras sem casa e cinco cadastros sem casa viram cinquenta linhas falsas.

**O que fazer:** antes de juntar, conte os vazios da chave nos dois lados e separe essas linhas.

**Fonte:** [pandas, `merge`](https://pandas.pydata.org/docs/reference/api/pandas.merge.html)
## 2. De onde veio cada linha
O `merge` aceita `indicator=True`. Com isso, a tabela ganha uma coluna que diz se a linha estava nas duas tabelas, só na da esquerda ou só na da direita.

É a conferência da casa 4, a que não estava no cadastro, sem precisar escrever nada.

**O que fazer:** ligue o indicador na próxima junção, com `how="outer"`, e conte cada grupo. Mostre a lista dos sem par a quem cuida do cadastro.

**Fonte:** [pandas, `merge`](https://pandas.pydata.org/docs/reference/api/pandas.merge.html)
## 3. O total que era zero
Para o pandas, a soma de uma coluna só com vazios é **zero**. O manual diz isso com todas as letras. Num relatório, um bairro em que todas as leituras vieram vazias aparece igual a um que não gastou nada.

E o bairro que não mandou linha nenhuma nem aparece na lista.

**O que fazer:** ponha ao lado de cada soma a quantidade de valores que entrou nela. Soma zero com quantidade zero quer dizer "sem dado". Depois, compare com a lista de todos os bairros, para achar quem sumiu.

**Fonte:** [pandas, dados que faltam](https://pandas.pydata.org/docs/user_guide/missing_data.html)
