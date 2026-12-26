# Excel em testes de seleção

O teste raramente quer uma fórmula famosa. Ele quer saber se você transforma uma **pergunta** em uma **conta** que continua certa quando os dados mudam.

## Antes da primeira fórmula
1. **Olhe os dados.** Quantas linhas? Há vazios, repetidos ou espaços sobrando?
2. **Confira os tipos.** Número à direita, texto à esquerda. Uma data que não ordena é um texto.
3. **Preserve o original.** Trabalhe numa cópia da aba.
4. **Transforme em tabela** com `Ctrl + T`. As fórmulas passam a crescer junto com os dados.

## As 8 famílias
Os exemplos usam a aba `vendas`: A data, B loja, C vendedor, D código, E quantidade, F total.

| A pergunta diz… | Use |
|---|---|
| quantos, total, média | `CONT.VALORES`, `SOMA`, `MÉDIA` |
| se for isto, então aquilo | `SE` |
| em que faixa está | `PROCV` aproximado |
| quantos, **com condição** | `CONT.SE`, `CONT.SES` |
| total, **com condição** | `SOMASE`, `SOMASES` |
| traga da outra tabela | `PROCV` exato ou `PROCX` |
| traga da coluna da esquerda | `ÍNDICE` + `CORRESP` ou `PROCX` |
| resuma por grupo | tabela dinâmica |

### 1. Totais
`=SOMA(vendas!F2:F11)`. `CONT.NÚM` conta só números, e `CONT.VALORES` conta tudo o que não está vazio.

### 2. Uma condição
`=SE(F2>=200;"Alta";"Comum")`. Leia em voz alta: *se* o total é pelo menos 200, "Alta"; *senão*, "Comum".

### 3. Várias faixas
Muitos `SE` um dentro do outro são difíceis de conferir. Com o valor em `B2` de uma aba nova e uma tabela de mínimos em ordem crescente:

`=PROCV(B2;faixas!$A$2:$B$4;2;VERDADEIRO)`

O `VERDADEIRO` procura o maior mínimo que não passa do valor. **A tabela precisa estar em ordem**, ou a resposta sai errada sem aviso.

### 4. Contar com condições
`=CONT.SES(vendas!B:B;"Centro";vendas!F:F;">=150")`. O sinal fica **dentro** das aspas. Se o valor está numa célula, junte com `&`: `">="&H1`.

### 5. Somar com condições
`=SOMASES(vendas!F:F;vendas!C:C;"Ana")`. Em `SOMASES`, a coluna que se soma vem **primeiro**. Em `SOMASE`, vem por último.

**Datas:** um mês é um intervalo, do primeiro dia até antes do primeiro dia do mês seguinte:

`=SOMASES(vendas!F:F;vendas!A:A;">="&DATA(2027;2;1);vendas!A:A;"<"&DATA(2027;3;1))`

Assim você não precisa saber se fevereiro tem 28 ou 29 dias.

### 6. Buscar
`=PROCV(D2;produtos!$B$2:$D$4;3;FALSO)` procura o código na **primeira coluna do intervalo** e traz a terceira.

Três cuidados:
- use `FALSO` para código e nome;
- trave o intervalo com `$`, pela tecla `F4`;
- trate o que não existe: `=SEERRO(…;"não cadastrado")`.

O `SEERRO` esconde **qualquer** erro, até uma fórmula errada. Coloque-o só depois que a busca funcionar.

### 7. Buscar para a esquerda
O `PROCV` só olha para a direita. `CORRESP` acha a linha, e `ÍNDICE` traz o valor de qualquer coluna:

`=ÍNDICE(produtos!$A$2:$A$4;CORRESP(D2;produtos!$B$2:$B$4;0))`

Nas versões novas: `=PROCX(D2;produtos!$B$2:$B$4;produtos!$A$2:$A$4;"não cadastrado")`.

### 8. Tabela dinâmica
1. Clique nos dados e vá em **Inserir**, **Tabela Dinâmica**.
2. Arraste o grupo para **Linhas** e o valor para **Valores**.
3. Confira se o resumo é **Soma** e não **Contagem**.
4. Datas nas linhas? Botão direito e **Agrupar** por mês.
5. Mudou os dados? Botão direito e **Atualizar**. Ela não se atualiza sozinha.

## Confira antes de entregar
**A soma das partes tem de dar o todo.** Se os totais por vendedor não somam o total geral, falta alguém.

| Sinal | Causa provável |
|---|---|
| `#N/D` | não achou: espaço sobrando, texto no lugar de número ou código que falta |
| `#DIV/0!` | divisão por zero ou vazio |
| `#VALOR!` | texto onde se esperava número |
| `#REF!` | a coluna foi apagada ou o intervalo é menor que o número pedido |
| `#NOME?` | nome da função errado ou aspas esquecidas |
| `#####` | a coluna está estreita |
| resultado certo na primeira linha e errado nas outras | faltou o `$` |

## Durante o teste
- Leia todas as perguntas antes. Uma coluna auxiliar pode servir a três delas.
- Deixe a fórmula na célula, e não só o número.
- Escreva o que você supôs: "considerei fevereiro inteiro".
- Não lembra a função? Resolva com filtro, e diga isso. Meia resposta certa vale mais que uma célula vazia.

## Comece hoje, em 30 minutos
- [ ] Importei os [três arquivos](#exercicios-resolvidos).
- [ ] Fiz os exercícios 1, 2, 5 e 8.
- [ ] Montei uma tabela dinâmica por loja e conferi o total.
