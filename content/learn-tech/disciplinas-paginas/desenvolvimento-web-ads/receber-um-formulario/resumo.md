# Receber um formulário

> **O que foi testado.** O PHP deste capítulo **não foi executado por nós**. Ele foi escrito para o PHP 8.1 ou mais novo, com o [manual oficial](https://www.php.net/manual/pt_BR/) como fonte.

Alguém achou umas chaves e quer avisar. O formulário sai do navegador, onde **a pessoa manda**, e chega ao servidor, onde **você** manda.

## A ideia central: GET pergunta, POST muda

| \ | GET | POST |
|---|---|---|
| Serve para | procurar, abrir | gravar, apagar |
| Os dados vão | no endereço | no corpo do pedido |
| Dá para mandar o link | sim | não |
| Recarregar | repete a pergunta, sem dano | pode gravar de novo |
| No PHP | `$_GET` | `$_POST` |

Por que apagar nunca pode ser um link está em [O link que apaga](/disciplinas/linguagem-de-programacao/o-link-que-apaga).

O POST **não esconde** nada: quem abre a aba Rede lê tudo. O que protege no caminho é o HTTPS.

## Exemplo completo: o aviso novo
```html
<form action="novo.php" method="post">
  <label for="nome">O que você achou?</label>
  <input id="nome" name="nome" required maxlength="80">
  <label for="lugar">Onde achou?</label>
  <input id="lugar" name="lugar" required maxlength="80">
  <label for="dia">Em que dia?</label>
  <input id="dia" name="dia" type="date" required>
  <button>Avisar</button>
</form>
```

O `name` é a chave do outro lado. O `required` ajuda quem preenche, mas qualquer programa pode mandar o pedido sem passar pelo formulário. O servidor confere **de novo**:

```php
<?php
declare(strict_types=1);

function campo(array $dados, string $nome): string
{
    $valor = $dados[$nome] ?? '';
    if (!is_string($valor) || !mb_check_encoding($valor, 'UTF-8') || str_contains($valor, "\0")) {
        return '';
    }
    return trim($valor);
}

function conferir(string $nome, string $lugar, string $dia): array
{
    $erros = [];
    if ($nome === '') {
        $erros['nome'] = 'Escreva o que você achou.';
    } elseif (mb_strlen($nome) > 80) {
        $erros['nome'] = 'Use um nome mais curto.';
    }
    if ($lugar === '' || mb_strlen($lugar) > 80) {
        $erros['lugar'] = 'Diga onde achou, em até 80 letras.';
    }
    $data = DateTimeImmutable::createFromFormat('!Y-m-d', $dia);
    if ($data === false || $data->format('Y-m-d') !== $dia) {
        $erros['dia'] = 'Escolha o dia no calendário.';
    } elseif ($data > new DateTimeImmutable('today')) {
        $erros['dia'] = 'Esse dia ainda não chegou.';
    }
    return $erros;
}

$nome = campo($_POST, 'nome');
$lugar = campo($_POST, 'lugar');
$dia = campo($_POST, 'dia');
$erros = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $erros = conferir($nome, $lugar, $dia);
    if ($erros === []) {
        // gravar: é o próximo capítulo
        header('Location: index.php?aviso=gravado', true, 303);
        exit;
    }
    http_response_code(422);
}
```

Repare em seis escolhas:
- **`campo`** aceita só texto bem formado. Um pedido com `nome[]=x` manda uma lista, e o `trim` quebraria. E uma letra mal codificada, gravada, derrubaria depois a busca em JSON de todo mundo.
- **A data é lida e escrita de volta.** "2026-02-31" vira 3 de março, a comparação falha, e o erro aparece.
- **`mb_strlen` conta letras.** O `strlen` conta bytes, e "Praça" daria 6. Ele e o `mb_check_encoding` vêm da extensão `mbstring`, que precisa estar ligada no servidor.
- **Os erros se juntam.** O script do curso para no primeiro, e a pessoa conserta um campo por vez.
- **303 depois de gravar.** O navegador vai para o mural, e recarregar não grava de novo.
- **`exit` depois do `header`.** Sem ele, o resto do arquivo continua a rodar.

Se houver erro, a página volta com o que a pessoa digitou e a mensagem ao lado:

```php
<input id="nome" name="nome" value="<?= e($nome) ?>" aria-describedby="erro-nome">
<p id="erro-nome"><?= e($erros['nome'] ?? '') ?></p>
```

O `e` é o do [capítulo 5](/disciplinas/desenvolvimento-web-ads/a-pagina-montada-no-servidor). Ele vale também dentro do `value`: umas aspas digitadas fechariam o atributo.

## Cuidado com o material
O texto da disciplina diz que o `method`, quando falta, vale POST. É o contrário: [o padrão é GET](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form). Um formulário de senha sem `method` mandaria a senha **no endereço**, e ela ficaria no histórico. Escreva sempre.

O teste de e-mail do material procura o `@` com `stripos` e nega o resultado com `!`. A posição 0 também conta como falsa, e um texto como `a@.` passa. Use o teste pronto:

```php
$email = filter_var(campo($_POST, 'email'), FILTER_VALIDATE_EMAIL);
```

Ele devolve `false` quando o formato não serve. Saber se o endereço **existe**, só mandando uma mensagem.

O material também apresenta o `$_REQUEST`, que mistura GET, POST e, conforme a configuração, cookies. Evite: não se sabe de onde o valor veio.

## Passo a passo
1. Decida: pergunta (GET) ou muda (POST)?
2. Escreva o `method`, e um `name` em cada campo.
3. No servidor, leia só os campos que você espera.
4. Confira tipo, tamanho e sentido, e junte os erros.
5. Com erro: 422, a mensagem e o que foi digitado.
6. Sem erro: grave e mande para outra página, com 303.
7. Mande um pedido torto, sem o formulário, e veja se o servidor aguenta.

## Para fazer hoje
- [ ] Conferi se todo formulário meu tem `method`, e se todo campo tem `name`.
