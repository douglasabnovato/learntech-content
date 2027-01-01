# Um manual de marca que cabe em duas páginas

**O que é.** Sete regras para um projeto pequeno parecer o mesmo projeto em todo lugar, e um código que confere se as cores dão para ler.

**Para quem.** Quem tem um site, um trabalho de faculdade ou um negócio pequeno, e cansou de escolher a cor de novo a cada tela.

**O que foi lido.** O manual de marca de uma empresa, inteiro, e 17 fundos de tela de campanhas. Nada deles está aqui: nem o nome, nem as cores, nem as frases. A marca Trilho, as regras, o código e os exercícios são nossos. As regras de contraste vêm da [WCAG 2.2](https://www.w3.org/TR/WCAG22/), a norma de acessibilidade para a web, lida em 01/01/2027.

**De qual site é.** Este texto é do [Bootcamps](https://douglasabnovato.github.io/bootcamps), o site de eventos e formações do LearnTech, e mora aqui na Biblioteca.

## A ideia central: decida uma vez, escreva e confira
Quando cada pessoa usa um azul diferente e estica o logotipo, o projeto parece descuidado. Falta uma decisão escrita. Um manual guarda essa decisão, para ninguém ter de adivinhar. E uma regra boa dá para **conferir**: "use cores legíveis" é opinião, e "contraste de pelo menos 4,5" é conta.

## Exemplo completo: a Trilho em sete regras
A Trilho é um site inventado, de caminhadas.

| Regra | O que a Trilho decidiu |
|---|---|
| 1. Jeito de falar | claro e próximo, sem gíria |
| 2. Logotipo | uma versão principal e uma de uma cor só |
| 3. Respiro | em volta, um espaço vazio da altura da letra "T" |
| 4. Tamanho mínimo | 120 pixels de largura na tela, 25 mm no papel |
| 5. Cores | azul `#0B5CAD`, texto `#1A1A1A`, fundo `#FFFFFF`, sol `#F2C200` |
| 6. Letra | uma família, em dois pesos |
| 7. Não pode | esticar, girar, trocar a cor, pôr sobre foto confusa |

Os valores são escolhas da Trilho, e não uma norma. Os seus podem ser outros. O que importa é estarem escritos.

### Parte 1: As cores que podem andar juntas
Contraste é a diferença de luz entre duas cores. Vai de 1, quando são iguais, a 21, entre preto e branco. Para texto comum, a norma pede pelo menos **4,5**. Para texto grande, a partir de 24 pixels, ou de uns 18,5 em negrito, pede **3**.

| Letra | Fundo | Contraste | Texto comum |
|---|---|---|---|
| texto `#1A1A1A` | branco `#FFFFFF` | 17,40 | passa |
| azul `#0B5CAD` | branco `#FFFFFF` | 6,67 | passa |
| sol `#F2C200` | branco `#FFFFFF` | 1,68 | **não passa** |
| texto `#1A1A1A` | sol `#F2C200` | 10,35 | passa |

O amarelo não é proibido. Ele serve de fundo, com letra escura por cima. O manual diz isso em uma linha: **"sol: só como fundo"**.

### Parte 2: O código que confere
Ninguém vê de olho que 4,48 não passa. O código abaixo recebe os pares do manual e devolve os que não passam:

```js
const luz = (cor) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(cor.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contraste = (a, b) => {
  const [clara, escura] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
};

const reprovados = (pares) =>
  pares.filter((p) => contraste(p.letra, p.fundo) < p.minimo).map((p) => p.nome);

const trilho = [
  { nome: 'texto no branco', letra: '#1A1A1A', fundo: '#FFFFFF', minimo: 4.5 },
  { nome: 'link no branco', letra: '#0B5CAD', fundo: '#FFFFFF', minimo: 4.5 },
  { nome: 'sol no branco', letra: '#F2C200', fundo: '#FFFFFF', minimo: 4.5 },
  { nome: 'texto no sol', letra: '#1A1A1A', fundo: '#F2C200', minimo: 4.5 },
];

console.log(reprovados(trilho)); // [ 'sol no branco' ]
```

Os números dentro de `luz` são os da fórmula da norma: o olho percebe mais luz no verde que no azul. O código espera a cor com `#` e seis letras ou números. Abreviada, como `#FFF`, ele não entende.

### Parte 3: Do manual para a página
```css
:root {
  --cor-marca: #0B5CAD;
  --cor-texto: #1A1A1A;
  --cor-fundo: #FFFFFF;
  --cor-sol: #F2C200;
  --logo-minimo: 120px;
}

a {
  color: var(--cor-marca);
}

.logo {
  min-width: var(--logo-minimo);
  height: auto;
}
```

A cor tem um nome, e o valor está num lugar só. Trocar o azul é mudar uma linha, desde que a página toda use `var(--cor-marca)`.

## A cor não pode ser o único aviso
Quem não distingue vermelho de verde não vê que o campo ficou vermelho. Ponha a palavra junto: "Erro: falta o e-mail". A norma chama isso de [uso da cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). Escreva no manual: **todo aviso tem palavra**.

## O que muda e o que não muda numa campanha
Num mês de campanha, podem mudar a imagem de fundo e a frase. Não mudam o logotipo, a letra, o respiro e o contraste mínimo. Assim, a campanha parece nova, e a marca continua a mesma.

Num fundo de reunião por vídeo, deixe o centro livre, porque é onde você fica. Ponha o logotipo num canto de cima, sem texto pequeno, e confira com outra pessoa na chamada: a sua tela pode mostrar a imagem espelhada só para você.

Para escolher o arquivo certo de um logo, com tamanho e peso, leia [Logos do LearnTech](/biblioteca/logos-do-learntech).

## Exercícios resolvidos
### 1. O logotipo tem 160 por 48 pixels, e a letra "T" tem 24 de altura. Com o respiro, quanto espaço ele ocupa?

<details>
<summary>Resposta do exercício 1</summary>

O respiro entra dos dois lados: 160 + 24 + 24 = **208** de largura, e 48 + 24 + 24 = **96** de altura. Nada pode encostar nesse retângulo de 208 por 96.

</details>

### 2. O logotipo vai sair com 25 mm num cartão, e a gráfica pede 300 pontos por polegada. Quantos pixels a imagem precisa ter de largura?

<details>
<summary>Resposta do exercício 2</summary>

Uma polegada tem 25,4 mm. 25 ÷ 25,4 × 300 = 295,3. Arredonde para cima: **296 pixels**. Se existir o logotipo em SVG, use o SVG: ele cresce sem perder qualidade.

</details>

### 3. O cinza `#8A8A8A` sobre branco tem contraste 3,45. Serve para o texto do rodapé, com 14 pixels? E para um título de 32 pixels?

<details>
<summary>Resposta do exercício 3</summary>

Para o rodapé, **não**: texto comum pede 4,5. Para o título, **sim**: texto grande pede 3. O manual precisa dizer as duas coisas, ou alguém vai copiar o cinza do título para o rodapé.

</details>

### 4. O cinza `#777777` sobre branco dá 4,48. A ferramenta mostrou "4,5". Passa?

<details>
<summary>Resposta do exercício 4</summary>

**Não.** A explicação da norma diz para [não arredondar](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): 4,48 é menor que 4,5. Um cinza um pouco mais escuro, `#767676`, dá 4,54 e passa. Ninguém nota a diferença de cor.

</details>

### 5. A Trilho quer um tema escuro, com fundo `#0F1C2E`. O azul da marca serve para os links?

<details>
<summary>Resposta do exercício 5</summary>

**Não:** o contraste dá 2,57. Escolha um azul mais claro só para o fundo escuro, como `#7DB7F0`, que dá 8,08. O manual ganha uma linha: "link no tema escuro". Deixe o link **sublinhado**: o azul claro fica parecido com um texto claro, e `#7DB7F0` contra `#E6E6E6` dá só 1,70. Sem o sublinhado, pouca gente acha o link. Não mude o azul do logotipo por causa disso: para o logotipo, use a versão de uma cor só, em branco.

</details>

### 6. O formulário deixa a borda do campo vermelha quando falta o e-mail. O vermelho tem contraste de sobra. Está bom?

<details>
<summary>Resposta do exercício 6</summary>

**Não.** A cor é o único aviso. Quem não distingue o vermelho, e quem usa leitor de tela, não fica sabendo. Escreva "Erro: falta o e-mail" perto do campo, e ligue a frase ao campo com `aria-describedby`.

</details>

### 7. O azul aparece 14 vezes no CSS como `var(--cor-marca)`, e 3 vezes como `#0B5CAD`. Você muda a variável. O que acontece?

<details>
<summary>Resposta do exercício 7</summary>

14 lugares mudam, e **3 ficam com o azul velho**. Procure o código da cor no projeto antes de trocar:

```
grep -rni "0B5CAD" css/
```

Depois do conserto, deve sobrar uma linha só: a que define a variável. O `-i` acha também `#0b5cad`, em letras minúsculas.

</details>

### 8. Alguém acrescentou o par "sol no azul", com letra `#F2C200`, fundo `#0B5CAD` e mínimo 4.5. O que `reprovados` mostra agora?

<details>
<summary>Resposta do exercício 8</summary>

**Dois** nomes: "sol no branco" e "sol no azul". O contraste do novo par é 3,97. Ele serviria num título grande, com `minimo: 3`. A função não escolhe o mínimo: quem preenche a lista precisa saber o tamanho da letra.

</details>

### 9. Uma parceira mandou a foto de uma trilha cheia de folhas e quer o logotipo por cima. Como resolver sem quebrar o manual?

<details>
<summary>Resposta do exercício 9</summary>

Há mais de uma saída certa. Procure uma parte lisa da foto, como o céu. Ou ponha uma faixa de cor inteira atrás do logotipo, com o respiro dentro dela. Não serve: trocar a cor do logotipo ou pôr sombra até "dar para ler". Numa foto, o contraste muda a cada ponto: a conta da parte 2 só vale para fundo de uma cor.

</details>

### 10. O manual da Trilho chegou a 40 páginas, e ninguém abre. O que você corta?

<details>
<summary>Resposta do exercício 10</summary>

Comece pelo que as pessoas perguntam: qual cor, qual logotipo, qual letra. Isso cabe nas duas primeiras páginas, com os arquivos ao lado para baixar. História da marca e exemplos raros vão para o fim. Corte a regra que ninguém consegue conferir, ou troque por uma com número.

</details>

## Para fazer hoje
- [ ] Escrevi as sete regras do meu projeto, uma linha cada.
- [ ] Rodei `reprovados` com as minhas cores.
- [ ] Procurei no CSS as cores escritas fora das variáveis.
