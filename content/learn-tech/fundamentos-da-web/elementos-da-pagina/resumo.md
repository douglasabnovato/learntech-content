# Elementos da página

## A aula em cinco linhas
- Comece pela tela estreita e use `min-width` para o que muda com mais espaço.
- `position` muda o lugar, e `z-index` muda quem fica na frente, **dentro da mesma camada**.
- `float` é para o texto dar a volta numa figura. Para colunas, use flex ou grid.
- Todo campo precisa de um `<label>`, e de um `name` para ser enviado.
- A validação do navegador ajuda quem preenche. Quem protege é o servidor.

O flexbox e o grid têm uma aula só deles, a [aula de HTML semântico e flexbox](/fundamentos-da-web/html-semantico-e-flexbox). A caixa e as medidas estão na [aula de CSS](/fundamentos-da-web/css).

# Adaptar à tela

## As regras com arroba
| Regra | Serve para |
|---|---|
| `@charset "UTF-8";` | dizer a codificação do arquivo. É a primeira coisa nele |
| `@import url("base.css");` | trazer outro arquivo. Vem antes das outras regras e atrasa a página: prefira outro `<link>` |
| `@media (…) { … }` | aplicar regras só em certas condições |
| `@font-face { … }` | dar nome a uma fonte sua |

## Media queries
```css
.lista { display: grid; gap: 1rem; }

@media (min-width: 48rem) {
  .lista { grid-template-columns: 1fr 1fr; }
}
```
| Consulta | Vale quando |
|---|---|
| `(min-width: 600px)` | a janela tem 600 **ou mais** |
| `(max-width: 600px)` | tem 600 **ou menos** |
| `(400px <= width < 800px)` | está na faixa. É a escrita mais nova |
| `(orientation: portrait)` | é mais alta que larga, ou quadrada |
| `print` | está imprimindo |
| `(prefers-color-scheme: dark)` | a pessoa escolheu o tema escuro |

Junte com `and` e `or`, e negue com `not`. A vírgula separa consultas: basta uma valer.

A media query **não aumenta o peso** do seletor. Se a regra de fora vier depois no arquivo, ela ganha. Por isso, as consultas ficam depois.

No celular, nada disso funciona bem sem esta linha no HTML:
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

# Lugar e pilha

## Mostrar e esconder
| Regra | Ocupa lugar | O leitor de tela lê |
|---|---|---|
| `display: none` | não | não |
| `visibility: hidden` | sim | não |
| `opacity: 0` | sim | sim, e ainda recebe clique |

`display` também muda o tipo da caixa: `block`, `inline`, `inline-block`, `flex` e `grid`.

## As cinco posições
| `position` | Conta a partir de | Guarda o lugar? |
|---|---|---|
| `static` | nada: ignora `top` e os outros | sim |
| `relative` | onde ele estaria | sim |
| `absolute` | o ancestral posicionado mais próximo | não |
| `fixed` | a janela | não |
| `sticky` | o lugar dele, até a rolagem o alcançar | **sim** |

O par mais comum põe um selo no canto de um cartão:
```css
.cartao { position: relative; }
.selo { position: absolute; top: .5rem; right: .5rem; }
```

**O `sticky` não gruda?** Confira três coisas: falta o `top`; o pai acaba logo, porque ele não sai do pai; ou um ancestral tem `overflow: hidden`, `auto` ou `scroll`.

## Quem fica na frente
Quando duas caixas ocupam o mesmo lugar, o que vem depois no HTML fica na frente, e as posicionadas ficam na frente das comuns. O `z-index` muda isso.

Ele funciona em elementos posicionados e em itens de flex e de grid. Um elemento com `z-index` abre uma **camada**: os filhos disputam entre si, e a camada vai inteira. Por isso um 999 dentro de uma camada 1 perde para um 2 de fora. `opacity` menor que 1 e `transform` também abrem camada.

## Float
```css
figure { float: left; margin: 0 1rem .5rem 0; }
footer { clear: both; }
article { display: flow-root; }  /* contém as figuras */
```

## Quando não cabe
| `overflow` | O que passa da caixa |
|---|---|
| `visible` | aparece, por cima do que vier |
| `hidden` | some |
| `auto` | ganha rolagem, se precisar |
| `scroll` | tem sempre a barra, onde o sistema a mostra |

Para reticências em uma linha, são três regras juntas: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`. Se o texto importa, ele deve existir inteiro em algum lugar.

# Texto

## Fontes
```css
body { font-family: Verdana, Geneva, sans-serif; }
```
O navegador usa a primeira que encontrar. Termine com uma família genérica: `serif`, `sans-serif`, `monospace`, `cursive`, `fantasy` ou `system-ui`.

Para usar uma fonte sua:
```css
@font-face {
  font-family: "Minha Fonte";
  src: url("minha-fonte.woff2") format("woff2");
  font-display: swap;
}
```
WOFF2 é o formato para a web. `swap` mostra o texto com outra fonte enquanto a sua não chega. Fontes têm licença: confira antes.

| Propriedade | Muda |
|---|---|
| `font-weight` | o peso. `bold` é 700 |
| `font-style` | `italic` |
| `font-variant: small-caps` | minúsculas viram maiúsculas pequenas |
| `font-stretch` | mais estreita ou mais larga, se a fonte tiver a versão. O nome novo é `font-width` |

## Parágrafos
| Propriedade | Atenção |
|---|---|
| `text-align` | `justify` abre buracos em colunas estreitas |
| `line-height` | use um número sem unidade, como `1.5` |
| `text-decoration` | não tire o sublinhado dos links no meio do texto |
| `text-transform` | muda só a aparência. `capitalize` sobe a inicial de **cada** palavra |
| `vertical-align` | alinha na linha ou na célula da tabela, e não um bloco na página |
| `text-indent`, `letter-spacing`, `word-spacing` | recuo e espaços |
| `white-space: pre-line` | respeita as quebras de linha digitadas |

## Listas e tabelas
```css
ol { list-style-type: upper-roman; }
table { border-collapse: collapse; }
tbody tr:nth-child(odd) { background: #eef5f3; }
```
`border-collapse` junta as bordas vizinhas numa só. Numa tabela, use `<caption>` e `<th scope="col">`. Na tela estreita, ponha a tabela numa caixa com `overflow-x: auto`.

## Cantos, gradientes e sombras
```css
.cartao {
  border-radius: 1rem;
  background: linear-gradient(to right, #0b6b57, #14507a);
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
}
```
- **Cantos:** quatro valores vão em sentido horário, a partir do canto de cima, à esquerda. `15px / 50px` faz cantos ovais.
- **Gradientes:** `linear-gradient`, `radial-gradient` e `conic-gradient` são imagens. Vão em `background-image`.
- **Sombras:** horizontal, vertical, desfoque, tamanho e cor. A de texto não tem tamanho.

# Formulários

## O esqueleto
```html
<form action="/inscricao" method="post">
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" autocomplete="email" required>
  <button>Enviar</button>
</form>
```
- **`for` e `id`** ligam o rótulo ao campo. Clicar no rótulo leva ao campo, e o leitor de tela o lê.
- **`name`** é o nome do dado no envio. Sem ele, o campo não vai.
- **`method`**: com `get`, os dados aparecem no endereço, o que serve para buscas. Com `post`, vão no corpo do pedido.

Senha e dado pessoal nunca vão por `get`: o endereço fica no histórico. E o `post` só é protegido no caminho com HTTPS.

## Qual campo usar
| Para | Use |
|---|---|
| texto curto, texto longo | `<input>`, `<textarea>` |
| e-mail, endereço de site, busca, senha | `type="email"`, `url`, `search`, `password` |
| número que se soma, data, hora | `type="number"`, `date`, `time` |
| uma escolha entre poucas | `type="radio"`, todos com o mesmo `name` |
| várias escolhas, ou sim e não | `type="checkbox"` |
| uma escolha entre muitas | `<select>`, com `<optgroup>` para agrupar |
| sugestões, aceitando outros valores | `<datalist>` |
| cor, valor aproximado | `type="color"`, `range` |

CEP, CPF e telefone não são números que se somam: use texto com `inputmode="numeric"`, ou `type="tel"`.

Agrupe os radios e as caixas num `<fieldset>`, com a pergunta no `<legend>`.

## Ajudar quem preenche
- O `placeholder` some quando se digita. Ele **não substitui** o `<label>`. Deixe a dica num texto à vista e ligue com `aria-describedby`.
- `autocomplete` deixa o navegador preencher nome, e-mail e endereço.
- `disabled` não envia. `readonly` envia, mas não deixa mudar.

## Validar
`required`, `min`, `max`, `step`, `minlength`, `maxlength`, `pattern` e o próprio `type` fazem o navegador conferir antes do envio.

O `step` conta a partir do `min`: com `min="10" step="5"`, valem 10, 15 e 20, e não 23.

Qualquer pessoa pode enviar dados sem passar pela sua página. O servidor confere tudo de novo.

## Os botões
| `type` | Faz |
|---|---|
| `submit` | envia. É o **padrão** dentro de um formulário |
| `button` | nada, até você programar |
| `reset` | apaga o que foi preenchido. Quase nunca ajuda |

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| `sticky` não deixa o espaço dele | deixa: ele continua na fila |
| `z-index` só funciona em posicionados | também em itens de flex e de grid |
| toda regra com arroba termina em ponto e vírgula | `@media` e `@font-face` terminam com chaves |
| `align-items` do grid aceita `space-between` | quem aceita é `align-content` |
| `placeholder` é a ajuda do campo | ele some. A ajuda fica à vista, e o nome, no `<label>` |
| use ids para as partes principais do layout | use os elementos semânticos e classes |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Por que um botão "Mostrar senha" pode enviar o formulário sem querer?
2. Um campo vazio, com `name`, vai no envio?
3. Numa janela de 600px, valem `(min-width: 600px)` e `(max-width: 600px)`?

<details>
<summary>Respostas</summary>

1. Porque o padrão é `submit`. Escreva `type="button"`.
2. Vai, com o valor vazio: `idade=`. Quem não vai é a caixa desmarcada.
3. As duas. Para não haver sobra, use `(width < 600px)` numa delas.

</details>
