# A Joana D'Arc quebrou o sistema

Um cadastro funcionou por meses. Um dia, alguém chamado Joana D'Arc tentou se cadastrar, e deu erro. A culpa não é do nome. O programa montava a pergunta ao banco **colando textos**, e o apóstrofo fechou o texto antes da hora.

> **Sobre os trechos em PHP:** foram conferidos na leitura e no manual, e não executados. O programa em JavaScript, inteiro no fim da página, faz o mesmo e foi testado.

**Antes de começar:** `SELECT`, `INSERT` e `WHERE` estão em [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql).

## A ideia central: pergunta de um lado, dados do outro
Veja a consulta colada:

```php
$query = "select * from pessoa where nome = '" . $nome . "'";
```

Com `Ana`, o banco recebe `nome = 'Ana'`. Com `Joana D'Arc`, recebe `nome = 'Joana D'Arc'`: o texto acaba em `D`, e sobra `Arc'`, que não quer dizer nada.

O banco não sabe qual parte você escreveu e qual a pessoa digitou. **Para ele, tudo é comando.** A cura é mandar as duas coisas separadas:

```php
$consulta = $pdo->prepare("select * from pessoa where nome = ?");
$consulta->execute([$nome]);
```

O `?` marca o lugar. O banco entende a pergunta primeiro e recebe o valor depois. O que vier ali é sempre **um valor**, com apóstrofo ou sem.

## Exemplo completo: do nome quebrado à porta aberta
**1. O erro honesto.** No nosso banco de estudo, com três pessoas:

| Digitado | Consulta colada | Com `?` |
|---|---|---|
| `Ana` | Ana | Ana |
| `Joana D'Arc` | erro de SQL | Joana D'Arc |

**2. A mesma falha, de propósito.** Se um apóstrofo sai do texto, o que vem depois é lido como comando. Alguém digita isto no campo do nome:

```
' OR '1'='1
```

A consulta colada fica `nome = '' OR '1'='1'`. A segunda parte é sempre verdadeira, e o banco devolve **as três pessoas**. Com o `?`, ele procura alguém com esse nome estranho e não acha ninguém.

Isso se chama **injeção de SQL**. Experimente só em bancos seus: testar em sistemas de outros, sem autorização, pode ser crime.

**3. Por que não só trocar o apóstrofo?** Porque é preciso lembrar em todos os lugares, e nem todo valor fica entre aspas. Em `where id = ` + valor, nem é preciso apóstrofo. O `?` resolve todos os casos de **valor**.

**4. O que o `?` não faz.** Ele não serve para nome de tabela nem de coluna. Para ordenar por uma coluna escolhida na tela, compare com uma lista sua:

```js
const COLUNAS = { nome: "nome", cadastro: "id" };
const coluna = Object.hasOwn(COLUNAS, pedido) ? COLUNAS[pedido] : "nome";
```

O texto da pessoa nunca entra na consulta. Ele só escolhe um dos seus.

## A senha
As aulas mostravam `base64` e `SHA1`. Nenhum serve para guardar senha, por motivos diferentes.

| Forma | O que é | Serve para senha? |
|---|---|---|
| texto puro | a própria senha | não: quem vê o banco tem todas |
| `base64` | outra escrita do mesmo texto | não: qualquer um desfaz |
| SHA-1 | resumo sem volta, **rápido** | não: placas de vídeo testam uma quantidade enorme de palpites por segundo, e senhas iguais dão resumos iguais |
| bcrypt, scrypt, Argon2 | resumo **lento de propósito**, com sal | sim |

O **sal** é um valor sorteado para cada pessoa e guardado junto. Com ele, duas pessoas com a mesma senha têm resumos diferentes.

Em PHP, são duas funções. O sal [já vem junto](https://www.php.net/manual/en/function.password-hash.php):

```php
$guardar = password_hash($senha, PASSWORD_DEFAULT);
if (password_verify($senha, $guardar)) { /* entrou */ }
```

Para entrar, ninguém "descobre" a senha guardada. O programa refaz o resumo com o que foi digitado e compara.

## Código antigo
Muitos exemplos na internet ainda usam `mysql_connect` e `mysql_query`. Eles [**não existem mais** desde o PHP 7](https://www.php.net/manual/en/function.mysql-connect.php). Se achar isso num tutorial, procure outro: ele também deve colar textos na consulta. Hoje se usa PDO ou MySQLi.

Outro costume antigo é mostrar o erro do banco na tela. Ele ajuda quem programa e também quem ataca. Grave no registro e mostre "não deu certo, tente de novo".

## O programa inteiro, para copiar
Roda no Node 22.13 ou mais novo, sem instalar nada. O banco fica só na memória e some no fim. Salve como `pessoas.mjs`.

```js
// Buscar e entrar: a consulta colada e a consulta com lugar marcado.
import { DatabaseSync } from "node:sqlite";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function criarBanco() {
  const banco = new DatabaseSync(":memory:");
  banco.exec("CREATE TABLE pessoa (id INTEGER PRIMARY KEY, nome TEXT NOT NULL UNIQUE, senha TEXT NOT NULL)");
  return banco;
}

export const buscarColando = (banco, nome) => banco.prepare("SELECT nome FROM pessoa WHERE nome = '" + nome + "'").all().map((p) => p.nome);
export const buscar = (banco, nome) => banco.prepare("SELECT nome FROM pessoa WHERE nome = ?").all(nome).map((p) => p.nome);

export function guardarSenha(senha) {
  const sal = randomBytes(16);
  return `${sal.toString("hex")}:${scryptSync(senha, sal, 32).toString("hex")}`;
}
export function conferirSenha(senha, guardada) {
  const [sal, resumo] = guardada.split(":").map((t) => Buffer.from(t, "hex"));
  return timingSafeEqual(scryptSync(senha, sal, 32), resumo);
}

export const cadastrar = (banco, nome, senha) => banco.prepare("INSERT INTO pessoa (nome, senha) VALUES (?, ?)").run(nome, guardarSenha(senha));
export function entrar(banco, nome, senha) {
  const pessoa = banco.prepare("SELECT senha FROM pessoa WHERE nome = ?").get(nome);
  return pessoa ? conferirSenha(senha, pessoa.senha) : false;
}
```

Para experimentar, salve este outro como `experimente.mjs`, na mesma pasta:

```js
import { buscar, buscarColando, cadastrar, criarBanco } from "./pessoas.mjs";
const banco = criarBanco();
for (const nome of ["Ana", "Bruno", "Joana D'Arc"]) cadastrar(banco, nome, "senha123");
for (const nome of ["Joana D'Arc", "' OR '1'='1"]) {
  let colada;
  try { colada = buscarColando(banco, nome).length; } catch { colada = "erro"; }
  console.log(nome, "| colada:", colada, "| com ?:", buscar(banco, nome).length);
}
```

E rode, num terminal do Linux, do Mac ou no Git Bash:

```bash
node --no-warnings experimente.mjs
```

```tela
Joana D'Arc | colada: erro | com ?: 1
' OR '1'='1 | colada: 3 | com ?: 0
```

## Passo a passo
1. Procure no código toda consulta montada com `.` ou `+`.
2. Troque cada valor por `?`.
3. Nome de coluna vindo da tela: use uma lista sua.
4. Teste com `D'Arc`, com `' OR '1'='1` e com o campo vazio.
5. Senha: `password_hash` ao guardar, `password_verify` ao entrar.
6. O usuário do banco que o site usa só pode fazer o que o site precisa. Nunca o administrador.

## Para fazer hoje
Cadastre alguém chamado D'Ávila num sistema seu. Se der erro, você achou uma consulta colada.
