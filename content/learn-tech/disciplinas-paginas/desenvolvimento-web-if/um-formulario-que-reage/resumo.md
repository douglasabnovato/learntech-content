# Um formulário que reage

**Antes de começar:** os campos, o `label` e o envio estão em [Elementos da página](/fundamentos-da-web/elementos-da-pagina). Eventos e DOM estão em [JavaScript](/fundamentos-da-web/javascript). Aqui, os dois trabalham juntos.

## O capítulo em cinco linhas
- Todo campo entrega **texto**, mesmo quando a pessoa digita um número.
- A regra fica numa função que não conhece a página. A página só pergunta e mostra.
- Um campo que depende de outro precisa ser refeito quando o outro muda.
- O erro aparece ao lado do campo, diz como corrigir, e o foco vai até ele.
- A conferência no navegador ajuda a pessoa. Quem protege é o servidor.

## O ponto de partida
Nas aulas de 2016 e 2017, os exercícios eram páginas pequenas, uma para cada ideia: a lista de cidades que muda com o estado, o campo que aparece conforme a idade, a nota que impede o envio, o e-mail conferido na saída.

Cada uma funciona sozinha. Juntas, num formulário de verdade, aparecem os cuidados que faltavam. É o que este capítulo faz.

## Todo campo entrega texto
| Conta | Resultado | Por quê |
|---|---|---|
| `"5" + "5"` | `"55"` | o `+` com textos junta |
| `"5" - "5"` | `0` | o `-` não existe para texto, e o JavaScript converte |
| `"10" > "9"` | `false` | dois textos: compara letra por letra, e "1" vem antes de "9" |
| `"10" > 9` | `true` | com um número, converte |
| `"" > 18` | `false` | texto vazio vira 0 |
| `"abc" > 18` | `false` | vira "não é número", e toda comparação dá falso |

A armadilha é que **metade funciona**. Subtrair dá certo, somar dá 55, e a pessoa procura o erro no lugar errado.

`parseInt` também engana: `parseInt("17 anos")` dá 17, e `parseInt("7,9")` dá 7. Ele lê até onde entende e joga o resto fora, sem avisar. Para um formulário, é melhor recusar:

```js
function lerNumero(texto) {
  const limpo = texto.trim().replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(limpo) ? Number(limpo) : null;
}
```

A vírgula do brasileiro é aceita. O resto que não for número vira `null`, e `null` pede uma mensagem.

## Quando reagir
| Evento | Acontece | Bom para |
|---|---|---|
| `input` | a cada mudança no texto | mostrar ou esconder, contar letras |
| `change` | ao terminar a mudança | lista de opções, conferir um campo |
| `blur` | ao sair do campo, mesmo sem mudar | quase nunca sozinho |
| `submit` | ao enviar, pelo botão ou pela tecla Enter | a conferência final |

Quando os dois do meio acontecem está no MDN, em inglês: [change](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event) e [blur](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event).

**Não dê bronca em quem ainda não chegou lá.** Conferir no `blur` faz o campo vazio reclamar só porque a pessoa passou por ele com a tecla Tab. E um `alert` nessa hora interrompe tudo.

**O envio tem um detalhe.** Escrito no HTML, `onsubmit="valida()"` chama a função e envia do mesmo jeito. Só `onsubmit="return valida()"` consegue parar. Medido no navegador: sem o `return`, a função respondeu "não", e o formulário foi. Com `addEventListener`, use `e.preventDefault()`, que não depende disso.

## Exemplo completo: a inscrição na feira de ciências
A página inteira está no fim do capítulo, em quatro arquivos, para copiar. Abra e preencha junto. São oito campos, e três dependem de outros.

**1. A idade decide o responsável.** Menor de 18 anos: o campo aparece.

```js
const pedeResponsavel = (texto) => idadeValida(texto) !== null && idadeValida(texto) < 18;
```

No exercício da época, a conta era `idade > 18`. Quem tem **exatamente 18** caía no lado errado. A pergunta "e se for igual?" acha esse erro sempre.

Esconder não basta. Um campo escondido com um valor antigo **vai no envio**. Por isso, ele é escondido e desligado:

```js
$("bloco-responsavel").hidden = !pede;
$("responsavel").disabled = !pede;
```

**2. O estado decide as cidades.** Trocar o estado refaz a lista inteira, e a escolha anterior cai.

```js
$("cidade").replaceChildren(primeira, ...lista.map((c) => new Option(c, c)));
```

`new Option` cria a opção a partir do texto. Montar HTML com pedaços de texto também funciona, até o dia em que o nome vem de outra pessoa e traz uma etiqueta dentro.

No exercício da época, voltar o estado para o branco deixava as cidades antigas na lista. Aqui, estado vazio dá lista vazia.

**3. A senha é conferida enquanto se digita, com calma.** Quem digitou metade não errou ainda:

| Senha | Repetição | Aparece |
|---|---|---|
| `12345678` | `1234` | Continue digitando… |
| `12345678` | `12345679` | As senhas estão diferentes. |
| `12345678` | `12345678` | As senhas são iguais. |

**4. O envio confere tudo de uma vez.** A função recebe os dados e devolve os erros por campo. Vazio quer dizer "pode ir":

```js
const erros = Regras.conferir(dados());
for (const c of CAMPOS) mostrarErro(c, erros[c]);
const primeiro = CAMPOS.find((c) => erros[c]);
if (primeiro) $(primeiro).focus();
```

Envie o formulário em branco: aparecem **5 erros**, e o foco vai para o nome. A cidade não reclama ainda, porque depende do estado. O responsável também não, porque a idade não foi dita.

**5. O que iria para o servidor.** Com 15 anos, vai `responsavel = Rui`. Mude para 18, envie de novo, e o responsável não vai mais.

## O e-mail
A versão da época pedia três letras antes do `@` e outros três caracteres depois dele, sem olhar quais. Isso recusa `eu@example.com`, que é válido, e aceita `abc@@@@@`.

Uma conferência simples olha a forma: algo, um `@`, algo com ponto. **Se o e-mail existe, só se sabe mandando uma mensagem.** Quanto mais esperta a regra, mais gente de verdade ela recusa.

## Um formulário dentro da tabela
O cadastro da época punha o `<form>` dentro de `<table>`, para alinhar. Medido no navegador, os campos ainda são enviados. Mas três coisas se perdem:

- os rótulos sem `for` não levam ao campo;
- a opinião não é enviada, porque o `<textarea>` não tem `name`;
- a foto vai só pelo nome do arquivo, porque falta `enctype="multipart/form-data"`.

Nenhuma delas aparece na tela. Para achar, olhe o que saiu: aba **Rede** das ferramentas do navegador.

## Onde isso aparece no trabalho
- **Cadastro e compra:** CEP que preenche o endereço, bandeira do cartão, entrega ou retirada.
- **Sistemas internos:** o tipo de chamado decide os próximos campos.
- **Atendimento:** um formulário claro diminui ligações pedindo ajuda.
- **Testes:** com a regra numa função, "exatamente 18" vira uma linha de teste.

## A página inteira, para copiar
Salve os quatro arquivos na mesma pasta e abra o `index.html` com dois cliques. Nada é enviado. Use dados inventados.

### index.html
```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Um formulário que reage</title>
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<main>
  <h1>Feira de ciências</h1>
  <p>Página de estudo: nada é enviado. Use dados inventados.</p>
  <form id="inscricao" novalidate>
    <h2>Inscrição</h2>
    <div class="campo"><label for="nome">Nome</label><input id="nome" name="nome" autocomplete="name" aria-describedby="erro-nome"><p class="erro" id="erro-nome"></p></div>
    <div class="campo"><label for="idade">Idade, em anos</label><input id="idade" name="idade" inputmode="numeric" aria-describedby="erro-idade"><p class="erro" id="erro-idade"></p></div>
    <div class="campo" id="bloco-responsavel" hidden><label for="responsavel">Nome do responsável</label><input id="responsavel" name="responsavel" disabled aria-describedby="erro-responsavel"><p class="erro" id="erro-responsavel"></p></div>
    <div class="dupla">
      <div class="campo"><label for="uf">Estado</label><select id="uf" name="uf" aria-describedby="erro-uf"><option value="">Escolha o estado</option><option value="MG">Minas Gerais</option><option value="RJ">Rio de Janeiro</option><option value="SP">São Paulo</option></select><p class="erro" id="erro-uf"></p></div>
      <div class="campo"><label for="cidade">Cidade</label><select id="cidade" name="cidade" aria-describedby="erro-cidade"></select><p class="erro" id="erro-cidade"></p></div>
    </div>
    <div class="campo"><label for="email">E-mail</label><input id="email" name="email" type="email" autocomplete="email" aria-describedby="erro-email"><p class="erro" id="erro-email"></p></div>
    <div class="dupla">
      <div class="campo"><label for="senha">Senha, com 8 caracteres ou mais</label><input id="senha" name="senha" type="password" autocomplete="new-password" aria-describedby="erro-senha"><p class="erro" id="erro-senha"></p></div>
      <div class="campo"><label for="repetida">Repita a senha</label><input id="repetida" name="repetida" type="password" autocomplete="new-password" aria-describedby="situacao erro-repetida"><p id="situacao"></p><p class="erro" id="erro-repetida"></p></div>
    </div>
    <button>Inscrever</button>
    <p role="status" id="resultado"></p>
  </form>
  <section aria-labelledby="t-conta">
    <h2 id="t-conta">A conta que virava 55</h2>
    <div class="dupla">
      <div class="campo"><label for="a">Primeiro número</label><input id="a" inputmode="decimal" value="5"></div>
      <div class="campo"><label for="b">Segundo número</label><input id="b" inputmode="decimal" value="5"></div>
    </div>
    <button type="button" id="somar">Somar</button> <button type="button" id="subtrair">Subtrair</button>
    <p role="status" id="conta"></p>
  </section>
</main>
<script src="regras.js"></script>
<script src="pagina.js"></script>
</body>
</html>
```

### regras.js
```js
// As regras do formulário, sem tocar na página: por isso dá para testar no Node.
globalThis.Regras = (() => {
  const CIDADES = {
    MG: ["Belo Horizonte", "Juiz de Fora", "Uberlândia"],
    RJ: ["Duque de Caxias", "Rio de Janeiro", "São Gonçalo"],
    SP: ["Campinas", "Osasco", "São Paulo"],
  };

  // Todo campo entrega texto. "7,5" vira 7.5; "", "7 anos" e "abc" viram null.
  function lerNumero(texto) {
    const limpo = texto.trim().replace(",", ".");
    return /^-?\d+(\.\d+)?$/.test(limpo) ? Number(limpo) : null;
  }

  function calcular(operacao, textoA, textoB) {
    const [a, b] = [lerNumero(textoA), lerNumero(textoB)];
    if (a === null || b === null) return { erro: "Escreva os dois números." };
    return { valor: operacao === "somar" ? a + b : a - b };
  }

  const cidadesDe = (uf) => (Object.hasOwn(CIDADES, uf) ? CIDADES[uf] : []);

  function idadeValida(texto) {
    const idade = lerNumero(texto);
    return idade !== null && Number.isInteger(idade) && idade >= 0 && idade <= 120 ? idade : null;
  }
  // Sem idade, ainda não se sabe: o campo do responsável fica escondido.
  const pedeResponsavel = (texto) => idadeValida(texto) !== null && idadeValida(texto) < 18;

  // Confere só a forma. Se o e-mail existe, só se sabe enviando uma mensagem.
  const pareceEmail = (texto) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(texto.trim());

  function situacaoDaSenha(senha, repetida) {
    if (!repetida) return "";
    if (senha === repetida) return "As senhas são iguais.";
    return senha.startsWith(repetida) ? "Continue digitando…" : "As senhas estão diferentes.";
  }

  // Devolve um objeto { campo: mensagem }. Vazio quer dizer que pode enviar.
  function conferir(d) {
    const erros = {};
    if (!d.nome.trim()) erros.nome = "Escreva o seu nome.";
    if (idadeValida(d.idade) === null) erros.idade = "Escreva a idade em anos, só com números.";
    else if (pedeResponsavel(d.idade) && !d.responsavel.trim()) erros.responsavel = "Para menores de 18 anos, escreva o nome do responsável.";
    if (!cidadesDe(d.uf).length) erros.uf = "Escolha o estado.";
    else if (!cidadesDe(d.uf).includes(d.cidade)) erros.cidade = "Escolha a cidade.";
    if (!pareceEmail(d.email)) erros.email = "Escreva o e-mail completo, como nome@example.com.";
    if (d.senha.length < 8) erros.senha = "Use pelo menos 8 caracteres.";
    else if (d.senha !== d.repetida) erros.repetida = "Repita a mesma senha.";
    return erros;
  }

  return { lerNumero, calcular, cidadesDe, idadeValida, pedeResponsavel, pareceEmail, situacaoDaSenha, conferir };
})();
```

### pagina.js
```js
// Liga as regras à página. Nada aqui decide: só lê os campos, pergunta às regras e mostra.
const $ = (id) => document.getElementById(id);
const form = $("inscricao");
const CAMPOS = ["nome", "idade", "responsavel", "uf", "cidade", "email", "senha", "repetida"];
const dados = () => Object.fromEntries(CAMPOS.map((c) => [c, $(c).value]));

function mostrarErro(campo, texto = "") {
  $(`erro-${campo}`).textContent = texto;
  $(campo).toggleAttribute("aria-invalid", Boolean(texto));
  if (texto) $(campo).setAttribute("aria-invalid", "true");
}

function verIdade() {
  const pede = Regras.pedeResponsavel($("idade").value);
  $("bloco-responsavel").hidden = !pede;
  $("responsavel").disabled = !pede; // escondido e desligado: não vai no envio
}

function verCidades() {
  const lista = Regras.cidadesDe($("uf").value);
  const primeira = new Option(lista.length ? "Escolha a cidade" : "Escolha antes o estado", "");
  $("cidade").replaceChildren(primeira, ...lista.map((c) => new Option(c, c)));
  $("cidade").disabled = !lista.length;
}

$("idade").addEventListener("input", verIdade);
$("uf").addEventListener("change", verCidades);
for (const id of ["senha", "repetida"]) $(id).addEventListener("input", () => ($("situacao").textContent = Regras.situacaoDaSenha($("senha").value, $("repetida").value)));

// Ao sair do campo: só confere o que já foi preenchido. Não se dá bronca em quem ainda não chegou lá.
for (const c of CAMPOS) $(c).addEventListener("change", () => $(c).value && mostrarErro(c, Regras.conferir(dados())[c]));

form.addEventListener("submit", (e) => {
  e.preventDefault(); // nesta página de estudo não há servidor
  const erros = Regras.conferir(dados());
  for (const c of CAMPOS) mostrarErro(c, erros[c]);
  const primeiro = CAMPOS.find((c) => erros[c]);
  if (primeiro) {
    $("resultado").textContent = `Falta corrigir: ${Object.keys(erros).length}.`;
    $(primeiro).focus();
    return;
  }
  const enviados = [...new FormData(form)].filter(([k]) => !["senha", "repetida"].includes(k));
  $("resultado").textContent = `Pronto. Iria para o servidor: ${enviados.map(([k, v]) => `${k} = ${v}`).join("; ")}; e a senha.`;
});

for (const op of ["somar", "subtrair"]) $(op).addEventListener("click", () => {
  const r = Regras.calcular(op, $("a").value, $("b").value);
  $("conta").textContent = r.erro ?? `Resultado: ${String(Number(r.valor.toFixed(10))).replace(".", ",")}`;
});

verIdade();
verCidades();
```

### estilo.css
```css
:root { color-scheme:light dark; --fundo:#fff; --texto:#1b1f24; --linha:#6b7683; --caixa:#f3f5f8; --destaque:#1a56c4; --erro:#b3261e; }
@media (prefers-color-scheme:dark) { :root { --fundo:#0f1318; --texto:#e8ecf1; --linha:#768390; --caixa:#1a2027; --destaque:#8ab8ff; --erro:#ff9d94; } }
* { box-sizing:border-box; }
body { margin:0 auto; max-width:46rem; padding:1rem; background:var(--fundo); color:var(--texto); font:1rem/1.6 system-ui, sans-serif; overflow-wrap:break-word; }
a { color:var(--destaque); }
label { display:block; font-weight:600; }
input, select, button { font:inherit; color:inherit; background:var(--fundo); border:1px solid var(--linha); border-radius:.3rem; padding:.5rem .6rem; min-height:2.75rem; max-width:100%; }
input, select { width:100%; }
button { cursor:pointer; font-weight:600; background:var(--caixa); }
:focus-visible { outline:3px solid var(--destaque); outline-offset:2px; }
.campo { margin:0 0 1rem; }
.erro { color:var(--erro); margin:.25rem 0 0; }
.erro:empty { display:none; }
[aria-invalid="true"] { border:2px solid var(--erro); }
.dupla { display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); gap:0 1rem; }
[role="status"] { min-height:1.6em; font-weight:600; }
```

## Para conferir se entendeu
- [ ] Sei dizer por que 5 + 5 deu 55, e 5 − 5 deu 0.
- [ ] Meu campo escondido não vai no envio.
- [ ] Testei o valor exato do limite.
- [ ] Preenchi o formulário inteiro só com o teclado.
