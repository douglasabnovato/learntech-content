# Planilha de atendimento: tempo médio, metas e folgas

**O que é.** Uma planilha pequena que responde a três perguntas de uma equipe de atendimento: quanto tempo leva, quem ficou na meta e quem está de folga.

**Para quem.** Quem começa a coordenar uma equipe, ou vai fazer um teste de Excel para essa área, e já sabe digitar uma fórmula simples.

**O que foi lido.** O texto de cinco provas de Excel e de três resumos sobre atendimento, só para conhecer os temas. Nenhum enunciado, nome ou número deles está aqui: as pessoas, os dados e os exercícios são inventados.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

**O que foi testado.** As três fórmulas de tempo (a média simples, a ponderada e a soma) rodaram no Excel para Windows, em português, em 01/01/2027. As outras contas foram refeitas em código. O que o texto diz sobre o comportamento do Excel vem da ajuda da Microsoft, lida no mesmo dia e ligada em cada ponto, e não de teste nosso. Os nomes dos menus podem mudar com a versão.

## A ideia central: a média precisa saber quantos
Ana atendeu 60 chamadas e Cida, 40. Somar os tempos médios das duas e dividir por dois trata as duas quantidades como se fossem iguais. **Quem atendeu mais tem de pesar mais.** Essa conta se chama média ponderada.

## Exemplo completo: a equipe de três pessoas
Digite numa aba nova, a partir da célula A1:

| | A | B | C | D |
|---|---|---|---|---|
| **1** | **Pessoa** | **Chamadas** | **TMA** | **Nota** |
| **2** | Ana | 60 | 00:04:30 | 92 |
| **3** | Beto | 50 | 00:05:30 | 84 |
| **4** | Cida | 40 | 00:03:30 | 75 |

**TMA** é o tempo médio de atendimento: 00:04:30 são 4 minutos e 30 segundos. A **nota** vem de alguém que ouviu algumas chamadas e avaliou, de 0 a 100.

### Parte 1: O tempo médio da equipe
A média simples, `=MÉDIA(C2:C4)`, dá 00:04:30. A ponderada multiplica cada tempo pelas chamadas, soma e divide pelo total de chamadas:

```
=SOMARPRODUTO(B2:B4;C2:C4)/SOMA(B2:B4)
```

O resultado é **00:04:34**. Se aparecer um número como 0,00317, a conta está certa e falta o formato: o Excel guarda a hora como [uma parte do dia](https://support.microsoft.com/pt-br/excel/functions/time-function). Aperte `Ctrl + 1`, escolha **Personalizado** e escreva `hh:mm:ss`.

A diferença aqui é de 4 segundos, porque as quantidades são parecidas. No exercício 1, ela passa de um minuto.

### Parte 2: Dentro da meta?
A meta é ficar entre 4 e 5 minutos, com os dois limites incluídos. Quem fica dentro recebe 100 pontos, e quem fica fora, 80. Na célula E2, e depois copie para baixo:

```
=SE(E(C2>=TEMPO(0;4;0);C2<=TEMPO(0;5;0));100;80)
```

Ana recebe 100. Beto e Cida, 80. **Repare em Cida:** foi a mais rápida, e ficou fora. Uma chamada rápida demais pode ser um problema que não foi resolvido. O tempo sozinho não conta isso.

### Parte 3: Quem precisa de mais acompanhamento
Nesta equipe, quem tem nota menor recebe mais escutas no mês, para ter mais conversa e mais apoio. Digite a tabela a partir da célula G1:

| | G | H |
|---|---|---|
| **1** | **Nota mínima** | **Escutas** |
| **2** | 0 | 5 |
| **3** | 70 | 4 |
| **4** | 80 | 3 |
| **5** | 85 | 2 |

Na célula F2, e depois copie para baixo:

```
=PROCV(D2;$G$2:$H$5;2;VERDADEIRO)
```

Ana tem 2 escutas, Beto, 3 e Cida, 4. O `VERDADEIRO` pede a busca aproximada: a maior nota mínima que não passa da nota da pessoa. A ajuda do [PROCV](https://support.microsoft.com/pt-br/excel/functions/vlookup-function) pede a primeira coluna em ordem e fala só em "valor mais próximo". A regra completa está na ajuda, em inglês, da função irmã, a [HLOOKUP](https://support.microsoft.com/en-us/excel/functions/hlookup-function), que procura em linha. Os `$` [seguram a tabela no lugar](https://support.microsoft.com/pt-br/excel/switch-between-relative-absolute-and-mixed-references) quando você copia a fórmula.

### Parte 4: As folgas da semana
Em outra aba, uma linha por pessoa, uma coluna por dia, e um `X` na folga:

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **1** | **Pessoa** | **Seg** | **Ter** | **Qua** | **Qui** | **Sex** |
| **2** | Ana | | | X | | |
| **3** | Beto | | | X | | |
| **4** | Cida | | | | | X |
| **5** | **De folga** | 0 | 0 | 2 | 0 | 1 |

Na célula B5, e depois copie para a direita:

```
=CONT.SE(B2:B4;"X")
```

Se só uma pessoa pode folgar por dia, a quarta-feira tem um problema. Para o Excel avisar, selecione de B5 a F5 e use a [formatação condicional](https://support.microsoft.com/pt-br/excel/use-conditional-formatting-to-highlight-information-in-excel): em **Página Inicial**, **Formatação Condicional**, **Realçar Regras das Células**, escolha a regra de "maior do que" e escreva 1. Deixe também o número à vista: a cor sozinha não avisa quem não a distingue.

### Parte 5: Uma lista que evita erro
Em outra aba, escreva as situações, uma por célula:

```
Em andamento
Concluída
Em espera
```

Volte à coluna de situação, selecione as células, vá em **Dados**, **Validação de Dados**, e em **Permitir** escolha **Lista**. Na caixa **Origem**, selecione as três células. É o caminho da ajuda sobre a [lista suspensa](https://support.microsoft.com/pt-br/excel/get-started/create-a-drop-down-list).

Agora a pessoa escolhe em vez de digitar. Para um valor fora da lista, o Excel pode mostrar um [alerta de erro](https://support.microsoft.com/pt-br/excel/get-started/apply-data-validation-to-cells). Teste com "Concluida", sem acento. O exercício 9 mostra o que acontece sem a lista.

## Antes de mostrar a alguém
Uma planilha assim fala do trabalho de pessoas com nome. Três cuidados:

- **Mostre a cada pessoa os próprios dados**, e converse antes de comparar.
- **Guarde só o que vai usar.** A página [LGPD em um formulário](/biblioteca/lgpd-em-um-formulario) mostra como decidir.
- **Pergunte o que o número não vê.** Quem recebe as chamadas mais difíceis pode levar mais tempo.

## Exercícios resolvidos
### 1. Davi fez 90 chamadas de 3 minutos, em média. Eva fez 10, de 8 minutos. Qual é o tempo médio da dupla?

<details>
<summary>Resposta do exercício 1</summary>

A média simples daria 00:05:30. A certa pesa pelas chamadas: 90 × 3 + 10 × 8 = 350 minutos, e 350 ÷ 100 = 3,5 minutos, ou **00:03:30**. A média simples erra por **2 minutos**, porque dá às 10 chamadas de Eva o mesmo peso das 90 de Davi.

</details>

### 2. Quanto tempo, somado, a equipe do exemplo passou em atendimento?

<details>
<summary>Resposta do exercício 2</summary>

É a parte de cima da média ponderada:

```
=SOMARPRODUTO(B2:B4;C2:C4)
```

São **11:25:00**, ou 685 minutos. Confira: 685 ÷ 150 chamadas dá 4,57 minutos, os mesmos 00:04:34.

</details>

### 3. No mês, a soma deu 30 horas, e a célula mostra 06:00:00. O que houve?

<details>
<summary>Resposta do exercício 3</summary>

O formato `hh:mm:ss` mostra a hora do relógio, que vai de 00 a 23: 30 − 24 = 6. A conta está certa, e a aparência, não. Para tempo decorrido, a tabela de [códigos de formato](https://support.microsoft.com/pt-br/excel/number-format-codes-in-excel-for-mac) usa colchetes na hora. Com `[h]:mm:ss`, as 30 horas aparecem inteiras. Essa tabela é da ajuda do Excel para Mac: no Windows, confira na sua planilha.

</details>

### 4. Quantos pontos recebe quem tem TMA de exatamente 5 minutos? E de 5 minutos e 1 segundo?

<details>
<summary>Resposta do exercício 4</summary>

**100** e **80**. O sinal `<=` quer dizer ["menor ou igual a"](https://support.microsoft.com/pt-br/excel/calculation-operators-and-precedence-in-excel), e por isso inclui o limite. Com `<`, os 5 minutos exatos ficariam fora. Combine isso com a equipe antes de usar: um segundo muda o resultado.

</details>

### 5. Alguém escreveu a fórmula abaixo. O que ela mostra para Ana e para Cida?

```
=SE(C2>=TEMPO(0;4;0);C2<=TEMPO(0;5;0);80)
```

<details>
<summary>Resposta do exercício 5</summary>

Para Ana, **VERDADEIRO**. Para Cida, **80**. Sem o `E`, a segunda comparação virou a resposta do "então", e os 100 pontos sumiram. A resposta sai de duas regras da ajuda: o [SE](https://support.microsoft.com/pt-br/excel/functions/if-function) devolve o que está no "então", e uma [comparação](https://support.microsoft.com/pt-br/excel/calculation-operators-and-precedence-in-excel) devolve verdadeiro ou falso. Duas condições ao mesmo tempo pedem `E(…;…)`.

</details>

### 6. Davi entrou agora e ainda não tem nota. A célula D5 está vazia. Dá para copiar a fórmula das escutas para ele?

<details>
<summary>Resposta do exercício 6</summary>

**Do jeito que está, não.** Não ter nota é diferente de ter nota zero, e a fórmula não foi feita para dizer isso. Este caso não foi testado no Excel: não confie no que aparecer. Separe os dois casos antes de procurar:

```
=SE(D5="";"sem nota";PROCV(D5;$G$2:$H$5;2;VERDADEIRO))
```

</details>

### 7. O resultado final vale 60% da nota e 40% dos pontos da meta. Quanto cada pessoa tem?

<details>
<summary>Resposta do exercício 7</summary>

```
=D2*60%+E2*40%
```

Ana, **95,2**. Beto, **82,4**. Cida, **77**. Confira Ana: 55,2 + 40. Os pesos precisam somar 100%.

</details>

### 8. Na quarta, duas pessoas folgam, e o limite é uma. Que trocas resolvem?

<details>
<summary>Resposta do exercício 8</summary>

Passar Ana **ou** Beto para segunda, terça ou quinta, os dias com 0. Sexta não serve: Cida já folga, e a soma iria a 2. A planilha mostra as saídas, e quem escolhe são as pessoas.

</details>

### 9. Quatro tarefas terminaram, mas a contagem de "Concluída" deu 2. As células têm: "Concluída", "concluída", "Concluida" e "Concluída " com um espaço no fim. Quais contaram?

<details>
<summary>Resposta do exercício 9</summary>

As **duas primeiras**. A ajuda do [CONT.SE](https://support.microsoft.com/pt-br/excel/get-started/use-the-countif-function-in-microsoft-excel) diz que ele ignora a diferença entre maiúscula e minúscula: essas duas já somam 2. Como a contagem parou em 2, as outras ficaram de fora. A mesma página avisa que um espaço no fim pode dar um resultado inesperado. Sobre o acento, ela não fala. A lista da parte 5 ajuda a evitar os dois erros.

</details>

### 10. De 60 clientes de Ana, 6 ligaram de novo pelo mesmo problema. De 40 de Cida, 10. Cida é a mais rápida. Quem resolve mais?

<details>
<summary>Resposta do exercício 10</summary>

Voltaram **10%** dos clientes de Ana e **25%** dos de Cida. Pelos dados, Ana resolve mais na primeira vez. Antes de concluir, pergunte que tipo de chamada cada uma recebe: se as de Cida forem mais difíceis, a comparação não é justa.

</details>

Para treinar outras fórmulas, com arquivos para baixar, veja o guia [Excel em testes de seleção](https://douglasabnovato.github.io/career/guias/excel-em-testes). Para transformar a conta em uma recomendação, leia [Do número à decisão](/disciplinas/analise-de-dados/do-numero-a-decisao).

## Para fazer hoje
- [ ] Digitei a tabela e cheguei a 00:04:34.
- [ ] Mudei as chamadas de Ana para 600 e vi a média andar.
- [ ] Criei a lista de situação e tentei digitar "Concluida".
