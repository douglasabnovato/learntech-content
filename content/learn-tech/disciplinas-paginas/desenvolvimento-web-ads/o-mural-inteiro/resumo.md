# O mural inteiro

> **O que foi testado.** O PHP deste capítulo **não foi executado por nós**. O mesmo mural foi feito também em JavaScript, e essa versão foi testada.

As peças existem: a página, a busca, o formulário e o banco. Agora, juntar, tirar a senha do código e conferir antes de pôr no ar.

## A ideia central: só uma pasta fica à vista

```
mural/
  publico/     ← só esta pasta o servidor mostra
    index.php  procurar e listar
    novo.php   avisar que achou
    entrar.php  sair.php
    cuidar.php aprovar e marcar como devolvido
    api.php    a mesma busca, em JSON
    estilo.css  pagina.js
  src/
    avisos.php   campo, e, conferir, gravar, procurar (só os aprovados, capítulo 8)
    conectar.php  conta.php  sessao.php
  dados/
    mural.db
```

Quem digita `/dados/mural.db` no navegador recebe 404, porque a pasta está fora de `publico`. Se estivesse dentro, levaria o banco inteiro. No servidor de teste do PHP, pode aparecer a página do mural no lugar do 404: o que importa é o banco não vir.

Quando o site cresce, um arquivo só recebe todos os pedidos e os distribui: é [Uma porta só](/disciplinas/linguagem-de-programacao/uma-porta-so).

## Exemplo completo: uma busca, duas saídas
A página e o JSON usam **a mesma função**:

```php
<?php
declare(strict_types=1);
require __DIR__ . '/../src/avisos.php';
require __DIR__ . '/../src/conectar.php';

$texto = campo($_GET, 'q');
$avisos = procurar(conectar(), $texto);

header('Content-Type: application/json; charset=utf-8');
echo json_encode($avisos, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
```

Este é o `api.php`. O `index.php` começa igual e termina com o `foreach` do [capítulo 5](/disciplinas/desenvolvimento-web-ads/a-pagina-montada-no-servidor). O [capítulo 4](/disciplinas/desenvolvimento-web-ads/buscar-sem-recarregar) chama o primeiro (troque lá `/api/avisos` por `/api.php`); quem está sem JavaScript usa o segundo. Uma regra nova entra num lugar só.

A `procurar` que vale aqui é a do [capítulo 8](/disciplinas/desenvolvimento-web-ads/entrar-e-sair), com `aprovado = 1`. Com a do 7, o aviso de um estranho sairia na hora, na página e no JSON.

## A configuração mora fora do código
O que muda de um computador para outro, como endereço e senha do banco, vem do ambiente:

```php
$endereco = getenv('MURAL_BANCO');
if ($endereco === false) {
    throw new RuntimeException('Falta a configuração MURAL_BANCO.');
}
```

Esse trecho vai no começo de `conectar()`, e o `new PDO` passa a receber `$endereco`.

O teste, sugerido pelo guia [12 fatores](https://12factor.net/pt_br/config): **o código poderia ser publicado agora, sem revelar nenhuma senha?** Uma senha que já foi para o repositório precisa ser trocada. Apagar a linha não basta: ela continua no histórico.

## Antes de pôr no ar

| Confira | Como |
|---|---|
| a página sem JavaScript | desligue nas ferramentas do navegador e procure |
| um texto com `<b>` e aspas | aparece como foi digitado |
| um pedido torto | sem campo, com campo demais, com data impossível |
| o banco fora do ar | a frase aparece, o detalhe não |
| tela de 320 px e só teclado | nada sobra, tudo se alcança |
| erros na tela | desligados no servidor: `display_errors=0`, com registro ligado |
| cópia do banco | feita, **e restaurada** uma vez |
| endereço com HTTPS | o sem S leva ao com S |
| cabeçalhos de proteção | os dois abaixo |

Dois cabeçalhos dão uma segunda chance quando algo escapa:

```
X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
```

O [primeiro](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options) impede o navegador de adivinhar o tipo do arquivo. O [segundo](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) só aceita script e estilo do próprio site: um script escrito dentro de um aviso não roda, mesmo que alguém esqueça o `e`.

## Passo a passo
1. Separe as pastas e aponte o servidor para `publico`. No seu computador: `php -S localhost:8000 -t publico`.
2. Passe as funções para `src`, sem HTML dentro.
3. Tire senhas e endereços do código.
4. Faça a lista da tabela acima, item por item.
5. Ponha no ar num endereço de teste.
6. Chame alguém para achar um objeto e avisar outro, sem ajuda.
7. Só então divulgue.

## Para fazer hoje
- [ ] Respondi, para um projeto meu: ele poderia ser publicado agora, sem revelar nenhuma senha?
