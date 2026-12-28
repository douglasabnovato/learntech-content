# Node.js e APIs

## A aula em cinco linhas
- O **Node.js** roda JavaScript fora do navegador: servidores, ferramentas, automações.
- O seu código roda numa linha só, que não espera parada. Contas longas travam todo mundo.
- O que demora devolve uma **promessa**. Use `await`, e cuide do erro com `try` e `catch`.
- Uma **API REST** tem endereços para as coisas e métodos para as ações: GET, POST, PUT, PATCH, DELETE.
- O servidor confere tudo o que chega. Nunca confie no que vem do navegador.

# Onde o código roda

## Front-end e back-end
| \ | Front-end | Back-end |
|---|---|---|
| Roda | no navegador de cada pessoa | no servidor |
| Cuida de | mostrar e reagir | regras, dados, permissões |
| Linguagens | HTML, CSS, JavaScript | JavaScript, Java, C#, PHP, Python, Ruby e outras |
| Quem vê o código | qualquer pessoa | só quem tem acesso ao servidor |

Quem trabalha nos dois é **full stack**. Senhas e chaves ficam só no back-end.

## O que é o Node.js
Não é uma linguagem: é um programa que executa JavaScript e dá acesso a arquivos, rede e sistema. Surgiu em 2009. Ali não há `document` nem `window`, porque não há página.

É bom para o que **espera** muito: servidores, conversas, transmissão. É ruim para o que **calcula** muito na mesma linha, como converter vídeo.

## Instalar e rodar
Baixe a versão **LTS** em [nodejs.org](https://nodejs.org/). É a que recebe correções por mais tempo.
```bash
node --version
node arquivo.mjs
node --watch arquivo.mjs   # roda de novo a cada mudança
```

# Projetos e pacotes

## npm
Vem junto com o Node. Baixa e organiza pacotes feitos por outras pessoas.
```bash
npm init -y            # cria o package.json
npm install express    # baixa e anota como dependência
npm run dev            # roda um atalho do package.json
```

| Arquivo | Para que serve | Vai para o Git? |
|---|---|---|
| `package.json` | nome, atalhos e dependências | sim |
| `package-lock.json` | a versão exata de cada pacote | sim |
| `node_modules/` | os pacotes baixados | **não** |

Ao copiar um projeto, `npm ci` instala o que está no lock, sem mudar nada.

Um pacote roda com as suas permissões. Antes de instalar, confira o nome, letra por letra, e veja se é mantido. Muitas vezes o Node já traz o que você precisa.

## import e export
Com `"type": "module"` no `package.json`, ou com a extensão `.mjs`, use `import`. Em projetos antigos aparece `require`.
```js
import { readFile } from "node:fs/promises"; // node: indica o que vem com o Node
```

# Laços e listas

| Escreva | Percorre |
|---|---|
| `for (let i = 0; i < lista.length; i++)` | as posições |
| `for (const item of lista)` | os valores de uma lista, um texto, um Map |
| `for (const chave in objeto)` | as chaves de um objeto |

`for...in` não é para listas: as posições vêm como texto.

`map`, `filter` e `reduce` estão na [aula de JavaScript](/fundamentos-da-web/javascript). O `reduce` também agrupa:
```js
const porTipo = itens.reduce((grupos, item) => {
  (grupos[item.tipo] ??= []).push(item);
  return grupos;
}, {});
```

# Esperar

## A linha única
Pense num garçom e numa cozinha. Ele anota o pedido, entrega à cozinha e vai atender outra mesa. Não fica na porta esperando. A cozinha é o disco, a rede, o banco de dados.

| Parte | O que faz |
|---|---|
| pilha de chamadas | o que está rodando agora |
| filas | as funções prontas para rodar |
| laço de eventos | quando a pilha esvazia, pega a próxima da fila |

Se o garçom for cozinhar, todas as mesas param. É o que faz um cálculo longo.

## Callback
É uma função entregue a outra, para ser chamada por ela. Pode ser **na hora**, como no `map`, ou **depois**, como no `setTimeout`.

No Node antigo, o primeiro valor é o erro:
```js
readFile("lista.txt", "utf8", (erro, texto) => {
  if (erro) return console.error(erro);
  console.log(texto);
});
```
Várias esperas seguidas viram uma escada de callbacks dentro de callbacks, difícil de ler.

## Promessa
| Estado | Quer dizer |
|---|---|
| *pending* | em andamento |
| *fulfilled* | deu certo |
| *rejected* | deu errado |

Ela muda de estado uma vez só. `then` cuida do sucesso, `catch` da falha, e `finally` roda nos dois casos.
```js
const esperar = (ms) => new Promise((certo) => setTimeout(certo, ms));
```
Para usar com promessa uma função antiga, de callback, há o `promisify`, de `node:util`. Para arquivos, nem precisa: use `node:fs/promises`.

## async e await
```js
async function lerPreco() {
  try {
    return Number(await readFile("preco.txt", "utf8"));
  } catch {
    return 0;
  }
}
```
- Uma função `async` sempre devolve uma promessa.
- Esperas que não dependem uma da outra começam juntas: `await Promise.all([a(), b()])`.
- Uma recusa sem `catch` **encerra** o programa no Node.

# APIs

## O que é
API é o combinado de como um programa conversa com outro. **REST** é um estilo de fazer isso na web, descrito por Roy Fielding em 2000: cada coisa tem um endereço, e o método diz a ação.

| Pedido | Faz | Resposta comum |
|---|---|---|
| `GET /livros` | lista | 200 |
| `GET /livros/7` | mostra um | 200, ou 404 |
| `POST /livros` | cria | 201 |
| `PUT /livros/7` | troca **inteiro** | 200 |
| `PATCH /livros/7` | muda **alguns campos** | 200 |
| `DELETE /livros/7` | apaga | 204 |

`OPTIONS` pergunta quais métodos um endereço aceita.

## Códigos de resposta
| Código | Quer dizer |
|---|---|
| 200 | certo |
| 201 | criado |
| 204 | feito, sem corpo |
| 301 | mudou de endereço para sempre |
| 400 | o pedido está errado |
| 401 | não sei quem é você: entre primeiro |
| 403 | sei quem é você, e não pode |
| 404 | não existe |
| 405 | o endereço não aceita este método |
| 500 | o servidor falhou |

## Onde vão os dados
| Lugar | Exemplo | Para |
|---|---|---|
| caminho | `/livros/7` | dizer qual |
| consulta | `/livros?busca=mar&pagina=2` | filtrar e ordenar |
| corpo | `{ "titulo": "Poemas" }` | criar e mudar |
| cabeçalho | `content-type: application/json` | falar do próprio pedido |

Não ponha senha na consulta: ela fica em históricos e registros.

## Um servidor sem pacotes
```js
import { createServer } from "node:http";

createServer((pedido, resposta) => {
  resposta.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  resposta.end("Olá!");
}).listen(3000, "127.0.0.1");
```
O [exemplo](#exemplo) tem uma API completa assim, com as regras separadas da rede.

## O mesmo com Express
O Express é o pacote mais conhecido para isso. Ele cuida das rotas e do corpo:
```js
import express from "express";
const app = express();
app.use(express.json());

app.get("/livros/:id", (req, res) => {
  const livro = livros.get(Number(req.params.id));
  if (!livro) return res.status(404).json({ erro: "não há um livro com esse id" });
  res.json(livro);
});
app.listen(3000, "127.0.0.1");
```
| Dado | No Express |
|---|---|
| caminho | `req.params.id` |
| consulta | `req.query.busca` |
| corpo | `req.body` |
| cabeçalho | `req.get("content-type")` |

O Express aceita também `/livros/`, com a barra no fim. O nosso servidor sem pacotes responde 404 nesse caso.

Este trecho não foi executado: a aula não instala pacotes.

## Conferir o que chega
1. O tipo de cada campo, o tamanho e os limites.
2. Se a pessoa pode fazer aquilo.
3. O tamanho do corpo, para ninguém encher a memória.

No erro, responda pouco e registre o detalhe só no servidor.

# Páginas dinâmicas
Uma página **estática** é um arquivo pronto. Uma **dinâmica** é montada a cada pedido, com os dados do momento.

O **EJS** é um pacote de modelos para isso:
```html
<ul>
  <% for (const livro of livros) { %>
    <li><%= livro.titulo %></li>
  <% } %>
</ul>
```
`<%=` escapa o texto. `<%-` não escapa: com dados de uma pessoa, abre a porta para código estranho na página.

# Pôr no ar
O servidor precisa de um computador sempre ligado. Há serviços que fazem isso a partir do seu repositório. Três cuidados valem em todos:
- leia a porta do ambiente: `process.env.PORT`;
- deixe senhas em variáveis de ambiente, fora do Git;
- guarde os dados num banco: a memória e, em muitos serviços, o disco se perdem a cada reinício.

O Heroku, citado em muitos tutoriais, deixou de ter plano gratuito em novembro de 2022. Confira o preço antes de criar conta em qualquer serviço.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| 401 é falta de permissão | 401 é falta de identificação. Sem permissão é 403 |
| PUT e PATCH "atualizam" | PUT troca o recurso inteiro. PATCH muda uma parte |
| `POST /users` obtém os detalhes de um usuário | cria um usuário |
| callback roda **após** a outra função | pode rodar durante, como no `map` |
| `promisify(fs.readFile)` para ler arquivos com promessa | funciona, mas o Node já traz `node:fs/promises` |
| publicar no Heroku | não é mais gratuito |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Um laço de 10 segundos no servidor atrapalha só quem fez o pedido?
2. Qual a diferença entre 400, 401 e 403?
3. O formulário já confere os dados. O servidor precisa conferir de novo?

<details>
<summary>Respostas</summary>

1. Não. Todos esperam, porque o seu código roda numa linha só.
2. 400: o pedido está errado. 401: falta entrar. 403: entrou, mas não pode.
3. Sim. Qualquer pessoa pode mandar um pedido sem passar pelo formulário.

</details>
