# O programa e o banco: exercícios resolvidos

O valor vai separado do comando, no lugar de um `?`. O `with banco:` confirma, ou desfaz se der erro.

## O valor separado

### 1. Colar o texto
**Enunciado.** Por que não montar o comando assim: `f"SELECT titulo FROM livro WHERE titulo = '{titulo}'"`?

**Resolução.** Quem digitar `x' OR '1' = '1` muda o comando, e a busca traz todos os livros. Com `?`, é só um título esquisito, que não existe.

**Resposta:** **porque o texto da pessoa viraria parte do comando**.

### 2. A vírgula que falta
**Enunciado.** `execute('SELECT id FROM livro WHERE titulo = ?', ('Iracema'))` reclama que chegaram 7 valores. Por quê?

**Resolução.** Parênteses com um texto só não fazem um grupo. O Python percorre as letras, e Iracema tem 7.

**Resposta:** **falta a vírgula que faz o grupo de um valor**: `('Iracema',)`.

### 3. Nomes no lugar do sinal
**Enunciado.** O comando tem oito `?`, e você já trocou a ordem dos valores duas vezes. O que usar?

**Resolução.** O `sqlite3` aceita nomes: `:titulo` no comando e um dicionário com os valores.

**Resposta:** **marcadores com nome**, como `{'titulo': 'Helena'}`. A ordem deixa de importar.

### 4. O nome da tabela
**Enunciado.** Dá para usar `?` no lugar do nome de uma tabela ou de uma coluna?

**Resolução.** Ele serve só para valores.

**Resposta:** **não dá**. Se a pessoa escolhe a ordem da lista, confira a escolha numa lista fixa de colunas permitidas.

## Confirmar e fechar

### 5. Os dados sumiram
**Enunciado.** O programa fez um `INSERT`, fechou, e os dados sumiram. O que faltou?

**Resolução.** Um `INSERT` abre uma transação. Sem confirmação, ela se perde.

**Resposta:** **faltou confirmar**: ponha a mudança num `with banco:`.

### 6. Fechar sempre
**Enunciado.** Como fechar a conexão mesmo se der erro no meio?

**Resolução.** O `with` da conexão confirma, e não fecha. Existe outro, da `contextlib`, que fecha.

**Resposta:** **`with closing(sqlite3.connect('caderno.db')) as banco:`** por fora, e `with banco:` por dentro.

### 7. Duas juntas
**Enunciado.** Dentro de um só `with banco:`, você insere Lucíola e depois Helena. Helena já existe, e o título não pode se repetir. O que fica gravado?

**Resolução.** O segundo comando dá erro. O `with` desfaz o que ainda não foi confirmado.

**Resposta:** **nenhuma das duas mudanças**: Lucíola também não fica, e a Helena antiga continua lá.

## Outros detalhes

### 8. O nome da coluna
**Enunciado.** Você quer escrever `linha['titulo']`, e não `linha[1]`. O que ligar?

**Resolução.** A conexão tem uma opção que diz como cada linha chega.

**Resposta:** **`banco.row_factory = sqlite3.Row`**, escrito uma vez, antes da consulta.

### 9. O livro que não existe
**Enunciado.** O empréstimo aponta para um livro que não existe, e o SQLite não reclamou. Por quê?

**Resolução.** A conferência da chave estrangeira costuma vir desligada em cada conexão.

**Resposta:** **falta `PRAGMA foreign_keys = ON`**, logo depois de conectar.
