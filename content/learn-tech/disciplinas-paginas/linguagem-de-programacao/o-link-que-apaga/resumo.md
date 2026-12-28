# O link que apaga

Uma agenda feita em aula tinha, ao lado de cada contato, um link "Remover". Funcionava. Só que robôs de busca seguem **todos** os links de uma página. O primeiro que passasse por ali esvaziaria a agenda, sem má intenção nenhuma.

> **Sobre os trechos em PHP:** foram conferidos na leitura e no manual, e não executados. O programa em JavaScript, inteiro no fim da página, faz o mesmo e foi testado.

**Antes de começar:** pedido, resposta e códigos estão em [Node.js e APIs](/fundamentos-da-web/nodejs-e-apis).

## A ideia central: ler não muda nada
Um pedido `GET` é uma **leitura**. A [regra da web, em inglês,](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1) diz que ler não altera nada no servidor. Por isso o navegador pode repetir, um robô pode seguir e o histórico pode guardar.

| Para | Use | Na página |
|---|---|---|
| ver uma lista, abrir, buscar | `GET` | link ou formulário de busca |
| incluir, mudar, remover, enviar | `POST` | botão dentro de um formulário |

Pergunta para decidir: **se um robô fizer isto mil vezes, alguém se prejudica?** Se sim, é `POST`.

## Exemplo completo: a agenda
**1. Ver o problema.** Na agenda antiga, cada contato vinha assim:

```html
<li>Ana <a href="/remover?id=1">Remover</a></li>
```

No teste, um robô de poucas linhas lê a página e segue cada link. A agenda começa com três contatos e termina com **zero**.

**2. Trocar o link por um botão.**

```html
<form method="post" action="/remover">
  <input type="hidden" name="id" value="1">
  <button>Remover Ana</button>
</form>
```

O mesmo robô passa, e os três continuam lá. O botão diz o nome, e quem ouve a página sabe o que vai remover.

**3. Recusar no servidor.** Mudar a página não basta: alguém pode digitar o endereço. Com `GET`, `/remover` responde **405**, "método não aceito".

**4. Mandar de volta.** Depois de incluir, o servidor não mostra a lista. Ele responde **303**, "veja em /". O navegador abre a lista com `GET`. Se a pessoa apertar F5, só a leitura se repete. Sem isso, F5 inclui o contato de novo.

## O nome que virou código
Outro ponto da agenda antiga: ela escrevia o nome direto na página. Num trecho nosso, o mesmo defeito fica assim:

```php
<li><?= $pessoa->nome ?></li>
```

Se alguém cadastra `<b>Ana</b>`, a tela mostra **Ana** em negrito. Parece bobo. Mas, se dá para mandar uma etiqueta, dá para mandar um `<script>`, que roda no navegador de **quem abre a lista**. O nome dessa falha é **XSS**.

A cura é trocar os caracteres especiais na hora de mostrar:

```php
<li><?= htmlspecialchars($pessoa->nome) ?></li>
```

`<b>` vira `&lt;b&gt;`, e a tela mostra o texto como foi digitado.

> Guarde o que a pessoa digitou. Troque os caracteres **ao mostrar**. O mesmo nome vai para a página, para uma planilha e para um e-mail, e cada lugar tem suas próprias regras.

## Dois ao mesmo tempo
A agenda ficava num arquivo. Cada pedido lia tudo, mudava e gravava tudo. Veja o que acontece com dois pedidos juntos:

| Pedido de Ana | Pedido de Bruno | No arquivo |
|---|---|---|
| lê: vazio | | vazio |
| | lê: vazio | vazio |
| grava: Ana | | Ana |
| | grava: Bruno | **Bruno** |

O contato de Ana sumiu, e as duas pessoas viram "incluído com sucesso". Travar só a gravação não resolve, porque o erro nasceu na leitura. É preciso travar do começo ao fim, ou usar um banco de dados, que é feito para isso.

Outro cuidado: o arquivo era lido com `unserialize`. O [manual do PHP, em inglês,](https://www.php.net/manual/en/function.unserialize.php) avisa para **nunca** usar essa função com dados que vêm de fora, porque eles podem fazer código rodar. Para trocar dados, use JSON.

## Passo a passo
1. Liste o que a página faz. Marque o que **muda** algo.
2. O que muda vira formulário com `POST`.
3. No servidor, recuse outro método com 405.
4. Depois de mudar, responda 303 para uma página de leitura.
5. Confira os dados no servidor, mesmo que o formulário já confira.
6. Troque os caracteres especiais em tudo o que veio de uma pessoa.

Com login, falta mais um passo: outro site pode ter um formulário que envia para o seu, usando a sessão aberta de quem visita. A proteção é um código secreto em cada formulário. O [Laravel](https://laravel.com/docs/12.x/csrf) e outras ferramentas já trazem isso, com o nome de **proteção CSRF**.

## O programa inteiro, para copiar
Roda no Node 22 ou mais novo, sem instalar nada. Salve como `agenda.mjs`.

```js
// Uma agenda em HTTP puro, escrita agora. "antiga: true" imita os enganos do exemplo da aula.
import http from "node:http";

export const escapar = (t) => String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");

export function criarAgenda({ antiga = false } = {}) {
  const contatos = new Map();
  let proximo = 1;
  const mostrar = antiga ? String : escapar;
  const incluir = (nome) => { if (nome?.trim()) contatos.set(proximo++, nome.trim()); };
  const linha = ([id, nome]) => antiga
    ? `<li>${mostrar(nome)} <a href="/remover?id=${id}">Remover</a></li>`
    : `<li>${mostrar(nome)} <form method="post" action="/remover"><input type="hidden" name="id" value="${id}"><button>Remover ${mostrar(nome)}</button></form></li>`;
  const pagina = () => `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Agenda</title><h1>Agenda</h1><ul>${[...contatos].map(linha).join("")}</ul><form method="${antiga ? "get" : "post"}" action="/incluir"><label>Nome <input name="nome" required></label> <button>Incluir</button></form></html>`;

  const servidor = http.createServer(async (pedido, resposta) => {
    const url = new URL(pedido.url, "http://localhost");
    const responder = (codigo, texto = "", cabecalhos = {}) => resposta.writeHead(codigo, { "content-type": "text/html; charset=utf-8", ...cabecalhos }).end(texto);
    if (url.pathname === "/") return pedido.method === "GET" ? responder(200, pagina()) : responder(405, "", { allow: "GET" });
    if (!["/incluir", "/remover"].includes(url.pathname)) return responder(404, "Não encontrei");
    if (!antiga && pedido.method !== "POST") return responder(405, "Use o botão da página", { allow: "POST" });
    let corpo = "";
    for await (const parte of pedido) if ((corpo += parte).length > 10_000) return responder(413, "Grande demais", { connection: "close" });
    const dados = antiga ? url.searchParams : new URLSearchParams(corpo);
    if (url.pathname === "/incluir") incluir(dados.get("nome"));
    else contatos.delete(Number(dados.get("id")));
    return antiga ? responder(200, "Feito") : responder(303, "", { location: "/" });
  });
  return { servidor, contatos, incluir };
}

// node agenda.mjs [antiga]
if (process.argv[1]?.endsWith("agenda.mjs")) {
  const { servidor, incluir } = criarAgenda({ antiga: process.argv[2] === "antiga" });
  ["Ana", "Bruno", "Carla"].forEach(incluir);
  servidor.listen(3000, "127.0.0.1", () => console.log("Abra http://localhost:3000 (Ctrl+C para parar)"));
}
```


## Para fazer hoje
Rode a versão antiga e abra `http://localhost:3000`. Cadastre `<b>seu nome</b>` e veja o que aparece. Na pasta do arquivo, num terminal do Linux, do Mac ou no Git Bash:

```bash
node agenda.mjs antiga
```

Depois pare com Ctrl+C, rode `node agenda.mjs`, que é a versão nova, e cadastre o mesmo nome.
