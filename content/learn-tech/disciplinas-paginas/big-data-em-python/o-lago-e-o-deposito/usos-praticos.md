# O lago e o depósito: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Água engarrafada
James Dixon, que criou o nome "lago de dados", explicou a ideia com água. A tabela pronta para um setor é como água engarrafada: limpa, embalada e fácil de beber. O lago é a água em estado mais natural, onde cada um vai mergulhar ou tirar uma amostra.

A imagem ajuda a combinar o serviço: há quem precise da garrafa, e há quem precise do lago.

**O que fazer:** pergunte a cada pessoa que usa os dados qual das duas ela quer. Quem faz o relatório do mês quer a garrafa; não a mande ao lago.

**Fonte:** [Wikipédia em inglês, *Data lake*](https://en.wikipedia.org/wiki/Data_lake)
## 2. Um arquivo por vez, até caber
O manual do pandas sugere um jeito de lidar com uma pasta grande demais: converter cada CSV em Parquet, um por vez. Se cada pedaço couber na memória, o total pode ser muito maior que ela. Funciona bem quando os pedaços não precisam conversar entre si.

**O que fazer:** pegue uma pasta de arquivos CSV e converta um deles. Compare o tamanho e o tempo de ler uma coluna só. Se valer a pena, repita para os outros, sem apagar os originais.

**Fonte:** [pandas, trabalhar com muitos dados](https://pandas.pydata.org/docs/user_guide/scale.html)
## 3. O cadastro da associação
**Exemplo nosso:** cada tesoureiro de uma associação deixou uma planilha com um formato. "Pago" aparece como `sim`, `S`, `x` e uma célula verde. Ninguém sabe quantos sócios estão em dia.

**O que fazer:** guarde as planilhas antigas como vieram, numa pasta que ninguém altera. Faça uma tabela nova, com uma coluna `pago` que só aceita sim ou não. Liste à parte o que não deu para entender, e pergunte.
