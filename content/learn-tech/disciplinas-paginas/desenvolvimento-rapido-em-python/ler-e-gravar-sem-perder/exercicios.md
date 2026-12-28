# Ler e gravar sem perder: exercícios resolvidos

Modos de abrir: `'r'` lê, `'w'` apaga e escreve, `'a'` acrescenta, `'x'` só cria.

## Abrir

### 1. Um, dois, três
**Enunciado.** Um programa abre `nota.txt` com `'w'` e grava a linha “um”. Abre de novo com `'w'` e grava a linha “dois”. Abre com `'a'` e grava a linha “três”. O que há no arquivo?

**Resolução.** O segundo `'w'` esvazia o arquivo ao abrir. O `'a'` acrescenta no fim.

**Resposta:** **dois e três**. O “um” foi apagado.

### 2. Não passe por cima
**Enunciado.** Impeça que o programa crie `caderno.csv` por cima de outro que já existe.

**Resolução.** Há um modo que só cria, e dá `FileExistsError` se o arquivo já existe.

**Resposta:** **`open('caderno.csv', 'x', encoding='utf-8', newline='')`**, dentro de um `try` que avisa a pessoa.

### 3. O caminho do Windows
**Enunciado.** No Windows, o comando `open('C:\novo\dados.txt')` não abre o arquivo. Por quê?

**Resolução.** Dentro do texto, a barra invertida seguida de `n` quer dizer quebra de linha.

**Resposta:** **o `\n` virou quebra de linha**. Escreva `'C:/novo/dados.txt'`, ou monte em partes: `Path('C:/novo') / 'dados.txt'`.

### 4. O with trata o erro?
**Enunciado.** O `with` trata o erro que acontece dentro dele?

**Resolução.** Ele garante que o arquivo seja fechado e deixa o erro seguir.

**Resposta:** **não trata: quem trata é o `try`**.

## Ler

### 5. O João torto
**Enunciado.** Apareceu “JoÃ£o” no lugar de “João”. O que houve?

**Resolução.** O arquivo foi gravado em UTF-8 e lido com outra codificação. O dado ainda está inteiro.

**Resposta:** **leia com a codificação certa**, `encoding='utf-8'`. Só não salve o texto torto por cima.

### 6. O arquivo enorme
**Enunciado.** Conte as linhas de um arquivo enorme sem carregar tudo na memória.

**Resolução.** O `for` pega uma linha por vez. O `read()` traria o arquivo inteiro.

**Resposta:** **`sum(1 for linha in arquivo)`**, com o arquivo já aberto num `with`.

### 7. A linha em branco
**Enunciado.** Por que o `print` mostra uma linha em branco entre as linhas lidas de um arquivo?

**Resolução.** Cada linha lida já traz a quebra do fim, e o `print` põe outra.

**Resposta:** **são duas quebras, a da linha e a do `print`**. Use `linha.rstrip('\n')`.

### 8. A vírgula do título
**Enunciado.** Você separou com `linha.split(',')`, e o título “Sagarana, 1ª parte” virou duas colunas. Conserte.

**Resolução.** O `split` corta em toda vírgula. O leitor de CSV entende as aspas em volta do título.

**Resposta:** **use `csv.reader`** para ler, e `csv.writer` para gravar.

## Quando trocar

### 9. O arquivo não basta
**Enunciado.** Quando um arquivo deixa de bastar para guardar os empréstimos?

**Resolução.** Pense em duas pessoas gravando juntas, em mudar uma linha no meio e em regras entre os dados.

**Resposta:** **quando uma dessas três coisas vira rotina**. É hora do banco.
