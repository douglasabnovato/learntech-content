# PHP e o banco

> **O que foi testado.** O SQL foi executado no SQLite. O PHP **não foi executado por nós**: foi escrito para o PHP 8.1 ou mais novo, com o [manual oficial](https://www.php.net/manual/pt_BR/book.pdo.php) como fonte.

O aviso está conferido. Falta guardar. O PHP conversa com o banco pelo **PDO**, um jeito só para bancos diferentes: SQLite, MySQL, PostgreSQL.

O desenho das tabelas e o SQL estão em Banco de Dados. A injeção, do nome com apóstrofo até a porta aberta, está em [A Joana D'Arc quebrou o sistema](/disciplinas/linguagem-de-programacao/a-joana-d-arc-quebrou-o-sistema). A mesma conversa, em Python, está no capítulo 4 de Desenvolvimento Rápido em Python.

## A ideia central: preparar, depois preencher

| Método | Use para |
|---|---|
| `new PDO(...)` | conectar |
| `prepare` e `execute` | todo comando com valor de fora |
| `query` | uma consulta fixa, sem valor nenhum |
| `exec` | um comando fixo, sem resposta; devolve quantas linhas mudaram |
| `fetch`, `fetchAll` | receber uma linha, ou todas |
| `lastInsertId` | saber o número da linha criada |

**O valor nunca é colado no comando.** Vai no lugar de um `:nome`, ou de um `?`, na ordem. Escolha um dos dois por comando; com o nome, é mais difícil trocar a ordem sem querer.

## Exemplo completo: a tabela, a gravação e a busca
```sql
CREATE TABLE aviso (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL CHECK (nome <> ''),
  lugar TEXT NOT NULL,
  dia TEXT NOT NULL,
  devolvido INTEGER NOT NULL DEFAULT 0 CHECK (devolvido IN (0, 1))
);
INSERT INTO aviso (nome, lugar, dia) VALUES ('Guarda-chuva azul', 'Praça', '2026-05-10'), ('Chaves', 'Padaria', '2026-05-12');
SELECT nome, devolvido FROM aviso WHERE nome LIKE '%guarda%' ORDER BY dia DESC;
```
```tela
Guarda-chuva azul | 0
```

Conectar, num lugar só:

```php
<?php
declare(strict_types=1);

function conectar(): PDO
{
    return new PDO('sqlite:' . __DIR__ . '/../dados/mural.db', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
}
```

Gravar e procurar:

```php
function gravar(PDO $banco, string $nome, string $lugar, string $dia): int
{
    $comando = $banco->prepare('INSERT INTO aviso (nome, lugar, dia) VALUES (:nome, :lugar, :dia)');
    $comando->execute(['nome' => $nome, 'lugar' => $lugar, 'dia' => $dia]);
    return (int) $banco->lastInsertId();
}

function procurar(PDO $banco, string $texto): array
{
    $literal = strtr($texto, ['!' => '!!', '%' => '!%', '_' => '!_']);
    $comando = $banco->prepare("SELECT id, nome, lugar, dia, devolvido FROM aviso
        WHERE nome LIKE :texto ESCAPE '!' ORDER BY dia DESC LIMIT 50");
    $comando->execute(['texto' => "%$literal%"]);
    return $comando->fetchAll();
}
```

Os sinais `%` das pontas vão **no valor**, e não no comando. Já o `%` e o `_` que a pessoa digita são curingas para o `LIKE`: o `strtr` põe um `!` antes, e o `ESCAPE '!'` avisa o banco.

Mostrar é o `foreach` do [capítulo 5](/disciplinas/desenvolvimento-web-ads/a-pagina-montada-no-servidor), com a data do jeito daqui:

```php
<?php foreach ($avisos as $aviso): ?>
  <li><?= e($aviso['nome']) ?> · <?= (new DateTimeImmutable($aviso['dia']))->format('d/m/Y') ?></li>
<?php endforeach; ?>
```

**Trocar de banco** muda a primeira linha, e às vezes algum SQL:

| Banco | Endereço |
|---|---|
| SQLite | `sqlite:/caminho/mural.db` |
| MySQL | `mysql:host=localhost;dbname=mural;charset=utf8mb4` |
| PostgreSQL | `pgsql:host=localhost;port=5432;dbname=mural` |

**O acento atrapalha.** O `LIKE` do SQLite não faz o que a busca do [capítulo 3](/disciplinas/desenvolvimento-web-ads/a-lista-que-responde) faz:

```sql
SELECT 'Óculos' LIKE '%ÓCULOS%', 'Óculos' LIKE '%oculos%';
```
```tela
1 | 0
```

Guarde uma segunda coluna, `busca`, com o nome **e o lugar** juntos, sem acento e em minúsculas. Trate do mesmo jeito o que a pessoa digita e procure nela: `WHERE busca LIKE :texto ESCAPE '!'`. A função `procurar` acima, só com o nome, ainda não acha "praça" nem "oculos".

## Quando dá errado
Desde o PHP 8, o PDO já avisa com uma exceção. O detalhe vai para o **registro do servidor**. A pessoa recebe uma frase:

```php
try {
    $avisos = procurar(conectar(), $texto);
} catch (PDOException $erro) {
    error_log($erro->getMessage());
    http_response_code(500);
    exit('O mural está fora do ar. Tente daqui a pouco.');
}
```

Mostrar `getMessage()` na tela conta a um estranho o nome das tabelas e o endereço do banco.

## Cuidado com o material
Os scripts da época trazem cinco pontos para corrigir:
- A função `mysql_query`: ela [saiu no PHP 7](https://www.php.net/manual/en/function.mysql-query.php).
- A conexão do MySQL com a porta 5432, que é a [do PostgreSQL](https://www.postgresql.org/docs/current/runtime-config-connection.html).
- A mensagem do erro mostrada na tela, com `getMessage()`. E o script segue sem conexão, até quebrar mais adiante.
- A listagem mostra nome e e-mail **sem tratamento**. O `prepare` protege o banco; quem protege a página é o `e`. Um cuidado não troca o outro.
- A senha comparada dentro do SQL. Senha não se guarda: guarda-se o resultado de `password_hash`, e confere-se com `password_verify`: é o [capítulo 8](/disciplinas/desenvolvimento-web-ads/entrar-e-sair).

## Passo a passo
1. Escreva o SQL e teste direto no banco.
2. Faça uma função para cada tarefa, que recebe o `PDO`.
3. Use `prepare` em tudo o que tem valor.
4. Limite a quantidade de linhas.
5. Trate o erro num lugar só, com uma frase para a pessoa.
6. Guarde a senha fora do código: é o [capítulo 9](/disciplinas/desenvolvimento-web-ads/o-mural-inteiro).

## Para fazer hoje
- [ ] Procurei no meu código um comando SQL montado com texto e troquei por `prepare`.
