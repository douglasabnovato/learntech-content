# Uma porta só

Nos primeiros sites em PHP da turma, cada página era um arquivo: `index.php`, `cartaz.php`, `trailer.php`. Cada um repetia o menu e a consulta ao banco. Depois veio outra ideia: **todos os pedidos entram pela mesma porta**, e ali alguém decide quem atende.

> **Sobre os trechos em PHP:** foram conferidos na leitura e no manual, e não executados. O programa em JavaScript, inteiro no fim da página, faz o mesmo e foi testado.

**Antes de começar:** pedido e resposta estão em [Node.js e APIs](/fundamentos-da-web/nodejs-e-apis), e a troca de caracteres ao mostrar, no [capítulo 1](/disciplinas/linguagem-de-programacao/o-link-que-apaga).

## A ideia central: quatro papéis
Pense num restaurante. Quem recebe olha a reserva e leva à mesa. Quem atende anota e coordena. A cozinha faz. O prato chega montado.

| Papel | Pergunta que responde | Na loja |
|---|---|---|
| **Rota** | quem cuida deste endereço? | `/produtos` → lista |
| **Controlador** | o que fazer com este pedido? | busca e escolhe a tela |
| **Modelo** | quais são os dados e as regras? | os produtos |
| **Tela** (*view*) | como mostrar? | o HTML |

Modelo, tela e controlador formam o **MVC**.

## Exemplo completo: a loja
**1. A porta.** Uma regra no servidor manda para o `index.php` todo endereço que não é um arquivo de verdade. Imagens e folhas de estilo continuam indo direto.

**2. A rota.** No Laravel, com um trecho nosso:

```php
Route::get('/produtos', [ProdutoController::class, 'indice']);
```

Leia: "um `GET` em `/produtos` é atendido por `indice`, do `ProdutoController`". É a escrita das [versões atuais do Laravel](https://laravel.com/docs/12.x/routing). Na versão que a turma usou, o controlador e o método vinham num texto só, separados por `@`. A ideia é a mesma.

**3. O controlador** pede os dados e entrega para a tela:

```php
public function indice() {
    $produtos = Produto::orderBy('nome')->get();
    return view('produtos', ['produtos' => $produtos]);
}
```

**4. A tela** só mostra:

```php
@foreach ($produtos as $produto)
    <li>{{ $produto->nome }}</li>
@endforeach
```

As chaves duplas já trocam os caracteres especiais. A forma `{!! !!}` **não** troca: use só com HTML que você mesmo escreveu.

**5. Por dentro.** Uma versão pequena está inteira no fim da página. Estas são as rotas dela:

```js
loja.get("/produtos", controlador.indice);
loja.get("/produtos/novo", () => ({ codigo: 200, corpo: "Formulário" }));
loja.get("/produtos/:id", controlador.mostrar);
```

O `:id` aceita qualquer coisa naquele lugar. O pedido `/produtos/2` chama `mostrar` com `{ id: "2" }`.

**6. A ordem conta.** `/produtos/novo` também combina com `/produtos/:id`. Vence a primeira que combina. Por isso a rota **exata** vem antes da que aceita qualquer coisa.

**7. Quando ninguém atende.** Nenhum endereço combina: **404**. O endereço existe, mas não com aquele método: **405**. O endereço combina, mas o produto 99 não existe: **404** também, e quem decide é o controlador.

## Cada coisa no seu lugar
Onde pôr cada linha? Faça estas perguntas:

- Valeria também num aplicativo de celular? É do **modelo**. "Desconto máximo de 10%" é regra, e não tela.
- Mudaria se o desenho mudasse? É da **tela**.
- Liga um pedido a uma resposta? É do **controlador**. Ele deve ser curto.

O sinal de alerta é uma consulta ao banco dentro do HTML.

## A tabela que se escreve em código
No Laravel, a tabela também é código. Este trecho é nosso:

```php
Schema::create('produtos', function (Blueprint $table) {
    $table->id();
    $table->string('nome', 120);
    $table->integer('preco_em_centavos');
    $table->timestamps();
});
```

Isso é uma **migração**. Ela tem um `up`, que faz, e um `down`, que desfaz. Vai para o Git com o resto do código, e todos na equipe chegam à mesma tabela, na mesma ordem.

Cuidado com o `down`: desfazer a criação de uma tabela **apaga os dados** dela. Em produção, prefira uma nova migração que corrige.

## O programa inteiro, para copiar
Roda no Node 22 ou mais novo, sem instalar nada. Salve como `rotas.mjs`, na mesma pasta do `agenda.mjs`, que está no [capítulo 1](/disciplinas/linguagem-de-programacao/o-link-que-apaga): é dele que vem a função `escapar`.

```js
// Uma porta só: o pedido chega, a rota escolhe o controlador, e o controlador chama o modelo e a tela.
import { escapar } from "./agenda.mjs";

export function criarRotas() {
  const rotas = [];
  const juntar = (metodo) => (caminho, fazer) => rotas.push({ metodo, partes: caminho.split("/").filter(Boolean), fazer });
  const casar = (partes, pedaco) => {
    if (partes.length !== pedaco.length) return null;
    const dados = {};
    for (const [i, p] of partes.entries()) {
      if (p.startsWith(":")) dados[p.slice(1)] = pedaco[i];
      else if (p !== pedaco[i]) return null;
    }
    return dados;
  };
  function atender(metodo, caminho) {
    let pedaco;
    try { pedaco = caminho.split("/").filter(Boolean).map((p) => decodeURIComponent(p)); } catch { return { codigo: 400, corpo: "Endereço inválido" }; }
    let outroMetodo = false;
    for (const rota of rotas) {
      const dados = casar(rota.partes, pedaco);
      if (!dados) continue;
      if (rota.metodo === metodo) return rota.fazer(dados);
      outroMetodo = true;
    }
    return outroMetodo ? { codigo: 405, corpo: "Método não aceito" } : { codigo: 404, corpo: "Não encontrei" };
  }
  return { get: juntar("GET"), post: juntar("POST"), atender };
}

// Modelo: os dados e as regras.
export const Produtos = {
  lista: [{ id: 1, nome: "Caneta" }, { id: 2, nome: "Caderno <A5>" }],
  todos() { return this.lista; },
  achar(id) { return this.lista.find((p) => p.id === Number(id)); },
};
// Telas: só mostram.
export const telaLista = (produtos) => `<h1>Produtos</h1><ul>${produtos.map((p) => `<li><a href="/produtos/${p.id}">${escapar(p.nome)}</a></li>`).join("")}</ul>`;
export const telaProduto = (p) => `<h1>${escapar(p.nome)}</h1>`;
// Controlador: liga os dois.
export const controlador = {
  indice: () => ({ codigo: 200, corpo: telaLista(Produtos.todos()) }),
  mostrar: ({ id }) => {
    const p = Produtos.achar(id);
    return p ? { codigo: 200, corpo: telaProduto(p) } : { codigo: 404, corpo: "Produto não encontrado" };
  },
};

export const loja = criarRotas();
loja.get("/produtos", controlador.indice);
loja.get("/produtos/novo", () => ({ codigo: 200, corpo: "Formulário" }));
loja.get("/produtos/:id", controlador.mostrar);
```

Para experimentar, salve este outro como `experimente.mjs`, na mesma pasta:

```js
import { loja } from "./rotas.mjs";
for (const [metodo, caminho] of [["GET", "/produtos/2"], ["GET", "/produtos/novo"], ["GET", "/produtos/99"], ["POST", "/produtos"]]) {
  console.log(metodo, caminho, "->", loja.atender(metodo, caminho).codigo);
}
```

E rode, num terminal do Linux, do Mac ou no Git Bash:

```bash
node experimente.mjs
```

```tela
GET /produtos/2 -> 200
GET /produtos/novo -> 200
GET /produtos/99 -> 404
POST /produtos -> 405
```

## Passo a passo
1. Liste os endereços do site, com o método de cada um.
2. Dê a cada um uma função de nome claro.
3. Tire as consultas das telas e leve para o modelo.
4. Deixe o controlador com três passos: ler o pedido, chamar o modelo, escolher a resposta.
5. Ponha as rotas exatas antes das que têm `:id`.
6. Teste um endereço que não existe e um `id` que não existe.

## Para fazer hoje
Escolha um site que você usa e escreva cinco rotas dele, só olhando os endereços.
