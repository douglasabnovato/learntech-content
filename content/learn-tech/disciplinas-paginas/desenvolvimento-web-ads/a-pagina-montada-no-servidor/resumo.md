# A página montada no servidor

> **O que foi testado.** O PHP deste capítulo **não foi executado por nós**. Ele foi escrito para o PHP 8.1 ou mais novo, com o [manual oficial](https://www.php.net/manual/pt_BR/) como fonte.

O **PHP** é uma linguagem que nasceu dentro das páginas: você escreve HTML e abre um pedaço de programa no meio. O servidor executa, e o navegador recebe só o resultado.

## A ideia central: o programa some antes de chegar

O arquivo no servidor:

```php
<p>Hoje há <?= 2 + 1 ?> avisos.</p>
```

O que o navegador recebe:

```html
<p>Hoje há 3 avisos.</p>
```

| Escreva | Para |
|---|---|
| `<?php … ?>` | executar |
| `<?= valor ?>` | mostrar |
| só `<?php`, sem fechar | um arquivo que é todo programa |

## A linguagem, para quem vem do JavaScript

| \ | JavaScript | PHP |
|---|---|---|
| variável | `const nome = 'Ana'` | `$nome = 'Ana';` |
| juntar textos | `'Oi, ' + nome` | `'Oi, ' . $nome` |
| variável dentro do texto | `` `Oi, ${nome}` `` | `"Oi, $nome"`, só com aspas **duplas** |
| lista | `['a', 'b']` | `['a', 'b']` |
| nome e valor | `{ lugar: 'Praça' }` | `['lugar' => 'Praça']` |
| tamanho | `lista.length` | `count($lista)` |
| percorrer | `for (const a of lista)` | `foreach ($lista as $a)` |
| se faltar | `x ?? 'nada'` | `$x ?? 'nada'` |

Esquecer o ponto e vírgula é erro; só antes do `?>` ele é dispensado. E o `+` só soma: juntar é com ponto.

## Exemplo completo: a lista do mural
```php
<?php
declare(strict_types=1);

$avisos = [
    ['nome' => 'Guarda-chuva azul', 'lugar' => 'Praça', 'devolvido' => false],
    ['nome' => 'Caderno <b>azul</b>', 'lugar' => 'Escola', 'devolvido' => true],
];

function e(string $texto): string
{
    return htmlspecialchars($texto, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
?>
<h1>Achados e perdidos</h1>
<?php if (count($avisos) === 0): ?>
  <p>O mural está vazio.</p>
<?php else: ?>
  <ul>
  <?php foreach ($avisos as $aviso): ?>
    <li><?= e($aviso['nome']) ?> · <?= $aviso['devolvido'] ? 'Devolvido' : 'Esperando o dono' ?></li>
  <?php endforeach; ?>
  </ul>
<?php endif; ?>
```

A função `e` é a mais importante da página. O nome do segundo aviso traz uma etiqueta. Sem o tratamento, o `<b>` valeria; e, no lugar dele, poderia vir um programa. A [`htmlspecialchars`](https://www.php.net/manual/en/function.htmlspecialchars.php) troca `<` por `&lt;`, e o visitante vê o que foi digitado.

A regra: **tudo o que não foi você que escreveu passa pelo `e` na hora de mostrar.** Guarde o texto como veio, e trate na saída.

O `e` serve para texto entre etiquetas e para atributo **entre aspas**. Ele não basta dentro de `<script>`, nem num `href` com endereço de estranho: `javascript:` passaria.

## O vetor do PHP faz dois papéis
Ele é lista e é "nome e valor", às vezes ao mesmo tempo:

| Quero | Escreva |
|---|---|
| pôr no fim | `$lugares[] = 'Escola';` |
| trocar ou criar pelo nome | `$aviso['lugar'] = 'Escola';` |
| tirar | `unset($lugares[1]);` |
| ver tudo, enquanto testa | `print_r($lugares);` |
| vetor dentro de vetor | `$avisos[0]['nome']` |

O `unset` tira o item, mas **não renumera**: sobram as posições 0 e 2. Para renumerar, `array_values($lugares)`. O `array_splice($lugares, 1, 1)` tira e já renumera. E pôr vazio, com `$lugares[1] = '';`, não tira nada: o tamanho continua o mesmo.

## Decidir e repetir
Existem `if`, `elseif`, `else`, `while`, `do … while`, `for`, `foreach` e `switch`. O `switch` tem uma armadilha:

```php
switch ($situacao) {
    case 'novo':
        echo 'Esperando o dono. ';
    case 'devolvido':
        echo 'Devolvido.';
        break;
}
```

Com um aviso novo, saem **as duas** frases: falta o `break`. O PHP 8 tem o [`match`](https://www.php.net/manual/en/control-structures.match.php), que não escorrega, compara com `===` e devolve um valor:

```php
$texto = match ($situacao) {
    'novo' => 'Esperando o dono',
    'devolvido' => 'Devolvido',
    default => 'Sem informação',
};
```

## Cuidado com o material
Um dos scripts do curso traz `$var1 == 2;`, com dois sinais. Isso **compara** e joga a resposta fora: a variável continua sem valor.

| Sinal | Faz |
|---|---|
| `=` | guarda |
| `==` | compara, convertendo |
| `===` | compara valor e tipo. Use este |

## Passo a passo: para experimentar
1. Instale o PHP pela página oficial, ou peça a quem cuida do computador.
2. Na pasta do projeto, abra o servidor de teste:

```bash
php -S localhost:8000
```

3. Abra `http://localhost:8000` no navegador.
4. Use "ver código-fonte": não deve haver nenhum `<?php`.
5. Só no seu computador. O [manual](https://www.php.net/manual/en/features.commandline.webserver.php) avisa que esse servidor não é para a internet.

## Para fazer hoje
- [ ] Procurei num código meu um texto de outra pessoa mostrado sem tratamento.
