# A página do mural

Antes do programa, a página. Ela precisa ser entendida sem o CSS, caber num celular e continuar boa num telão.

As etiquetas, a caixa e o grid estão na trilha Fundamentos da web: [HTML e elementos](/fundamentos-da-web/html), [CSS](/fundamentos-da-web/css) e [Elementos da página](/fundamentos-da-web/elementos-da-pagina). Aqui, as **escolhas** de uma página de verdade.

## A ideia central: primeiro o sentido, depois o lugar

| Pergunta | No mural |
|---|---|
| O que a pessoa veio fazer? | achar um objeto: a busca vem primeiro |
| O que é cada coisa? | os avisos são uma **lista**; os horários de retirada, uma **tabela** |
| E sem ver a foto? | o texto diz "guarda-chuva azul, cabo de madeira" |
| E numa tela estreita? | uma coluna, na ordem do HTML |

Tabela é para dados com linha **e** coluna. Se dá para ler em voz alta uma coisa depois da outra, é lista.

## Exemplo completo: o esqueleto
O miolo da página:

```html
<main>
  <h1>Achados e perdidos do bairro</h1>
  <form action="/" method="get" role="search">
    <label for="q">O que você perdeu?</label>
    <input id="q" name="q" type="search">
    <button>Procurar</button>
  </form>
  <p id="situacao" role="status"></p>
  <ul id="avisos" class="avisos"></ul>
</main>
```

- O formulário tem `action` e `method`. **Sem JavaScript, a busca ainda chega ao servidor.**
- `role="status"` faz o leitor de tela anunciar "2 avisos", sem tirar a pessoa do campo.

O CSS que serve do celular ao telão, sem nenhuma condição:

```css
.avisos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
```

Cabe mais um cartão de 16rem? Entra outra coluna. Não cabe? Ficam as que já havia, e os cartões alargam.

## Responsivo, adaptativo, celular primeiro

| Nome | O que é | Quando |
|---|---|---|
| responsivo | uma página só, que se ajusta | quase sempre |
| adaptativo | alguns desenhos prontos, um para cada faixa de tela | telas de uso muito diferente |
| celular primeiro | a regra sem condição é a da tela estreita; `min-width` acrescenta | com qualquer um dos dois |

## Foto, áudio e vídeo

| Mídia | Não esqueça |
|---|---|
| foto | `alt` com o que importa; `width` e `height`, para a página não pular; no CSS, `img { max-width: 100%; height: auto; }`, para encolher sem deformar |
| foto de enfeite | `alt=""`, e o leitor de tela passa direto |
| áudio | `controls`, e o texto do que é dito |
| vídeo | `controls` e legenda, com `<track>`; nada de tocar sozinho |

## Vale usar um framework de CSS?
Um framework, como o Bootstrap, traz botões, colunas e formulários prontos.

| A favor | Contra |
|---|---|
| equipe grande escreve igual | muita coisa que a página não usa |
| painel interno pronto em um dia | cara de "já vi esse site" |
| casos difíceis já testados | mudar o jeito dele custa mais que escrever o seu |

Para o mural, com uma lista e um formulário, trinta linhas bastam. Para um painel com quarenta telas, comece com um. O [Bootstrap](https://getbootstrap.com/docs/5.3/layout/breakpoints/) também parte do celular.

## Passo a passo
1. Escreva a página só com HTML e leia em voz alta.
2. Navegue com a tecla *Tab*. A ordem faz sentido?
3. Estreite a janela até 320 pixels. Algo sobra para o lado?
4. Aumente a letra para 200%.
5. Desligue as imagens. Ainda se entende?
6. Só então cuide da beleza.

## Para fazer hoje
- [ ] Li uma página minha sem o CSS e consertei a ordem do que não fazia sentido.
