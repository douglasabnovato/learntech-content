# Texto que veio torto: exercícios resolvidos

Limpar, conferir, guardar numa forma só e mostrar de outra.

## Limpar

### 1. O strip perdido
**Enunciado.** O código é `nome = '  ana '`, depois `nome.strip()`, e por fim `print(repr(nome))`. O que aparece?

**Resolução.** O texto em Python não muda. O `strip` devolve um texto novo, e ninguém o guardou.

**Resposta:** **`'  ana '`, com os espaços**. Faltou `nome = nome.strip()`.

### 2. Três partes
**Enunciado.** Separe `'Iracema; Beto; 10/05/2026'` em três partes sem espaços sobrando.

**Resolução.** Corte no ponto e vírgula e limpe cada pedaço com `strip`.

**Resposta:** **`[p.strip() for p in texto.split(';')]`** dá `['Iracema', 'Beto', '10/05/2026']`.

### 3. O nome em maiúsculas
**Enunciado.** Devo guardar os nomes das pessoas todos em maiúsculas?

**Resolução.** Perde-se a forma como a pessoa escreve o próprio nome. Para comparar, existe a chave.

**Resposta:** **não: guarde o original limpo** e compare pela chave, sem acento e em minúsculas.

## Datas

### 4. Quando vence?
**Enunciado.** Um livro saiu em 10/05/2026, com prazo de 14 dias. Quando vence, e quantos dias faltam em 20/05?

**Resolução.** Com datas de verdade, some 14 dias: 24 de maio. Depois, 24 − 20.

**Resposta:** **vence em 24/05/2026, e faltam 4 dias**.

### 5. Ordenar o texto
**Enunciado.** Ordene como texto: `10/05/2026`, `02/06/2026` e `28/01/2026`. A ordem do tempo sai certa?

**Resolução.** O texto compara o dia primeiro: 02, 10, 28. Janeiro fica no fim.

**Resposta:** **não sai certa**. Ordene pela data, ou escreva em ano-mês-dia.

## Números

### 6. Menos cinco é dígito?
**Enunciado.** `'123'.isdigit()` é verdadeiro. E o que dizer de `'-5'.isdigit()` e de `'1,5'.isdigit()`?

**Resolução.** O sinal e a vírgula não são dígitos.

**Resposta:** **os dois são falsos**. Para saber se é número, troque antes a vírgula por ponto, tente converter e trate o `ValueError`.

### 7. Ponto e vírgula trocados
**Enunciado.** Leia o texto `'1.234,56'` como número. Em que ordem se fazem as trocas?

**Resolução.** Se a vírgula virar ponto primeiro, os dois pontos somem juntos, e o valor vira 123456.

**Resposta:** **tire o ponto do milhar e só depois troque a vírgula**: dá 1234.56. Se vier `12.50`, sem vírgula, pergunte: tirar o ponto daria 1250.

### 8. O telefone
**Enunciado.** Um telefone deve ser guardado no banco como número?

**Resolução.** Não se faz conta com ele, e o zero da frente sumiria.

**Resposta:** **não: é texto**. O mesmo vale para CEP e CPF.

## Avisar

### 9. Entrada inválida
**Enunciado.** A mensagem diz “Entrada inválida”. Como melhorar, se a pessoa digitou 31/02 no campo da data?

**Resolução.** Diga qual campo, o que veio e o que falta. Aqui faltou o ano, e fevereiro não tem dia 31.

**Resposta:** **“Não entendi a data 31/02. Use dia/mês/ano, como 10/05/2026, e confira se o dia existe.”**
