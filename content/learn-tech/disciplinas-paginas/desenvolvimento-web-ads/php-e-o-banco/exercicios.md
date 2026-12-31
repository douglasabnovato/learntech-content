# PHP e o banco: exercícios resolvidos

O valor nunca é colado no comando. O SQL foi executado no SQLite; o PHP não foi executado por nós.

## O texto de fora

### 1. A busca estranha
**Enunciado.** O comando é `SELECT nome FROM aviso WHERE nome = '…'`, e alguém procura por `x' OR '1'='1`. O que acontece se o texto for colado entre as aspas? E com `prepare`?

**Resolução.** Colado, as aspas fecham o texto e o resto vira comando. Com `prepare`, o texto é só um valor.

**Resposta:** **colado, vêm todos os avisos; com `prepare`, nenhum**, porque ninguém tem esse nome.

### 2. O sinal de porcento
**Enunciado.** A busca por `%` trouxe todos os avisos, mesmo com `prepare`. É injeção?

**Resolução.** O comando continuou o mesmo. Mas, no `LIKE`, o `%` quer dizer “qualquer coisa”.

**Resposta:** **não é injeção, é curinga**. Ponha um sinal antes e avise o banco: `LIKE '%!%%' ESCAPE '!'`. Trate igual o `_` e o próprio `!`.

### 3. A coluna escolhida
**Enunciado.** A pessoa escolhe por qual coluna ordenar. Dá para usar `ORDER BY :coluna`?

**Resolução.** O lugar marcado só recebe valores, e não nomes de coluna.

**Resposta:** **não dá**. Use uma lista sua de colunas permitidas e, se o pedido não estiver nela, ordene pelo dia.

## O que voltou

### 4. Deu certo?
**Enunciado.** Você mandou marcar o aviso 7 como devolvido, com `WHERE id = 7 AND devolvido = 0`. Como saber se deu certo?

**Resolução.** O `rowCount()` conta as linhas que mudaram.

**Resposta:** **se for 1, deu certo**. Se for 0, o aviso não existe ou já estava devolvido.

### 5. Zero não é falso
**Enunciado.** O código diz `if ($banco->exec(...))` e acusou falha num comando que funcionou. Por quê?

**Resolução.** O `exec` devolve quantas linhas mudaram. Nenhuma linha mudou.

**Resposta:** **devolveu 0, que parece falso**. Compare com `=== false`.

### 6. O nome vazio
**Enunciado.** O formulário recusa nome vazio, e mesmo assim apareceu um aviso sem nome. Como?

**Resolução.** Outro programa gravou direto na tabela, sem passar pelo formulário.

**Resposta:** **faltava a regra no banco**: `NOT NULL CHECK (nome <> '')`. Só o `CHECK` deixaria passar o `NULL`.

## A conexão

### 7. Os dois, ou nenhum
**Enunciado.** Gravar o aviso e registrar a visita precisam valer juntos. Como fazer no PDO?

**Resolução.** Se o segundo falhar, o primeiro tem de ser desfeito.

**Resposta:** **com uma transação**: `beginTransaction()`, os dois comandos e `commit()`. Se der erro, `rollBack()`.

### 8. A conexão que fica
**Enunciado.** A conexão persistente fica guardada para o próximo pedido e poupa tempo. Você começaria com ela?

**Resolução.** Uma transação esquecida aberta pode sobrar para outra pessoa.

**Resposta:** **não: comece sem**. Só mude se a medida mostrar que a conexão é o que demora.

### 9. Fechar
**Enunciado.** Você precisa fechar a conexão do PDO no fim da página?

**Resolução.** O PHP fecha quando a página termina. Para fechar antes, nada pode estar usando a conexão.

**Resposta:** **não precisa**. Para fechar antes, `$comando = null; $banco = null;`, porque o comando também a segura.
