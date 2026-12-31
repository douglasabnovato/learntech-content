# Onde eu estou?: exercícios resolvidos

Faça numa pasta de teste, e diga onde você está antes de cada comando.

## Pastas e nomes

### 1. Onde fica?
**Enunciado.** Você está em `/home/bia` e roda `cd fotos/../contas`. Onde está?

**Resolução.** Em `/home/bia/contas`: entra em `fotos`, sobe, entra em `contas`.

### 2. Mover ou trocar o nome?
**Enunciado.** O que faz `mv maio contas` se a pasta `contas` **já existe**?

**Resolução.** Põe uma dentro da outra. Se `contas` não existisse, seria uma troca de nome.

```bash
mkdir maio contas
mv maio contas
ls contas
```
```tela
maio
```

### 3. Pasta cheia
**Enunciado.** Por que `rmdir` recusa uma pasta com arquivos?

**Resolução.** De propósito: ele só apaga pasta vazia. É mais seguro que `rm -r`.

## Sinais

### 4. Os três sinais
**Enunciado.** Há `a.txt`, `ab.txt` e `b.txt`. O que cada um acha: `?.txt`, `a*.txt`, `[b]*.txt`?

**Resolução.** Um caractere só; começa com a; começa com b.

```bash
touch a.txt ab.txt b.txt
echo ?.txt
echo a*.txt
echo [b]*.txt
```
```tela
a.txt b.txt
a.txt ab.txt
b.txt
```

### 5. A conta
**Enunciado.** Um turno tem 480 minutos e 2 pausas de 15. Cada peça leva 9 minutos. O que mostra `expr \( 480 - 2 \* 15 \) / 9`, e para que servem as barras invertidas?

**Resolução.** Mostra **50**, as peças que cabem no turno. Sem as barras, o terminal trocaria o `*` pelos nomes dos arquivos e entenderia os parênteses como comando.

```bash
expr \( 480 - 2 \* 15 \) / 9
```
```tela
50
```

## Texto e linhas

### 6. Ache as linhas
**Enunciado.** O arquivo `vendas.txt` tem três linhas: `ana 10`, `bia 7` e `ana 3`. Que comando conta as que têm "ana"?

**Resolução.** O `grep -c`, que dá **2**. O `-c` conta. Sem ele, o `grep` mostra as linhas.

```bash
printf 'ana 10\nbia 7\nana 3\n' > vendas.txt
grep -c ana vendas.txt
```
```tela
2
```

### 7. O espaço
**Enunciado.** Você roda `rm meu arquivo.txt`. O que ele tenta apagar?

**Resolução.** **Dois** arquivos: `meu` e `arquivo.txt`. Se existir um `arquivo.txt`, ele se vai.

### 8. Encadeie
**Enunciado.** Mostre a maior venda do arquivo do exercício 6.

**Resolução.** Foi **10**, da Ana. O `|` entrega a saída de um para o outro: ordena pela segunda coluna, como número, e pega a última linha.

```bash
printf 'ana 10\nbia 7\nana 3\n' > vendas.txt
sort -k2 -n vendas.txt | tail -n 1
```
```tela
ana 10
```
