# Logos do LearnTech: qual usar, em que tamanho e sobre qual fundo

**O que é.** O catálogo de uso dos logos que já existem. Nenhum foi redesenhado, recolorido ou recortado.

**Para quem.** Quem vai pôr um logo do LearnTech numa página, num cartão ou numa apresentação.

**O que foi visto.** Os 7 arquivos, um por um: imagem, formato real, tamanho, peso e transparência.

## O catálogo
| Arquivo | O que mostra | Onde usar | Tamanho e peso |
|---|---|---|---|
| `LearnTECH-Logo.png` | pirâmide de seis cubos coloridos sobre um circuito | capa e apresentação do conjunto, sempre grande | 1024 × 1024, 3.078 KB |
| `learnTECH.png` | três formas em traço preto, fundo transparente | uso pequeno, impressão em uma cor, fundo claro | 512 × 512, 51 KB |
| `bootcamps-verde.png` | cubo verde com `{ }` | site Bootcamps | 1024 × 1024, 175 KB |
| `career-laranja.png` | cubo laranja com sinais de comentário | site Career | 1024 × 1024, 1.525 KB |
| `tools-azul.png` | cubo azul com `/* */` | site Tools | 1024 × 1024, 1.467 KB |
| `amarelo.png` | cubo amarelo com `< />` | ainda sem site definido | 1024 × 1024, 1.620 KB |
| `roxo.png` | cubo roxo com `; }` | ainda sem site definido | 1024 × 1024, 1.853 KB |

Três detalhes que mudam o uso:

- **O fundo preto faz parte da imagem.** Os cubos não têm transparência. Sobre uma página branca, aparece um quadrado preto. Use sobre preto ou dentro de um cartão escuro.
- **`bootcamps-verde.png` é um JPEG com nome de PNG.** O navegador abre assim mesmo, mas uma ferramenta que confia no nome pode recusar.
- **O símbolo laranja aparece de dois jeitos.** No cubo sozinho começa com barra, e na pirâmide começa com `<`. Escolher um é decisão do dono da marca.

## A ideia central: o logo grande não serve para o lugar pequeno
Um cubo detalhado, visto a 40 pontos, vira um borrão colorido. E o arquivo pesa o mesmo, porque o navegador baixa a imagem inteira para depois encolher.

| Lugar | O que usar | Peso razoável |
|---|---|---|
| cabeçalho do site, 30 a 40 px | versão pequena em WebP | até 20 KB |
| ícone da aba | `favicon` próprio, de 16 e 32 px | até 5 KB |
| cartão de compartilhamento | imagem de 1200 × 630, com o logo dentro | até 300 KB |
| apresentação e impresso | o original de 1024 px | o que for |

**Tela densa pede o dobro.** Um logo de 40 px num celular com 3 pontos por pixel usa 120 px de imagem. Um arquivo de 120 a 160 px resolve todos os casos.

## Exemplo completo: o logo azul no cabeçalho do Tools
1. **O lugar.** O cabeçalho mostra o logo com 30 × 30 px.
2. **O arquivo que não serve.** `tools-azul.png` tem 1.502.554 bytes. É 1,5 MB para um desenho de 30 px.
3. **O arquivo certo.** O site já usa `logo-tools.webp`, com 2.398 bytes: **627 vezes menor**.
4. **O fundo.** O cubo tem fundo preto, então o quadrado aparece num cabeçalho claro. Um canto arredondado faz parecer um botão, e não um erro.
5. **O texto alternativo.** O nome "Tools" já está escrito ao lado. A imagem repete o que o texto diz, então `alt=""`.
6. **O espaço.** `width` e `height` no HTML guardam o lugar, e a página não pula quando a imagem chega.

```html
<a class="marca" href="/tools/">
  <img src="/tools/assets/logos/logo-tools.webp" alt="" width="30" height="30">
  Tools
</a>
```

## A cor do logo não é cor de texto
Texto comum precisa de contraste de 4,5 para 1 com o fundo. Medi a cor mais comum de cada cubo, arredondada:

| Cubo | Cor | Sobre branco | Sobre preto |
|---|---|---|---|
| amarelo | `#F8E808` | 1,27 | 16,54 |
| verde | `#38B808` | 2,62 | 8,03 |
| azul | `#08A8E8` | 2,70 | 7,78 |
| laranja | `#F86808` | 3,01 | 6,97 |
| roxo | `#7808A8` | 8,75 | 2,40 |

**Só o roxo serve para texto sobre branco, e só ele não serve sobre preto.** Para os outros, use a cor numa faixa ou num ícone, com texto escuro por cima.

```js
function contraste(a, b) {
  const luz = (cor) => {
    const [r, g, z] = [1, 3, 5]
      .map((i) => parseInt(cor.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * z;
  };
  const [clara, escura] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
}
```

## O que não fazer
- Esticar, girar, trocar a cor ou recortar um cubo da pirâmide.
- Pôr texto ou outro logo encostado. Deixe em volta um espaço de pelo menos um quarto da largura do logo.
- Usar a pirâmide com menos de 200 px: os seis símbolos somem.
- Usar o cubo de um site em outro.

## Passo a passo para escolher
1. É o conjunto ou um site só? Conjunto: pirâmide ou traço preto. Um site: o cubo dele.
2. Vai aparecer com menos de 200 px? Então, nada de pirâmide.
3. O fundo é claro? Traço preto, ou o cubo dentro de um cartão escuro.
4. Existe a versão pequena em WebP no site? Use essa.
5. O nome está escrito ao lado? `alt=""`. Se não, o texto alternativo é o nome.

## Exercícios resolvidos
### 1. O rodapé branco precisa do LearnTech com 24 px. Qual arquivo?

<details>
<summary>Resposta do exercício 1</summary>

`learnTECH.png`: fundo transparente e traço simples. Os cubos trariam um quadrado preto.

</details>

### 2. Uma página mostra os cinco cubos originais em cartões de 160 px. Quanto se baixa?

<details>
<summary>Resposta do exercício 2</summary>

175 + 1.525 + 1.467 + 1.620 + 1.853 = **6.640 KB**. Com versões de 320 px em WebP, perto de 18 KB cada, seriam 90 KB.

</details>

### 3. A 1 MB por segundo, quanto demora cada caso?

<details>
<summary>Resposta do exercício 3</summary>

6.640 ÷ 1.024 = 6,5 segundos contra menos de 0,1.

</details>

### 4. Posso escrever "Career" em laranja sobre branco?

<details>
<summary>Resposta do exercício 4</summary>

Em texto comum, não: 3,01 é menos que 4,5. Em letra grande, a partir de 24 px, o mínimo é 3, e passa por muito pouco. Melhor escrever em preto e deixar o laranja na faixa.

</details>

### 5. Um botão azul `#08A8E8` com texto branco passa?

<details>
<summary>Resposta do exercício 5</summary>

Não: 2,70. Com texto preto, passa: 7,78.

</details>

### 6. O logo sozinho é o link para o começo. `alt=""` está certo?

<details>
<summary>Resposta do exercício 6</summary>

Não. Sem texto ao lado, o link fica sem nome para quem usa leitor de tela. Use `alt="LearnTech, página inicial"`.

</details>

### 7. Preciso do cubo verde sem o fundo preto. Recorto?

<details>
<summary>Resposta do exercício 7</summary>

Não. Recortar muda a marca, e o brilho no chão ficaria cortado. Peça uma versão com transparência a quem fez.

</details>

### 8. Um logo de 40 px num celular com 3 pontos por pixel. Que largura de arquivo?

<details>
<summary>Resposta do exercício 8</summary>

40 × 3 = **120 px**. O de 1024 px tem 73 vezes mais pontos que o necessário (1024² ÷ 120² = 72,8).

</details>

### 9. Como saber se um arquivo é mesmo PNG?

<details>
<summary>Resposta do exercício 9</summary>

Pelos primeiros bytes, e não pelo nome. Todo PNG começa com `89 50 4E 47`. O JPEG começa com `FF D8 FF`.

</details>

## Para fazer hoje
- [ ] Abri a página no celular e o logo está nítido.
- [ ] O logo do cabeçalho pesa menos de 20 KB.
- [ ] Nenhum texto usa a cor do cubo sobre branco, fora o roxo.
