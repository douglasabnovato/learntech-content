# R: do arquivo ao gráfico, com três erros que ensinam

**O que é.** O caminho de uma primeira análise em R: importar uma tabela, olhar, resumir, desenhar e publicar.

**Para quem.** Quem vai analisar dados pela primeira vez.

**O que foi lido.** Anotações de uma disciplina de estatística, de dezembro de 2020, e um exercício em R. Os três erros vêm dali, contados de forma geral. Os dados, os exemplos e os exercícios são nossos.

## A ideia central: olhe antes de calcular
O R responde a quase tudo que você pedir, mesmo quando a pergunta não faz sentido. A média de uma tabela lida errado também é um número. Por isso, a ordem importa:

1. **Importar.** Cada formato pede a sua função.
2. **Olhar.** `str()` mostra o tipo de cada coluna; `summary()`, um resumo de cada uma.
3. **Resumir.** Média, mediana e contagens por grupo.
4. **Desenhar.** Um gráfico por pergunta.
5. **Publicar.** O [R Markdown](https://rmarkdown.rstudio.com/lesson-1.html) junta texto, código e resultado no mesmo arquivo.

## Três erros para reconhecer
### Função errada para o arquivo
| Arquivo | Função |
|---|---|
| `.csv` com vírgula entre as colunas e ponto nos decimais | `read.csv()` |
| `.csv` com ponto e vírgula entre as colunas e vírgula nos decimais | `read.csv2()` |
| `.RData`, gravado pelo próprio R | `load()` |

Um `.RData` não é texto. Lido com `read.table()`, vira lixo ou erro. E um `.csv` brasileiro lido com `read.csv()` costuma chegar com tudo espremido numa coluna só. A diferença entre as duas funções está na [página do R sobre leitura de tabelas](https://stat.ethz.ch/R-manual/R-devel/library/utils/html/read.table.html).

### Texto no lugar de número
Uma coluna tem **um** tipo. Basta uma célula com a palavra "três" para a coluna inteira virar texto, e aí `summary()` só diz quantas linhas ela tem. Arrumar essa célula não basta: converta a coluna inteira e procure os `NA`, que mostram o que não era número.

### Usar antes de criar
`barplot(por_turma)` acima da linha que cria `por_turma` funciona na sua máquina, se o objeto ficou na memória. Em outra, falha. No RStudio, use **Session**, **Restart R**, e rode tudo desde o começo.

## Exemplo completo: horas de estudo
Oito pessoas de três turmas disseram quantas horas estudam por semana. Os dados são inventados. O arquivo `estudo.csv`:

```text
turma;horas
A;2
A;4
B;4
B;5
B;7
A;8
B;três
C;15
```

**Importar e olhar:**

```r
estudo <- read.csv2("estudo.csv")
str(estudo)   # horas aparece como chr: é texto, e não número
```

**Achar a célula culpada:**

```r
horas_num <- as.numeric(estudo$horas)   # o R avisa que criou NA
estudo[is.na(horas_num), ]              # mostra a linha 7: B, três
```

Aqui dá para saber o que a pessoa quis dizer. Se não desse, a célula ficaria como `NA`, e o relatório diria quantas ficaram de fora.

```r
horas_num[7] <- 3
estudo$horas <- horas_num
```

**Resumir:**

```r
mean(estudo$horas)      # 6
median(estudo$horas)    # 4.5
sd(estudo$horas)        # 4.14
quantile(estudo$horas)  # 25% = 3.75 e 75% = 7.25
prop.table(table(estudo$turma)) * 100   # A 37.5, B 50, C 12.5
```

A média é 6, mas só três das oito pessoas estudam mais que 6 horas. Uma delas, com 15, puxou o número para cima. Por isso, mostre também a mediana: metade estuda até 4,5 horas.

**Desenhar:**

```r
por_turma <- table(estudo$turma)
barplot(por_turma, ylim = c(0, 5), main = "Pessoas por turma", ylab = "Pessoas")
```

## Pizza ou barras?
Barras. É mais fácil comparar comprimentos do que fatias, sobretudo quando os valores são próximos. A própria [página do R sobre o gráfico de pizza](https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/pie.html) recomenda barras ou pontos no lugar dele. E comece o eixo das barras no zero: o exercício 9 mostra por quê.

## Vale a pena hoje?
Sim, para estatística e para relatórios que outra pessoa precisa refazer. Para começar em ciência de dados, Python também serve. Escolha pelo grupo com quem você vai trabalhar.

## Exercícios resolvidos
### 1. O arquivo tem `Ana;7,5` em cada linha. Qual função lê?

<details>
<summary>Resposta do exercício 1</summary>

`read.csv2()`: ponto e vírgula entre as colunas e vírgula nos decimais.

</details>

### 2. Qual a média e qual a mediana de 1, 2, 3, 4 e 40?

<details>
<summary>Resposta do exercício 2</summary>

Média: 50 ÷ 5 = **10**. Mediana: o valor do meio, **3**. Quatro das cinco pessoas ficam abaixo da média.

</details>

### 3. O que sai de `as.numeric(c("10", "12,5", "8"))`? Como consertar?

<details>
<summary>Resposta do exercício 3</summary>

Sai `10 NA 8`, com um aviso: o R espera ponto no decimal. Troque a vírgula antes de converter:

```r
x <- c("10", "12,5", "8")
as.numeric(sub(",", ".", x))   # 10.0 12.5 8.0
```

</details>

### 4. `mean(c(2, NA, 4))` dá quanto?

<details>
<summary>Resposta do exercício 4</summary>

`NA`: o R não sabe a média de algo que falta. Com `mean(c(2, NA, 4), na.rm = TRUE)`, dá **3**. Ao usar `na.rm`, diga no relatório quantos valores ficaram de fora: aqui, um de três.

</details>

### 5. No exemplo, 15 horas é um valor fora do comum?

<details>
<summary>Resposta do exercício 5</summary>

Use a regra dos quartis.

1. Distância entre os quartis: 7,25 − 3,75 = 3,5.
2. Limite de cima: 7,25 + 1,5 × 3,5 = **12,5**.
3. 15 passa de 12,5: **sim**, é um valor atípico.

O `boxplot()` acha os quartis de outro jeito, 3,5 e 7,5, e o limite dele é 13,5. O 15 continua de fora.

Não apague por isso. Pergunte se foi erro de digitação ou uma pessoa que estuda muito, e escreva no relatório o que decidiu.

</details>

### 6. Pela mesma regra, alguém pode ser atípico por estudar pouco?

<details>
<summary>Resposta do exercício 6</summary>

Não. O limite de baixo é 3,75 − 5,25 = **−1,5**, e ninguém estuda menos que zero hora. A regra não conhece o assunto; quem conhece é você.

</details>

### 7. Sem a pessoa das 15 horas, quanto ficam a média e a mediana?

<details>
<summary>Resposta do exercício 7</summary>

A média cai de 6 para 33 ÷ 7 = **4,71**. A mediana vai de 4,5 para **4**. Uma pessoa mudou a média em mais de uma hora e quase não mexeu na mediana.

</details>

### 8. Qual a média de cada turma? A turma C é a que mais estuda?

<details>
<summary>Resposta do exercício 8</summary>

```r
tapply(estudo$horas, estudo$turma, mean)   # A 4.67, B 4.75, C 15
```

Não dá para dizer. A turma C tem **uma** pessoa. Mostre sempre a contagem ao lado da média.

E cuidado com a média das médias: (4,67 + 4,75 + 15) ÷ 3 = 8,14, e não 6. Ela dá a uma pessoa da turma C o mesmo peso de quatro da turma B.

</details>

### 9. Duas barras valem 90 e 95, e o eixo começa em 85. O que o desenho diz?

<details>
<summary>Resposta do exercício 9</summary>

As barras têm altura 5 e 10: a segunda parece o **dobro** da primeira. A diferença real é de 5 em 90, ou **5,6%**. Nas barras, o olho lê o comprimento; por isso, o eixo começa no zero.

</details>

### 10. Depois de `x <- load("dados.RData")`, o que há em `x`?

<details>
<summary>Resposta do exercício 10</summary>

Os **nomes** dos objetos, e não os dados. O [`load()`](https://stat.ethz.ch/R-manual/R-devel/library/base/html/load.html) põe os objetos na memória com os nomes que tinham ao gravar e devolve só a lista de nomes. Rode `print(x)` para saber como se chamam.

</details>

## Para fazer hoje
- [ ] Reiniciei o R e rodei o exemplo desde a primeira linha.
- [ ] Troquei os dados pelos meus e olhei o `str()` antes de calcular.
- [ ] Mostrei a mediana ao lado da média.
