# A página de 2016, refeita

**Antes de começar:** grid e flexbox estão em [HTML semântico e flexbox](/fundamentos-da-web/html-semantico-e-flexbox); a caixa e as medidas, em [CSS](/fundamentos-da-web/css). Aqui, você usa tudo isso para consertar uma página que já existe.

## O capítulo em cinco linhas
- Página antiga que "sempre funcionou" costuma depender de um modo especial do navegador.
- Meça antes de mexer. Sem medida, não se sabe se melhorou.
- Troque uma coisa de cada vez, da estrutura para a aparência.
- Tabela é para dados. Para arrumar a página, grid.
- O que só abre com o mouse não existe para quem usa celular ou teclado.

## O ponto de partida
Os trabalhos de 2016 montavam a página com uma tabela de duas células, um menu preso no alto, uma galeria com `float` e uma gaveta que abria com o mouse. Era o que se ensinava, e aparecia bem no monitor do laboratório.

Escrevemos `antes.html` com esse mesmo jeito, e `depois.html` com o de hoje. O conteúdo é igual. Os dois estão inteiros no fim do capítulo, para copiar. Abra e estreite a janela.

## Primeiro, meça
Medido no Edge, em 26/12/2026:

| O que medi \ página | Antes | Depois |
|---|---|---|
| sobra para o lado, em 320 px | **76 px** | 0 |
| sobra para o lado, em 1.280 px | **52 px** | 0 |
| título no alto da página | **escondido** atrás do menu | à vista |
| foto maior que o cartão | **118 px** para fora | dentro |
| "Manhã" e "Tarde" pelo teclado | não chega | chega, abrindo com Enter |

A janela tinha a barra de rolagem à vista. Sem ela, como no celular, a sobra em 320 px vai a 85 px.

Repare que a sobra existe até na tela grande. A tabela pedia duas colunas de 590 px, e a foto vazava da última.

## O modo de compatibilidade
A página antiga começa em `<html>`, sem `<!doctype html>`. O navegador entende: "esta é das antigas", e liga um **[modo de compatibilidade](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Quirks_mode_and_standards_mode)** que imita navegadores dos anos 90. A explicação completa está no MDN, em inglês.

Isso explica um mistério comum. Esta regra está errada, porque falta a unidade:

```css
.titulo { font-size: 30; }
```

| Página | Tamanho na tela |
|---|---|
| sem doctype | 30 px |
| com doctype | **16 px**: a regra é ignorada |

Alguém acrescenta o doctype, "que não faz nada", e o site inteiro muda de tamanho. O doctype não estragou a página: ele mostrou um erro que estava escondido. **Ponha o doctype primeiro e corrija as unidades em seguida.**

## O conserto, em seis passos
**1. Doctype, idioma e tela.** Três linhas que faltavam:
```html
<!doctype html>
<html lang="pt-BR">
<meta name="viewport" content="width=device-width, initial-scale=1">
```
Sem a última, o celular finge ter uma tela larga e mostra tudo miúdo.

**2. As etiquetas que o navegador adivinhava.** Ele não reclama de HTML errado, só interpreta:

| Escrito | O navegador entende |
|---|---|
| `<hr></hr>` | um `<hr>`: ignora o fechamento |
| `a</br>b` | uma quebra de linha: `</br>` vira `<br>` |
| `<ol>…<ol>` no lugar de `</ol>` | uma segunda lista, vazia, dentro da primeira |

**3. A tabela sai.** Ela dizia "duas colunas" para o olho e "tabela de dados" para o leitor de tela. No lugar, duas seções com título:

```css
.partes { display: grid; gap: 1.5rem; }
@media (min-width: 48rem) { .partes { grid-template-columns: 1fr 2fr; } }
```

A regra sem condição é a do celular: uma coluna. A tela grande ganha a segunda.

**4. A galeria troca `float` por grid.** Com `float`, um cartão mais alto prende os de baixo, e a linha fica com buraco. Com grid, todos da linha têm a mesma altura:

```css
.cartoes { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 11rem), 1fr)); gap: 1rem; }
.foto { aspect-ratio: 3 / 2; }
```

A foto perdeu a largura fixa e guardou a proporção. Não vaza mais.

**5. O menu troca `fixed` por `sticky`.** Com `position: fixed`, o menu sai da página e flutua: o que vem depois sobe para baixo dele. O trabalho da época resolvia com uma margem de 48 px, que falha quando o menu quebra em duas linhas. Com `sticky`, o menu ocupa o seu lugar e só gruda ao rolar.

Falta um cuidado: um link para `#tarde` rola até o título, e o menu cobre. [`scroll-padding-top: 5rem`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding), no `html`, deixa a folga.

**6. A gaveta troca o `:hover` por `<details>`.**
```html
<details><summary>Turmas</summary><a href="#manha">Manhã</a> <a href="#tarde">Tarde</a></details>
```
Abre com clique, toque e Enter, sem JavaScript, e o leitor de tela diz se está aberta. Veja [`<details>` no MDN, em inglês](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details).

## O tabuleiro de xadrez
Um dos trabalhos desenhava um tabuleiro com uma tabela de 64 células, cada uma escrita à mão, `branco` e `preto` alternando. Um engano na linha 5, e a cor sai trocada.

A regra cabe numa linha. Conte linhas e colunas a partir de 0, do alto à esquerda. **Se a soma é par, a casa é clara:**

```js
const clara = (linha, coluna) => (linha + coluna) % 2 === 0;
const nome = (linha, coluna) => "abcdefgh"[coluna] + (8 - linha);
```

Confira com o que todo jogador sabe: a casa do canto direito de quem joga de brancas é clara. É a h1, na linha 7 e coluna 7: 14, par, **clara**.

## E os frames?
A apostila ainda ensinava `<frameset>`, que dividia a janela em várias páginas. Ele [saiu do padrão do HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/frameset): não use. O endereço não mudava, o botão voltar confundia, e não dava para mandar o link de uma parte. O `<iframe>` continua, para **encaixar** algo de outro lugar, como um mapa ou um vídeo.

## Onde isso aparece no trabalho
- **Site antigo de cliente:** quase todo primeiro trabalho é mexer no que já existe.
- **Orçamento:** a tabela de medidas mostra o problema a quem não programa.
- **Painel interno:** muitos ainda estão no modo de compatibilidade, e o doctype precisa de um teste por tela.
- **E-mail:** é a exceção. Alguns programas de e-mail não entendem grid, como o [Outlook para Windows, de 2007 a 2019](https://www.caniemail.com/features/css-display-grid/). Neles, a tabela ainda é o jeito certo.

## As páginas inteiras, para copiar
Cada uma é um arquivo só. A primeira é o exemplo do que **não** fazer.

### antes.html
```html
<!-- Montada agora, com medidas e estilos comuns nos trabalhos de 2016, para comparar. Não use como modelo. -->
<html>
<head>
<title>Oficinas</title>
<meta charset="utf-8">
<style>
body { margin:0; }
.menu { position:fixed; top:0; width:99%; margin:0; padding:0; overflow:hidden; list-style-type:none; background-color:#333; }
.menu li { float:left; }
.menu a { display:block; color:white; padding:14px 16px; text-decoration:none; }
.titulo { font-size:30; font-weight:bolder; }
.cartao { float:left; width:180px; margin:5px; border:1px solid #ccc; }
.cartao .foto { width:300px; height:200px; background:#9cc; }
.gaveta { display:none; }
.abre:hover .gaveta { display:block; }
</style>
</head>
<body>
<ul class="menu"><li><a href="#inicio">Início</a></li><li class="abre"><a>Turmas</a><div class="gaveta"><a href="#manha">Manhã</a><a href="#tarde">Tarde</a></div></li><li><a href="#sobre">Sobre</a></li></ul>
<table align="center">
  <tr><td colspan="2"><p class="titulo" id="inicio">Oficinas da escola</p></td></tr>
  <tr>
    <td width="590" height="300" id="manha"><p>Violão, teatro e robótica, de segunda a quinta.</p></td>
    <td width="590" height="300" id="tarde">
      <div class="cartao"><div class="foto"></div><div>Violão</div></div>
      <div class="cartao"><div class="foto"></div><div>Teatro, com ensaio aberto na última sexta do mês</div></div>
      <div class="cartao"><div class="foto"></div><div>Robótica</div></div>
    </td>
  </tr>
</table>
<p id="sobre">As inscrições ficam na secretaria.</p>
</body>
</html>
```

### depois.html
```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Oficinas da escola</title>
<style>
:root { color-scheme:light dark; }
* { box-sizing:border-box; }
html { scroll-padding-top:5rem; }
body { margin:0; font:1rem/1.6 system-ui, sans-serif; }
header { position:sticky; top:0; z-index:1; background:#22303c; color:#fff; }
nav { display:flex; flex-wrap:wrap; gap:0 1rem; max-width:60rem; margin:0 auto; padding:0 1rem; }
nav a, nav summary { display:block; color:#fff; padding:.75rem .25rem; cursor:pointer; }
:focus-visible { outline:3px solid #2f7de1; outline-offset:-3px; }
header :focus-visible { outline-color:#fff; }
main { max-width:60rem; margin:0 auto; padding:1rem; }
.partes { display:grid; gap:1.5rem; }
@media (min-width:48rem) { .partes { grid-template-columns:1fr 2fr; } }
.cartoes { display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 11rem), 1fr)); gap:1rem; padding:0; list-style:none; }
.cartoes li { border:1px solid #7a8691; border-radius:.4rem; overflow:hidden; }
.foto { aspect-ratio:3 / 2; background:#7fb3b3; }
.cartoes p { margin:.6rem; }
</style>
</head>
<body>
<header>
  <nav aria-label="Principal">
    <a href="#inicio">Início</a>
    <details><summary>Turmas</summary><a href="#manha">Manhã</a><a href="#tarde">Tarde</a></details>
    <a href="#sobre">Sobre</a>
  </nav>
</header>
<main>
  <h1 id="inicio">Oficinas da escola</h1>
  <div class="partes">
    <section id="manha"><h2>Manhã</h2><p>Violão, teatro e robótica, de segunda a quinta.</p></section>
    <section id="tarde">
      <h2>Tarde</h2>
      <ul class="cartoes">
        <li><div class="foto"></div><p>Violão</p></li>
        <li><div class="foto"></div><p>Teatro, com ensaio aberto na última sexta do mês</p></li>
        <li><div class="foto"></div><p>Robótica</p></li>
      </ul>
    </section>
  </div>
  <section id="sobre"><h2>Sobre</h2><p>As inscrições ficam na secretaria.</p></section>
</main>
</body>
</html>
```

### tabuleiro.html
```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>O tabuleiro de xadrez</title>
<style>
body { margin:1rem; font:1rem/1.6 system-ui, sans-serif; }
.tabuleiro { display:grid; grid-template-columns:repeat(8, 1fr); max-width:32rem; border:2px solid #6b7683; }
.tabuleiro span { aspect-ratio:1; display:grid; place-items:center; font-size:.875rem; }
.clara { background:#f0e2c8; color:#1b1f24; }
.escura { background:#6b4a2f; color:#fff; }
</style>
</head>
<body>
<main>
  <h1>O tabuleiro de xadrez</h1>
  <p>As 64 casas saem de uma regra: se linha mais coluna dá par, a casa é clara.</p>
  <div id="lugar"></div>
</main>
<script>
// O tabuleiro de xadrez: uma regra no lugar de 64 células escritas à mão.
globalThis.Tabuleiro = (() => {
  const clara = (linha, coluna) => (linha + coluna) % 2 === 0; // linha 0 é a de cima, a 8
  const nome = (linha, coluna) => "abcdefgh"[coluna] + (8 - linha);
  const casas = () => Array.from({ length: 64 }, (_, i) => ({ nome: nome(Math.floor(i / 8), i % 8), clara: clara(Math.floor(i / 8), i % 8) }));
  const html = () => `<div class="tabuleiro">${casas().map((c) => `<span class="${c.clara ? "clara" : "escura"}">${c.nome}</span>`).join("")}</div>`;
  return { clara, nome, casas, html };
})();
document.getElementById("lugar").innerHTML = Tabuleiro.html();
</script>
</body>
</html>
```

## Para conferir se entendeu
- [ ] Medi a sobra em 320 px antes e depois.
- [ ] Sei por que o doctype mudou o tamanho do título.
- [ ] Cheguei a todos os links só com a tecla Tab.
- [ ] Troquei uma coisa de cada vez.
