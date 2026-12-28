# Entrar e sair

> **O que foi testado.** O SQL foi executado no SQLite. O PHP **não foi executado por nós**: foi escrito para o PHP 8.1 ou mais novo, com o [manual oficial](https://www.php.net/manual/pt_BR/book.session.php) como fonte.

Procurar e avisar, qualquer pessoa pode. Aprovar um aviso ou marcar "devolvido", só quem cuida do mural. Agora o site precisa saber **quem é**.

Para aprovar, a tabela do [capítulo 7](/disciplinas/desenvolvimento-web-ads/php-e-o-banco) ganha uma coluna, e todo aviso nasce escondido: `ALTER TABLE aviso ADD COLUMN aprovado INTEGER NOT NULL DEFAULT 0 CHECK (aprovado IN (0, 1));`. Em `procurar`, a condição passa a ser `WHERE aprovado = 1 AND nome LIKE :texto ESCAPE '!'`. Sem isso, o aviso de um estranho aparece na hora.

Por que a senha não se guarda, e o que é o sal, está em [A Joana D'Arc quebrou o sistema](/disciplinas/linguagem-de-programacao/a-joana-d-arc-quebrou-o-sistema). Aqui, o login inteiro.

## A ideia central: a senha uma vez, o crachá em cada pedido

| Momento | O que acontece |
|---|---|
| cadastro | o servidor guarda o **resumo** da senha |
| entrada | refaz o resumo, compara e entrega um crachá novo |
| cada pedido | o navegador mostra o crachá, e o servidor confere |
| saída | o servidor rasga o crachá |

O crachá é o **número da sessão**, num cookie. Quem o copia entra sem senha. Por isso ele é sorteado, viaja só por HTTPS e **muda na hora da entrada**.

## Exemplo completo: quem cuida do mural

```sql
CREATE TABLE pessoa (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  senha_resumo TEXT NOT NULL
);
```

**Cadastrar e conferir**, em `src/conta.php`:

```php
<?php
declare(strict_types=1);

function cadastrar(PDO $banco, string $email, string $senha): int
{
    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        throw new InvalidArgumentException('Confira o e-mail.');
    }
    if (mb_strlen($senha) < 15 || strlen($senha) > 72) {
        throw new InvalidArgumentException('Use uma frase de 15 a 72 letras. Letra com acento conta por duas.');
    }
    $comando = $banco->prepare('INSERT INTO pessoa (email, senha_resumo) VALUES (:email, :resumo)');
    try {
        $comando->execute(['email' => $email, 'resumo' => password_hash($senha, PASSWORD_DEFAULT)]);
    } catch (PDOException $falha) {
        if ($falha->getCode() !== '23000') { // 23000: o banco recusou por uma regra, aqui o e-mail único
            throw $falha;
        }
        throw new InvalidArgumentException('Não deu para criar a conta com esses dados.');
    }
    return (int) $banco->lastInsertId();
}

function entrar(PDO $banco, string $email, string $senha): ?int
{
    $comando = $banco->prepare('SELECT id, senha_resumo FROM pessoa WHERE email = :email');
    $comando->execute(['email' => $email]);
    $pessoa = $comando->fetch();
    if ($pessoa === false) {
        password_hash('ninguém', PASSWORD_DEFAULT); // gasta um tempo parecido
        return null;
    }
    return password_verify($senha, $pessoa['senha_resumo']) ? (int) $pessoa['id'] : null;
}
```

**A sessão**, em `src/sessao.php`:

```php
<?php
declare(strict_types=1);

function abrirSessao(): void
{
    session_start([
        'use_strict_mode' => true,
        'cookie_httponly' => true,
        'cookie_samesite' => 'Lax',
        'cookie_secure' => getenv('MURAL_LOCAL') === false,
    ]);
    $_SESSION['codigo'] ??= bin2hex(random_bytes(32));
}

function codigoCerto(array $dados): bool
{
    $veio = $dados['codigo'] ?? '';
    return is_string($veio) && hash_equals($_SESSION['codigo'], $veio);
}

function exigirPessoa(): int
{
    $parada = time() - ($_SESSION['visto'] ?? 0);   // segundos desde o último pedido
    if (!isset($_SESSION['pessoa']) || $parada > 1800) {
        unset($_SESSION['pessoa']);
        header('Location: entrar.php', true, 303);
        exit;
    }
    $_SESSION['visto'] = time();
    return $_SESSION['pessoa'];
}
```

**Entrar**, em `publico/entrar.php`:

```php
<?php
declare(strict_types=1);
require __DIR__ . '/../src/avisos.php';
require __DIR__ . '/../src/conectar.php';
require __DIR__ . '/../src/conta.php';
require __DIR__ . '/../src/sessao.php';

abrirSessao();
$email = campo($_POST, 'email');
$erro = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!codigoCerto($_POST)) {
        $erro = 'A página ficou aberta tempo demais. Tente de novo.';
    } else {
        $senha = $_POST['senha'] ?? '';
        $pessoa = is_string($senha) ? entrar(conectar(), $email, $senha) : null;
        if ($pessoa !== null) {
            session_regenerate_id(true);
            $_SESSION['pessoa'] = $pessoa;
            $_SESSION['visto'] = time();
            $_SESSION['codigo'] = bin2hex(random_bytes(32));
            header('Location: cuidar.php', true, 303);
            exit;
        }
        $erro = 'E-mail ou senha não conferem. Tente de novo.';
    }
    http_response_code(422);
}
?>
<form method="post">
  <input type="hidden" name="codigo" value="<?= e($_SESSION['codigo']) ?>">
  <p role="alert"><?= e($erro) ?></p>
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" autocomplete="username" required value="<?= e($email) ?>">
  <label for="senha">Senha</label>
  <input id="senha" name="senha" type="password" autocomplete="current-password" required>
  <button>Entrar</button>
</form>
```

**Sair**, em `publico/sair.php`. É um botão num formulário, com o mesmo `codigo`:

```php
<?php
declare(strict_types=1);
require __DIR__ . '/../src/sessao.php';

abrirSessao();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && codigoCerto($_POST)) {
    $_SESSION = [];
    $cookie = session_get_cookie_params();
    unset($cookie['lifetime']); // setcookie usa expires
    setcookie(session_name(), '', ['expires' => 1] + $cookie);
    session_destroy();
    header('Location: index.php', true, 303);
    exit;
}
http_response_code(422);
exit('Não deu para sair. Volte, recarregue a página e tente de novo.');
```

Cada página de quem cuida começa com `abrirSessao();` e `$quem = exigirPessoa();`.

Aqui, **só tem conta quem cuida do mural**, e por isso estar logado basta. Não publique uma página de cadastro: crie as contas você. Se um dia os visitantes tiverem conta, guarde também o papel de cada pessoa e confira-o em cada ação.

**Fechar uma conta** pede mais um passo: apagar a linha não derruba quem já entrou. Em cada pedido, confira no banco se a conta ainda existe: `SELECT 1 FROM pessoa WHERE id = :id`. A `exigirPessoa` já encerra quem ficou meia hora parado; o tempo é escolha nossa.

## O que cada linha evita

| Linha | Sem ela |
|---|---|
| `password_hash` | quem copia o banco lê as senhas |
| `strlen` até 72 | o resumo comum só olha os primeiros 72 bytes: o resto da frase não contaria |
| `session_regenerate_id(true)` | alguém planta um crachá antes, e ele passa a valer |
| `use_strict_mode` | o servidor aceita um número inventado |
| `codigo` novo na entrada | quem viu o código antes do login continua com um que vale |
| `session_get_cookie_params` na saída | o cookie é apagado com outro caminho ou domínio, e o antigo fica |
| `cookie_httponly` | um script na página lê o crachá |
| `cookie_secure` | o crachá viaja sem cifra |
| `codigo` e `hash_equals` | outro site manda formulários em nome da pessoa |
| uma mensagem só para os dois erros | um estranho descobre quem tem conta |

`MURAL_LOCAL` só existe no seu computador, onde não há HTTPS.

## Cuidado com o material
Os scripts do curso procuram a pessoa com `login = … And password = …`. A versão com `prepare` acaba com a injeção, mas ainda **compara a senha guardada como foi digitada**. São dois problemas, e o `prepare` só resolve um.

## Passo a passo
1. Pergunte se o login é mesmo preciso. O que não tem conta não vaza conta.
2. Crie a tabela, com o e-mail único.
3. Escreva `cadastrar` e `entrar`, e teste sem página.
4. Abra a sessão com as quatro opções.
5. Troque o número da sessão na entrada.
6. Ponha o `codigo` em todo formulário que muda algo.
7. Limite as tentativas, por conta e por endereço de rede (IP).
8. Se puder usar um login pronto e mantido, use.

## Para fazer hoje
- [ ] Conferi, num sistema meu, como a senha está guardada.
